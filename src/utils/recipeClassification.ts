import type { Recipe, RecipeVariant } from '../types';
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

export type SearchMatchCategory = 'title' | 'variant' | 'origin' | 'ingredient' | 'fuzzy';

export interface RankedRecipeMatch {
    recipe: Recipe;
    score: number;
    category: SearchMatchCategory;
    isFuzzy: boolean;
    matchedVariant?: RecipeVariant;
    matchedIngredient?: string;
    matchedAlias?: string;
}

export interface StructuredSearchResult {
    /** Direct recipe title, regional alias, or recipe variant matches */
    primaryMatches: RankedRecipeMatch[];
    /** Secondary matches by ingredient or geographic origin */
    secondaryMatches: RankedRecipeMatch[];
    /** Flat ordered array of all matched recipes (primary first, then secondary) */
    directMatches: Recipe[];
    /** Similar / related recipes to explore next */
    relatedRecipes: Recipe[];
    /** Suggested correction when a typo or phonetic spelling is detected */
    didYouMean: string | null;
    /** True when at least one result relied on typo-tolerant fuzzy matching */
    usedFuzzyFallback: boolean;
}

const POULTRY_KEYWORDS = [
    'poulet', 'poule', 'coq', 'canard', 'pintade', 'chicken', 'volaille', 'galinha', 'frango'
];

const SEAFOOD_KEYWORDS = [
    'poisson', 'morue', 'crevette', 'crevettes', 'crabe', 'dorade', 'aiglefin',
    'thon', 'tilapia', 'flying fish', 'capitaine', 'machoiron', 'mâchoiron', 'gambas',
    'fruits de mer', 'pescado', 'homard', 'langouste', 'camarao', 'camarão', 'peixe', 'fish'
];

