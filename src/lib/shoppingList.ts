import i18n from '../i18n';
import {
    getActiveSupabaseUserId,
    pullShoppingListFromCloud,
    replaceShoppingListInCloud,
} from './cloudSync';

export interface ShoppingItem {
    id: string;
    recipeId?: string;
    recipeTitle?: string;
    name: string;
    quantity: string;
    checked: boolean;
    addedAt: string;
}

const STORAGE_KEY = 'saveurs_afrique_shopping_list';
let syncTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleCloudShoppingSync(items: ShoppingItem[]) {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
        void getActiveSupabaseUserId().then(async (userId) => {
            if (!userId) return;
            await replaceShoppingListInCloud(userId, items);
        });
    }, 350);
}

export function getShoppingList(): ShoppingItem[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveShoppingList(items: ShoppingItem[], skipCloudSync = false): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        window.dispatchEvent(new Event('shopping_list_updated'));
        if (!skipCloudSync) {
            scheduleCloudShoppingSync(items);
        }
    } catch (e) {
        console.error('Failed to save shopping list', e);
    }
}

/**
 * Hydrates shopping list from Supabase when a user logs in, merging any unsynced guest items.
 */
export async function hydrateShoppingListFromCloud(userId: string): Promise<void> {
    const cloud = await pullShoppingListFromCloud(userId);
    if (!cloud) return;

    const local = getShoppingList();
    if (cloud.length === 0 && local.length > 0) {
        const synced = await replaceShoppingListInCloud(userId, local);
        if (synced) saveShoppingList(synced, true);
        return;
    }

    const cloudKeys = new Set(
        cloud.map((i) => `${i.recipeId || ''}|${i.name.toLowerCase().trim()}`)
    );
    const localOnly = local.filter(
        (i) => !cloudKeys.has(`${i.recipeId || ''}|${i.name.toLowerCase().trim()}`)
    );

    if (localOnly.length > 0) {
        const merged = [...localOnly, ...cloud];
        const synced = await replaceShoppingListInCloud(userId, merged);
        saveShoppingList(synced || merged, true);
    } else {
        saveShoppingList(cloud, true);
    }
}

export function addIngredientsToShoppingList(
    recipeTitle: string,
    recipeId: string,
    ingredients: { name: string; quantity: string }[]
): number {
    const current = getShoppingList();
    const existingKeys = new Set(
        current
            .filter((item) => !item.checked)
            .map((item) => `${item.recipeId || ''}|${item.name.toLowerCase().trim()}`)
    );

    const newItems: ShoppingItem[] = [];
    for (const ing of ingredients) {
        const key = `${recipeId}|${ing.name.toLowerCase().trim()}`;
        if (existingKeys.has(key)) continue;
        existingKeys.add(key);
        newItems.push({
            id: `${recipeId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            recipeId,
            recipeTitle,
            name: ing.name,
            quantity: ing.quantity,
            checked: false,
            addedAt: new Date().toISOString(),
        });
    }

    if (newItems.length > 0) {
        saveShoppingList([...newItems, ...current]);
    }
    return newItems.length > 0 ? newItems.length : ingredients.length;
}

export function toggleShoppingItem(id: string): ShoppingItem[] {
    const current = getShoppingList();
    const updated = current.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
    );
    saveShoppingList(updated);
    return updated;
}

export function removeShoppingItem(id: string): ShoppingItem[] {
    const current = getShoppingList();
    const updated = current.filter(item => item.id !== id);
    saveShoppingList(updated);
    return updated;
}

export function removeShoppingItemsByRecipe(recipeTitle: string): ShoppingItem[] {
    const current = getShoppingList();
    const updated = current.filter(item => (item.recipeTitle || '') !== recipeTitle);
    saveShoppingList(updated);
    return updated;
}

export function clearCheckedShoppingItems(): ShoppingItem[] {
    const current = getShoppingList();
    const updated = current.filter(item => !item.checked);
    saveShoppingList(updated);
    return updated;
}

export function clearAllShoppingItems(): void {
    saveShoppingList([]);
}

export function formatShoppingListForShare(items: ShoppingItem[]): string {
    if (items.length === 0) return '';

    const lang = (i18n.language || 'fr').slice(0, 2);
    const miscLabel = lang === 'en' ? 'Misc' : lang === 'pt' ? 'Diversos' : 'Divers';
    const header =
        lang === 'en'
            ? "🛒 *My Shopping List - Tonoo*\n\n"
            : lang === 'pt'
            ? "🛒 *Minha Lista de Compras - Tonoo*\n\n"
            : "🛒 *Ma Liste de Courses - Tonoo*\n\n";

    const groups: Record<string, ShoppingItem[]> = {};
    for (const item of items) {
        const key = item.recipeTitle || miscLabel;
        if (!groups[key]) groups[key] = [];
        groups[key].push(item);
    }

    let text = header;
    for (const [recipe, ingList] of Object.entries(groups)) {
        text += `📍 *${recipe}* :\n`;
        for (const ing of ingList) {
            const status = ing.checked ? '✅' : '▫️';
            text += `${status} ${ing.name} (${ing.quantity})\n`;
        }
        text += `\n`;
    }

    const footer =
        lang === 'en'
            ? 'Shared from Tonoo 🍲'
            : lang === 'pt'
            ? 'Compartilhado do app Tonoo 🍲'
            : "Partagé depuis l'application Tonoo 🍲";
    text += footer;
    return text;
}
