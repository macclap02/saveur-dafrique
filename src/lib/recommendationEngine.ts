import type { Recipe } from '../types';
import type { User, CookedRecipeRecord, SpiceLevel } from '../context/AuthContext';
import { matchesComposition } from '../utils/recipeClassification';
import i18n from '../i18n';

export interface RecommendationResult {
    recipes: Recipe[];
    reasons: Record<string, string>;
    subtitle: string;
    matchingCount: number;
}

export type RecipeSpiceProfile = 'mild' | 'medium' | 'hot';

const NON_SPICY_PEPPER_PHRASES = [
    'piment végétarien',
    'piment vegetarien',
    'piment doux',
    'piment de la jamaïque',
    'piment de la jamaique',
    'piment antillais doux',
    'sans piment',
    'non piquant',
    'non-piquant',
    'poivron',
    'bell pepper',
    'sweet pepper',
    'allspice',
    'jamaican pepper',
    'pimentão',
    'pimentao',
    'pimenta-da-jamaica',
    'pimenta da jamaica',
    'pimenta-do-reino',
    'pimenta do reino',
    'pimenta preta',
    'pimenta branca',
    'pimenta de cheiro',
    'poivre noir',
    'poivre blanc',
    'poivre vert',
    'poivre de penja',
    'black pepper',
    'white pepper',
];

const FIERY_CORE_KEYWORDS = [
    'scotch bonnet',
    'habanero',
    'piment oiseau',
    'madame jeanette',
    'bonda man jak',
    'piment fort',
    'piment antillais',
    'piment rouge',
    'piment vert',
    'piment frais',
    'piment sec',
    'piment en poudre',
    'piment moulu',
    'piment écrasé',
    'piment ecrase',
    'piment pili',
    'pili-pili',
    'piri-piri',
    'malagueta',
    'dedo-de-moça',
    'dedo de moca',
    'sakay',
    'harissa',
    'berbéré',
    'berbere',
    'yaji',
    'kan-kan',
    'suya',
    'jerk',
    'rocoto',
    'ají amarillo',
    'aji amarillo',
    'jalapeño',
    'jalapeno',
    'cayenne',
    'hot pepper',
    'chili pepper',
    'chilli',
    'shito',
    'chakalaka',
    'rougail',
    'pepe soup',
    'pépé soup',
    'pepper soup',
];

const FIERY_RECIPE_IDS = new Set([
    'suya-chanchanga',
    'jerk-jamaicain',
    'pepe-soup',
    'chakalaka-pap',
    'rougail-morue',
    'rougail-saucisse',
    'misir-wot',
    'frango-zambeziana',
    'ata',
    'efo-riro',
    'ayamashe',
]);

const OPTIONAL_SPICE_MARKERS = [
    'facultatif',
    'optionnel',
    'optional',
    'opcional',
    'au choix',
    'à part',
    'a part',
    'non percé',
    'non perce',
    'entier',
    'whole',
    'to taste',
    'a gosto',
    'selon le goût',
    'selon goût',
];

const WARM_AROMATIC_KEYWORDS = [
    'gingembre',
    'ginger',
    'gengibre',
    'curry',
    'colombo',
    'massalé',
    'massale',
    'ras el hanout',
    'cumin',
    'curcuma',
    'turmeric',
    'paprika',
    'poivre',
    'épices',
    'epices',
    'spices',
];

const PORK_OR_ALCOHOL_KEYWORDS = [
    'porc',
    'lard',
    'saindoux',
    'pisco',
    'rhum',
    'vin blanc',
    'vin rouge',
    'vin doux',
    'bière',
];

const COUNTRY_ORIGIN_MATCHES: Record<string, string[]> = {
    'Bénin': ['bénin', 'benin', 'abomey'],
    'Togo': ['togo', 'lomé', 'bénin / togo'],
    'Sénégal': ['sénégal', 'senegal', 'casamance', 'dakar'],
    "Côte d'Ivoire": ["côte d'ivoire", "cote d'ivoire", 'ivoir'],
    'Cameroun': ['cameroun'],
    'Nigeria': ['nigeria', 'yoruba'],
    'Ghana': ['ghana'],
    'RD Congo': ['congo', 'rdc'],
    'Congo': ['congo'],
    'Mali': ['mali'],
    'Burkina Faso': ['burkina'],
    'Guinée': ['guinée', 'guinee'],
    'Haïti': ['haïti', 'haiti'],
    'Guadeloupe': ['guadeloupe', 'marie-galante', 'antilles'],
    'Martinique': ['martinique', 'antilles'],
    'La Réunion': ['réunion', 'reunion', 'océan indien'],
    'Brésil': ['brésil', 'bresil', 'bahia'],
    'Madagascar': ['madagascar'],
    'Afrique du Sud': ['afrique du sud', 'sud-africain'],
    'Maroc': ['maroc', 'maghreb'],
    'Algérie': ['algérie', 'maghreb'],
    'Tunisie': ['tunisie', 'maghreb'],
};

