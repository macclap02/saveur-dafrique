import i18n from '../i18n';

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
            id: `${recipeId}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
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

    // Group by recipe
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