const RED_MEAT_KEYWORDS = [
    'boeuf', 'bœuf', 'mouton', 'agneau', 'porc', 'jarret', 'saucisse', 'andouille',
    'viande', 'picanha', 'carne-seca', 'linguiça', 'boerewors', 'queue de bœuf',
    'tripes', 'chèvre', 'chevre', 'cabri', 'gibier', 'ragoût de viande', 'kanda', 'beef', 'pork', 'lamb'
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
 * Normalizes a string: expands ligatures (œ->oe, æ->ae), strips diacritics,
 * lowercases, and replaces punctuation/hyphens/apostrophes with clean spaces.
 */
export function normalizeText(text: string): string {
    return text
        .replace(/[œŒ]/g, 'oe')
        .replace(/[æÆ]/g, 'ae')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/['’`\-_/(),.:;!?«»"]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const SEARCH_STOP_WORDS = new Set([
    'le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd', 'au', 'aux', 'a',
    'en', 'et', 'ou', 'avec', 'sans', 'sur', 'pour', 'recette', 'recettes', 'plat', 'plats',
    'the', 'a', 'an', 'of', 'with', 'and', 'or', 'in', 'recipe', 'recipes', 'dish',
    'o', 'os', 'as', 'do', 'da', 'dos', 'das', 'com', 'sem', 'e', 'em', 'receita', 'receitas',
]);

/**
 * Phonetic / spelling / multilingual culinary equivalents so typos and
 * alternative spellings always lead to the right dish.
 */
const CULINARY_SYNONYMS: Record<string, string[]> = {
    cari: ['cari', 'carry', 'carri', 'kari', 'karri', 'karry', 'curry'],
    carry: ['cari', 'carry', 'carri', 'kari'],
    carri: ['cari', 'carri', 'carry', 'kari'],
    kari: ['cari', 'kari', 'carry'],
    karri: ['cari', 'karri'],
    karry: ['cari', 'karry'],
    curry: ['cari', 'curry', 'colombo'],
    thieb: ['thieboudienne', 'thieb', 'ceebu', 'thiebou'],
    tieb: ['thieboudienne', 'thieb', 'ceebu'],
    tiebou: ['thieboudienne', 'thiebou', 'ceebu'],
    thiebou: ['thieboudienne', 'thiebou', 'ceebu'],
    thiep: ['thieboudienne', 'thiep', 'ceebu'],
    tiep: ['thieboudienne', 'tiep', 'ceebu'],
    tcheb: ['thieboudienne', 'ceebu'],
    tchebou: ['thieboudienne', 'ceebu'],
    ceebu: ['thieboudienne', 'ceebu'],
    ceeb: ['thieboudienne', 'ceebu'],
    maffe: ['mafe'],
    mafee: ['mafe'],
    tigadegena: ['mafe'],
    tigadege: ['mafe'],
    yasa: ['yassa'],
    yassah: ['yassa'],
    jolof: ['jollof'],
    djolof: ['jollof'],
    djollof: ['jollof'],
    wolof: ['jollof'],
    benachin: ['jollof'],
    kedgenou: ['kedjenou'],
    kedienou: ['kedjenou'],
    kedjenou: ['kedjenou'],
    ndolle: ['ndole'],
    ndoleh: ['ndole'],
    atieke: ['attieke'],
    atyeke: ['attieke'],
    acheke: ['attieke'],
    aloco: ['alloco'],
    aloko: ['alloco'],
    alloko: ['alloco'],
    dodo: ['alloco', 'plantain'],
    moqueka: ['moqueca'],
    mokeka: ['moqueca'],
    moukeka: ['moqueca'],
    feijoda: ['feijoada'],
    fejouada: ['feijoada'],
    fejoade: ['feijoada'],
    bisap: ['bissap', 'hibiscus', 'sorrel'],
    bissab: ['bissap', 'hibiscus', 'sorrel'],
    hibiscus: ['bissap', 'sorrel', 'folere', 'hibiscus'],
    karkade: ['bissap', 'hibiscus'],
    zobo: ['bissap', 'hibiscus'],
    gnamakouji: ['gnamakoudji', 'gingembre'],
    nyamakoudji: ['gnamakoudji', 'gingembre'],
    gingembre: ['gingembre', 'gnamakoudji', 'tangawisi', 'ginger'],
    ginger: ['ginger', 'gingembre', 'gnamakoudji'],
    gombo: ['gombo', 'okra', 'quiabo', 'fetri', 'fevi', 'kandja'],
    gombau: ['gombo', 'okra', 'quiabo'],
    okra: ['okra', 'gombo', 'quiabo'],
    quiabo: ['quiabo', 'gombo', 'okra'],
    poulet: ['poulet', 'volaille', 'chicken', 'frango', 'galinha', 'poule'],
    chicken: ['chicken', 'poulet', 'frango', 'galinha'],
    frango: ['frango', 'poulet', 'chicken', 'galinha'],
    galinha: ['galinha', 'poulet', 'chicken', 'frango'],
    volaille: ['volaille', 'poulet', 'chicken', 'frango', 'pintade'],
    poisson: ['poisson', 'fish', 'peixe', 'pescado'],
    fish: ['fish', 'poisson', 'peixe', 'pescado'],
    peixe: ['peixe', 'poisson', 'fish', 'pescado'],
    pescado: ['pescado', 'poisson', 'fish', 'peixe'],
    boeuf: ['boeuf', 'beef', 'res'],
    beef: ['beef', 'boeuf'],
    viande: ['viande', 'meat', 'carne'],
    porc: ['porc', 'pork'],
    pork: ['pork', 'porc'],
    agneau: ['agneau', 'mouton', 'lamb'],
    mouton: ['mouton', 'agneau', 'lamb'],
    chevre: ['chevre', 'cabri', 'cabrit', 'goat'],
    cabri: ['cabri', 'cabrit', 'chevre', 'goat'],
    crevette: ['crevette', 'crevettes', 'camarao', 'camarons', 'gambas', 'shrimp'],
    crevettes: ['crevettes', 'crevette', 'camarao', 'camarons', 'gambas', 'shrimp'],
    shrimp: ['shrimp', 'crevette', 'crevettes', 'camarao'],
    camarao: ['camarao', 'crevette', 'crevettes', 'shrimp'],
    manioc: ['manioc', 'cassava', 'yuca', 'mandioca'],
    cassava: ['cassava', 'manioc', 'yuca', 'mandioca'],
    yuca: ['yuca', 'manioc', 'cassava', 'mandioca'],
    mandioca: ['mandioca', 'manioc', 'cassava', 'yuca'],
    arachide: ['arachide', 'arachides', 'cacahuete', 'peanut', 'amendoim'],
    arachides: ['arachide', 'arachides', 'cacahuete', 'peanut', 'amendoim'],
    cacahuete: ['arachide', 'peanut'],
    peanut: ['peanut', 'arachide'],
    amendoim: ['amendoim', 'arachide', 'peanut'],
    plantain: ['plantain', 'plantains', 'platano'],
    plantains: ['plantain', 'plantains', 'platano'],
    banane: ['banane', 'plantain', 'platano'],
    rougay: ['rougail'],
    rougal: ['rougail'],
    rougaille: ['rougail'],
    reunion: ['reunion', 'reunionnais'],
    reunionnais: ['reunion'],
    beignet: ['beignet', 'beignets', 'puff', 'accras', 'acaraje', 'ata', 'kakro', 'mandazi'],
    beignets: ['beignets', 'beignet', 'puff', 'accras', 'acaraje', 'ata', 'kakro', 'mandazi'],
    bofloto: ['puff', 'bofloto', 'gbofloto'],
    gbofloto: ['puff', 'gbofloto'],
    mikate: ['puff', 'mikate'],
    degue: ['degue', 'thiakry'],
    tiakry: ['thiakry', 'degue'],
    tiakri: ['thiakry', 'degue'],
    saka: ['saka', 'pondu'],
    pondu: ['pondu', 'saka'],
    foufou: ['fufu', 'foufou', 'foutou'],
    foutou: ['fufu', 'foutou', 'foufou'],
    fufu: ['fufu', 'foufou', 'foutou'],
    acra: ['accras', 'accra'],
    accra: ['accras', 'accra'],
    accras: ['accras', 'accra'],
    griyo: ['griot'],
    vatappa: ['vatapa'],
    souya: ['suya'],
    brochette: ['suya', 'anticuchos', 'choncholi', 'grillades'],
    brochettes: ['suya', 'anticuchos', 'choncholi', 'grillades'],
    vege: ['vegetarien', 'vegan'],
    veggie: ['vegetarien', 'vegan'],
    vegetarien: ['vegetarien', 'vegan', 'vegetarian'],
    vegetarian: ['vegetarian', 'vegetarien', 'vegan'],
    barbecue: ['barbecue', 'grillades', 'braai', 'churrasco', 'jerk'],
    bbq: ['barbecue', 'grillades', 'braai', 'churrasco', 'jerk'],
    saucisse: ['saucisse', 'saucisses', 'sausage', 'linguica'],
    saucisses: ['saucisses', 'saucisse', 'sausage', 'linguica'],
    riz: ['riz', 'rice', 'arroz'],
    rice: ['rice', 'riz', 'arroz'],
    arroz: ['arroz', 'riz', 'rice'],
};

export function tokenizeQuery(query: string): string[] {
    const raw = normalizeText(query).split(' ').filter(Boolean);
    if (raw.length <= 1) return raw;
    const filtered = raw.filter((tok) => !SEARCH_STOP_WORDS.has(tok));
    return filtered.length > 0 ? filtered : raw;
}

function tokenizeField(text: string): string[] {
    const norm = normalizeText(text);
    return norm ? norm.split(' ').filter(Boolean) : [];
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance with early exit.
 * Handles missing letters, extra letters, substitutions, and adjacent transpositions
 * (e.g. "puolet" -> "poulet" = distance 1, "yasa" -> "yassa" = distance 1).
 */
export function damerauLevenshtein(a: string, b: string, maxDist = 2): number {
    const lenA = a.length;
    const lenB = b.length;
    if (a === b) return 0;
    if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
    if (lenA === 0) return lenB;
    if (lenB === 0) return lenA;

    const dp: number[][] = Array.from({ length: lenA + 1 }, () => new Array(lenB + 1).fill(0));
    for (let i = 0; i <= lenA; i++) dp[i][0] = i;
    for (let j = 0; j <= lenB; j++) dp[0][j] = j;

    for (let i = 1; i <= lenA; i++) {
        let rowMin = maxDist + 1;
        for (let j = 1; j <= lenB; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            let val = Math.min(
                dp[i - 1][j] + 1,      // deletion
                dp[i][j - 1] + 1,      // insertion
                dp[i - 1][j - 1] + cost // substitution
            );
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                val = Math.min(val, dp[i - 2][j - 2] + 1); // adjacent transposition
            }
            dp[i][j] = val;
            if (val < rowMin) rowMin = val;
        }
        if (rowMin > maxDist) return maxDist + 1;
    }

    return dp[lenA][lenB];
}

type TokenMatchKind = 'exact' | 'prefix' | 'synonym' | 'fuzzy' | 'none';

function stripSimplePlural(word: string): string {
    if (word.length > 4 && word.endsWith('s')) return word.slice(0, -1);
    if (word.length > 4 && word.endsWith('x')) return word.slice(0, -1);
    return word;
}

function matchSingleTokenAgainstWord(queryToken: string, targetWord: string, allowFuzzy: boolean): TokenMatchKind {
    if (!queryToken || !targetWord) return 'none';
    if (queryToken === targetWord) return 'exact';

    const qSing = stripSimplePlural(queryToken);
    const tSing = stripSimplePlural(targetWord);
    if (qSing === tSing && qSing.length >= 3) return 'exact';

    // Word prefix match (only when query token is at least 2 chars, or 1 char matching first letter)
    if (targetWord.startsWith(queryToken)) {
        return queryToken.length >= 2 ? 'prefix' : 'prefix';
    }
    // Also allow typing slightly beyond root (e.g. "poulets" matching "poulet")
    if (qSing.length >= 3 && targetWord.startsWith(qSing)) {
        return 'prefix';
    }

    if (!allowFuzzy || queryToken.length < 3 || targetWord.length < 3) {
        return 'none';
    }

    // Strict fuzzy thresholds so short words never generate random noise
    const maxDist = queryToken.length <= 5 ? 1 : 2;

    // For 3-4 letter words, require matching first character or adjacent transposition of first two chars
    if (queryToken.length <= 4) {
        const sameStart = queryToken[0] === targetWord[0];
        const transposedStart =
            queryToken.length >= 2 &&
            targetWord.length >= 2 &&
            queryToken[0] === targetWord[1] &&
            queryToken[1] === targetWord[0];
        if (!sameStart && !transposedStart) return 'none';
    }

    // Full word fuzzy comparison
    if (damerauLevenshtein(queryToken, targetWord, maxDist) <= maxDist) {
        return 'fuzzy';
    }

    // Fuzzy prefix comparison for long target words (e.g., "tieboudiene" vs "thieboudienne", "moquek" vs "moqueca")
    if (queryToken.length >= 5 && targetWord.length > queryToken.length) {
        const prefixSlice = targetWord.slice(0, queryToken.length);
        if (damerauLevenshtein(queryToken, prefixSlice, 1) <= 1) {
            return 'fuzzy';
        }
    }

    return 'none';
}

function bestTokenMatchInWords(queryToken: string, targetWords: string[], allowFuzzy: boolean): TokenMatchKind {
    let best: TokenMatchKind = 'none';
    const rank: Record<TokenMatchKind, number> = {
        exact: 4,
        prefix: 3,
        synonym: 2,
        fuzzy: 1,
        none: 0,
    };

    // 1. Direct exact / prefix / fuzzy check
    for (const tw of targetWords) {
        const m = matchSingleTokenAgainstWord(queryToken, tw, allowFuzzy);
        if (rank[m] > rank[best]) {
            best = m;
            if (best === 'exact') return 'exact';
        }
    }

    // 2. Synonym / phonetic expansion check
    const synonyms = CULINARY_SYNONYMS[queryToken];
    if (synonyms && rank[best] < rank.synonym) {
        for (const syn of synonyms) {
            const synTokens = syn.split(' ');
            const matchedSyn = synTokens.every((st) =>
                targetWords.some((tw) => {
                    const mk = matchSingleTokenAgainstWord(st, tw, false);
                    return mk === 'exact' || mk === 'prefix';
                })
            );
            if (matchedSyn) {
                best = 'synonym';
                break;
            }
        }
    }

    return best;
}

interface EvaluatedRecipe {
    recipe: Recipe;
    score: number;
    category: SearchMatchCategory;
    isFuzzy: boolean;
    matchedVariant?: RecipeVariant;
    matchedIngredient?: string;
    matchedAlias?: string;
}

function evaluateRecipe(recipe: Recipe, queryTokens: string[], normalizedQuery: string): EvaluatedRecipe | null {
    if (queryTokens.length === 0) return null;

    const titleNorm = normalizeText(recipe.title);
    const titleWords = tokenizeField(recipe.title);
    const aliasPairs = (recipe.aliases || []).map((raw) => ({
        raw,
        norm: normalizeText(raw),
        words: tokenizeField(raw),
    }));
    const variantEntries = (recipe.variants || []).map((variant) => ({
        variant,
        words: tokenizeField(`${variant.name} ${variant.protein} ${variant.tag || ''}`),
    }));
    const originNorm = normalizeText(recipe.origin);
    const originWords = [...tokenizeField(recipe.origin), ...tokenizeField(recipe.region)];
    const ingredientEntries = (recipe.ingredients || []).map((ing) => ({
        raw: ing.name,
        words: tokenizeField(ing.name),
    }));
    const tagWords = (recipe.tags || []).flatMap((tag) => tokenizeField(tag));

    // Allow fuzzy matching on tokens of length >= 3
    const allowFuzzy = true;

    let titleHits = 0;
    let titleExactOrPrefix = 0;
    let titleFuzzyHits = 0;
    let aliasHits = 0;
    let bestAliasRaw: string | undefined;
    let originHits = 0;
    let ingredientHits = 0;
    let bestIngredientRaw: string | undefined;
    let totalMatchedTokens = 0;
    let usedAnyFuzzy = false;

    // Track per-variant hits (combining title + variant words, e.g. "cari poisson" -> "cari" in title + "poisson" in variant!)
    const variantScores = variantEntries.map((entry) => {
        let ownHits = 0;
        let extraHitsBeyondTitle = 0;
        let combinedHits = 0;
        let fuzzyCount = 0;
        const combinedWords = [...titleWords, ...entry.words];
        for (const qt of queryTokens) {
            const mTitleTok = bestTokenMatchInWords(qt, titleWords, allowFuzzy);
            const mOwn = bestTokenMatchInWords(qt, entry.words, allowFuzzy);
            const mCombined = bestTokenMatchInWords(qt, combinedWords, allowFuzzy);
            if (mOwn !== 'none') {
                ownHits++;
                if (mTitleTok === 'none') {
                    extraHitsBeyondTitle++;
                }
            }
            if (mCombined !== 'none') {
                combinedHits++;
                if (mCombined === 'fuzzy') fuzzyCount++;
            }
        }
        return { variant: entry.variant, ownHits, extraHitsBeyondTitle, combinedHits, fuzzyCount };
    });

    const bestVariant = variantScores
        .filter((v) => v.ownHits > 0 && v.extraHitsBeyondTitle > 0 && v.combinedHits === queryTokens.length)
        .sort((a, b) => b.extraHitsBeyondTitle - a.extraHitsBeyondTitle || b.ownHits - a.ownHits || a.fuzzyCount - b.fuzzyCount)[0];

    for (const qt of queryTokens) {
        const mTitle = bestTokenMatchInWords(qt, titleWords, allowFuzzy);

        let mAlias: TokenMatchKind = 'none';
        let aliasCandidate: string | undefined;
        for (const ap of aliasPairs) {
            const res = bestTokenMatchInWords(qt, ap.words, allowFuzzy);
            if (res !== 'none') {
                if (res === 'exact' || mAlias === 'none' || (res === 'prefix' && mAlias === 'fuzzy')) {
                    mAlias = res;
                    aliasCandidate = ap.raw;
                }
            }
        }

        const mOrigin = bestTokenMatchInWords(qt, originWords, allowFuzzy);

        let mIng: TokenMatchKind = 'none';
        let ingCandidate: string | undefined;
        for (const ie of ingredientEntries) {
            const res = bestTokenMatchInWords(qt, ie.words, allowFuzzy);
            if (res !== 'none') {
                if (res === 'exact' || mIng === 'none' || (res === 'prefix' && mIng === 'fuzzy')) {
                    mIng = res;
                    ingCandidate = ie.raw;
                }
            }
        }

        const mTag = bestTokenMatchInWords(qt, tagWords, false);
        const variantMatchKinds = variantEntries.map((ve) =>
            bestTokenMatchInWords(qt, ve.words, allowFuzzy)
        );
        const mAnyVariant = variantMatchKinds.some((k) => k !== 'none');
        const mVariantNonFuzzy = variantMatchKinds.some((k) => k !== 'none' && k !== 'fuzzy');

        if (mTitle !== 'none') {
            titleHits++;
            if (mTitle === 'exact' || mTitle === 'prefix' || mTitle === 'synonym') {
                titleExactOrPrefix++;
            } else {
                titleFuzzyHits++;
            }
        }
        if (mAlias !== 'none') {
            aliasHits++;
            if (!bestAliasRaw && aliasCandidate) bestAliasRaw = aliasCandidate;
        }
        if (mOrigin !== 'none') originHits++;
        if (mIng !== 'none') {
            ingredientHits++;
            if (!bestIngredientRaw && ingCandidate) bestIngredientRaw = ingCandidate;
        }

        const matchedAnywhere =
            mTitle !== 'none' ||
            mAlias !== 'none' ||
            mOrigin !== 'none' ||
            mIng !== 'none' ||
            mTag !== 'none' ||
            mAnyVariant;

        if (matchedAnywhere) {
            totalMatchedTokens++;
            const nonFuzzyMatch =
                (mTitle !== 'none' && mTitle !== 'fuzzy') ||
                (mAlias !== 'none' && mAlias !== 'fuzzy') ||
                (mOrigin !== 'none' && mOrigin !== 'fuzzy') ||
                (mIng !== 'none' && mIng !== 'fuzzy') ||
                mTag !== 'none' ||
                mVariantNonFuzzy;
            if (!nonFuzzyMatch) {
                usedAnyFuzzy = true;
            }
        }
    }

    // Every meaningful query token must be accounted for across structured recipe fields
    // (For 3+ token queries, allow at most 1 extra descriptive word if the remaining tokens match title/variant)
    const minRequired = queryTokens.length >= 3 ? queryTokens.length - 1 : queryTokens.length;
    if (totalMatchedTokens < minRequired) {
        return null;
    }
    if (totalMatchedTokens < queryTokens.length && titleHits === 0 && !bestVariant && aliasHits === 0) {
        return null;
    }

    // Compute clean hierarchical score & category
    let score = 0;
    let category: SearchMatchCategory = 'ingredient';

    const fullTitleExact = titleNorm === normalizedQuery;
    const fullTitleStartsWith = titleNorm.startsWith(normalizedQuery);
    const fullTitleIncludes = normalizedQuery.length >= 3 && titleNorm.includes(normalizedQuery);
    const fullAliasExact = aliasPairs.some((a) => a.norm === normalizedQuery);
    const fullAliasStartsWith = aliasPairs.some((a) => a.norm.startsWith(normalizedQuery));

    if (fullTitleExact || fullAliasExact) {
        score = 220;
        category = 'title';
    } else if (fullTitleStartsWith || fullAliasStartsWith) {
        score = 190;
        category = 'title';
    } else if (fullTitleIncludes) {
        score = 175;
        category = 'title';
    } else if (titleHits === queryTokens.length) {
        score = titleFuzzyHits === 0 ? 165 : 120 - titleFuzzyHits * 15;
        category = titleFuzzyHits > 0 && titleExactOrPrefix === 0 ? 'fuzzy' : 'title';
    } else if (aliasHits === queryTokens.length) {
        score = usedAnyFuzzy ? 115 : 155;
        category = usedAnyFuzzy ? 'fuzzy' : 'title';
    } else if (bestVariant) {
        score = bestVariant.fuzzyCount === 0 ? 145 : 112;
        category = 'variant';
    } else if (titleHits > 0 || aliasHits > 0) {
        // Partial title/alias + remaining words in origin/ingredients (e.g. "poulet senegal" or "riz coco")
        score = 125 + titleHits * 10 + originHits * 8 + ingredientHits * 5 - titleFuzzyHits * 15;
        category = usedAnyFuzzy && titleExactOrPrefix === 0 ? 'fuzzy' : 'title';
    } else if (originHits === queryTokens.length || (originHits > 0 && originNorm.includes(normalizedQuery))) {
        score = usedAnyFuzzy ? 70 : 95;
        category = usedAnyFuzzy ? 'fuzzy' : 'origin';
    } else if (ingredientHits > 0) {
        // Boost if ingredient is among the first 3 primary ingredients
        const primaryIngBoost = ingredientEntries
            .slice(0, 3)
            .some((ie) => queryTokens.some((qt) => bestTokenMatchInWords(qt, ie.words, false) !== 'none'))
            ? 15
            : 0;
        score = (usedAnyFuzzy ? 45 : 65) + primaryIngBoost + originHits * 10;
        category = usedAnyFuzzy ? 'fuzzy' : 'ingredient';
    } else {
        score = 35;
        category = usedAnyFuzzy ? 'fuzzy' : 'ingredient';
    }

    // Small bonus when 100% of query tokens matched vs partial on 3+ token queries
    if (totalMatchedTokens === queryTokens.length) {
        score += 10;
    }

    return {
        recipe,
        score,
        category,
        isFuzzy: usedAnyFuzzy,
        matchedVariant: category === 'variant' ? bestVariant?.variant : undefined,
        matchedIngredient: category === 'ingredient' ? bestIngredientRaw : undefined,
        matchedAlias: aliasHits > 0 && titleHits === 0 ? bestAliasRaw : undefined,
    };
}

/**
 * Computes a "Did you mean?" suggestion when the user has a typo or phonetic spelling.
 */
function findDidYouMean(candidates: Recipe[], query: string): string | null {
    const normQuery = normalizeText(query);
    if (normQuery.length < 3) return null;
    const queryTokens = tokenizeQuery(query);
    if (queryTokens.length === 0) return null;

    let bestLabel: string | null = null;
    let bestScore = Infinity;

    for (const recipe of candidates) {
        const termsToCheck: { raw: string; priorityBonus: number }[] = [
            { raw: recipe.title, priorityBonus: -0.04 },
            ...(recipe.variants || []).map((v) => ({ raw: v.name, priorityBonus: -0.02 })),
            ...(recipe.aliases || []).map((a) => ({ raw: a, priorityBonus: 0 })),
        ];

        for (const { raw: rawTerm, priorityBonus } of termsToCheck) {
            const normTerm = normalizeText(rawTerm);
            if (!normTerm || normTerm === normQuery) continue;

            // Compare full string against full term (trimmed of parenthetical notes)
            const cleanTerm = rawTerm.replace(/\s*\([^)]*\)\s*/g, '').trim();
            const normClean = normalizeText(cleanTerm);
            if (!normClean || normClean === normQuery) continue;

            const maxAllowed = normQuery.length <= 5 ? 2 : Math.min(3, Math.floor(normQuery.length * 0.35));
            const fullDist = damerauLevenshtein(normQuery, normClean, maxAllowed);
            if (fullDist <= maxAllowed && fullDist > 0) {
                const normalizedDist = fullDist / Math.max(normQuery.length, normClean.length) + priorityBonus;
                if (normalizedDist < bestScore) {
                    bestScore = normalizedDist;
                    bestLabel = cleanTerm;
                }
            }

            // Also compare token-by-token (e.g. "cary puolet" -> "Cari Poulet")
            const termWords = tokenizeField(cleanTerm).filter((w) => !SEARCH_STOP_WORDS.has(w));
            if (termWords.length === queryTokens.length && queryTokens.length >= 1) {
                let totalDist = 0;
                let allClose = true;
                for (let i = 0; i < queryTokens.length; i++) {
                    const qt = queryTokens[i];
                    const tw = termWords[i];
                    const synMatch = CULINARY_SYNONYMS[qt]?.includes(tw);
                    const d = synMatch ? 0.5 : damerauLevenshtein(qt, tw, 2);
                    if (d > (qt.length <= 4 ? 1 : 2)) {
                        allClose = false;
                        break;
                    }
                    totalDist += d;
                }
                if (allClose && totalDist > 0) {
                    const ratio = totalDist / normClean.length + priorityBonus;
                    if (ratio < bestScore) {
                        bestScore = ratio;
                        bestLabel = cleanTerm;
                    }
                }
            } else if (queryTokens.length === 1 && termWords.length >= 1) {
                // Single misspelled word matching one key word in a multi-word title (e.g. "yasa" -> "Poulet Yassa", "moqueka" -> "Moqueca Baiana")
                const qt = queryTokens[0];
                const maxD = qt.length <= 5 ? 1 : 2;
                for (const tw of termWords) {
                    if (tw.length < 3 || tw === qt) continue;
                    const synMatch = CULINARY_SYNONYMS[qt]?.includes(tw);
                    const d = synMatch ? 0.5 : damerauLevenshtein(qt, tw, maxD);
                    if (d <= maxD && d > 0) {
                        const ratio = d / Math.max(qt.length, tw.length) + 0.04 + priorityBonus;
                        if (ratio < bestScore) {
                            bestScore = ratio;
                            bestLabel = cleanTerm;
                        }
                    }
                }
            }
        }
    }

    return bestScore <= 0.42 ? bestLabel : null;
}