const REGION_PREF_MAP: Record<string, string[]> = {
    "Afrique de l’Ouest": ['bénin', 'togo', 'sénégal', "côte d'ivoire", 'nigeria', 'ghana', 'mali', 'guinée', 'cap-vert'],
    "Afrique Centrale": ['cameroun', 'congo', 'gabon', 'angola'],
    "Afrique de l’Est": ['kenya', 'tanzanie', 'éthiopie', 'mozambique', 'swahili'],
    "Afrique Australe": ['afrique du sud', 'botswana'],
    "Caraïbes & Antilles": ['caraïbes et antilles', 'haïti', 'guadeloupe', 'martinique', 'jamaïque', 'barbade', 'trinidad', 'belize'],
    "Amérique du Sud & Afro-descendance": ['amérique du sud', 'brésil', 'pérou', 'colombie', 'équateur', 'venezuela'],
};

function stripNonSpicyPeppers(text: string): string {
    let cleaned = text.toLowerCase();
    for (const phrase of NON_SPICY_PEPPER_PHRASES) {
        cleaned = cleaned.split(phrase).join(' ');
    }
    return cleaned;
}

function getRecipeText(recipe: Recipe): string {
    return (
        recipe.title +
        ' ' +
        recipe.origin +
        ' ' +
        recipe.region +
        ' ' +
        (recipe.description || '') +
        ' ' +
        recipe.ingredients.map((i) => i.name).join(' ')
    ).toLowerCase();
}

/**
 * Classifies a recipe's natural heat level:
 * - 'mild': 0 hot chili (safe for users who fear chili)
 * - 'medium': gently spiced or chili strictly optional / whole non-pierced
 * - 'hot': core hot chili dish (Scotch Bonnet, Habanero, Piment Oiseau, Jerk, Suya, etc.)
 */
export function getRecipeSpiceProfile(recipe: Recipe): RecipeSpiceProfile {
    if (FIERY_RECIPE_IDS.has(recipe.id)) return 'hot';

    const titleClean = stripNonSpicyPeppers(recipe.title);
    const hasFieryTitle = FIERY_CORE_KEYWORDS.some((kw) => titleClean.includes(kw));
    if (hasFieryTitle) return 'hot';

    let hasCoreHotIngredient = false;
    let hasOptionalChiliIngredient = false;
    let hasWarmSpice = false;

    for (const ing of recipe.ingredients || []) {
        const raw = `${ing.name} ${ing.quantity || ''}`.toLowerCase();
        const cleaned = stripNonSpicyPeppers(raw);
        const isOptional = OPTIONAL_SPICE_MARKERS.some((m) => cleaned.includes(m));

        const matchesFiery =
            FIERY_CORE_KEYWORDS.some((kw) => cleaned.includes(kw)) ||
            /\b(piment|piments|chili|chilli|pimenta|pimentas|ají|aji)\b/i.test(cleaned);

        if (matchesFiery) {
            if (isOptional) {
                hasOptionalChiliIngredient = true;
            } else {
                hasCoreHotIngredient = true;
            }
        } else if (WARM_AROMATIC_KEYWORDS.some((kw) => cleaned.includes(kw))) {
            hasWarmSpice = true;
        }
    }

    if (hasCoreHotIngredient) return 'hot';
    if (hasOptionalChiliIngredient) return 'medium';

    // Also inspect recipe tags & steps for unmentioned strong chilies
    const stepsClean = stripNonSpicyPeppers((recipe.steps || []).map((s) => s.instruction).join(' '));
    if (
        (recipe.tags || []).some((tag) => ['epice', 'pimente', 'spicy'].includes(tag.toLowerCase())) ||
        FIERY_CORE_KEYWORDS.some((kw) => stepsClean.includes(kw))
    ) {
        return 'hot';
    }

    if (hasWarmSpice) return 'medium';
    return 'mild';
}

export function isSpicyRecipe(recipe: Recipe): boolean {
    return getRecipeSpiceProfile(recipe) === 'hot';
}

