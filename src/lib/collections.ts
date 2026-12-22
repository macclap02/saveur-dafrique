import {
    getActiveSupabaseUserId,
    pullCollectionsFromCloud,
    pushCollectionToCloud,
    updateCollectionRecipesInCloud,
    deleteCollectionInCloud,
} from './cloudSync';

export interface RecipeCollection {
    id: string;
    title: string;
    description?: string;
    emoji: string;
    recipeIds: string[];
    createdAt: string;
}

const STORAGE_KEY = 'saveurs_afrique_user_collections';

const DEFAULT_COLLECTIONS: RecipeCollection[] = [
    {
        id: 'col-dimanches',
        title: 'Dimanches en famille',
        description: 'Les grands classiques mijotés pour réunir les proches.',
        emoji: '🥘',
        recipeIds: ['thieboudienne', 'poulet-dg', 'ndole', 'mafe'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'col-iles',
        title: 'Trésors des Îles & Créole',
        description: 'Saveurs de Guadeloupe, Martinique, Réunion et Haïti.',
        emoji: '🌴',
        recipeIds: ['cari-poulet', 'rougail-morue', 'soupe-joumou', 'feroce-avocat', 'matoutou-crabe'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'col-streetfood',
        title: 'Street Food & En-cas',
        description: 'Pastels, alloco, beignets et grillades de rue.',
        emoji: '🍢',
        recipeIds: ['alloco', 'pastels-poisson', 'puff-puff', 'suya-chanchanga'],
        createdAt: new Date().toISOString()
    }
];

export function getUserCollections(): RecipeCollection[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COLLECTIONS));
            return DEFAULT_COLLECTIONS;
        }
        return JSON.parse(raw);
    } catch {
        return DEFAULT_COLLECTIONS;
    }
}

export function saveUserCollections(collections: RecipeCollection[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
        window.dispatchEvent(new Event('collections_updated'));
    } catch (e) {
        console.error('Failed to save collections', e);
    }
}

/**
 * Hydrates collections from Supabase when a user signs in.
 * If the cloud account has no collections yet, pushes the starter/local ones up cleanly.
 */
export async function hydrateCollectionsFromCloud(userId: string): Promise<void> {
    const cloud = await pullCollectionsFromCloud(userId);
    if (!cloud) return;

    if (cloud.length > 0) {
        saveUserCollections(cloud);
        return;
    }

    const local = getUserCollections();
    const createdInCloud: RecipeCollection[] = [];
    for (const col of local) {
        const saved = await pushCollectionToCloud(userId, col);
        if (saved) createdInCloud.push(saved);
    }
    if (createdInCloud.length > 0) {
        saveUserCollections(createdInCloud);
    }
}

export function createCollection(title: string, description: string, emoji: string): RecipeCollection {
    const current = getUserCollections();
    const tempId = `col-${Date.now()}`;
    const newCol: RecipeCollection = {
        id: tempId,
        title,
        description,
        emoji: emoji || '📁',
        recipeIds: [],
        createdAt: new Date().toISOString()
    };
    saveUserCollections([newCol, ...current]);

    void getActiveSupabaseUserId().then(async (userId) => {
        if (!userId) return;
        const created = await pushCollectionToCloud(userId, newCol);
        if (!created) return;
        const latest = getUserCollections().map((c) => (c.id === tempId ? created : c));
        saveUserCollections(latest);
    });

    return newCol;
}

export function toggleRecipeInCollection(collectionId: string, recipeId: string): RecipeCollection[] {
    const current = getUserCollections();
    let updatedRecipeIds: string[] | null = null;
    const updated = current.map(col => {
        if (col.id === collectionId) {
            const has = col.recipeIds.includes(recipeId);
            const nextIds = has ? col.recipeIds.filter(id => id !== recipeId) : [...col.recipeIds, recipeId];
            updatedRecipeIds = nextIds;
            return {
                ...col,
                recipeIds: nextIds
            };
        }
        return col;
    });
    saveUserCollections(updated);

    if (updatedRecipeIds) {
        void updateCollectionRecipesInCloud(collectionId, updatedRecipeIds);
    }

    return updated;
}

export function deleteCollection(collectionId: string): RecipeCollection[] {
    const current = getUserCollections();
    const updated = current.filter(col => col.id !== collectionId);
    saveUserCollections(updated);
    void deleteCollectionInCloud(collectionId);
    return updated;
}
