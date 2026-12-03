import type { Recipe } from '../types';
import type { User, CookedRecipeRecord } from '../context/AuthContext';
import { matchesComposition } from '../utils/recipeClassification';
import i18n from '../i18n';

export interface RecommendationResult {
    recipes: Recipe[];
    reasons: Record<string, string>;
    subtitle: string;
}

const SPICY_KEYWORDS = [
    'scotch bonnet',
    'habanero',
    'piment oiseau',
    'madame jeanette',
    'bonda man jak',
    'piment fort',
    'malagueta',
    'piment rouge',
    'kan-kan',
    'suya',
    'jerk',
    'rocoto',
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
    "Côte d'Ivoire": ["côte d'ivoire", 'cote d\'ivoire', 'ivoir'],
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

function isSpicyRecipe(recipe: Recipe): boolean {
    const text = getRecipeText(recipe);
    return SPICY_KEYWORDS.some((kw) => text.includes(kw));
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
 * (country, age, spiceLevel, diets, favoriteRegion, history) without heavy ML dependencies.
 */
export function getPersonalizedRecommendations(
    allRecipes: Recipe[],
    user: User | null,
    favorites: string[],
    cooked: CookedRecipeRecord[],
    limit = 10
): RecommendationResult {
    const cookedIds = new Set(cooked.map((c) => c.recipeId));
    const favIds = new Set(favorites);
    const favRecipes = allRecipes.filter((r) => favIds.has(r.id));
    const favRelatedIds = new Set(favRecipes.flatMap((r) => r.relatedRecipes || []));

    const userDiets = (user?.preferences?.diets || user?.diets || []).map((d) => d.toLowerCase());
    const spiceLevel = user?.preferences?.spiceLevel || 'hot';
    const userCountry = user?.country || '';
    const favRegion = user?.preferences?.favoriteRegion || '';

    const isVegetarian = userDiets.some((d) => d.includes('végétarien') || d.includes('vegan'));
    const isHalal = userDiets.some((d) => d.includes('halal'));
    const isNoSpice = userDiets.some((d) => d.includes('sans piment'));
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
            mild: 'Doux & parfumé',
            spicy: 'Relevé pour votre palais 🌶️',
            natural: '100% Naturel • Sans Cube 🌿',
            quick: (m: number) => `Prêt en ${m} min ⚡`,
            fav: 'Proche de vos favoris ❤️',
            snack: 'Idéal pour une pause gourmande',
        },
        en: {
            defaultReason: 'Pick of the day',
            veg: '100% Vegetarian',
            country: (c: string) => `${c} Heritage`,
            mild: 'Mild & aromatic',
            spicy: 'Bold for your palate 🌶️',
            natural: '100% Natural • Cube-Free 🌿',
            quick: (m: number) => `Ready in ${m} min ⚡`,
            fav: 'Similar to your favorites ❤️',
            snack: 'Great for a tasty break',
        },
        pt: {
            defaultReason: 'Descoberta do dia',
            veg: '100% Vegetariano',
            country: (c: string) => `Raízes de ${c}`,
            mild: 'Suave & aromático',
            spicy: 'Picante para seu paladar 🌶️',
            natural: '100% Natural • Sem Caldos 🌿',
            quick: (m: number) => `Pronto em ${m} min ⚡`,
            fav: 'Perto dos seus favoritos ❤️',
            snack: 'Ideal para uma pausa saborosa',
        },
    }[lang as 'fr' | 'en' | 'pt'] || {
        defaultReason: 'Découverte du jour',
        veg: '100% Végétarien',
        country: (c: string) => `Terroir ${c}`,
        mild: 'Doux & parfumé',
        spicy: 'Relevé pour votre palais 🌶️',
        natural: '100% Naturel • Sans Cube 🌿',
        quick: (m: number) => `Prêt en ${m} min ⚡`,
        fav: 'Proche de vos favoris ❤️',
        snack: 'Idéal pour une pause gourmande',
    };

    const scored = allRecipes.map((recipe) => {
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
            score += 32;
            setReason(L.country(userCountry), 5);
        }

        // Favorite region preference
        if (
            regionKeywords.length > 0 &&
            regionKeywords.some((kw) => originLower.includes(kw) || regionLower.includes(kw))
        ) {
            score += 18;
            setReason(favRegion, 2);
        }

        // Spice level alignment (Pimentomètre)
        const spicy = isSpicyRecipe(recipe);
        if (isNoSpice || spiceLevel === 'mild') {
            if (spicy) {
                score -= 22;
            } else {
                score += 14;
                setReason(L.mild, 2);
            }
        } else if (spiceLevel === 'volcano' || spiceLevel === 'hot') {
            if (spicy) {
                score += 16;
                setReason(L.spicy, 3);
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
            score += 26;
            setReason(L.fav, 4);
        }

        if (cookedIds.has(recipe.id)) {
            score -= 15; // Encourage discovering new dishes
        }

        // Contextual time-of-day nudge for drinks/snacks
        if (isSnackOrMorningTime && (recipe.tags?.includes('sucre') || totalTime <= 25)) {
            score += 8;
            setReason(L.snack, 1);
        }

        // Highlight recent diaspora & Benin/Togo additions slightly when scores tie
        if (['man-tindjan', 'fetri-fevi', 'akpan', 'pastels-poisson', 'moqueca-baiana', 'griot', 'vatapa'].includes(recipe.id)) {
            score += 6;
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

    // Dynamic subtitle reflecting active personalization signals
    let subtitle = i18n.t('home.recommended_default_sub');
    if (user) {
        const parts: string[] = [];
        if (user.country) parts.push(user.country);
        if (user.preferences?.spiceLevel === 'mild') parts.push(i18n.t('profile.spice.mild'));
        if (user.preferences?.spiceLevel === 'hot' || user.preferences?.spiceLevel === 'volcano') parts.push(`${i18n.t('profile.spice.hot')} 🌶️`);
        if (userDiets.length > 0) {
            const firstDiet = user.preferences?.diets?.[0] || user.diets[0];
            parts.push(i18n.t(`diets.${firstDiet}`, firstDiet));
        }
        if (parts.length > 0) {
            subtitle = i18n.t('home.recommended_for_user', {
                name: user.firstName || user.name,
                signals: parts.slice(0, 3).join(' • '),
            });
        }
    } else if (favorites.length > 0 || cooked.length > 0) {
        subtitle = i18n.t('home.recommended_from_history');
    }

    return {
        recipes: selected.map((s) => s.recipe),
        reasons,
        subtitle,
    };
}
