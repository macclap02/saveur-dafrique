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
        recipeIds: ['thieboudienne', 'poulet-dg', 'ndole', 'sauce-graine'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'col-iles',
        title: 'Trésors des Îles & Créole',
        description: 'Saveurs de Guadeloupe, Martinique, Réunion et Haïti.',
        recipeIds: ['dombre-crevettes', 'rougail-saucisse', 'soupe-joumou', 'feroce-avocat', 'colombo-cabri'],
        emoji: '🌴',
        createdAt: new Date().toISOString()
    },
    {
        id: 'col-streetfood',
        title: 'Street Food & En-cas',
        description: 'Pastels, alloco, beignets kinkeliba.',
        recipeIds: ['alloco', 'pastels', 'puff-puff', 'suya-brochettes'],
        emoji: '🍢',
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

export function createCollection(title: string, description: string, emoji: string): RecipeCollection {
    const current = getUserCollections();
    const newCol: RecipeCollection = {
        id: `col-${Date.now()}`,
        title,
        description,
        emoji: emoji || '📁',
        recipeIds: [],
        createdAt: new Date().toISOString()
    };
    saveUserCollections([newCol, ...current]);
    return newCol;
}

export function toggleRecipeInCollection(collectionId: string, recipeId: string): RecipeCollection[] {
    const current = getUserCollections();
    const updated = current.map(col => {
        if (col.id === collectionId) {
            const has = col.recipeIds.includes(recipeId);
            return {
                ...col,
                recipeIds: has ? col.recipeIds.filter(id => id !== recipeId) : [...col.recipeIds, recipeId]
            };
        }
        return col;
    });
    saveUserCollections(updated);
    return updated;
}

export function deleteCollection(collectionId: string): RecipeCollection[] {
    const current = getUserCollections();
    const updated = current.filter(col => col.id !== collectionId);
    saveUserCollections(updated);
    return updated;
}
