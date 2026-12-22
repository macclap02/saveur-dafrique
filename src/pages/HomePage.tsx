import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRecipesByCategoryFrom } from '../data/categories';
import { Users, Search, Sparkles, UtensilsCrossed, Globe2, BookOpen, X, ArrowRight, Clock, Repeat2 } from 'lucide-react';
import { ThematicCarousel } from '../components/ui/ThematicCarousel';
import { Pimentometre } from '../components/ui/Pimentometre';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { SocialLinks } from '../components/ui/SocialLinks';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { getPersonalizedRecommendations } from '../lib/recommendationEngine';
import { useLocalizedRecipes } from '../lib/localizedData';
import { searchRecipes } from '../utils/recipeClassification';

export function HomePage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const localizedRecipes = useLocalizedRecipes();
    const {
        user,
        effectiveFavorites,
        effectiveCooked,
        effectiveSpiceLevel,
        effectiveDiets,
        setSpiceLevel,
    } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const personalized = useMemo(
        () =>
            getPersonalizedRecommendations(
                localizedRecipes,
                user,
                effectiveFavorites,
                effectiveCooked,
                10,
                effectiveSpiceLevel,
                effectiveDiets
            ),
        [localizedRecipes, user, effectiveFavorites, effectiveCooked, effectiveSpiceLevel, effectiveDiets]
    );

    // Featured collections
    const classics = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'classics'), [localizedRecipes]);
    const streetFood = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'street'), [localizedRecipes]);
    const desserts = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'desserts'), [localizedRecipes]);
    const diaspora = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'diaspora'), [localizedRecipes]);
    const grillades = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'grillades'), [localizedRecipes]);
    const drinks = useMemo(() => getRecipesByCategoryFrom(localizedRecipes, 'boissons'), [localizedRecipes]);

    // Live search results powered by the unified typo-tolerant & ranked search engine
    const liveSearch = useMemo(() => {
        if (searchQuery.trim().length < 2) {
            return {
                primaryMatches: [],
                secondaryMatches: [],
                directMatches: [],
                relatedRecipes: [],
                didYouMean: null,
                usedFuzzyFallback: false,
            };
        }
        return searchRecipes(localizedRecipes, searchQuery, 0);
    }, [localizedRecipes, searchQuery]);

    const visiblePrimary = liveSearch.primaryMatches.slice(0, 6);
    const visibleSecondary = liveSearch.secondaryMatches.slice(0, Math.max(2, 8 - visiblePrimary.length));
    const totalLiveResults = liveSearch.directMatches.length;

    // Press Escape to dismiss
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSearchQuery('');
                setIsFocused(false);
                inputRef.current?.blur();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const handleResultClick = () => {
        setSearchQuery('');
        setIsFocused(false);
    };

    const isSearchActive = isFocused || searchQuery.length > 0;

    return (
        <div className="min-h-screen pb-24 bg-gray-50/50">
            {/* Header / Search Area */}
            <div className={cn(
                "px-6 pt-6 pb-4 bg-white sticky top-0 z-40 shadow-sm border-b border-gray-100 transition-all duration-300",
                isSearchActive && "shadow-md"
            )}>
                <div className="flex items-center justify-between gap-2 mb-4">
                    <h1 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2.5 min-w-0 truncate">
                        <img
                            src="/tonoo-icon.png"
                            alt="Tonoo"
                            className="w-8 h-8 rounded-lg object-cover shadow-sm shrink-0"
                        />
                        <span className="truncate">{t('home.title')}</span>
                    </h1>

                    <div className="flex items-center gap-2 shrink-0">
                        <LanguageSwitcher compact />
                        <Link
                            to="/profile"
                            aria-label={t('home.profile_aria')}
                            className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 overflow-hidden hover:scale-105 transition-transform"
                        >
                            {user?.avatar ? (
                                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                            ) : (
                                <Users className="w-4 h-4 text-primary" />
                            )}
                        </Link>
                    </div>
                </div>

                {/* Inline Search Bar */}
                <form onSubmit={handleSearchSubmit} className="relative">
                    <div className={cn(
                        "flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-2xl transition-all duration-200",
                        isSearchActive && "bg-white border-2 border-primary/30 shadow-md shadow-primary/5"
                    )}>
                        <Search className={cn("w-5 h-5 shrink-0 transition-colors", isSearchActive ? "text-primary" : "text-gray-400")} />
                        <input
                            ref={inputRef}
                            type="search"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
                            placeholder={t('home.search_placeholder')}
                            className="flex-1 bg-transparent outline-none text-sm font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal"
                        />
                        <AnimatePresence>
                            {searchQuery.length > 0 && (
                                <motion.button
                                    type="button"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    onClick={() => { setSearchQuery(''); inputRef.current?.focus(); }}
                                    className="p-1 text-gray-400 hover:text-gray-700 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Live Search Results Dropdown (Structured, Ranked & Typo-Tolerant) */}
                    <AnimatePresence>
                        {isSearchActive && searchQuery.trim().length >= 2 && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.15 }}
                                onMouseDown={(e) => e.preventDefault()}
                                className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-[70vh] overflow-y-auto"
                            >
                                {/* Did you mean / Fuzzy correction strip */}
                                {liveSearch.didYouMean && (
                                    <div className="px-4 py-2.5 bg-amber-50/90 border-b border-amber-100 flex items-center justify-between gap-2 text-xs">
                                        <span className="text-amber-900">
                                            {t('search.did_you_mean', 'Vouliez-vous dire :')}{' '}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSearchQuery(liveSearch.didYouMean!);
                                                    inputRef.current?.focus();
                                                }}
                                                className="font-bold text-primary underline hover:text-orange-700"
                                            >
                                                {liveSearch.didYouMean}
                                            </button>
                                            {' ?'}
                                        </span>
                                    </div>
                                )}

                                {totalLiveResults > 0 ? (
                                    <>
                                        <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between bg-gray-50/60">
                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                                {liveSearch.usedFuzzyFallback
                                                    ? t('search.fuzzy_matches_short', { count: totalLiveResults })
                                                    : t(totalLiveResults === 1 ? 'home.search_results_one' : 'home.search_results_other', { count: totalLiveResults })}
                                            </span>
                                            <button
                                                type="submit"
                                                className="text-[10px] text-primary font-bold hover:underline flex items-center gap-1"
                                            >
                                                {t('home.search_see_all')} <ArrowRight className="w-3 h-3" />
                                            </button>
                                        </div>

                                        {/* Group 1: Direct recipe titles, aliases & variants */}
                                        {visiblePrimary.length > 0 && (
                                            <div>
                                                <div className="px-4 py-1.5 bg-orange-50/50 border-b border-orange-100/60">
                                                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary">
                                                        {t('search.group_recipes', 'Recettes & variantes')}
                                                    </span>
                                                </div>
                                                {visiblePrimary.map((match) => (
                                                    <Link
                                                        key={match.recipe.id}
                                                        to={`/recipe/${match.recipe.id}`}
                                                        onClick={handleResultClick}
                                                        className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50/60 transition-colors border-b border-gray-50 last:border-b-0 group"
                                                    >
                                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                                                            <img
                                                                src={match.recipe.image}
                                                                alt={match.recipe.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-bold text-gray-900 truncate group-hover:text-primary transition-colors">
                                                                {match.recipe.title}
                                                            </p>
                                                            {match.matchedVariant && (
                                                                <p className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 truncate mt-0.5">
                                                                    <Repeat2 className="w-3 h-3 shrink-0" />
                                                                    <span className="truncate">
                                                                        {t('search.match_variant_badge', { name: match.matchedVariant.name })}
                                                                    </span>
                                                                </p>
                                                            )}
                                                            {!match.matchedVariant && match.matchedAlias && (
                                                                <p className="text-[11px] font-medium text-primary/90 truncate mt-0.5">
                                                                    {t('recipe.also_known')} {match.matchedAlias}
                                                                </p>
                                                            )}
                                                            <div className="flex items-center gap-2 mt-0.5">
                                                                <span className="text-[10px] text-gray-400 font-medium truncate">
                                                                    {match.recipe.origin}
                                                                </span>
                                                                <span className="text-[10px] text-gray-300">•</span>
                                                                <span className="inline-flex items-center gap-0.5 text-[10px] text-gray-400 shrink-0">
                                                                    <Clock className="w-2.5 h-2.5" />
                                                                    {match.recipe.prepTime + match.recipe.cookTime} {t('common.minutes')}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary font-bold rounded-full shrink-0">
                                                            {t(`difficulty.${match.recipe.difficulty}`, match.recipe.difficulty)}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}

                                        {/* Group 2: Matches by Ingredient or Origin */}
                                        {visibleSecondary.length > 0 && (
                                            <div>
                                                <div className="px-4 py-1.5 bg-gray-50 border-y border-gray-100">
                                                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                                                        {t('search.group_ingredient_origin', 'Par ingrédient ou origine')}
                                                    </span>
                                                </div>
                                                {visibleSecondary.map((match) => (
                                                    <Link
                                                        key={match.recipe.id}
                                                        to={`/recipe/${match.recipe.id}`}
                                                        onClick={handleResultClick}
                                                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-orange-50/50 transition-colors border-b border-gray-50 last:border-b-0 group"
                                                    >
                                                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                                                            <img
                                                                src={match.recipe.image}
                                                                alt={match.recipe.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-primary transition-colors">
                                                                {match.recipe.title}
                                                            </p>
                                                            <p className="text-[10px] text-gray-500 truncate mt-0.5">
                                                                {match.category === 'origin'
                                                                    ? `🌍 ${match.recipe.origin}`
                                                                    : match.matchedIngredient
                                                                    ? `🥘 ${match.matchedIngredient}`
                                                                    : match.recipe.origin}
                                                            </p>
                                                        </div>
                                                        <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary shrink-0" />
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="px-4 py-6 text-center">
                                        <p className="text-sm font-bold text-gray-900 mb-1">{t('home.search_none_title')}</p>
                                        <p className="text-xs text-gray-500 mb-3">
                                            {t('home.search_none_hint')}
                                        </p>
                                        <button
                                            type="submit"
                                            className="inline-block px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition-all"
                                        >
                                            {t('home.search_advanced')}
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {isSearchActive && searchQuery.trim().length === 1 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50"
                            >
                                <p className="text-xs text-gray-400 text-center">{t('home.search_keep_typing')}</p>
                            </motion.div>
                        )}

                        {isFocused && !searchQuery && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                onMouseDown={(e) => e.preventDefault()}
                                className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 space-y-3"
                            >
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                                        {t('home.search_suggestions_dishes', 'Plats incontournables')}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {['Cari Poulet', 'Poulet Yassa', 'Mafé', 'Thiéboudienne', 'Jollof', 'Moqueca', 'Ndolé', 'Griot'].map(term => (
                                            <button
                                                key={term}
                                                type="button"
                                                onClick={() => { setSearchQuery(term); inputRef.current?.focus(); }}
                                                className="px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-950 hover:text-primary rounded-xl text-xs font-semibold transition-all border border-orange-100"
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-2 border-t border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                                        {t('home.search_suggestions_ingredients', 'Ingrédients & envies')}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {['Poulet', 'Poisson', 'Gombo', 'Manioc', 'Arachide', 'Plantain', 'Bissap', 'Végétarien'].map(term => (
                                            <button
                                                key={term}
                                                type="button"
                                                onClick={() => { setSearchQuery(term); inputRef.current?.focus(); }}
                                                className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-medium transition-all"
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </form>

                {/* Quick Discovery Pills */}
                {!isSearchActive && (
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide pt-3">
                        <Link to="/recipes" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-100/70 border border-orange-200/60 rounded-xl text-xs font-bold text-orange-950 whitespace-nowrap hover:bg-orange-100 transition-colors">
                            <UtensilsCrossed className="w-3.5 h-3.5 text-primary" />
                            <span>{t('home.pill_all_recipes', { count: localizedRecipes.length })}</span>
                        </Link>
                        <Link to="/ingredients" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200/60 rounded-xl text-xs font-bold text-amber-950 whitespace-nowrap hover:bg-amber-100 transition-colors">
                            <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                            <span>{t('home.pill_glossary')}</span>
                        </Link>
                        <Link to="/healthy-seasoning" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200/60 rounded-xl text-xs font-bold text-emerald-950 whitespace-nowrap hover:bg-emerald-100 transition-colors">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t('home.pill_natural')}</span>
                        </Link>
                    </div>
                )}
            </div>

            {/* Backdrop when search is active */}
            <AnimatePresence>
                {isSearchActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/20 backdrop-blur-xs z-30 top-0"
                        style={{ pointerEvents: isSearchActive ? 'auto' : 'none' }}
                        onClick={() => { setSearchQuery(''); setIsFocused(false); inputRef.current?.blur(); }}
                    />
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Personalized Recommendations + Highlighted Interactive Pimentomètre */}
                <div className="pt-5">
                    <Pimentometre
                        variant="compact"
                        value={effectiveSpiceLevel}
                        onChange={setSpiceLevel}
                        recipes={localizedRecipes}
                    />
                    <ThematicCarousel
                        title={t('home.recommended_title')}
                        subtitle={personalized.subtitle}
                        recipes={personalized.recipes}
                        reasonsMap={personalized.reasons}
                        viewAllLink="/profile"
                        viewAllLabel={t('home.recommended_refine')}
                    />
                </div>

                {/* Discreet Health Initiative Banner */}
                <div className="px-6 pt-2 pb-6">
                    <Link to="/healthy-seasoning" className="group relative block w-full overflow-hidden rounded-2xl bg-gray-900 shadow-md flex items-center p-4 border border-gray-800">
                        <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
                            <img
                                src="https://images.unsplash.com/photo-1506484334402-40f2dd6bd7f4?auto=format&fit=crop&q=80&w=800"
                                alt={t('home.health_badge')}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

                        <div className="relative z-10 flex-1 pr-4">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                                </span>
                                <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">{t('home.health_badge')}</span>
                            </div>
                            <h3 className="text-white font-serif font-bold text-[15px] leading-tight">
                                {t('home.health_title')}
                            </h3>
                        </div>
                        <div className="relative z-10 bg-white/10 backdrop-blur-md text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all">
                            {t('home.discover')}
                        </div>
                    </Link>
                </div>

                {/* Collections */}
                <ThematicCarousel
                    title={t('home.collections.classics')}
                    subtitle={t('home.collections.classics_sub')}
                    recipes={classics}
                    viewAllLink="/recipes?category=classics"
                />

                <ThematicCarousel
                    title={t('home.collections.street')}
                    subtitle={t('home.collections.street_sub')}
                    recipes={streetFood}
                    viewAllLink="/recipes?category=street"
                />

                <ThematicCarousel
                    title={t('home.collections.diaspora')}
                    subtitle={t('home.collections.diaspora_sub')}
                    recipes={diaspora}
                    viewAllLink="/recipes?category=diaspora"
                />

                <ThematicCarousel
                    title={t('home.collections.grillades')}
                    subtitle={t('home.collections.grillades_sub')}
                    recipes={grillades}
                    viewAllLink="/recipes?category=grillades"
                />

                <ThematicCarousel
                    title={t('home.collections.drinks')}
                    subtitle={t('home.collections.drinks_sub')}
                    recipes={drinks}
                    viewAllLink="/recipes?category=boissons"
                />

                <ThematicCarousel
                    title={t('home.collections.desserts')}
                    subtitle={t('home.collections.desserts_sub')}
                    recipes={desserts}
                    viewAllLink="/recipes?category=desserts"
                />

                {/* Quick Stats / Fun Footer */}
                <div className="px-6 pb-8">
                    <div className="bg-gray-900 rounded-3xl p-6 text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <h3 className="text-xl font-serif font-bold mb-2">{t('home.footer.title')}</h3>
                            <p className="text-white/60 text-sm mb-6 max-w-[200px]">
                                {t('home.footer.subtitle', { count: localizedRecipes.length })}
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                                    <Globe2 className="w-5 h-5 text-primary mb-2" />
                                    <div className="text-xl font-bold">5</div>
                                    <div className="text-[10px] text-white/60 uppercase font-bold tracking-widest mt-1">{t('home.footer.regions')}</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                                    <UtensilsCrossed className="w-5 h-5 text-primary mb-2" />
                                    <div className="text-xl font-bold">{localizedRecipes.length}</div>
                                    <div className="text-[10px] text-white/60 uppercase font-bold tracking-widest mt-1">{t('home.footer.recipes')}</div>
                                </div>
                            </div>

                            {/* Social Media Links: YouTube, Instagram, TikTok */}
                            <SocialLinks variant="dark" compact className="mt-5 pt-5 border-t border-white/10" />
                        </div>

                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-[80px] opacity-20 -mr-10 -mt-10" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-400 rounded-full blur-[60px] opacity-10 -ml-5 -mb-5" />
                    </div>

                    {/* Discrete About / Contact / Disclaimers Footer Links */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-gray-400">
                        <Link to="/about" className="hover:text-primary transition-colors">
                            {t('about.footer_link_about')}
                        </Link>
                        <span aria-hidden="true">•</span>
                        <Link to="/about?section=contact" className="hover:text-primary transition-colors">
                            {t('about.footer_link_contact')}
                        </Link>
                        <span aria-hidden="true">•</span>
                        <Link to="/about?section=legal" className="hover:text-primary transition-colors">
                            {t('about.footer_link_legal')}
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
