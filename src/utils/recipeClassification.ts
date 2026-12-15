import type { Recipe } from '../types';
import { DESSERT_RECIPE_IDS, DRINK_RECIPE_IDS, BBQ_RECIPE_IDS } from '../data/categories';

export type CompositionFilter =
    | 'all'
    | 'viande'
    | 'volaille'
    | 'poisson'
    | 'vegetarien'
    | 'grillades'
    | 'dessert';

export type DurationFilter = 'all' | 'quick' | 'medium' | 'slow';

export type DifficultyFilter = 'all' | 'Facile' | 'Moyen' | 'Difficile';

const POULTRY_KEYWORDS = [
    'poulet', 'poule', 'coq', 'canard', 'pintade', 'chicken', 'volaille', 'galinha'
];

const SEAFOOD_KEYWORDS = [
    'poisson', 'morue', 'crevette', 'crevettes', 'crabe', 'dorade', 'aiglefin',
    'thon', 'tilapia', 'flying fish', 'capitaine', 'mâchoiron', 'gambas',
    'fruits de mer', 'pescado', 'homard', 'langouste'
];

const RED_MEAT_KEYWORDS = [
    'boeuf', 'bœuf', 'mouton', 'agneau', 'porc', 'jarret', 'saucisse', 'andouille',
    'viande', 'picanha', 'carne-seca', 'linguiça', 'boerewors', 'queue de bœuf',
    'tripes', 'chèvre', 'chevre', 'cabri', 'gibier', 'ragoût de viande', 'kanda'
];

export function matchesComposition(recipe: Recipe, filter: CompositionFilter): boolean {
    if (filter === 'all') return true;

    // Dessert (exclude drinks so Boissons & Desserts stay distinct)
    if (filter === 'dessert') {
        return !DRINK_RECIPE_IDS.includes(recipe.id) && (DESSERT_RECIPE_IDS.includes(recipe.id) || (recipe.tags?.includes('sucre') ?? false));
    }

    // Grillades / BBQ
    if (filter === 'grillades') {
        return BBQ_RECIPE_IDS.includes(recipe.id) || (recipe.tags?.includes('grillades') ?? false);
    }

    // Check recipe explicit tags first
    if (recipe.tags && recipe.tags.length > 0) {
        if (filter === 'viande' && recipe.tags.includes('viande')) return true;
        if (filter === 'volaille' && recipe.tags.includes('volaille')) return true;
        if (filter === 'poisson' && recipe.tags.includes('poisson-fruits-de-mer')) return true;
        if (filter === 'vegetarien' && (recipe.tags.includes('vegetarien') || recipe.tags.includes('vegan'))) return true;
    }

    const ingText =
        (recipe.ingredients || []).map((i) => i.name.toLowerCase()).join(' ') +
        ' ' +
        recipe.title.toLowerCase();

    const hasPoultry = POULTRY_KEYWORDS.some((k) => ingText.includes(k));
    const hasSeafood = SEAFOOD_KEYWORDS.some((k) => ingText.includes(k));
    const hasRedMeat = RED_MEAT_KEYWORDS.some((k) => ingText.includes(k));

    if (filter === 'volaille') return hasPoultry;
    if (filter === 'poisson') return hasSeafood;
    if (filter === 'viande') return hasRedMeat;
    if (filter === 'vegetarien') {
        return (
            !DESSERT_RECIPE_IDS.includes(recipe.id) &&
            !hasPoultry &&
            !hasSeafood &&
            !hasRedMeat
        );
    }

    return true;
}

export function matchesDuration(recipe: Recipe, filter: DurationFilter): boolean {
    if (filter === 'all') return true;
    const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
    if (filter === 'quick') return totalTime <= 30;
    if (filter === 'medium') return totalTime > 30 && totalTime <= 60;
    if (filter === 'slow') return totalTime > 60;
    return true;
}