/**
 * Legacy compatibility helper: returns true if a recipe matches the search query.
 */
export function matchesQuery(recipe: Recipe, query: string): boolean {
    if (!query || query.trim() === '') return true;
    const norm = normalizeText(query);
    const tokens = tokenizeQuery(query);
    return evaluateRecipe(recipe, tokens, norm) !== null;
}

/**
 * Legacy compatibility helper: returns numeric relevance score.
 */
export function scoreRecipeMatch(recipe: Recipe, query: string): number {
    const norm = normalizeText(query);
    if (!norm) return 0;
    const tokens = tokenizeQuery(query);
    return evaluateRecipe(recipe, tokens, norm)?.score ?? 0;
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
        .split(/\s+/)
        .filter((t) => t.length >= 3 && !GENERIC_ORIGIN_TOKENS.has(t));
}

function extractKeyIngredientTokens(recipe: Recipe): Set<string> {
    const tokens = new Set<string>();
    for (const ing of recipe.ingredients || []) {
        const parts = normalizeText(ing.name).split(/\s+/);
        for (const p of parts) {
            if (p.length >= 4 && !GENERIC_INGREDIENT_TOKENS.has(p)) {
                tokens.add(p);
            }
        }
    }
    return tokens;
}

/**
 * Unified, structured & typo-tolerant recipe search engine used across
 * HomePage live search and SearchPage advanced search.
 */