export function isVolcanoRecipe(recipe: Recipe): boolean {
    if (FIERY_RECIPE_IDS.has(recipe.id)) return true;
    const ingClean = stripNonSpicyPeppers((recipe.ingredients || []).map((i) => i.name).join(' '));
    return ['scotch bonnet', 'habanero', 'piment oiseau', 'madame jeanette', 'bonda man jak', 'malagueta', 'berbéré', 'berbere', 'harissa', 'sakay', 'rocoto', 'yaji', 'jerk', 'pili-pili', 'piri-piri'].some((kw) => ingClean.includes(kw));
}

export function getRecipesMatchingSpiceLevel(allRecipes: Recipe[], spiceLevel: SpiceLevel): Recipe[] {
    if (spiceLevel === 'mild') {
        return allRecipes.filter((r) => getRecipeSpiceProfile(r) === 'mild');
    }
    if (spiceLevel === 'medium') {
        return allRecipes.filter((r) => getRecipeSpiceProfile(r) !== 'hot');
    }
    if (spiceLevel === 'volcano') {
        return allRecipes.filter((r) => isVolcanoRecipe(r) || getRecipeSpiceProfile(r) === 'hot');
    }
    return allRecipes.filter((r) => getRecipeSpiceProfile(r) === 'hot' || getRecipeSpiceProfile(r) === 'medium');
}

function hasPorkOrAlcohol(recipe: Recipe): boolean {
    const text =
        recipe.title.toLowerCase() +
        ' ' +
        recipe.ingredients.map((i) => i.name.toLowerCase()).join(' ');
    return PORK_OR_ALCOHOL_KEYWORDS.some((kw) => text.includes(kw));
}

/**
 * Generates personalized recipe recommendations using user profile signals
 * (country, spiceLevel from Pimentomètre, diets, favoriteRegion, history).
 * Strictly protects chili-sensitive ('mild') users from spicy dishes.
 */
