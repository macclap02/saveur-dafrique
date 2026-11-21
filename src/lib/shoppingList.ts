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

export function getShoppingList(): ShoppingItem[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveShoppingList(items: ShoppingItem[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        window.dispatchEvent(new Event('shopping_list_updated'));
    } catch (e) {
        console.error('Failed to save shopping list', e);
    }
}

export function addIngredientsToShoppingList(
    recipeTitle: string,
    recipeId: string,
    ingredients: { name: string; quantity: string }[]
): number {
    const current = getShoppingList();
    let addedCount = 0;

    const newItems: ShoppingItem[] = ingredients.map(ing => {
        addedCount++;
        return {
            id: `${recipeId}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            recipeId,
            recipeTitle,
            name: ing.name,
            quantity: ing.quantity,
            checked: false,
            addedAt: new Date().toISOString()
        };
    });

    saveShoppingList([...newItems, ...current]);
    return addedCount;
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

    // Group by recipe
    const groups: Record<string, ShoppingItem[]> = {};
    for (const item of items) {
        const key = item.recipeTitle || 'Divers';
        if (!groups[key]) groups[key] = [];
        groups[key].push(item);
    }

    let text = `🛒 *Ma Liste de Courses - Saveurs d'Afrique*\n\n`;
    for (const [recipe, ingList] of Object.entries(groups)) {
        text += `📍 *${recipe}* :\n`;
        for (const ing of ingList) {
            const status = ing.checked ? '✅' : '▫️';
            text += `${status} ${ing.name} (${ing.quantity})\n`;
        }
        text += `\n`;
    }

    text += `Partagé depuis l'application Saveurs d'Afrique 🍲`;
    return text;
}
