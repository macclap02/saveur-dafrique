import { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RecipeCard } from '../components/ui/RecipeCard';
import {
    Search,
    X,
    SlidersHorizontal,
    RotateCcw,
    ChefHat,
    Globe2,
    Flame,
    Clock,
    Sparkles,
    ChevronDown,
    Wand2,
    Repeat2
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useLocalizedRecipes } from '../lib/localizedData';
import {
    type CompositionFilter,
    type DurationFilter,
    type DifficultyFilter,
    type RankedRecipeMatch,
    matchesComposition,
    matchesDuration,
    matchesDifficulty,
    searchRecipes
} from '../utils/recipeClassification';

export function SearchPage() {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const localizedRecipes = useLocalizedRecipes();
    const searchInputRef = useRef<HTMLInputElement>(null);

    const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
    const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
    const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('all');
    const [selectedComposition, setSelectedComposition] = useState<CompositionFilter>('all');
    const [selectedDuration, setSelectedDuration] = useState<DurationFilter>('all');
    const [isFiltersOpen, setIsFiltersOpen] = useState(() => !(searchParams.get('q') || '').trim());

    const activeFilterCount =
        (selectedRegion ? 1 : 0) +
        (selectedDifficulty !== 'all' ? 1 : 0) +
        (selectedComposition !== 'all' ? 1 : 0) +
        (selectedDuration !== 'all' ? 1 : 0);

    const isTyping = searchQuery.trim().length > 0;
    const hasActiveFilters = isTyping || activeFilterCount > 0;

    useEffect(() => {
        const q = searchParams.get('q');
        if (q) {
            setSearchQuery(q);
            setIsFiltersOpen(false);
        }
    }, [searchParams]);

    const handleSearchChange = (value: string) => {
        const wasEmpty = searchQuery.trim().length === 0;
        const isNowNonEmpty = value.trim().length > 0;
        setSearchQuery(value);

        // Dès qu'on commence à taper, replier les filtres dans le menu déroulant
        if (isNowNonEmpty && isFiltersOpen) {
            setIsFiltersOpen(false);
        } else if (!isNowNonEmpty && !wasEmpty && activeFilterCount === 0) {
            // Si on efface totalement la recherche sans filtre actif, réafficher les filtres
            setIsFiltersOpen(true);
        }
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        if (activeFilterCount === 0) {
            setIsFiltersOpen(true);
        }
        searchInputRef.current?.focus();
    };

    const regions = [
        { id: 'Afrique', label: t('regions.Afrique'), icon: '🌍' },
        { id: 'Amérique du Nord', label: t('regions.Amérique du Nord'), icon: '🌎' },
        { id: 'Amérique du Sud', label: t('regions.Amérique du Sud'), icon: '🌎' },
        { id: 'Caraïbes et Antilles', label: t('regions.Caraïbes et Antilles'), icon: '🏝️' },
        { id: 'Océan Indien', label: t('regions.Océan Indien'), icon: '🌊' }
    ];

    const difficulties: { id: DifficultyFilter; label: string; icon: string }[] = [
        { id: 'all', label: t('search.filter_all', 'Tous'), icon: '✨' },
        { id: 'Facile', label: t('difficulty.Facile'), icon: '🟢' },
        { id: 'Moyen', label: t('difficulty.Moyen'), icon: '🟡' },
        { id: 'Difficile', label: t('difficulty.Difficile'), icon: '🔴' }
    ];

    const compositions: { id: CompositionFilter; label: string; icon: string }[] = [
        { id: 'all', label: t('search.filter_all', 'Tous'), icon: '✨' },
        { id: 'viande', label: t('search.comp_meat', 'Viandes rouges'), icon: '🥩' },
        { id: 'volaille', label: t('search.comp_poultry', 'Volailles'), icon: '🍗' },
        { id: 'poisson', label: t('search.comp_seafood', 'Poissons & Fruits de mer'), icon: '🐟' },
        { id: 'vegetarien', label: t('search.comp_vegetarian', 'Végétarien'), icon: '🥦' },
        { id: 'grillades', label: t('search.comp_bbq', 'Grillades & Barbecue'), icon: '🔥' },
        { id: 'dessert', label: t('search.comp_dessert', 'Douceurs & Desserts'), icon: '🍮' }
    ];

    const durations: { id: DurationFilter; label: string; icon: string }[] = [
        { id: 'all', label: t('search.filter_all', 'Tous'), icon: '✨' },
        { id: 'quick', label: t('search.quick_time', 'Rapide (< 30 min)'), icon: '⚡' },
        { id: 'medium', label: t('search.medium_time', 'Modéré (30–60 min)'), icon: '⏱️' },
        { id: 'slow', label: t('search.slow_time', 'Mijoté (> 1h)'), icon: '🍲' }
    ];

    // Apply facet filters first, then run unified structured & typo-tolerant search
    const {
        primaryMatches,
        secondaryMatches,
        directMatches,
        relatedRecipes,
        didYouMean,
        usedFuzzyFallback,
    } = useMemo(() => {
        const facetFiltered = localizedRecipes.filter((recipe) => {
            const matchesReg = !selectedRegion || recipe.region === selectedRegion;
            const matchesDiff = matchesDifficulty(recipe, selectedDifficulty);
            const matchesComp = matchesComposition(recipe, selectedComposition);
            const matchesDur = matchesDuration(recipe, selectedDuration);

            return matchesReg && matchesDiff && matchesComp && matchesDur;
        });

        return searchRecipes(facetFiltered, searchQuery);
    }, [localizedRecipes, searchQuery, selectedRegion, selectedDifficulty, selectedComposition, selectedDuration]);

    const getMatchReasonBadge = (match: RankedRecipeMatch): string | undefined => {
        if (match.matchedVariant) {
            return t('search.match_variant_badge', { name: match.matchedVariant.name });
        }
        if (match.matchedAlias) {
            return `${t('recipe.also_known')} ${match.matchedAlias}`;
        }
        if (match.category === 'ingredient' && match.matchedIngredient) {
            return t('search.match_ingredient_badge', { ingredient: match.matchedIngredient });
        }
        if (match.category === 'origin') {
            return t('search.match_origin_badge', { origin: match.recipe.origin });
        }
        if (match.isFuzzy) {
            return t('search.match_fuzzy_badge', 'Orthographe proche');
        }
        return undefined;
    };

    const quickSearchTerms = ['Cari Poulet', 'Yassa', 'Mafé', 'Thiéboudienne', 'Ndolé', 'Gombo', 'Manioc', 'Poisson'];

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedRegion(null);
        setSelectedDifficulty('all');
        setSelectedComposition('all');
        setSelectedDuration('all');
        setIsFiltersOpen(true);
    };

    return (
        <div className="p-4 max-w-lg mx-auto pb-32">
            {/* Header (compact when typing so results are immediately visible) */}
            <header className={cn('transition-all duration-200', isTyping ? 'mb-2.5 mt-1' : 'mb-4 mt-2')}>
                <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                        <h1 className={cn(
                            'font-serif font-bold text-gray-900 flex items-center gap-2 transition-all',
                            isTyping ? 'text-lg' : 'text-2xl'
                        )}>
                            <Sparkles className={cn('text-primary shrink-0', isTyping ? 'w-4 h-4' : 'w-5 h-5')} />
                            <span className="truncate">{t('search.title', 'Recherche Avancée')}</span>
                        </h1>
                        {!isTyping && (
                            <p className="text-gray-500 text-xs mt-0.5">
                                {t('search.subtitle', 'Explorez notre patrimoine culinaire selon vos envies')}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                        aria-expanded={isFiltersOpen}
                        className={cn(
                            'px-3 py-2 rounded-2xl border transition-all flex items-center gap-1.5 text-xs font-bold shrink-0',
                            activeFilterCount > 0
                                ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
                                : isFiltersOpen
                                    ? 'bg-orange-50 text-primary border-orange-200'
                                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        )}
                        aria-label={isFiltersOpen ? t('search.filters_dropdown_hide', 'Masquer les filtres') : t('search.filters_dropdown_show', 'Afficher les filtres')}
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>{t('search.filters', 'Filtres')}</span>
                        {activeFilterCount > 0 && (
                            <span className="w-4 h-4 rounded-full bg-white text-primary text-[10px] font-black flex items-center justify-center">
                                {activeFilterCount}
                            </span>
                        )}
                        <ChevronDown
                            className={cn(
                                'w-3.5 h-3.5 transition-transform duration-200',
                                isFiltersOpen && 'rotate-180'
                            )}
                        />
                    </button>
                </div>
            </header>

            {/* Search Input Bar */}
            <div className="mb-3 relative">
                <Search className={cn(
                    'absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors',
                    isTyping ? 'text-primary' : 'text-gray-400'
                )} />
                <input
                    ref={searchInputRef}
                    type="text"
                    placeholder={t('search.placeholder', 'Recette, ingrédient (manioc, arachide...), pays...')}
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-2xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all"
                />
                {searchQuery && (
                    <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        title={t('search.clear_search', 'Effacer')}
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Quick Search Helper Pills when query is empty */}
            {!isTyping && (
                <div className="mb-3 flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 shrink-0 mr-0.5">
                        {t('search.quick_ideas', 'Idées :')}
                    </span>
                    {quickSearchTerms.map((term) => (
                        <button
                            key={term}
                            type="button"
                            onClick={() => handleSearchChange(term)}
                            className="px-2.5 py-1 rounded-xl bg-white border border-gray-200 hover:border-primary/40 hover:bg-orange-50 hover:text-primary text-xs font-semibold text-gray-600 whitespace-nowrap transition-colors shrink-0"
                        >
                            {term}
                        </button>
                    ))}
                </div>
            )}

            {/* Did You Mean / Typo Rescue Banner */}
            {isTyping && (didYouMean || usedFuzzyFallback) && (
                <div className="mb-3 px-3.5 py-2.5 rounded-2xl bg-amber-50/90 border border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-amber-950 min-w-0">
                        <Wand2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="leading-snug">
                            {didYouMean ? (
                                <>
                                    {t('search.did_you_mean', 'Vouliez-vous dire :')}{' '}
                                    <button
                                        type="button"
                                        onClick={() => handleSearchChange(didYouMean)}
                                        className="font-bold text-primary underline hover:text-orange-700"
                                    >
                                        {didYouMean}
                                    </button>
                                    {' ?'}
                                </>
                            ) : (
                                t('search.fuzzy_rescue_hint', 'Résultats trouvés grâce à la correction orthographique automatique.')
                            )}
                        </span>
                    </div>
                </div>
            )}

            {/* Collapsible Filter Panel */}
            <AnimatePresence>
                {isFiltersOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm mb-4 space-y-4">
                            {/* Filter 1: Région du monde */}
                            <div>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    <Globe2 className="w-3.5 h-3.5 text-primary" />
                                    <span>{t('search.regions_title', 'Origine géographique')}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        onClick={() => setSelectedRegion(null)}
                                        className={cn(
                                            'px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1',
                                            selectedRegion === null
                                                ? 'bg-primary text-white shadow-sm'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        )}
                                    >
                                        <span>✨</span>
                                        <span>{t('search.filter_all', 'Toutes')}</span>
                                    </button>
                                    {regions.map((reg) => {
                                        const isSelected = selectedRegion === reg.id;
                                        return (
                                            <button
                                                key={reg.id}
                                                onClick={() => setSelectedRegion(isSelected ? null : reg.id)}
                                                className={cn(
                                                    'px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5',
                                                    isSelected
                                                        ? 'bg-primary text-white shadow-sm'
                                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                )}
                                            >
                                                <span>{reg.icon}</span>
                                                <span>{reg.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Filter 2: Composition & Type de plat */}
                            <div>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    <ChefHat className="w-3.5 h-3.5 text-primary" />
                                    <span>{t('search.composition_title', 'Composition du plat')}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {compositions.map((comp) => {
                                        const isSelected = selectedComposition === comp.id;
                                        return (
                                            <button
                                                key={comp.id}
                                                onClick={() => setSelectedComposition(comp.id)}
                                                className={cn(
                                                    'px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5',
                                                    isSelected
                                                        ? 'bg-primary text-white shadow-sm'
                                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                )}
                                            >
                                                <span>{comp.icon}</span>
                                                <span>{comp.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Filter 3: Niveau de difficulté & Temps de préparation */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-gray-100">
                                {/* Difficulté */}
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                        <Flame className="w-3.5 h-3.5 text-primary" />
                                        <span>{t('search.difficulty_title', 'Difficulté')}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {difficulties.map((diff) => {
                                            const isSelected = selectedDifficulty === diff.id;
                                            return (
                                                <button
                                                    key={diff.id}
                                                    onClick={() => setSelectedDifficulty(diff.id)}
                                                    className={cn(
                                                        'px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1',
                                                        isSelected
                                                            ? 'bg-primary text-white shadow-sm'
                                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                    )}
                                                >
                                                    <span>{diff.icon}</span>
                                                    <span>{diff.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Durée */}
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                        <Clock className="w-3.5 h-3.5 text-primary" />
                                        <span>{t('search.duration_title', 'Temps')}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {durations.map((dur) => {
                                            const isSelected = selectedDuration === dur.id;
                                            return (
                                                <button
                                                    key={dur.id}
                                                    onClick={() => setSelectedDuration(dur.id)}
                                                    className={cn(
                                                        'px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1',
                                                        isSelected
                                                            ? 'bg-primary text-white shadow-sm'
                                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                    )}
                                                >
                                                    <span>{dur.icon}</span>
                                                    <span>{dur.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Active Filters Chips Bar (shown only for facet filters so typing stays compact) */}
            {activeFilterCount > 0 && (
                <div className="mb-3 bg-orange-50/70 border border-orange-100 rounded-2xl p-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {t('search.active_filters', 'Filtres actifs :')}
                    </span>

                    {selectedRegion && (
                        <button
                            onClick={() => setSelectedRegion(null)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-orange-200 rounded-lg text-xs font-semibold text-gray-700 shadow-2xs hover:bg-orange-100 transition-colors"
                        >
                            <span>{t(`regions.${selectedRegion}`, selectedRegion)}</span>
                            <X className="w-3 h-3 text-gray-400 hover:text-gray-700" />
                        </button>
                    )}

                    {selectedComposition !== 'all' && (
                        <button
                            onClick={() => setSelectedComposition('all')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-orange-200 rounded-lg text-xs font-semibold text-gray-700 shadow-2xs hover:bg-orange-100 transition-colors"
                        >
                            <span>
                                {compositions.find((c) => c.id === selectedComposition)?.icon}{' '}
                                {compositions.find((c) => c.id === selectedComposition)?.label}
                            </span>
                            <X className="w-3 h-3 text-gray-400 hover:text-gray-700" />
                        </button>
                    )}

                    {selectedDifficulty !== 'all' && (
                        <button
                            onClick={() => setSelectedDifficulty('all')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-orange-200 rounded-lg text-xs font-semibold text-gray-700 shadow-2xs hover:bg-orange-100 transition-colors"
                        >
                            <span>
                                {difficulties.find((d) => d.id === selectedDifficulty)?.icon}{' '}
                                {difficulties.find((d) => d.id === selectedDifficulty)?.label}
                            </span>
                            <X className="w-3 h-3 text-gray-400 hover:text-gray-700" />
                        </button>
                    )}

                    {selectedDuration !== 'all' && (
                        <button
                            onClick={() => setSelectedDuration('all')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-orange-200 rounded-lg text-xs font-semibold text-gray-700 shadow-2xs hover:bg-orange-100 transition-colors"
                        >
                            <span>
                                {durations.find((d) => d.id === selectedDuration)?.icon}{' '}
                                {durations.find((d) => d.id === selectedDuration)?.label}
                            </span>
                            <X className="w-3 h-3 text-gray-400 hover:text-gray-700" />
                        </button>
                    )}

                    <button
                        onClick={clearFilters}
                        className="ml-auto inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline transition-all"
                    >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t('search.reset_filters', 'Tout réinitialiser')}</span>
                    </button>
                </div>
            )}

            {/* Results Count Summary */}
            <div className="flex items-center justify-between mb-3 px-1">
                <p className="text-xs font-semibold text-gray-600">
                    {isTyping ? (
                        <>
                            {t('search.direct_matches_title', { query: searchQuery.trim() })}
                            <span className="text-gray-400 font-normal ml-1.5">
                                ({directMatches.length <= 1
                                    ? t('search.results_count_one', { count: directMatches.length })
                                    : t('search.results_count_other', { count: directMatches.length })})
                            </span>
                        </>
                    ) : directMatches.length <= 1 ? (
                        t('search.results_count_one', { count: directMatches.length })
                    ) : (
                        t('search.results_count_other', { count: directMatches.length })
                    )}
                </p>
                {hasActiveFilters && (
                    <button
                        onClick={clearFilters}
                        className="text-xs text-primary font-bold hover:underline shrink-0"
                    >
                        {t('search.reset_filters', 'Réinitialiser')}
                    </button>
                )}
            </div>

            {/* Recipe Cards List — Organized: Primary (Titles & Variants) -> Secondary (Ingredients & Origins) -> Related */}
            {directMatches.length > 0 ? (
                <>
                    {isTyping ? (
                        <div className="space-y-7">
                            {/* Section 1: Direct Title / Alias / Variant Matches */}
                            {primaryMatches.length > 0 && (
                                <section>
                                    {secondaryMatches.length > 0 && (
                                        <div className="flex items-center gap-2 mb-3 px-1">
                                            <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                                                {t('search.group_recipes', 'Recettes & variantes')} ({primaryMatches.length})
                                            </h2>
                                        </div>
                                    )}
                                    <div className="grid grid-cols-1 gap-5">
                                        {primaryMatches.map((match) => (
                                            <RecipeCard
                                                key={match.recipe.id}
                                                recipe={match.recipe}
                                                reasonBadge={getMatchReasonBadge(match)}
                                            />
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Section 2: Secondary Matches (by Ingredient or Geographic Origin) */}
                            {secondaryMatches.length > 0 && (
                                <section className={cn(primaryMatches.length > 0 && 'pt-5 border-t border-gray-200/80')}>
                                    <div className="flex items-center gap-2 mb-3 px-1">
                                        <Repeat2 className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                                        <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
                                            {primaryMatches.length > 0
                                                ? t('search.group_also_matching', { query: searchQuery.trim(), count: secondaryMatches.length })
                                                : t('search.group_ingredient_origin', 'Par ingrédient ou origine')}
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-1 gap-5">
                                        {secondaryMatches.map((match) => (
                                            <RecipeCard
                                                key={match.recipe.id}
                                                recipe={match.recipe}
                                                reasonBadge={getMatchReasonBadge(match)}
                                            />
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5">
                            {directMatches.map((recipe) => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))}
                        </div>
                    )}

                    {/* Related Recipes Section */}
                    {isTyping && relatedRecipes.length > 0 && (
                        <section className="mt-8 pt-6 border-t border-gray-200/80">
                            <div className="mb-4 px-1">
                                <h2 className="text-base font-serif font-bold text-gray-900 flex items-center gap-1.5">
                                    <Sparkles className="w-4 h-4 text-primary" />
                                    {t('search.related_title', 'Recettes liées & similaires')}
                                </h2>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    {t('search.related_subtitle', 'Dans le même esprit culinaire ou la même région')}
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-5">
                                {relatedRecipes.map((recipe) => (
                                    <RecipeCard key={recipe.id} recipe={recipe} />
                                ))}
                            </div>
                        </section>
                    )}
                </>
            ) : (
                <div className="text-center py-10 px-4 bg-white rounded-3xl border border-gray-100 shadow-sm">
                    <div className="w-16 h-16 bg-orange-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-7 h-7" />
                    </div>
                    <h3 className="text-base font-serif font-bold text-gray-900 mb-1">
                        {t('search.no_results', 'Aucune recette ne correspond à votre recherche')}
                    </h3>
                    <p className="text-gray-500 text-xs mb-4 max-w-xs mx-auto leading-relaxed">
                        {t('search.try_different', 'Essayez d\'ajuster vos critères ou de vérifier l\'orthographe.')}
                    </p>
                    {didYouMean && (
                        <div className="mb-4">
                            <button
                                type="button"
                                onClick={() => handleSearchChange(didYouMean)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors"
                            >
                                <Wand2 className="w-3.5 h-3.5 text-primary" />
                                <span>{t('search.try_suggestion_btn', { suggestion: didYouMean })}</span>
                            </button>
                        </div>
                    )}
                    {hasActiveFilters && (
                        <button
                            onClick={clearFilters}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-md shadow-primary/20 hover:bg-primary/90 transition-colors"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{t('search.reset_filters', 'Réinitialiser les filtres')}</span>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
