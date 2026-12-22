import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Recipe } from '../types';
import { recipes as baseRecipes } from '../data/recipes';
import { ingredientsGlossary as baseIngredients, type IngredientInfo } from '../data/ingredients';
import { getLocalizedRecipeVariants } from '../data/recipeVariants';

export interface LocalizedRecipePatch {
    id: string;
    title?: string;
    origin?: string;
    ingredients?: { name: string; quantity: string }[];
    utensils?: string[];
    steps?: {
        order: number;
        description: string;
        stepNumber?: number;
        title?: string;
        instruction?: string;
        durationMinutes?: number | null;
        tip?: string | null;
    }[];
    suggestedAccompaniments?: string[];
    practicalTips?: string[];
    intro?: string;
    description?: string;
    aliases?: string[];
}

export interface LocalizedIngredientPatch extends IngredientInfo {
    displayName?: string;
}

const recipeCache: Record<string, Record<string, LocalizedRecipePatch>> = {};
const ingredientCache: Record<string, Record<string, LocalizedIngredientPatch>> = {};

async function loadRecipeLocale(lang: string): Promise<Record<string, LocalizedRecipePatch> | null> {
    if (lang !== 'en' && lang !== 'pt') return null;
    if (recipeCache[lang]) return recipeCache[lang];
    try {
        const mod =
            lang === 'en'
                ? await import('../data/locales/recipes.en.json')
                : await import('../data/locales/recipes.pt.json');
        const map = (mod.default || mod) as Record<string, LocalizedRecipePatch>;
        recipeCache[lang] = map;
        return map;
    } catch (e) {
        console.warn(`Could not load recipe translations for ${lang}`, e);
        return null;
    }
}

async function loadIngredientLocale(lang: string): Promise<Record<string, LocalizedIngredientPatch> | null> {
    if (lang !== 'en' && lang !== 'pt') return null;
    if (ingredientCache[lang]) return ingredientCache[lang];
    try {
        const mod =
            lang === 'en'
                ? await import('../data/locales/ingredients.en.json')
                : await import('../data/locales/ingredients.pt.json');
        const arr = (mod.default || mod) as LocalizedIngredientPatch[];
        const map: Record<string, LocalizedIngredientPatch> = {};
        if (Array.isArray(arr)) {
            for (const item of arr) {
                if (item.name) map[item.name] = item;
            }
        }
        ingredientCache[lang] = map;
        return map;
    } catch (e) {
        console.warn(`Could not load ingredient translations for ${lang}`, e);
        return null;
    }
}

function mergeRecipe(base: Recipe, patch?: LocalizedRecipePatch): Recipe {
    if (!patch) return base;
    return {
        ...base,
        title: patch.title || base.title,
        origin: patch.origin || base.origin,
        ingredients: patch.ingredients && patch.ingredients.length > 0 ? patch.ingredients : base.ingredients,
        utensils: patch.utensils && patch.utensils.length > 0 ? patch.utensils : base.utensils,
        steps:
            patch.steps && patch.steps.length === base.steps.length
                ? base.steps.map((s, idx) => {
                      const ps = patch.steps?.[idx];
                      return {
                          ...s,
                          description: ps?.description || s.description,
                          title: ps?.title ?? s.title,
                          instruction: ps?.instruction ?? s.instruction,
                          durationMinutes: ps?.durationMinutes !== undefined ? ps.durationMinutes : s.durationMinutes,
                          tip: ps?.tip !== undefined ? ps.tip : s.tip,
                      };
                  })
                : base.steps,
        suggestedAccompaniments:
            patch.suggestedAccompaniments && patch.suggestedAccompaniments.length > 0
                ? patch.suggestedAccompaniments
                : base.suggestedAccompaniments,
        practicalTips:
            patch.practicalTips && patch.practicalTips.length > 0 ? patch.practicalTips : base.practicalTips,
        intro: patch.intro || base.intro,
        description: patch.description || base.description,
        aliases: patch.aliases && patch.aliases.length > 0 ? patch.aliases : base.aliases,
    };
}

export function useLocalizedRecipes(): Recipe[] {
    const { i18n } = useTranslation();
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const [localeMap, setLocaleMap] = useState<Record<string, LocalizedRecipePatch> | null>(() =>
        recipeCache[lang] || null
    );

    useEffect(() => {
        let cancelled = false;
        if (lang !== 'en' && lang !== 'pt') {
            setLocaleMap(null);
            return;
        }
        loadRecipeLocale(lang).then((map) => {
            if (!cancelled) setLocaleMap(map);
        });
        return () => {
            cancelled = true;
        };
    }, [lang]);

    return useMemo(() => {
        const effectiveLang = lang === 'en' || lang === 'pt' ? lang : 'fr';
        return baseRecipes.map((r) => {
            const merged = localeMap && effectiveLang !== 'fr' ? mergeRecipe(r, localeMap[r.id]) : r;
            const variants = getLocalizedRecipeVariants(r.id, effectiveLang) || merged.variants;
            return variants ? { ...merged, variants } : merged;
        });
    }, [localeMap, lang]);
}

export function useLocalizedRecipe(id?: string): Recipe | undefined {
    const { i18n } = useTranslation();
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const [localeMap, setLocaleMap] = useState<Record<string, LocalizedRecipePatch> | null>(() =>
        recipeCache[lang] || null
    );

    useEffect(() => {
        let cancelled = false;
        if (lang !== 'en' && lang !== 'pt') {
            setLocaleMap(null);
            return;
        }
        loadRecipeLocale(lang).then((map) => {
            if (!cancelled) setLocaleMap(map);
        });
        return () => {
            cancelled = true;
        };
    }, [lang]);

    return useMemo(() => {
        const base = baseRecipes.find((r) => r.id === id);
        if (!base) return undefined;
        const effectiveLang = lang === 'en' || lang === 'pt' ? lang : 'fr';
        const merged = localeMap && effectiveLang !== 'fr' ? mergeRecipe(base, localeMap[base.id]) : base;
        const variants = getLocalizedRecipeVariants(base.id, effectiveLang) || merged.variants;
        return variants ? { ...merged, variants } : merged;
    }, [id, localeMap, lang]);
}

export function useLocalizedIngredients(): LocalizedIngredientPatch[] {
    const { i18n } = useTranslation();
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const [localeMap, setLocaleMap] = useState<Record<string, LocalizedIngredientPatch> | null>(() =>
        ingredientCache[lang] || null
    );

    useEffect(() => {
        let cancelled = false;
        if (lang !== 'en' && lang !== 'pt') {
            setLocaleMap(null);
            return;
        }
        loadIngredientLocale(lang).then((map) => {
            if (!cancelled) setLocaleMap(map);
        });
        return () => {
            cancelled = true;
        };
    }, [lang]);

    return useMemo(() => {
        if (!localeMap || (lang !== 'en' && lang !== 'pt')) return baseIngredients;
        return baseIngredients.map((item) => {
            const patch = localeMap[item.name];
            if (!patch) return item;
            return {
                ...item,
                ...patch,
                name: item.name, // keep original FR name for recipe matching
                displayName: patch.displayName || item.name,
            };
        });
    }, [localeMap, lang]);
}