export function searchRecipes(
    candidates: Recipe[],
    query: string,
    relatedLimit = 6
): StructuredSearchResult {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) {
        return {
            primaryMatches: candidates.map((recipe) => ({
                recipe,
                score: 0,
                category: 'title' as const,
                isFuzzy: false,
            })),
            secondaryMatches: [],
            directMatches: candidates,
            relatedRecipes: [],
            didYouMean: null,
            usedFuzzyFallback: false,
        };
    }

    const queryTokens = tokenizeQuery(query);
    const allEvaluated = candidates
        .map((recipe) => evaluateRecipe(recipe, queryTokens, normalizedQuery))
        .filter((item): item is EvaluatedRecipe => item !== null)
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.recipe.title.localeCompare(b.recipe.title);
        });

    // Precision shield: if we already have clean non-fuzzy matches, suppress noisy fuzzy false-positives
    // (e.g. searching "cari poulet" shouldn't pull in "cabri" recipes as fuzzy matches!).
    const hasExactNonFuzzyMatch = allEvaluated.some((m) => !m.isFuzzy);
    const evaluated = hasExactNonFuzzyMatch
        ? allEvaluated.filter((m) => !m.isFuzzy)
        : allEvaluated;

    // For single generic protein queries (e.g. "poulet", "poisson", "boeuf"), keep direct title/alias
    // dishes in Primary and place optional-variant dishes neatly in Secondary.
    // For multi-word queries (e.g. "cari poisson", "yassa poisson", "mafe boeuf"), variants stay in Primary!
    const isMultiWordQuery = queryTokens.length >= 2;
    const primaryMatches = evaluated.filter(
        (m) =>
            m.category === 'title' ||
            m.category === 'fuzzy' ||
            (m.category === 'variant' && isMultiWordQuery)
    );
    const secondaryMatches = evaluated.filter(
        (m) =>
            m.category === 'origin' ||
            m.category === 'ingredient' ||
            (m.category === 'variant' && !isMultiWordQuery)
    );

    const orderedMatches = [...primaryMatches, ...secondaryMatches];
    const directMatches = orderedMatches.map((m) => m.recipe);

    const usedFuzzyFallback = orderedMatches.length > 0 && !hasExactNonFuzzyMatch;

    // Suggest a spelling correction if 0 exact non-fuzzy results were found
    const didYouMean = !hasExactNonFuzzyMatch ? findDidYouMean(candidates, query) : null;

    if (directMatches.length === 0 || normalizedQuery.length < 2) {
        return {
            primaryMatches,
            secondaryMatches,
            directMatches,
            relatedRecipes: [],
            didYouMean,
            usedFuzzyFallback,
        };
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

    const relatedRecipes = candidates
        .filter((r) => !directIds.has(r.id))
        .map((recipe) => {
            let sim = 0;

            if (
                explicitRelatedIds.has(recipe.id) ||
                (recipe.relatedRecipes || []).some((id) => anchorIds.has(id))
            ) {
                sim += 20;
            }

            const originOverlap = extractOriginTokens(recipe.origin).filter((t) => anchorOrigins.has(t)).length;
            sim += Math.min(originOverlap * 4, 8);

            if (anchorRegions.has(recipe.region)) {
                sim += 2;
            }

            const tagOverlap = (recipe.tags || []).filter((t) => anchorTags.has(t)).length;
            sim += Math.min(tagOverlap * 2.5, 7.5);

            const ingTokens = extractKeyIngredientTokens(recipe);
            let ingOverlap = 0;
            ingTokens.forEach((t) => {
                if (anchorIngredients.has(t)) ingOverlap++;
            });
            sim += Math.min(ingOverlap * 1.5, 7.5);

            return { recipe, sim };
        })
        .filter((item) => item.sim >= 5)
        .sort((a, b) => b.sim - a.sim)
        .slice(0, relatedLimit)
        .map((item) => item.recipe);

    return {
        primaryMatches,
        secondaryMatches,
        directMatches,
        relatedRecipes,
        didYouMean,
        usedFuzzyFallback,
    };
}

/**
 * Legacy wrapper preserved for any caller expecting `{ directMatches, relatedRecipes }`.
 */
export function rankSearchResults(
    candidates: Recipe[],
    query: string,
    relatedLimit = 6
): { directMatches: Recipe[]; relatedRecipes: Recipe[] } {
    const res = searchRecipes(candidates, query, relatedLimit);
    return {
        directMatches: res.directMatches,
        relatedRecipes: res.relatedRecipes,
    };
}
