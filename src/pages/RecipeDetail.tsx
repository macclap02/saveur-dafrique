import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalizedRecipe } from '../lib/localizedData';
import {
    ArrowLeft, Clock, Users, ChefHat, CheckCircle2, Circle, Play, Pause, RotateCcw, X,
    ChevronRight, ChevronLeft, Sparkles, Globe, Heart, Share2, Send, Trash2, Check,
    Plus, Minus, ShoppingCart, Bookmark, FolderPlus, Bell, BookOpen, ChevronDown, PauseCircle,
    Leaf, ArrowLeftRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { RecipeCelebrationModal } from '../components/ui/RecipeCelebrationModal';
import { addIngredientsToShoppingList } from '../lib/shoppingList';
import { getUserCollections, toggleRecipeInCollection, type RecipeCollection } from '../lib/collections';
import {
    getPausedCookingSession,
    savePausedCookingSession,
    clearPausedCookingSession,
    type PausedCookingSession
} from '../lib/cookingSession';
import {
    isSavoryRecipe,
    getNaturalAntiCubeRecommendation,
    ingredientUsesIndustrialBouillon,
    getSubstitutionsForRecipe
} from '../lib/ingredientAdaptation';

interface RecipeComment {
    id: string;
    userName: string;
    userAvatar?: string;
    text: string;
    date: string;
    isCurrentUser?: boolean;
}

export function RecipeDetail() {
    const { t, i18n } = useTranslation();
    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const recipe = useLocalizedRecipe(id);
    const { user, isAuthenticated, effectiveFavorites, toggleFavorite, markRecipeAsCooked, isRecipeCooked } = useAuth();
    const [checkedIngredients, setCheckedIngredients] = useState<Set<string>>(new Set());

    // Portion scaler
    const initialServings = recipe?.servings || 4;
    const [servings, setServings] = useState(initialServings);

    // Collapsible historical anecdote
    const [showHistory, setShowHistory] = useState(false);

    // Smart adaptation (Anti-Cube & Country Substitutions)
    const [naturalMode, setNaturalMode] = useState<boolean>(() =>
        Boolean(user?.diets?.some(d => d.toLowerCase().includes('naturel')))
    );
    const [showSubstitutions, setShowSubstitutions] = useState(false);

    // Toast notifications
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Collections modal
    const [showCollectionModal, setShowCollectionModal] = useState(false);
    const [collections, setCollections] = useState<RecipeCollection[]>([]);

    // Cooking Mode States
    const [isCookingMode, setIsCookingMode] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [showCelebration, setShowCelebration] = useState(false);
    const [hasCompletedRecipe, setHasCompletedRecipe] = useState(false);
    const [pausedSession, setPausedSession] = useState<PausedCookingSession | null>(null);
    const restoredTimerRef = useRef<number | null>(null);

    // Interactive Step Countdown Timer
    const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(0);
    const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
    const [timerFinished, setTimerFinished] = useState<boolean>(false);
    const timerIntervalRef = useRef<any>(null);

    // Interactive Community Comments
    const [comments, setComments] = useState<RecipeComment[]>([]);
    const [newCommentText, setNewCommentText] = useState('');

    useEffect(() => {
        if (!recipe) return;

        // Reset servings & collapsible panels
        setServings(recipe.servings || 4);
        setShowHistory(false);
        setShowSubstitutions(false);

        // Check if there is a paused session for this recipe
        const existingPaused = getPausedCookingSession();
        if (existingPaused && existingPaused.recipeId === recipe.id) {
            setPausedSession(existingPaused);
            if (searchParams.get('resume') === 'true') {
                restoredTimerRef.current = existingPaused.timerSecondsLeft;
                setCurrentStepIndex(
                    Math.min(existingPaused.currentStepIndex, Math.max(0, recipe.steps.length - 1))
                );
                setIsCookingMode(true);
                setSearchParams({}, { replace: true });
            }
        } else {
            setPausedSession(null);
        }

        // Load comments from localStorage
        const storageKey = `recipe_comments_${recipe.id}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            try {
                setComments(JSON.parse(saved));
            } catch {
                setComments(getDefaultComments(recipe.title));
            }
        } else {
            const defaults = getDefaultComments(recipe.title);
            setComments(defaults);
            localStorage.setItem(storageKey, JSON.stringify(defaults));
        }

        // Load collections
        setCollections(getUserCollections());
    }, [recipe]);

    useEffect(() => {
        if (recipe && isRecipeCooked(recipe.id)) {
            setHasCompletedRecipe(true);
        }
    }, [recipe, isRecipeCooked]);

    // Cooking Step Timer Synchronization
    useEffect(() => {
        if (!isCookingMode || !recipe) return;

        const currentStep = recipe.steps[currentStepIndex];
        clearInterval(timerIntervalRef.current);
        setIsTimerRunning(false);
        setTimerFinished(false);

        if (restoredTimerRef.current !== null) {
            setTimerSecondsLeft(restoredTimerRef.current);
            restoredTimerRef.current = null;
        } else if (currentStep && currentStep.duration && currentStep.duration > 0) {
            setTimerSecondsLeft(currentStep.duration * 60);
        } else {
            setTimerSecondsLeft(0);
        }

        return () => clearInterval(timerIntervalRef.current);
    }, [isCookingMode, currentStepIndex, recipe]);

    // Auto-save active cooking session so closing the app mid-recipe preserves progress
    useEffect(() => {
        if (!isCookingMode || !recipe || showCelebration) return;
        const sessionData: PausedCookingSession = {
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            recipeImage: recipe.image,
            currentStepIndex,
            totalSteps: recipe.steps.length,
            timerSecondsLeft,
            pausedAt: new Date().toISOString()
        };
        savePausedCookingSession(sessionData);
        setPausedSession(sessionData);
    }, [isCookingMode, currentStepIndex, timerSecondsLeft, recipe, showCelebration]);

    // Timer Ticking
    useEffect(() => {
        if (isTimerRunning && timerSecondsLeft > 0) {
            timerIntervalRef.current = setInterval(() => {
                setTimerSecondsLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerIntervalRef.current);
                        setIsTimerRunning(false);
                        setTimerFinished(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(timerIntervalRef.current);
        }

        return () => clearInterval(timerIntervalRef.current);
    }, [isTimerRunning, timerSecondsLeft]);

    // Scroll to top when recipe changes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [id]);

    if (!recipe) {
        return <div className="p-8 text-center uppercase font-serif tracking-widest mt-20 text-gray-400">{t('recipe.not_found')}</div>;
    }

    const isFavorite = effectiveFavorites.includes(recipe.id);
    const savory = isSavoryRecipe(recipe);
    const naturalRec = getNaturalAntiCubeRecommendation(recipe);
    const lang = (i18n.language || 'fr').slice(0, 2);
    const activeCountry = user?.country || (lang === 'pt' ? 'Diáspora / Europa' : 'Diaspora / Europe');
    const { substitutions, isLocalContext } = getSubstitutionsForRecipe(recipe, user?.country);

    function showToast(msg: string) {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3500);
    }

    function getDefaultComments(title: string): RecipeComment[] {
        if (lang === 'en') {
            return [
                {
                    id: 'default-1',
                    userName: 'Amina K.',
                    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
                    text: `A delight for the whole family! I followed every step for this ${title}, the result was spot-on.`,
                    date: '2 days ago'
                },
                {
                    id: 'default-2',
                    userName: 'Moussa B.',
                    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Moussa',
                    text: 'Tip: let it simmer 5 minutes longer over very low heat to concentrate all the aromas.',
                    date: 'Last week'
                }
            ];
        }
        if (lang === 'pt') {
            return [
                {
                    id: 'default-1',
                    userName: 'Amina K.',
                    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
                    text: `Uma maravilha para toda a família! Segui todos os passos deste ${title}, o resultado ficou perfeito.`,
                    date: 'Há 2 dias'
                },
                {
                    id: 'default-2',
                    userName: 'Moussa B.',
                    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Moussa',
                    text: 'Dica: deixe cozinhar em fogo bem baixo por mais 5 minutos para concentrar todos os aromas.',
                    date: 'Semana passada'
                }
            ];
        }
        return [
            {
                id: 'default-1',
                userName: 'Amina K.',
                userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
                text: `Une merveille pour toute la famille ! J'ai suivi les étapes à la lettre pour ce ${title}, le résultat était parfait.`,
                date: 'Il y a 2 jours'
            },
            {
                id: 'default-2',
                userName: 'Moussa B.',
                userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Moussa',
                text: 'Conseil : laissez mijoter 5 minutes de plus à feu très doux pour bien concentrer tous les arômes.',
                date: 'La semaine dernière'
            }
        ];
    }

    const handleShare = async () => {
        const shareData = {
            title: t('recipe.share_title', { title: recipe.title }),
            text: t('recipe.share_text', { title: recipe.title, origin: recipe.origin }),
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                return;
            } catch {
                // Cancelled or unsupported
            }
        }

        try {
            await navigator.clipboard.writeText(window.location.href);
            showToast(t('recipe.toast_link_copied'));
        } catch {
            showToast(t('recipe.toast_share_fallback', { url: window.location.href }));
        }
    };

    const handleAddToShoppingList = () => {
        const adaptedIngredients = recipe.ingredients.map((ing) => {
            if (naturalMode && savory && ingredientUsesIndustrialBouillon(ing.name)) {
                return {
                    name: `${naturalRec.baseName} (${ing.name})`,
                    quantity: ing.quantity,
                };
            }
            return ing;
        });
        const count = addIngredientsToShoppingList(recipe.title, recipe.id, adaptedIngredients);
        showToast(
            naturalMode && savory
                ? t('recipe.toast_added_natural', { count })
                : t('recipe.toast_added_shopping', { count })
        );
    };

    const handleToggleCollection = (colId: string) => {
        const updated = toggleRecipeInCollection(colId, recipe.id);
        setCollections(updated);
    };

    const handleAddComment = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = newCommentText.trim();
        if (!trimmed) return;

        const newComment: RecipeComment = {
            id: Date.now().toString(),
            userName: user?.name || t('recipe.guest_gourmet'),
            userAvatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + encodeURIComponent(user?.name || 'Chef'),
            text: trimmed,
            date: t('recipe.just_now'),
            isCurrentUser: true,
        };

        const updated = [newComment, ...comments];
        setComments(updated);
        localStorage.setItem(`recipe_comments_${recipe.id}`, JSON.stringify(updated));
        setNewCommentText('');
    };

    const handleDeleteComment = (commentId: string) => {
        const updated = comments.filter(c => c.id !== commentId);
        setComments(updated);
        localStorage.setItem(`recipe_comments_${recipe.id}`, JSON.stringify(updated));
    };

    const toggleIngredient = (name: string) => {
        const newChecked = new Set(checkedIngredients);
        if (newChecked.has(name)) {
            newChecked.delete(name);
        } else {
            newChecked.add(name);
        }
        setCheckedIngredients(newChecked);
    };

    const startCooking = () => {
        restoredTimerRef.current = null;
        setIsCookingMode(true);
        setCurrentStepIndex(0);
    };

    const resumeCooking = () => {
        if (!pausedSession) {
            startCooking();
            return;
        }
        restoredTimerRef.current = pausedSession.timerSecondsLeft;
        setCurrentStepIndex(Math.min(pausedSession.currentStepIndex, Math.max(0, recipe.steps.length - 1)));
        setIsCookingMode(true);
    };

    const pauseCooking = () => {
        const sessionData: PausedCookingSession = {
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            recipeImage: recipe.image,
            currentStepIndex,
            totalSteps: recipe.steps.length,
            timerSecondsLeft,
            pausedAt: new Date().toISOString()
        };
        savePausedCookingSession(sessionData);
        setPausedSession(sessionData);
        setIsTimerRunning(false);
        setIsCookingMode(false);
        showToast(t('recipe.toast_paused', { step: currentStepIndex + 1, total: recipe.steps.length }));
    };

    const nextStep = () => {
        if (currentStepIndex < recipe.steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    const formatTimerDisplay = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="bg-white min-h-screen pb-32">
            {/* Header Image & Controls */}
            <div className="relative h-96 w-full">
                <motion.img
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

                {/* Top Nav Action Bar */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
                    <Link
                        to="/recipes"
                        className="p-3 bg-white/90 backdrop-blur-md rounded-2xl text-gray-900 shadow-xl hover:bg-white transition-all active:scale-95"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>

                    <div className="flex items-center gap-2">
                        {/* Collection Button */}
                        <button
                            type="button"
                            onClick={() => setShowCollectionModal(true)}
                            aria-label={t('recipe.collection_modal_title')}
                            className="p-3 bg-white/90 backdrop-blur-md rounded-2xl text-gray-900 shadow-xl hover:bg-white hover:text-primary transition-all active:scale-95"
                        >
                            <Bookmark className="w-5 h-5" />
                        </button>

                        {/* Share Button */}
                        <button
                            type="button"
                            onClick={handleShare}
                            aria-label={t('celebration.share_btn')}
                            className="p-3 bg-white/90 backdrop-blur-md rounded-2xl text-gray-900 shadow-xl hover:bg-white hover:text-primary transition-all active:scale-95 flex items-center gap-1.5"
                        >
                            <Share2 className="w-5 h-5" />
                        </button>

                        {/* Favorite Button */}
                        <button
                            type="button"
                            onClick={() => toggleFavorite(recipe.id)}
                            aria-label={t('favorites.tab_favorites')}
                            className={cn(
                                "p-3 backdrop-blur-md rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center",
                                isFavorite
                                    ? "bg-rose-500 text-white shadow-rose-500/30"
                                    : "bg-white/90 text-gray-900 hover:bg-white hover:text-rose-500"
                            )}
                        >
                            <Heart className={cn("w-5 h-5 transition-transform", isFavorite && "fill-white scale-110")} />
                        </button>
                    </div>
                </div>

                {/* Toast Notification Banner */}
                <AnimatePresence>
                    {toastMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-20 left-1/2 -translate-x-1/2 z-30 px-5 py-3 bg-gray-900/95 backdrop-blur-md text-white rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold whitespace-nowrap"
                        >
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{toastMessage}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Recipe Title & Origin */}
                <div className="absolute bottom-12 left-8 right-8 text-white">
                    <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-lg mb-3 inline-block uppercase tracking-widest shadow-lg shadow-primary/30"
                    >
                        {recipe.origin}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl font-serif font-black leading-tight drop-shadow-md"
                    >
                        {recipe.title}
                    </motion.h1>
                </div>
            </div>

            <div className="max-w-md mx-auto p-8 -mt-8 bg-white rounded-t-[3rem] shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.1)] relative z-10">
                {/* Cultural Equivalents / Regional Aliases */}
                {recipe.aliases && recipe.aliases.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-4 bg-gradient-to-br from-orange-50/90 to-amber-50/50 border border-orange-100 rounded-2xl shadow-xs"
                    >
                        <div className="flex items-center gap-2 mb-2 text-xs font-bold text-orange-950 uppercase tracking-wider">
                            <Globe className="w-3.5 h-3.5 text-primary" />
                            <span>{t('recipe.aliases_title')}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {recipe.aliases.slice(0, 6).map((alias, i) => (
                                <span
                                    key={i}
                                    className="text-xs font-medium text-orange-950 bg-white/90 border border-orange-200/60 px-2.5 py-1 rounded-full capitalize shadow-xs"
                                >
                                    {alias}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Info Bar with Portions Scaler */}
                <div className="grid grid-cols-3 gap-2 mb-10 pb-8 border-b border-gray-100 text-center">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2">
                            <Clock className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('recipe.time')}</span>
                        <span className="font-serif font-bold text-gray-900">{recipe.prepTime + recipe.cookTime} {t('common.minutes')}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2">
                            <Users className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('recipe.servings')}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <button
                                type="button"
                                onClick={() => setServings(s => Math.max(1, s - 1))}
                                className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-all"
                                aria-label="Moins de portions"
                            >
                                <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-serif font-bold text-gray-900 min-w-5">{servings}</span>
                            <button
                                type="button"
                                onClick={() => setServings(s => Math.min(16, s + 1))}
                                className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-all"
                                aria-label="Plus de portions"
                            >
                                <Plus className="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2">
                            <ChefHat className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('recipe.level')}</span>
                        <span className="font-serif font-bold text-gray-900">{t(`difficulty.${recipe.difficulty}`)}</span>
                    </div>
                </div>

                {/* Evocative Teaser + Collapsible Historical Anecdote Button */}
                {(recipe.intro || recipe.description) && (
                    <div className="mb-10 space-y-3">
                        {recipe.intro && (
                            <p className="text-gray-700 font-serif italic text-base leading-relaxed px-1">
                                « {recipe.intro} »
                            </p>
                        )}

                        {recipe.description && (
                            <div>
                                <button
                                    type="button"
                                    onClick={() => setShowHistory(prev => !prev)}
                                    className={cn(
                                        "w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border text-left transition-all active:scale-[0.99]",
                                        showHistory
                                            ? "bg-orange-100/70 border-orange-300 text-orange-950 shadow-xs"
                                            : "bg-orange-50/60 hover:bg-orange-50 border-orange-200/70 text-gray-900"
                                    )}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                            <BookOpen className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold text-gray-900 truncate">
                                                {showHistory ? t('recipe.history_hide') : t('recipe.history_show')}
                                            </p>
                                            <p className="text-[10px] text-gray-500 font-medium truncate">
                                                {t('recipe.history_sub')}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronDown className={cn("w-4 h-4 text-primary shrink-0 transition-transform duration-300", showHistory && "rotate-180")} />
                                </button>

                                <AnimatePresence>
                                    {showHistory && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-2 p-5 bg-gradient-to-br from-orange-50/70 to-amber-50/40 rounded-2xl border border-orange-100 text-gray-700 font-serif leading-relaxed text-sm sm:text-base shadow-inner">
                                                {recipe.description}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                )}

                {/* Paused Recipe Resume Banner */}
                {pausedSession && pausedSession.recipeId === recipe.id && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl flex items-center gap-3 shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
                            <PauseCircle className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-xs sm:text-sm text-gray-900">{t('recipe.paused_title')}</p>
                            <p className="text-[11px] text-amber-800">
                                {t('recipe.paused_sub', { step: pausedSession.currentStepIndex + 1, total: pausedSession.totalSteps })}
                            </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <button
                                type="button"
                                onClick={resumeCooking}
                                className="px-3.5 py-2 bg-primary hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-sm active:scale-95 transition-all"
                            >
                                {t('common.resume_btn')}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    clearPausedCookingSession();
                                    setPausedSession(null);
                                }}
                                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                                title={t('common.discard_pause')}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Completed Banner if finished */}
                {hasCompletedRecipe && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 p-4 bg-gradient-to-r from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-3xl flex items-center gap-3 text-emerald-900 shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm">{t('recipe.completed_title')}</p>
                            <p className="text-xs text-emerald-700">{t('recipe.completed_sub')}</p>
                        </div>
                        <button
                            onClick={() => setShowCelebration(true)}
                            className="text-xs font-bold text-emerald-800 bg-white hover:bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl transition-all shadow-sm flex-shrink-0"
                        >
                            {t('recipe.celebrate_btn')}
                        </button>
                    </motion.div>
                )}

                {/* Guided Cooking Button - Sticky Trigger */}
                <div className="fixed bottom-28 inset-x-0 flex justify-center z-[60] px-6 pointer-events-none">
                    <button
                        onClick={pausedSession?.recipeId === recipe.id ? resumeCooking : startCooking}
                        className={cn(
                            "pointer-events-auto w-full max-w-xs py-4 sm:py-5 rounded-[2rem] font-bold shadow-2xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all text-base sm:text-lg group",
                            pausedSession?.recipeId === recipe.id
                                ? "bg-amber-600 text-white shadow-amber-950/20"
                                : hasCompletedRecipe
                                ? "bg-emerald-900 text-white shadow-emerald-950/20"
                                : "bg-gray-900 text-white shadow-orange-950/20"
                        )}
                    >
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform",
                            pausedSession?.recipeId === recipe.id
                                ? "bg-white text-amber-600"
                                : hasCompletedRecipe ? "bg-emerald-500" : "bg-primary"
                        )}>
                            <Play className={cn("w-4 h-4 ml-0.5", pausedSession?.recipeId === recipe.id ? "fill-amber-600 text-amber-600" : "fill-white text-white")} />
                        </div>
                        {pausedSession?.recipeId === recipe.id
                            ? t('recipe.resume_cooking_btn', { step: pausedSession.currentStepIndex + 1, total: pausedSession.totalSteps })
                            : hasCompletedRecipe ? t('recipe.cook_again') : t('recipe.start_cooking')}
                    </button>
                </div>

                {/* Ingredients & Shopping List Action */}
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                            {t('recipe.ingredients')}
                        </h2>
                        <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(checkedIngredients.size / recipe.ingredients.length) * 100}%` }}
                                />
                            </div>
                            <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest">
                                {checkedIngredients.size}/{recipe.ingredients.length}
                            </span>
                        </div>
                    </div>

                    {servings !== initialServings && (
                        <p className="text-xs text-primary font-medium mb-3 italic">
                            {t('recipe.servings_note', { servings, initial: initialServings })}
                        </p>
                    )}

                    {/* Smart Ingredient Controls: 100% Natural Anti-Cube + Country Substitutions */}
                    {(savory || substitutions.length > 0) && (
                        <div className="mb-4 space-y-2.5">
                            <div className="flex flex-wrap gap-2">
                                {savory && (
                                    <button
                                        type="button"
                                        onClick={() => setNaturalMode((v) => !v)}
                                        className={cn(
                                            "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95",
                                            naturalMode
                                                ? "bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/20"
                                                : "bg-emerald-50/70 text-emerald-900 border-emerald-200/80 hover:bg-emerald-100/70"
                                        )}
                                    >
                                        <Leaf className="w-3.5 h-3.5" />
                                        <span>{t('recipe.natural_toggle')}</span>
                                    </button>
                                )}

                                {substitutions.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setShowSubstitutions((v) => !v)}
                                        className={cn(
                                            "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95",
                                            showSubstitutions
                                                ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                                                : "bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100"
                                        )}
                                    >
                                        <ArrowLeftRight className="w-3.5 h-3.5 text-primary" />
                                        <span>
                                            {t('recipe.equivalents_btn', { country: activeCountry, count: substitutions.length })}
                                        </span>
                                    </button>
                                )}
                            </div>

                            {/* Natural Anti-Cube Info Strip */}
                            <AnimatePresence>
                                {naturalMode && savory && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs space-y-1.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-bold flex items-center gap-1.5">
                                                    <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                                                    {t('recipe.natural_rec_label', { name: naturalRec.baseName })}
                                                </span>
                                                <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-full shrink-0">
                                                    {naturalRec.sodiumReduction}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-emerald-800 leading-relaxed">
                                                {naturalRec.benefit}
                                            </p>
                                            <Link
                                                to={`/recipe/${naturalRec.baseId}`}
                                                className="inline-block text-[11px] font-bold text-emerald-700 hover:underline pt-0.5"
                                            >
                                                {t('recipe.natural_rec_link')}
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Geo-Localized Ingredient Substitutions Panel */}
                            <AnimatePresence>
                                {showSubstitutions && substitutions.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="text-xs font-bold text-gray-900">
                                                    {t('recipe.adaptations_title', { country: activeCountry })}
                                                </p>
                                                {isLocalContext && (
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                                        {t('recipe.available_locally')}
                                                    </span>
                                                )}
                                            </div>
                                            {isLocalContext && (
                                                <p className="text-[11px] text-gray-600 italic">
                                                    {t('recipe.local_context_note', { country: activeCountry })}
                                                </p>
                                            )}
                                            <div className="space-y-2.5">
                                                {substitutions.map((sub) => (
                                                    <div key={sub.keyTerm} className="bg-white p-3 rounded-xl border border-orange-100 text-xs">
                                                        <p className="font-bold text-gray-900 mb-0.5">{sub.keyTerm}</p>
                                                        <p className="text-primary font-semibold mb-1">
                                                            → {sub.substitute}
                                                        </p>
                                                        <p className="text-[11px] text-gray-500">{sub.tip}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    <div className="space-y-2.5">
                        {recipe.ingredients.map((ing) => {
                            const isChecked = checkedIngredients.has(ing.name);
                            const isBouillon = naturalMode && savory && ingredientUsesIndustrialBouillon(ing.name);
                            const displayName = isBouillon ? naturalRec.baseName : ing.name;
                            return (
                                <div
                                    key={ing.name}
                                    onClick={() => toggleIngredient(ing.name)}
                                    className={cn(
                                        "flex items-center p-3 rounded-2xl border transition-all cursor-pointer",
                                        isChecked
                                            ? "bg-primary/5 border-primary/20 scale-98"
                                            : isBouillon
                                            ? "bg-emerald-50/50 border-emerald-200 hover:border-emerald-300"
                                            : "bg-white border-gray-100 hover:border-primary/30"
                                    )}
                                >
                                    <div className={cn("mr-3 transition-all duration-300", isChecked ? "text-primary rotate-0 scale-110" : isBouillon ? "text-emerald-500" : "text-gray-200")}>
                                        {isChecked ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className={cn("font-medium text-sm transition-colors", isBouillon ? "text-emerald-900 font-semibold" : "text-gray-700", isChecked && "text-gray-400 line-through")}>
                                            {displayName}
                                        </span>
                                        {isBouillon && (
                                            <span className="block text-[10px] text-emerald-700 font-medium">
                                                {t('recipe.replaces_bouillon', { name: ing.name })}
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-400 font-bold uppercase tracking-tight ml-2 shrink-0">
                                        {ing.quantity}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Add to Shopping List Button */}
                    <div className="mt-4">
                        <button
                            type="button"
                            onClick={handleAddToShoppingList}
                            className="w-full py-3.5 px-4 bg-orange-50 hover:bg-orange-100 border border-orange-200/80 text-primary text-xs font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-98 shadow-xs"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            {t('recipe.add_to_shopping')}
                        </button>
                    </div>
                </section>

                {/* Steps Preview */}
                <section className="mb-12">
                    <h2 className="text-2xl font-serif font-bold mb-6">{t('recipe.preparation')}</h2>
                    <div className="space-y-6 relative">
                        <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-100" />
                        {recipe.steps.map((step, idx) => (
                            <div key={idx} className="relative pl-12">
                                <span className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-serif font-bold text-sm z-10">
                                    {idx + 1}
                                </span>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Practical Tips / Secrets de Chef */}
                {recipe.practicalTips && recipe.practicalTips.length > 0 && (
                    <section className="mb-12">
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-[2.5rem] p-6 sm:p-8 border border-orange-100 relative overflow-hidden">
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />

                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg font-serif font-bold text-gray-900">{t('recipe.chef_secrets')}</h2>
                            </div>

                            <ul className="space-y-3">
                                {recipe.practicalTips.map((tip, idx) => (
                                    <li key={idx} className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                                            {tip}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                {/* Community Section */}
                <section className="mb-24 pb-12 border-t border-gray-100 pt-10">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-gray-900">{t('recipe.community')}</h2>
                            <p className="text-xs text-gray-400 mt-0.5 font-bold uppercase tracking-widest">{t('recipe.share_exp')}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                                {t('recipe.reviews_count', { count: comments.length })}
                            </span>
                        </div>
                    </div>

                    {/* Comment Form */}
                    <form onSubmit={handleAddComment} className="bg-gray-50 rounded-3xl p-5 mb-8 border border-gray-100 shadow-inner">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full overflow-hidden bg-primary/10 flex-shrink-0">
                                <img
                                    src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest'}
                                    className="w-full h-full object-cover"
                                    alt="Avatar"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-gray-900 truncate">
                                    {isAuthenticated ? user?.name : t('recipe.join_discussion')}
                                </p>
                                {!isAuthenticated && (
                                    <p className="text-[10px] text-gray-400">
                                        <Link to="/login" className="text-primary font-bold hover:underline">{t('recipe.login_prompt_pre')}</Link> {t('recipe.login_prompt_post')}
                                    </p>
                                )}
                            </div>
                        </div>

                        <textarea
                            value={newCommentText}
                            onChange={(e) => setNewCommentText(e.target.value)}
                            placeholder={t('recipe.comment_placeholder')}
                            rows={3}
                            className="w-full bg-white border border-gray-200 rounded-2xl p-3.5 text-xs sm:text-sm outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all resize-none placeholder:text-gray-400 text-gray-800"
                        />

                        <div className="flex justify-end mt-3">
                            <button
                                type="submit"
                                disabled={!newCommentText.trim()}
                                className="bg-gray-900 hover:bg-gray-800 disabled:opacity-40 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-gray-900/10"
                            >
                                <Send className="w-3.5 h-3.5" />
                                {t('recipe.publish')}
                            </button>
                        </div>
                    </form>

                    {/* Comments List */}
                    <div className="space-y-4">
                        {comments.map((comment) => (
                            <div key={comment.id} className="p-4 rounded-2xl bg-white border border-gray-100 shadow-2xs relative group">
                                <div className="flex gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                                        <img src={comment.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.userName}`} alt={comment.userName} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-bold text-xs text-gray-900 truncate">{comment.userName}</h4>
                                            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-tight">{comment.date}</span>
                                        </div>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{comment.text}</p>

                                        {(comment.isCurrentUser || user?.isModerator) && (
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteComment(comment.id)}
                                                className="mt-2 text-[10px] text-rose-500 font-bold uppercase tracking-wider flex items-center gap-1 hover:underline"
                                            >
                                                <Trash2 className="w-3 h-3" /> {t('common.delete')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* FULLSCREEN COOKING MODE OVERLAY WITH INTERACTIVE TIMER */}
            <AnimatePresence>
                {isCookingMode && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, y: 100 }}
                        className="fixed inset-0 z-[100] bg-white flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 flex items-center justify-between gap-2 border-b border-gray-50 bg-white">
                            <button
                                onClick={pauseCooking}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-xl text-xs font-bold transition-all active:scale-95 shrink-0"
                                title={t('recipe.pause_btn')}
                            >
                                <PauseCircle className="w-4 h-4" />
                                <span>{t('recipe.pause_btn')}</span>
                            </button>
                            <div className="flex-1 px-2">
                                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-primary"
                                        animate={{ width: `${((currentStepIndex + 1) / recipe.steps.length) * 100}%` }}
                                    />
                                </div>
                            </div>
                            <span className="text-[10px] font-bold text-gray-400 w-10 text-right uppercase tracking-widest shrink-0">
                                {currentStepIndex + 1} / {recipe.steps.length}
                            </span>
                        </div>

                        {/* Content with Timer */}
                        <div className="flex-1 px-6 py-6 overflow-y-auto flex flex-col justify-center">
                            <div className="w-full max-w-xl mx-auto py-4 flex flex-col items-center">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentStepIndex}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="w-full text-center"
                                    >
                                        <span className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-5">
                                            {t('recipe.step_progress', { current: recipe.steps[currentStepIndex].order, total: recipe.steps.length })}
                                        </span>
                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900 leading-relaxed mb-6 max-w-lg mx-auto">
                                            {recipe.steps[currentStepIndex].description}
                                        </h3>

                                        {/* Interactive Countdown Timer */}
                                        {recipe.steps[currentStepIndex].duration && recipe.steps[currentStepIndex].duration > 0 && (
                                            <div className="my-6 p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl border border-orange-200/70 max-w-xs mx-auto shadow-sm">
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 flex items-center justify-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5" /> {t('recipe.timer_label')}
                                                </div>

                                                <div className="font-mono text-4xl sm:text-5xl font-black text-gray-900 my-2 tracking-tight">
                                                    {formatTimerDisplay(timerSecondsLeft)}
                                                </div>

                                                {timerFinished && (
                                                    <motion.div
                                                        initial={{ scale: 0.8, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        className="mb-3 px-3 py-1 bg-emerald-500 text-white rounded-full text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                                                    >
                                                        <Bell className="w-3.5 h-3.5 animate-bounce" />
                                                        <span>{t('recipe.timer_done')}</span>
                                                    </motion.div>
                                                )}

                                                <div className="flex items-center justify-center gap-3 mt-3">
                                                    <button
                                                        type="button"
                                                        onClick={() => setIsTimerRunning(r => !r)}
                                                        className={cn(
                                                            "px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all active:scale-95 text-white",
                                                            isTimerRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-primary hover:bg-orange-600"
                                                        )}
                                                    >
                                                        {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                                                        <span>{isTimerRunning ? t('recipe.timer_pause') : t('recipe.timer_start')}</span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setIsTimerRunning(false);
                                                            setTimerFinished(false);
                                                            setTimerSecondsLeft((recipe.steps[currentStepIndex].duration || 0) * 60);
                                                        }}
                                                        className="p-2.5 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-gray-700 transition-all active:scale-95"
                                                        title={t('recipe.timer_reset')}
                                                    >
                                                        <RotateCcw className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Footer Controls */}
                        <div className="p-8 grid grid-cols-2 gap-4 border-t border-gray-50 bg-gray-50/50">
                            <button
                                onClick={prevStep}
                                disabled={currentStepIndex === 0}
                                className={cn(
                                    "flex items-center justify-center gap-2 py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all",
                                    currentStepIndex === 0 ? "text-gray-300 pointer-events-none" : "bg-white text-gray-500 shadow-sm"
                                )}
                            >
                                <ChevronLeft className="w-5 h-5" /> {t('recipe.prev')}
                            </button>

                            {currentStepIndex === recipe.steps.length - 1 ? (
                                <button
                                    onClick={() => {
                                        clearPausedCookingSession();
                                        setPausedSession(null);
                                        markRecipeAsCooked(recipe.id);
                                        setHasCompletedRecipe(true);
                                        setShowCelebration(true);
                                    }}
                                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-orange-500 text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    {t('recipe.done')} <CheckCircle2 className="w-5 h-5" />
                                </button>
                            ) : (
                                <button
                                    onClick={nextStep}
                                    className="flex items-center justify-center gap-2 bg-primary text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    {t('recipe.next')} <ChevronRight className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* COLLECTION SELECTOR MODAL */}
            <AnimatePresence>
                {showCollectionModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
                        onClick={() => setShowCollectionModal(false)}
                    >
                        <motion.div
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            exit={{ y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <FolderPlus className="w-5 h-5 text-primary" />
                                    <h3 className="text-base font-serif font-bold text-gray-900">{t('recipe.collection_modal_title')}</h3>
                                </div>
                                <button
                                    onClick={() => setShowCollectionModal(false)}
                                    className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-xs text-gray-500 mb-4">
                                {t('recipe.collection_modal_desc', { title: recipe.title })}
                            </p>

                            <div className="space-y-2 mb-6">
                                {collections.map((col) => {
                                    const isInCol = col.recipeIds.includes(recipe.id);
                                    return (
                                        <button
                                            key={col.id}
                                            type="button"
                                            onClick={() => handleToggleCollection(col.id)}
                                            className={cn(
                                                "w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all",
                                                isInCol
                                                    ? "bg-primary/5 border-primary text-primary font-bold"
                                                    : "bg-gray-50 border-gray-100 hover:border-gray-200 text-gray-700"
                                            )}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span className="text-xl">{col.emoji}</span>
                                                <div>
                                                    <p className="text-xs font-bold leading-tight">{col.title}</p>
                                                    <p className="text-[10px] text-gray-400 font-medium">
                                                        {t(col.recipeIds.length <= 1 ? 'recipe.collection_recipe_one' : 'recipe.collection_recipe_other', { count: col.recipeIds.length })}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className={cn(
                                                "w-5 h-5 rounded-full flex items-center justify-center border",
                                                isInCol ? "bg-primary border-primary text-white" : "border-gray-300"
                                            )}>
                                                {isInCol && <Check className="w-3 h-3" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            <Link
                                to="/favorites"
                                onClick={() => setShowCollectionModal(false)}
                                className="block text-center text-xs text-primary font-bold hover:underline"
                            >
                                {t('recipe.manage_collections')}
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CELEBRATION MODAL */}
            <AnimatePresence>
                {showCelebration && (
                    <RecipeCelebrationModal
                        recipe={recipe}
                        onClose={() => {
                            setShowCelebration(false);
                            setIsCookingMode(false);
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
