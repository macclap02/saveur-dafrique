import { supabase } from './supabaseClient';
import type { RecipeCollection } from './collections';
import type { ShoppingItem } from './shoppingList';

export interface CloudRecipeComment {
    id: string;
    recipeId: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    text: string;
    createdAt: string;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
    return UUID_REGEX.test(value);
}

/**
 * Returns the currently authenticated real Supabase user ID (or null if Guest/Demo/Offline).
 */
export async function getActiveSupabaseUserId(): Promise<string | null> {
    if (!supabase) return null;
    try {
        const { data } = await supabase.auth.getSession();
        return data.session?.user?.id ?? null;
    } catch {
        return null;
    }
}

/* ============================================================================
 * COLLECTIONS (CARNETS) CLOUD SYNC
 * ========================================================================== */

export async function pullCollectionsFromCloud(userId: string): Promise<RecipeCollection[] | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase
            .from('recipe_collections')
            .select('id, title, description, emoji, recipe_ids, created_at')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.warn('Could not load collections from Supabase:', error.message);
            return null;
        }
        return (data || []).map((row) => ({
            id: row.id,
            title: row.title,
            description: row.description || undefined,
            emoji: row.emoji || '📁',
            recipeIds: Array.isArray(row.recipe_ids) ? row.recipe_ids : [],
            createdAt: row.created_at,
        }));
    } catch {
        return null;
    }
}

export async function pushCollectionToCloud(
    userId: string,
    col: { title: string; description?: string; emoji: string; recipeIds: string[] }
): Promise<RecipeCollection | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase
            .from('recipe_collections')
            .insert({
                user_id: userId,
                title: col.title,
                description: col.description || null,
                emoji: col.emoji || '📁',
                recipe_ids: col.recipeIds,
            })
            .select('id, title, description, emoji, recipe_ids, created_at')
            .single();

        if (error || !data) return null;
        return {
            id: data.id,
            title: data.title,
            description: data.description || undefined,
            emoji: data.emoji || '📁',
            recipeIds: Array.isArray(data.recipe_ids) ? data.recipe_ids : [],
            createdAt: data.created_at,
        };
    } catch {
        return null;
    }
}

export async function updateCollectionRecipesInCloud(
    collectionId: string,
    recipeIds: string[]
): Promise<void> {
    if (!supabase || !isUuid(collectionId)) return;
    try {
        const userId = await getActiveSupabaseUserId();
        if (!userId) return;
        await supabase
            .from('recipe_collections')
            .update({ recipe_ids: recipeIds })
            .eq('id', collectionId)
            .eq('user_id', userId);
    } catch {
        // Ignore offline errors; localStorage remains source of truth locally
    }
}

export async function deleteCollectionInCloud(collectionId: string): Promise<void> {
    if (!supabase || !isUuid(collectionId)) return;
    try {
        const userId = await getActiveSupabaseUserId();
        if (!userId) return;
        await supabase
            .from('recipe_collections')
            .delete()
            .eq('id', collectionId)
            .eq('user_id', userId);
    } catch {
        // Ignore offline errors
    }
}

/* ============================================================================
 * SHOPPING LIST CLOUD SYNC
 * ========================================================================== */

export async function pullShoppingListFromCloud(userId: string): Promise<ShoppingItem[] | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase
            .from('shopping_list_items')
            .select('id, recipe_id, recipe_title, name, quantity, checked, added_at')
            .eq('user_id', userId)
            .order('added_at', { ascending: false });

        if (error) {
            console.warn('Could not load shopping list from Supabase:', error.message);
            return null;
        }
        return (data || []).map((row) => ({
            id: row.id,
            recipeId: row.recipe_id || undefined,
            recipeTitle: row.recipe_title || undefined,
            name: row.name,
            quantity: row.quantity || '',
            checked: Boolean(row.checked),
            addedAt: row.added_at,
        }));
    } catch {
        return null;
    }
}

export async function replaceShoppingListInCloud(
    userId: string,
    items: ShoppingItem[]
): Promise<ShoppingItem[] | null> {
    if (!supabase) return null;
    try {
        await supabase.from('shopping_list_items').delete().eq('user_id', userId);
        if (items.length === 0) return [];
        const payload = items.map((item) => ({
            ...(isUuid(item.id) ? { id: item.id } : {}),
            user_id: userId,
            recipe_id: item.recipeId || null,
            recipe_title: item.recipeTitle || null,
            name: item.name,
            quantity: item.quantity || '',
            checked: Boolean(item.checked),
            added_at: item.addedAt || new Date().toISOString(),
        }));
        const { data, error } = await supabase
            .from('shopping_list_items')
            .insert(payload)
            .select('id, recipe_id, recipe_title, name, quantity, checked, added_at');

        if (error || !data) return null;
        return data.map((row) => ({
            id: row.id,
            recipeId: row.recipe_id || undefined,
            recipeTitle: row.recipe_title || undefined,
            name: row.name,
            quantity: row.quantity || '',
            checked: Boolean(row.checked),
            addedAt: row.added_at,
        }));
    } catch {
        return null;
    }
}

/* ============================================================================
 * RECIPE COMMENTS CLOUD SYNC
 * ========================================================================== */

export async function fetchCloudComments(recipeId: string): Promise<CloudRecipeComment[] | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase
            .from('recipe_comments')
            .select('id, recipe_id, user_id, author_name, author_avatar, content, created_at')
            .eq('recipe_id', recipeId)
            .order('created_at', { ascending: false })
            .limit(50);

        if (error) return null;
        return (data || []).map((row) => ({
            id: row.id,
            recipeId: row.recipe_id,
            userId: row.user_id,
            userName: row.author_name,
            userAvatar: row.author_avatar || undefined,
            text: row.content,
            createdAt: row.created_at,
        }));
    } catch {
        return null;
    }
}

export async function insertCloudComment(params: {
    recipeId: string;
    userId: string;
    authorName: string;
    authorAvatar?: string;
    content: string;
}): Promise<CloudRecipeComment | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase
            .from('recipe_comments')
            .insert({
                recipe_id: params.recipeId,
                user_id: params.userId,
                author_name: params.authorName,
                author_avatar: params.authorAvatar || null,
                content: params.content,
            })
            .select('id, recipe_id, user_id, author_name, author_avatar, content, created_at')
            .single();

        if (error || !data) return null;
        return {
            id: data.id,
            recipeId: data.recipe_id,
            userId: data.user_id,
            userName: data.author_name,
            userAvatar: data.author_avatar || undefined,
            text: data.content,
            createdAt: data.created_at,
        };
    } catch {
        return null;
    }
}

export async function deleteCloudComment(commentId: string): Promise<boolean> {
    if (!supabase || !isUuid(commentId)) return false;
    try {
        const userId = await getActiveSupabaseUserId();
        if (!userId) return false;
        const { error } = await supabase
            .from('recipe_comments')
            .delete()
            .eq('id', commentId)
            .eq('user_id', userId);
        return !error;
    } catch {
        return false;
    }
}