export function matchesDifficulty(recipe: Recipe, filter: DifficultyFilter): boolean {
    if (filter === 'all') return true;
    return recipe.difficulty === filter;
}

/**
 * Normalise a string by removing accents and lowercasing for fuzzy searching
 */
export function normalizeText(text: string): string {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

/**
 * Searches a recipe across title, origin, description, intro, and ingredients list
 */
export function matchesQuery(recipe: Recipe, query: string): boolean {
    if (!query || query.trim() === '') return true;
    const normalizedQuery = normalizeText(query);
    const words = normalizedQuery.split(/\s+/).filter(Boolean);

    const searchableBlob = normalizeText(
        [
            recipe.title,
            recipe.origin,
            recipe.region,
            recipe.intro || '',
            recipe.description || '',
            ...(recipe.aliases || []),
            ...(recipe.tags || []),
            ...(recipe.ingredients || []).map((i) => i.name),
        ].join(' ')
    );

    // All typed words must appear somewhere in the searchable blob
    return words.every((word) => searchableBlob.includes(word));
}

/**
 * Computes a relevance score for a recipe against a search query.
 * Higher score = closer direct match to what the user typed (title > alias > origin > ingredients > description).
 */
export function scoreRecipeMatch(recipe: Recipe, query: string): number {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return 0;
    if (!matchesQuery(recipe, normalizedQuery)) return 0;

    const words = normalizedQuery.split(/\s+/).filter(Boolean);
    const title = normalizeText(recipe.title);
    const aliases = (recipe.aliases || []).map(normalizeText);
    const origin = normalizeText(recipe.origin);
    const region = normalizeText(recipe.region);
    const ingredients = (recipe.ingredients || []).map((i) => normalizeText(i.name));

    let score = 10; // Base score for matching description/intro/tags

    // Title & alias priority
    if (title === normalizedQuery || aliases.some((a) => a === normalizedQuery)) {
        score += 120;
    } else if (title.startsWith(normalizedQuery) || aliases.some((a) => a.startsWith(normalizedQuery))) {
        score += 95;
    } else if (title.includes(normalizedQuery) || aliases.some((a) => a.includes(normalizedQuery))) {
        score += 80;
    } else if (
        words.every((w) => title.includes(w)) ||
        aliases.some((a) => words.every((w) => a.includes(w)))
    ) {
        score += 65;
    } else if (words.some((w) => title.includes(w)) || aliases.some((a) => words.some((w) => a.includes(w)))) {
        score += 40;
    }

    // Origin & region priority
    if (origin.includes(normalizedQuery) || words.every((w) => origin.includes(w))) {
        score += 50;
    } else if (region.includes(normalizedQuery)) {
        score += 30;
    }

    // Ingredients priority
    if (ingredients.some((ing) => ing.includes(normalizedQuery))) {
        score += 35;
    } else if (words.every((w) => ingredients.some((ing) => ing.includes(w)))) {
        score += 20;
    }

    return score;
}

const GENERIC_ORIGIN_TOKENS = new Set([
    'afrique', 'amerique', 'nord', 'sud', 'ouest', 'est', 'centrale',
    'etats', 'unis', 'peuple', 'heritage', 'traditionnel', 'empire',
    'vallee', 'iles', 'caraibes', 'antilles', 'diaspora', 'afro'
]);

const GENERIC_INGREDIENT_TOKENS = new Set([
    'sel', 'poivre', 'eau', 'huile', 'oignon', 'oignons', 'ail', 'sucre',
    'beurre', 'citron', 'persil', 'thym', 'laurier', 'cube', 'bouillon',
    'pincee', 'cuillere', 'tasse', 'verre', 'frais', 'fraiche', 'sec', 'seche',
    'salt', 'pepper', 'water', 'oil', 'onion', 'onions', 'garlic', 'sugar',
    'butter', 'lemon', 'parsley', 'thyme', 'sal', 'pimenta', 'agua', 'oleo',
    'cebola', 'alho', 'acucar', 'manteiga', 'limao'
]);

function extractOriginTokens(origin: string): string[] {
    return normalizeText(origin)
        .split(/[\s/,()\-&]+/)
        .filter((t) => t.length >= 3 && !GENERIC_ORIGIN_TOKENS.has(t));
}

function extractKeyIngredientTokens(recipe: Recipe): Set<string> {
    const tokens = new Set<string>();
    for (const ing of recipe.ingredients || []) {
        const parts = normalizeText(ing.name).split(/[\s/,()\-']+/);
        for (const p of parts) {
            if (p.length >= 4 && !GENERIC_INGREDIENT_TOKENS.has(p)) {
                tokens.add(p);
            }
        }
    }
    return tokens;
}

/**
 * Splits and ranks recipes into:
 * 1. `directMatches`: sorted by relevance to the typed query
 * 2. `relatedRecipes`: similar recipes (shared origin, region, tags, or key ingredients)
 */
export function rankSearchResults(
    candidates: Recipe[],
    query: string,
    relatedLimit = 6
): { directMatches: Recipe[]; relatedRecipes: Recipe[] } {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) {
        return { directMatches: candidates, relatedRecipes: [] };
    }

    const scoredDirect = candidates
        .map((recipe) => ({ recipe, score: scoreRecipeMatch(recipe, normalizedQuery) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score);

    const directMatches = scoredDirect.map((item) => item.recipe);

    if (directMatches.length === 0 || normalizedQuery.length < 2) {
        return { directMatches, relatedRecipes: [] };
    }

    const directIds = new Set(directMatches.map((r) => r.id));
    const anchors = directMatches.slice(0, 3);
    const anchorIds = new Set(anchors.map((a) => a.id));

    const explicitRelatedIds = new Set<string>();
    const anchorOrigins = new Set<string>();
    const anchorRegions = new Set<string>();
    const anchorTags = new Set<string>();
    const anchorIngredients = new Set<string>();

    for (const anchor of anchors) {
        (anchor.relatedRecipes || []).forEach((id) => explicitRelatedIds.add(id));
        extractOriginTokens(anchor.origin).forEach((t) => anchorOrigins.add(t));
        anchorRegions.add(anchor.region);
        (anchor.tags || []).forEach((t) => anchorTags.add(t));
        extractKeyIngredientTokens(anchor).forEach((t) => anchorIngredients.add(t));
    }

    const scoredRelated = candidates
        .filter((r) => !directIds.has(r.id))
        .map((recipe) => {
            let sim = 0;

            // Explicit editorial link (bidirectional)
            if (
                explicitRelatedIds.has(recipe.id) ||
                (recipe.relatedRecipes || []).some((id) => anchorIds.has(id))
            ) {
                sim += 20;
            }

            // Shared country / origin
            const originOverlap = extractOriginTokens(recipe.origin).filter((t) => anchorOrigins.has(t)).length;
            sim += Math.min(originOverlap * 4, 8);

            // Same macro region
            if (anchorRegions.has(recipe.region)) {
                sim += 2;
            }

            // Shared culinary tags
            const tagOverlap = (recipe.tags || []).filter((t) => anchorTags.has(t)).length;
            sim += Math.min(tagOverlap * 2.5, 7.5);

            // Shared key ingredients
            const ingTokens = extractKeyIngredientTokens(recipe);
            let ingOverlap = 0;
            ingTokens.forEach((t) => {
                if (anchorIngredients.has(t)) ingOverlap++;
            });
            sim += Math.min(ingOverlap * 1.5, 7.5);

            return { recipe, sim };
        })
        .filter((item) => item.sim >= 4.5)
        .sort((a, b) => b.sim - a.sim)
        .slice(0, relatedLimit)
        .map((item) => item.recipe);

    return { directMatches, relatedRecipes: scoredRelated };
}