export function getPersonalizedRecommendations(
    allRecipes: Recipe[],
    user: User | null,
    favorites: string[],
    cooked: CookedRecipeRecord[],
    limit = 10,
    spiceLevelOverride?: SpiceLevel,
    dietsOverride?: string[]
): RecommendationResult {
    const cookedIds = new Set(cooked.map((c) => c.recipeId));
    const favIds = new Set(favorites);
    const favRecipes = allRecipes.filter((r) => favIds.has(r.id));
    const favRelatedIds = new Set(favRecipes.flatMap((r) => r.relatedRecipes || []));

    const activeDietsRaw = dietsOverride ?? user?.preferences?.diets ?? user?.diets ?? [];
    const userDiets = activeDietsRaw.map((d) => d.toLowerCase());
    const spiceLevel: SpiceLevel = spiceLevelOverride || user?.preferences?.spiceLevel || 'medium';
    const userCountry = user?.country || '';
    const favRegion = user?.preferences?.favoriteRegion || '';

    const isVegetarian = userDiets.some((d) => d.includes('végétarien') || d.includes('vegan'));
    const isHalal = userDiets.some((d) => d.includes('halal'));
    const isNoSpice = userDiets.some((d) => d.includes('sans piment')) || spiceLevel === 'mild';
    const isQuickPref = userDiets.some((d) => d.includes('rapide'));
    const isNaturalPref = userDiets.some((d) => d.includes('naturel') || d.includes('cube'));

    const currentHour = new Date().getHours();
    const isSnackOrMorningTime = currentHour < 11 || (currentHour >= 15 && currentHour < 18);

    const countryKeywords = COUNTRY_ORIGIN_MATCHES[userCountry] || (userCountry ? [userCountry.toLowerCase()] : []);
    const regionKeywords = REGION_PREF_MAP[favRegion] || [];

    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const L = {
        fr: {
            defaultReason: 'Découverte du jour',
            veg: '100% Végétarien',
            country: (c: string) => `Terroir ${c}`,
            mild: 'Sans piment • 100% Doux 🟢',
            mildAdaptable: 'Doux & aromatique 🌿',
            medium: 'Parfumé & équilibré 🟡',
            spicy: 'Relevé pour votre palais 🌶️',
            volcano: 'Défi Palais de Feu 🔥🌶️',
            natural: '100% Naturel • Sans Cube 🌿',
            quick: (m: number) => `Prêt en ${m} min ⚡`,
            fav: 'Proche de vos favoris ❤️',
            snack: 'Idéal pour une pause gourmande',
        },
        en: {
            defaultReason: 'Pick of the day',
            veg: '100% Vegetarian',
            country: (c: string) => `${c} Heritage`,
            mild: 'Chili-free • 100% Mild 🟢',
            mildAdaptable: 'Gentle & aromatic 🌿',
            medium: 'Balanced & fragrant 🟡',
            spicy: 'Bold for your palate 🌶️',
            volcano: 'Fire Palate Challenge 🔥🌶️',
            natural: '100% Natural • Cube-Free 🌿',
            quick: (m: number) => `Ready in ${m} min ⚡`,
            fav: 'Similar to your favorites ❤️',
            snack: 'Great for a tasty break',
        },
        pt: {
            defaultReason: 'Descoberta do dia',
            veg: '100% Vegetariano',
            country: (c: string) => `Raízes de ${c}`,
            mild: 'Sem pimenta • 100% Suave 🟢',
            mildAdaptable: 'Suave & aromático 🌿',
            medium: 'Aromático & equilibrado 🟡',
            spicy: 'Picante para seu paladar 🌶️',
            volcano: 'Desafio Paladar de Fogo 🔥🌶️',
            natural: '100% Natural • Sem Caldos 🌿',
            quick: (m: number) => `Pronto em ${m} min ⚡`,
            fav: 'Perto dos seus favoritos ❤️',
            snack: 'Ideal para uma pausa saborosa',
        },
    }[lang as 'fr' | 'en' | 'pt'] || {
        defaultReason: 'Découverte du jour',
        veg: '100% Végétarien',
        country: (c: string) => `Terroir ${c}`,
        mild: 'Sans piment • 100% Doux 🟢',
        mildAdaptable: 'Doux & aromatique 🌿',
        medium: 'Parfumé & équilibré 🟡',
        spicy: 'Relevé pour votre palais 🌶️',
        volcano: 'Défi Palais de Feu 🔥🌶️',
        natural: '100% Naturel • Sans Cube 🌿',
        quick: (m: number) => `Prêt en ${m} min ⚡`,
        fav: 'Proche de vos favoris ❤️',
        snack: 'Idéal pour une pause gourmande',
    };

    // Strict pre-filter for chili-sensitive ('mild') users: NEVER serve hot chili recipes
    const candidatePool = isNoSpice
        ? allRecipes.filter((r) => getRecipeSpiceProfile(r) !== 'hot')
        : allRecipes;

    const matchingCount = getRecipesMatchingSpiceLevel(allRecipes, spiceLevel).length;

    const scored = candidatePool.map((recipe) => {
        let score = 0;
        let reason = L.defaultReason;
        let bestReasonPriority = 0;

        const setReason = (text: string, priority: number) => {
            if (priority > bestReasonPriority) {
                reason = text;
                bestReasonPriority = priority;
            }
        };

        // Strict dietary compatibility
        if (isVegetarian && !matchesComposition(recipe, 'vegetarien') && !recipe.tags?.includes('sucre')) {
            score -= 100;
        } else if (isVegetarian && matchesComposition(recipe, 'vegetarien')) {
            score += 25;
            setReason(L.veg, 3);
        }

        if (isHalal && hasPorkOrAlcohol(recipe)) {
            score -= 120;
        }

        // Country affinity
        const originLower = recipe.origin.toLowerCase();
        const regionLower = recipe.region.toLowerCase();
        if (countryKeywords.length > 0 && countryKeywords.some((kw) => originLower.includes(kw))) {
            score += 28;
            setReason(L.country(userCountry), 4);
        }

        // Favorite region preference
        if (
            regionKeywords.length > 0 &&
            regionKeywords.some((kw) => originLower.includes(kw) || regionLower.includes(kw))
        ) {
            score += 16;
            setReason(favRegion, 2);
        }

        // Spice level alignment (Pimentomètre — primary driver!)
        const spiceProfile = getRecipeSpiceProfile(recipe);
        const volcano = isVolcanoRecipe(recipe);

        if (isNoSpice) {
            if (spiceProfile === 'mild') {
                score += 55;
                setReason(L.mild, 6);
            } else {
                // Gently aromatic or optional chili only
                score += 12;
                setReason(L.mildAdaptable, 3);
            }
        } else if (spiceLevel === 'medium') {
            if (spiceProfile === 'medium') {
                score += 34;
                setReason(L.medium, 5);
            } else if (spiceProfile === 'mild') {
                score += 18;
                setReason(L.mildAdaptable, 2);
            } else {
                score -= 22;
            }
        } else if (spiceLevel === 'hot') {
            if (spiceProfile === 'hot') {
                score += 38;
                setReason(L.spicy, 6);
            } else if (spiceProfile === 'medium') {
                score += 14;
                setReason(L.medium, 2);
            } else {
                score -= 10;
            }
        } else if (spiceLevel === 'volcano') {
            if (volcano) {
                score += 60;
                setReason(L.volcano, 6);
            } else if (spiceProfile === 'hot') {
                score += 38;
                setReason(L.spicy, 5);
            } else {
                score -= 25;
            }
        }

        // Natural anti-cube alignment
        if (isNaturalPref) {
            const txt = getRecipeText(recipe);
            if (recipe.id.startsWith('base-naturel') || txt.includes('afintin') || txt.includes('soumbala') || txt.includes('lanhouin')) {
                score += 24;
                setReason(L.natural, 4);
            }
        }

        // Quick duration preference
        const totalTime = recipe.prepTime + recipe.cookTime;
        if (isQuickPref && totalTime <= 35) {
            score += 20;
            setReason(L.quick(totalTime), 3);
        }

        // History: boost cousin recipes of favorites, gently lower already cooked
        if (favRelatedIds.has(recipe.id) && !favIds.has(recipe.id)) {
            score += 22;
            setReason(L.fav, 3);
        }

        if (cookedIds.has(recipe.id)) {
            score -= 15; // Encourage discovering new dishes
        }

        // Contextual time-of-day nudge for drinks/snacks
        if (isSnackOrMorningTime && (recipe.tags?.includes('sucre') || totalTime <= 25)) {
            score += 8;
            setReason(L.snack, 1);
        }

        // Encourage savory main dishes slightly over pure condiments/sweet snacks when mild so users get full meal ideas too
        if (isNoSpice && !recipe.id.startsWith('base-naturel') && !recipe.tags?.includes('sucre')) {
            score += 10;
        }

        // Highlight recent diaspora & Benin/Togo additions slightly when scores tie
        if (['man-tindjan', 'fetri-fevi', 'akpan', 'pastels-poisson', 'moqueca-baiana', 'griot', 'vatapa'].includes(recipe.id)) {
            score += 5;
        }

        return { recipe, score, reason };
    });

    // Sort descending by score; deterministic subtle tie-breaker by daily seed so feed feels fresh daily
    const daySeed = new Date().getDate();
    scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const hashA = (a.recipe.id.charCodeAt(0) + daySeed) % 13;
        const hashB = (b.recipe.id.charCodeAt(0) + daySeed) % 13;
        return hashB - hashA;
    });

    const selected = scored.slice(0, limit);
    const reasons: Record<string, string> = {};
    for (const item of selected) {
        reasons[item.recipe.id] = item.reason;
    }

    // Dynamic subtitle reflecting active Pimentomètre + profile signals
    const spiceSubtitleMap: Record<SpiceLevel, string> = {
        mild: i18n.t('pimentometre.subtitle_mild', { count: matchingCount }),
        medium: i18n.t('pimentometre.subtitle_medium'),
        hot: i18n.t('pimentometre.subtitle_hot'),
        volcano: i18n.t('pimentometre.subtitle_volcano'),
    };

    let subtitle = spiceSubtitleMap[spiceLevel] || i18n.t('home.recommended_default_sub');
    if (user) {
        const parts: string[] = [];
        if (user.country) parts.push(user.country);
        parts.push(
            spiceLevel === 'mild'
                ? `${i18n.t('profile.spice.mild')} 🟢`
                : spiceLevel === 'medium'
                ? `${i18n.t('profile.spice.medium')} 🟡`
                : spiceLevel === 'hot'
                ? `${i18n.t('profile.spice.hot')} 🌶️`
                : `${i18n.t('profile.spice.volcano')} 🔥`
        );
        if (activeDietsRaw.length > 0) {
            const firstDiet = activeDietsRaw[0];
            parts.push(i18n.t(`diets.${firstDiet}`, firstDiet));
        }
        if (parts.length > 0) {
            subtitle = i18n.t('home.recommended_for_user', {
                name: user.firstName || user.name,
                signals: parts.slice(0, 3).join(' • '),
            });
        }
    }

    return {
        recipes: selected.map((s) => s.recipe),
        reasons,
        subtitle,
        matchingCount,
    };
}
