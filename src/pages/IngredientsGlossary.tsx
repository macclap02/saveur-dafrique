import { useState } from 'react';
import { Search, MapPin, UtensilsCrossed, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalizedIngredients, useLocalizedRecipes } from '../lib/localizedData';

export function IngredientsGlossary() {
    const { t } = useTranslation();
    const localizedIngredients = useLocalizedIngredients();
    const localizedRecipes = useLocalizedRecipes();
    const [searchQuery, setSearchQuery] = useState('');

    // Filter ingredients based on search query
    const filteredIngredients = localizedIngredients.filter(ingredient => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return true;
        const label = ingredient.displayName || ingredient.name;
        return (
            label.toLowerCase().includes(query) ||
            ingredient.name.toLowerCase().includes(query) ||
            ingredient.description.toLowerCase().includes(query) ||
            ingredient.alternativeNames?.some(alt => alt.toLowerCase().includes(query)) ||
            ingredient.commonIn?.some(c => c.toLowerCase().includes(query))
        );
    });

    // Helper to find recipes that use this ingredient (matching on both displayed and base name)
    const getRecipesForIngredient = (ingredientName: string, displayName?: string) => {
        const lowerName = ingredientName.toLowerCase().trim();
        const lowerDisplay = (displayName || ingredientName).toLowerCase().trim();
        return localizedRecipes.filter(r =>
            r.ingredients.some(ing => {
                const ingLower = ing.name.toLowerCase();
                return (
                    ingLower.includes(lowerName) ||
                    lowerName.includes(ingLower) ||
                    ingLower.includes(lowerDisplay) ||
                    lowerDisplay.includes(ingLower)
                );
            })
        ).slice(0, 4);
    };

    // Group ingredients alphabetically by displayed name
    const groupedIngredients = filteredIngredients.reduce((acc, ingredient) => {
        const label = ingredient.displayName || ingredient.name;
        const firstLetter = label[0].toUpperCase();
        if (!acc[firstLetter]) acc[firstLetter] = [];
        acc[firstLetter].push(ingredient);
        return acc;
    }, {} as Record<string, typeof filteredIngredients>);

    const sortedLetters = Object.keys(groupedIngredients).sort();

    return (
        <div className="p-4 max-w-md mx-auto pb-32">
            <header className="mb-6 mt-2">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-serif font-black text-gray-900 mb-1">
                            {t('glossary.title')}
                        </h1>
                        <p className="text-gray-500 text-xs sm:text-sm">{t('glossary.subtitle')}</p>
                    </div>
                </div>
            </header>

            {/* Search Input */}
            <div className="mb-6 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                    type="text"
                    placeholder={t('glossary.placeholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium placeholder:text-gray-400"
                />
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    <span className="text-primary font-bold">{filteredIngredients.length}</span>{' '}
                    {t(filteredIngredients.length <= 1 ? 'glossary.count_one' : 'glossary.count_other')}
                </p>
            </div>

            {/* Ingredients List */}
            {filteredIngredients.length > 0 ? (
                <div className="space-y-6">
                    {sortedLetters.map((letter) => (
                        <div key={letter}>
                            {/* Letter Header */}
                            <div className="sticky top-0 bg-gray-50/95 backdrop-blur-sm py-2 mb-3 border-b-2 border-primary/20 z-10">
                                <h2 className="text-xl font-serif font-black text-primary">{letter}</h2>
                            </div>

                            {/* Ingredients in this letter group */}
                            <div className="space-y-4">
                                {groupedIngredients[letter].map((ingredient) => {
                                    const matchingRecipes = getRecipesForIngredient(ingredient.name, ingredient.displayName);
                                    const label = ingredient.displayName || ingredient.name;
                                    return (
                                        <div
                                            key={ingredient.name}
                                            className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all shadow-2xs"
                                        >
                                            <h3 className="text-lg font-serif font-bold text-gray-900 mb-1.5 flex items-center justify-between">
                                                <span>{label}</span>
                                            </h3>

                                            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
                                                {ingredient.description}
                                            </p>

                                            {ingredient.alternativeNames && ingredient.alternativeNames.length > 0 && (
                                                <div className="mb-3">
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                                                        {t('glossary.also_called')}
                                                    </p>
                                                    <div className="flex flex-wrap gap-1">
                                                        {ingredient.alternativeNames.map((alt) => (
                                                            <span
                                                                key={alt}
                                                                className="px-2 py-0.5 bg-orange-50 text-orange-900 rounded-md text-[11px] font-medium border border-orange-100"
                                                            >
                                                                {alt}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {ingredient.commonIn && ingredient.commonIn.length > 0 && (
                                                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                                                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                                                    <span>
                                                        {t('glossary.origin_label')} <strong className="text-gray-700">{ingredient.commonIn.join(', ')}</strong>
                                                    </span>
                                                </div>
                                            )}

                                            {/* Matching Recipes Discovery */}
                                            {matchingRecipes.length > 0 && (
                                                <div className="pt-3 border-t border-gray-100">
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                        <UtensilsCrossed className="w-3 h-3 text-primary" />
                                                        {t('glossary.cook_in')}
                                                    </p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {matchingRecipes.map(r => (
                                                            <Link
                                                                key={r.id}
                                                                to={`/recipe/${r.id}`}
                                                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 hover:bg-orange-50 hover:border-orange-200 border border-gray-200 rounded-xl text-xs font-semibold text-gray-800 hover:text-primary transition-all active:scale-95"
                                                            >
                                                                <span>{r.title}</span>
                                                                <ArrowRight className="w-2.5 h-2.5 text-primary" />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 shadow-2xs">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">{t('glossary.empty_title')}</h3>
                    <p className="text-gray-500 text-xs mb-4">
                        {t('glossary.empty_sub')}
                    </p>
                    <button
                        onClick={() => setSearchQuery('')}
                        className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:scale-105 transition-all"
                    >
                        {t('glossary.reset_btn')}
                    </button>
                </div>
            )}
        </div>
    );
}
