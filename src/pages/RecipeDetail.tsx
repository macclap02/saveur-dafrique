import { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, Link, useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalizedRecipe, useLocalizedIngredients } from '../lib/localizedData';
import {
    ArrowLeft, Clock, Users, ChefHat, CheckCircle2, Play, X,
    ChevronRight, Sparkles, Globe, Heart, Share2, Send, Trash2, Check,
    ShoppingCart, Bookmark, FolderPlus, BookOpen, ChevronDown, PauseCircle,
    Leaf, ArrowLeftRight, Store, Lightbulb, CheckSquare, Square, Info, Repeat2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { RecipeCelebrationModal } from '../components/ui/RecipeCelebrationModal';
import { CookingModeModal } from '../components/ui/CookingModeModal';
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
import {
    atomizeRecipeSteps,
    splitHistoricalPreview,
    type SupportedLang
} from '../lib/stepAtomizer';
import {
    getIngredientQuickPeek,
    type IngredientQuickPeekInfo
} from '../lib/ingredientPartnerMatcher';
import {
    fetchCloudComments,
    insertCloudComment,
    deleteCloudComment
} from '../lib/cloudSync';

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
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const recipe = useLocalizedRecipe(id);
    const localizedGlossary = useLocalizedIngredients();
    const { user, isAuthenticated, isCloudAccount, effectiveFavorites, toggleFavorite, markRecipeAsCooked, isRecipeCooked } = useAuth();
    const [selectedIngredients, setSelectedIngredients] = useState<Set<string>>(new Set());
    const [activePeek, setActivePeek] = useState<{
        info: IngredientQuickPeekInfo;
        quantity: string;
        rawName: string;
    } | null>(null);
    const [justAddedCount, setJustAddedCount] = useState<number>(0);

    // Collapsible historical anecdote
    const [showHistory, setShowHistory] = useState(false);

    // Smart adaptation (Anti-Cube & Country Substitutions)
    const [naturalMode, setNaturalMode] = useState<boolean>(() =>
        Boolean(user?.diets?.some(d => d.toLowerCase().includes('naturel')))
    );
    const [showSubstitutions, setShowSubstitutions] = useState(false);
    const [selectedVariantIdx, setSelectedVariantIdx] = useState<number | null>(null);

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

    const lang = ((i18n.language || 'fr').slice(0, 2).toLowerCase() as SupportedLang);
    const normalizedLang: SupportedLang = lang === 'en' || lang === 'pt' ? lang : 'fr';

    const atomicSteps = useMemo(() => {
        if (!recipe) return [];
        return atomizeRecipeSteps(recipe, normalizedLang);
    }, [recipe, normalizedLang]);

    const historySegments = useMemo(() => {
        if (!recipe?.description) return null;
        return splitHistoricalPreview(recipe.description, 450);
    }, [recipe?.description]);

    useEffect(() => {
        if (!recipe) return;

        // Reset collapsible panels & ingredient selection when switching recipes
        setShowHistory(false);
        setShowSubstitutions(false);
        setSelectedVariantIdx(null);
        setSelectedIngredients(new Set());
        setJustAddedCount(0);
        setActivePeek(null);

        // Check if launched directly in "Recuisiner" mode from Profile
        if (searchParams.get('cook') === 'true') {
            restoredTimerRef.current = null;
            setCurrentStepIndex(0);
            setIsCookingMode(true);
            setSearchParams({}, { replace: true });
        }

        // Check if there is a paused session for this recipe
        const existingPaused = getPausedCookingSession();
        if (existingPaused && existingPaused.recipeId === recipe.id) {
            setPausedSession(existingPaused);
            if (searchParams.get('resume') === 'true') {
                restoredTimerRef.current = existingPaused.timerSecondsLeft;
                setCurrentStepIndex(
                    Math.min(existingPaused.currentStepIndex, Math.max(0, atomicSteps.length - 1))
                );
                setIsCookingMode(true);
                setSearchParams({}, { replace: true });
            }
        } else {
            setPausedSession(null);
        }

        // Load comments (local defaults + live Supabase community comments)
        const storageKey = `recipe_comments_${recipe.id}`;
        let localComments: RecipeComment[] = [];
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            try {
                localComments = JSON.parse(saved);
            } catch {
                localComments = getDefaultComments(recipe.title);
            }
        } else {
            localComments = getDefaultComments(recipe.title);
            localStorage.setItem(storageKey, JSON.stringify(localComments));
        }
        setComments(localComments);

        let cancelled = false;
        void fetchCloudComments(recipe.id).then((cloudComments) => {
            if (cancelled || !cloudComments || cloudComments.length === 0) return;
            const mapped: RecipeComment[] = cloudComments.map((c) => ({
                id: c.id,
                userName: c.userName,
                userAvatar: c.userAvatar,
                text: c.text,
                date: new Date(c.createdAt).toLocaleDateString(
                    normalizedLang === 'en' ? 'en-US' : normalizedLang === 'pt' ? 'pt-BR' : 'fr-FR',
                    { day: 'numeric', month: 'short' }
                ),
                isCurrentUser: Boolean(user && c.userId === user.id),
            }));
            const cloudIds = new Set(mapped.map((m) => m.id));
            const merged = [...mapped, ...localComments.filter((lc) => !cloudIds.has(lc.id))];
            setComments(merged);
        });

        // Load collections
        setCollections(getUserCollections());
        return () => {
            cancelled = true;
        };
    }, [recipe, atomicSteps.length, user, normalizedLang]);

    useEffect(() => {
        if (recipe && isRecipeCooked(recipe.id)) {
            setHasCompletedRecipe(true);
        }
    }, [recipe, isRecipeCooked]);

    // Cooking Step Timer Synchronization
    useEffect(() => {
        if (!isCookingMode || !recipe) return;

        const currentStep = atomicSteps[currentStepIndex];
        clearInterval(timerIntervalRef.current);
        setIsTimerRunning(false);
        setTimerFinished(false);

        if (restoredTimerRef.current !== null) {
            setTimerSecondsLeft(restoredTimerRef.current);
            restoredTimerRef.current = null;
        } else if (currentStep && currentStep.durationMinutes && currentStep.durationMinutes > 0) {
            setTimerSecondsLeft(currentStep.durationMinutes * 60);
        } else {
            setTimerSecondsLeft(0);
        }

        return () => clearInterval(timerIntervalRef.current);
    }, [isCookingMode, currentStepIndex, recipe, atomicSteps]);

    // Auto-save active cooking session so closing the app mid-recipe preserves progress
    useEffect(() => {
        if (!isCookingMode || !recipe || showCelebration) return;
        const sessionData: PausedCookingSession = {
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            recipeImage: recipe.image,
            currentStepIndex,
            totalSteps: atomicSteps.length,
            timerSecondsLeft,
            pausedAt: new Date().toISOString()
        };
        savePausedCookingSession(sessionData);
        setPausedSession(sessionData);
    }, [isCookingMode, currentStepIndex, timerSecondsLeft, recipe, showCelebration, atomicSteps.length]);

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

    // Scroll to top when recipe changes (or straight to #ingredients when coming from Favorites)
    useEffect(() => {
        if (location.hash === '#ingredients') {
            const el = document.getElementById('ingredients');
            if (el) {
                setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
                return;
            }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [id, location.hash]);

    if (!recipe) {
        return <div className="p-8 text-center uppercase font-serif tracking-widest mt-20 text-gray-400">{t('recipe.not_found')}</div>;
    }

    const isFavorite = effectiveFavorites.includes(recipe.id);
    const savory = isSavoryRecipe(recipe);
    const naturalRec = getNaturalAntiCubeRecommendation(recipe);
    const activeCountry = user?.country || (normalizedLang === 'pt' ? 'Diáspora / Europa' : 'Diaspora / Europe');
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

    const allIngredientsSelected =
        recipe.ingredients.length > 0 && selectedIngredients.size === recipe.ingredients.length;

    const handleToggleSelectAllIngredients = () => {
        if (allIngredientsSelected) {
            setSelectedIngredients(new Set());
        } else {
            setSelectedIngredients(new Set(recipe.ingredients.map((i) => i.name)));
        }
    };

    const handleAddToShoppingList = () => {
        if (selectedIngredients.size === 0) {
            showToast(t('recipe.toast_select_first'));
            return;
        }

        const chosenIngredients = recipe.ingredients.filter((ing) =>
            selectedIngredients.has(ing.name)
        );
        const adaptedIngredients = chosenIngredients.map((ing) => {
            if (naturalMode && savory && ingredientUsesIndustrialBouillon(ing.name)) {
                return {
                    name: `${naturalRec.baseName} (${ing.name})`,
                    quantity: ing.quantity,
                };
            }
            return ing;
        });
        const count = addIngredientsToShoppingList(recipe.title, recipe.id, adaptedIngredients);
        setSelectedIngredients(new Set());
        setJustAddedCount(count);
        showToast(
            naturalMode && savory
                ? t('recipe.toast_added_natural', { count })
                : t('recipe.toast_added_shopping', { count })
        );
    };

    const recipeUniverseParam =
        recipe.region === 'Amérique du Sud'
            ? 'bresil-latino'
            : recipe.region === 'Caraïbes et Antilles' || recipe.region === 'Océan Indien'
            ? 'antilles-ocean-indien'
            : 'afrique';

    const handleGoToPartnersWithSelection = () => {
        if (selectedIngredients.size > 0) {
            const chosenIngredients = recipe.ingredients
                .filter((ing) => selectedIngredients.has(ing.name))
                .map((ing) => {
                    if (naturalMode && savory && ingredientUsesIndustrialBouillon(ing.name)) {
                        return {
                            name: `${naturalRec.baseName} (${ing.name})`,
                            quantity: ing.quantity,
                        };
                    }
                    return ing;
                });
            addIngredientsToShoppingList(recipe.title, recipe.id, chosenIngredients);
        }
        navigate(
            selectedIngredients.size > 0
                ? `/favorites?tab=shopping&recipe=${encodeURIComponent(recipe.title)}&find=1`
                : `/partners?recipe=${encodeURIComponent(recipe.title)}&universe=${recipeUniverseParam}`
        );
    };

    const handleToggleCollection = (colId: string) => {
        const updated = toggleRecipeInCollection(colId, recipe.id);
        setCollections(updated);
    };

    const handleAddComment = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = newCommentText.trim();
        if (!trimmed) return;

        const authorName = user?.name || t('recipe.guest_gourmet');
        const authorAvatar =
            user?.avatar ||
            'https://api.dicebear.com/7.x/avataaars/svg?seed=' + encodeURIComponent(user?.name || 'Chef');

        let commentId = Date.now().toString();
        if (isCloudAccount && user) {
            const savedCloud = await insertCloudComment({
                recipeId: recipe.id,
                userId: user.id,
                authorName,
                authorAvatar,
                content: trimmed,
            });
            if (savedCloud) {
                commentId = savedCloud.id;
            }
        }

        const newComment: RecipeComment = {
            id: commentId,
            userName: authorName,
            userAvatar: authorAvatar,
            text: trimmed,
            date: t('recipe.just_now'),
            isCurrentUser: true,
        };

        const updated = [newComment, ...comments];
        setComments(updated);
        localStorage.setItem(`recipe_comments_${recipe.id}`, JSON.stringify(updated));
        setNewCommentText('');
    };

    const handleDeleteComment = async (commentId: string) => {
        if (isCloudAccount) {
            await deleteCloudComment(commentId);
        }
        const updated = comments.filter(c => c.id !== commentId);
        setComments(updated);
        localStorage.setItem(`recipe_comments_${recipe.id}`, JSON.stringify(updated));
    };

    const toggleIngredient = (name: string) => {
        const next = new Set(selectedIngredients);
        if (next.has(name)) {
            next.delete(name);
        } else {
            next.add(name);
        }
        setSelectedIngredients(next);
    };

    const startCooking = (stepIndex = 0) => {
        restoredTimerRef.current = null;
        setCurrentStepIndex(Math.min(Math.max(0, stepIndex), Math.max(0, atomicSteps.length - 1)));
        setIsCookingMode(true);
    };

    const resumeCooking = () => {
        if (!pausedSession) {
            startCooking(0);
            return;
        }
        restoredTimerRef.current = pausedSession.timerSecondsLeft;
        setCurrentStepIndex(Math.min(pausedSession.currentStepIndex, Math.max(0, atomicSteps.length - 1)));
        setIsCookingMode(true);
    };

    const pauseCooking = () => {
        const sessionData: PausedCookingSession = {
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            recipeImage: recipe.image,
            currentStepIndex,
            totalSteps: atomicSteps.length,
            timerSecondsLeft,
            pausedAt: new Date().toISOString()
        };
        savePausedCookingSession(sessionData);
        setPausedSession(sessionData);
        setIsTimerRunning(false);
        setIsCookingMode(false);
        showToast(t('recipe.toast_paused', { step: currentStepIndex + 1, total: atomicSteps.length }));
    };

    const nextStep = () => {
        if (currentStepIndex < atomicSteps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    const resetActiveTimer = () => {
        setIsTimerRunning(false);
        setTimerFinished(false);
        const stepDuration = atomicSteps[currentStepIndex]?.durationMinutes ?? 0;
        setTimerSecondsLeft(stepDuration * 60);
    };

    const finishRecipe = () => {
        clearPausedCookingSession();
        setPausedSession(null);
        markRecipeAsCooked(recipe.id);
        setHasCompletedRecipe(true);
        setShowCelebration(true);
    };

    return (
        <div className="bg-white min-h-screen pb-32">
            {/* Header Image & Controls — Fluid min-height so long titles never clip */}
            <div className="relative min-h-[24rem] h-auto w-full flex flex-col justify-between overflow-hidden">
                <motion.img
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={recipe.image}
                    alt={recipe.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/45" />

                {/* Top Nav Action Bar */}
                <div className="relative z-20 pt-6 px-6 flex items-center justify-between">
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
                            className="fixed top-6 left-1/2 -translate-x-1/2 z-[120] max-w-[90vw] px-5 py-3 bg-gray-900/95 backdrop-blur-md text-white rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold leading-snug text-center"
                        >
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{toastMessage}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Recipe Title & Origin */}
                <div className="relative z-10 px-6 sm:px-8 pt-24 pb-14 text-white max-w-xl mx-auto w-full">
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
                        className="text-3xl sm:text-4xl font-serif font-black leading-tight drop-shadow-md break-words"
                    >
                        {recipe.title}
                    </motion.h1>
                </div>
            </div>

            <div className="max-w-xl mx-auto px-6 sm:px-8 py-8 -mt-8 bg-white rounded-t-[3rem] shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.1)] relative z-10 h-auto min-h-fit">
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
                            {recipe.aliases.map((alias, i) => (
                                <span
                                    key={i}
                                    className="text-xs font-medium text-orange-950 bg-white/90 border border-orange-200/60 px-2.5 py-1 rounded-full shadow-xs break-words"
                                >
                                    {alias}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Interactive Protein & Dietary Variants Card (Avoids Duplicating Recipes) */}
                {recipe.variants && recipe.variants.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-4 sm:p-5 bg-gradient-to-br from-emerald-50/80 via-teal-50/40 to-white border border-emerald-200/70 rounded-3xl shadow-xs space-y-3"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs font-bold text-emerald-950 uppercase tracking-wider">
                                    <Repeat2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                    <span>{t('recipe.variants_title', 'Autres variantes de cette recette')}</span>
                                </div>
                                <p className="text-xs text-emerald-900/75 mt-1 leading-snug">
                                    {t('recipe.variants_sub', 'Même base aromatique, autre protéine ou option végétarienne — touchez une variante pour voir comment l\'adapter :')}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() => setSelectedVariantIdx(null)}
                                className={cn(
                                    'px-3 py-1.5 rounded-xl text-xs font-bold border transition-all',
                                    selectedVariantIdx === null
                                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                                        : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                                )}
                            >
                                {t('recipe.variants_original_pill', 'Recette originale')}
                            </button>
                            {recipe.variants.map((variant, idx) => {
                                const isActive = selectedVariantIdx === idx;
                                return (
                                    <button
                                        key={variant.name}
                                        type="button"
                                        onClick={() => setSelectedVariantIdx(isActive ? null : idx)}
                                        className={cn(
                                            'px-3 py-1.5 rounded-xl text-xs font-bold border transition-all',
                                            isActive
                                                ? 'bg-primary text-white border-primary shadow-xs'
                                                : 'bg-white text-gray-800 border-emerald-200/80 hover:border-primary/40 hover:text-primary'
                                        )}
                                    >
                                        {variant.protein}
                                    </button>
                                );
                            })}
                        </div>

                        <AnimatePresence mode="wait">
                            {selectedVariantIdx !== null && recipe.variants[selectedVariantIdx] && (
                                <motion.div
                                    key={selectedVariantIdx}
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -4 }}
                                    transition={{ duration: 0.18 }}
                                    className="p-3.5 rounded-2xl bg-white border border-emerald-200/80 shadow-2xs space-y-1.5"
                                >
                                    <p className="text-sm font-serif font-bold text-gray-900 leading-snug">
                                        ✨ {recipe.variants[selectedVariantIdx].name}
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                                        {recipe.variants[selectedVariantIdx].adaptation}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.section>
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
                        <span className="font-serif font-bold text-gray-900">{recipe.servings || 4} {t('common.persons')}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2">
                            <ChefHat className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('recipe.level')}</span>
                        <span className="font-serif font-bold text-gray-900">{t(`difficulty.${recipe.difficulty}`)}</span>
                    </div>
                </div>

                {/* Evocative Teaser + Fluid Cultural & Historical Context (Zero CSS Truncation) */}
                {(recipe.intro || historySegments) && (
                    <div className="mb-10 space-y-4 h-auto min-h-fit">
                        {recipe.intro && (
                            <p className="text-gray-800 font-serif italic text-base sm:text-lg leading-relaxed px-1 break-words">
                                « {recipe.intro} »
                            </p>
                        )}

                        {historySegments && (
                            <div className="p-5 sm:p-6 bg-gradient-to-br from-orange-50/80 to-amber-50/40 rounded-3xl border border-orange-100 h-auto min-h-fit space-y-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                        <BookOpen className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="text-sm font-serif font-bold text-gray-900 leading-snug">
                                            {t('recipe.history_title')}
                                        </h2>
                                        <p className="text-xs text-gray-500 font-medium leading-snug">
                                            {t('recipe.history_sub')}
                                        </p>
                                    </div>
                                </div>

                                <motion.div
                                    layout
                                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                                    className="h-auto min-h-fit text-gray-700 font-serif text-base leading-relaxed break-words"
                                >
                                    {historySegments.needsAccordion && !showHistory
                                        ? historySegments.preview
                                        : historySegments.fullText}
                                </motion.div>

                                {historySegments.needsAccordion && (
                                    <button
                                        type="button"
                                        onClick={() => setShowHistory(prev => !prev)}
                                        aria-expanded={showHistory}
                                        className="inline-flex items-center gap-1.5 pt-1 text-xs sm:text-sm font-bold text-primary hover:text-orange-700 transition-colors"
                                    >
                                        <span>
                                            {showHistory ? t('recipe.history_collapse') : t('recipe.history_read_more')}
                                        </span>
                                        <ChevronDown
                                            className={cn(
                                                "w-4 h-4 transition-transform duration-300",
                                                showHistory && "rotate-180"
                                            )}
                                        />
                                    </button>
                                )}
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
                        onClick={() => (pausedSession?.recipeId === recipe.id ? resumeCooking() : startCooking(0))}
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

                {/* Ingredients & Selective Shopping List Action */}
                <section id="ingredients" className="mb-12 scroll-mt-20">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                            {t('recipe.ingredients')}
                        </h2>
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] font-sans font-bold text-primary bg-orange-50 border border-orange-200/70 px-2.5 py-1 rounded-full">
                                {t('recipe.selected_count', {
                                    selected: selectedIngredients.size,
                                    total: recipe.ingredients.length,
                                })}
                            </span>
                        </div>
                    </div>

                    {/* Selection Bar: Clear prompt + dedicated Select All / Deselect All toggle */}
                    <div className="mb-4 p-3 rounded-2xl bg-gray-50 border border-gray-100 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs text-gray-600 leading-snug break-words flex-1 min-w-[180px]">
                            {t('recipe.select_ingredients_hint')}
                        </p>
                        <button
                            type="button"
                            onClick={handleToggleSelectAllIngredients}
                            className={cn(
                                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95 shrink-0',
                                allIngredientsSelected
                                    ? 'bg-gray-900 text-white border-gray-900'
                                    : 'bg-white text-gray-800 border-gray-200 hover:border-primary/40 hover:text-primary'
                            )}
                        >
                            {allIngredientsSelected ? (
                                <CheckSquare className="w-3.5 h-3.5" />
                            ) : (
                                <Square className="w-3.5 h-3.5" />
                            )}
                            <span>
                                {allIngredientsSelected
                                    ? t('recipe.deselect_all_ingredients')
                                    : t('recipe.select_all_ingredients')}
                            </span>
                        </button>
                    </div>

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
                                        initial={{ opacity: 0, y: -6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        className="h-auto min-h-fit"
                                    >
                                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs sm:text-sm space-y-2 h-auto min-h-fit">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="font-bold flex items-center gap-1.5 leading-snug break-words">
                                                    <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                                    {t('recipe.natural_rec_label', { name: naturalRec.baseName })}
                                                </span>
                                                <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-full shrink-0">
                                                    {naturalRec.sodiumReduction}
                                                </span>
                                            </div>
                                            <p className="text-xs text-emerald-800 leading-relaxed break-words">
                                                {naturalRec.benefit}
                                            </p>
                                            <Link
                                                to={`/recipe/${naturalRec.baseId}`}
                                                className="inline-block text-xs font-bold text-emerald-700 hover:underline pt-0.5"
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
                                        initial={{ opacity: 0, y: -6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        className="h-auto min-h-fit"
                                    >
                                        <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-3 h-auto min-h-fit">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                                                    {t('recipe.adaptations_title', { country: activeCountry })}
                                                </p>
                                                {isLocalContext && (
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                                        {t('recipe.available_locally')}
                                                    </span>
                                                )}
                                            </div>
                                            {isLocalContext && (
                                                <p className="text-xs text-gray-600 italic leading-relaxed break-words">
                                                    {t('recipe.local_context_note', { country: activeCountry })}
                                                </p>
                                            )}
                                            <div className="space-y-2.5">
                                                {substitutions.map((sub) => (
                                                    <div key={sub.keyTerm} className="bg-white p-3.5 rounded-xl border border-orange-100 text-xs sm:text-sm h-auto min-h-fit">
                                                        <p className="font-bold text-gray-900 mb-1 leading-snug break-words">{sub.keyTerm}</p>
                                                        <p className="text-primary font-semibold mb-1 leading-relaxed break-words">
                                                            → {sub.substitute}
                                                        </p>
                                                        <p className="text-xs text-gray-600 leading-relaxed break-words">{sub.tip}</p>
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
                            const isSelected = selectedIngredients.has(ing.name);
                            const isBouillon = naturalMode && savory && ingredientUsesIndustrialBouillon(ing.name);
                            const displayName = isBouillon ? naturalRec.baseName : ing.name;
                            const matchingSub = substitutions.find((sub) =>
                                ing.name.toLowerCase().includes(sub.keyTerm.toLowerCase().split(' ')[0])
                            );
                            const quickPeek = getIngredientQuickPeek(
                                ing.name,
                                localizedGlossary,
                                normalizedLang,
                                matchingSub?.substitute
                            );
                            return (
                                <div
                                    key={ing.name}
                                    role="checkbox"
                                    tabIndex={0}
                                    aria-checked={isSelected}
                                    onClick={() => toggleIngredient(ing.name)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            toggleIngredient(ing.name);
                                        }
                                    }}
                                    className={cn(
                                        'w-full text-left flex items-center p-3.5 rounded-2xl border transition-all cursor-pointer active:scale-[0.99]',
                                        isSelected
                                            ? 'bg-orange-50/80 border-primary/50 shadow-2xs ring-1 ring-primary/15'
                                            : isBouillon
                                            ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-300'
                                            : 'bg-white border-gray-100 hover:border-primary/30'
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'mr-3 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all',
                                            isSelected
                                                ? 'bg-primary border-primary text-white shadow-xs scale-105'
                                                : isBouillon
                                                ? 'border-emerald-400 bg-white text-transparent'
                                                : 'border-gray-300 bg-white text-transparent'
                                        )}
                                    >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <span
                                                className={cn(
                                                    'font-medium text-sm sm:text-base leading-relaxed break-words transition-colors',
                                                    isSelected
                                                        ? 'text-gray-900 font-semibold'
                                                        : isBouillon
                                                        ? 'text-emerald-900 font-semibold'
                                                        : 'text-gray-700'
                                                )}
                                            >
                                                {displayName}
                                            </span>
                                            {quickPeek.isSpecialized && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActivePeek({
                                                            info: quickPeek,
                                                            quantity: ing.quantity,
                                                            rawName: ing.name,
                                                        });
                                                    }}
                                                    aria-label={t('recipe.ingredient_info_aria', { name: ing.name })}
                                                    title={t('recipe.ingredient_info_tooltip')}
                                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100/80 hover:bg-amber-200 text-amber-900 text-[10px] font-bold transition-colors shrink-0"
                                                >
                                                    <Info className="w-3 h-3" />
                                                    <span>{t('recipe.ingredient_info_pill')}</span>
                                                </button>
                                            )}
                                        </div>
                                        {isBouillon && (
                                            <span className="block text-xs text-emerald-700 font-medium leading-relaxed break-words mt-0.5">
                                                {t('recipe.replaces_bouillon', { name: ing.name })}
                                            </span>
                                        )}
                                    </div>
                                    <span
                                        className={cn(
                                            'text-xs font-bold uppercase tracking-tight ml-3 shrink-0 text-right max-w-[34%] break-words',
                                            isSelected ? 'text-primary' : 'text-gray-500'
                                        )}
                                    >
                                        {ing.quantity}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Add Selected Ingredients to Shopping List + Direct Partner Routing Bridge */}
                    <div className="mt-4 space-y-2.5">
                        <button
                            type="button"
                            onClick={handleAddToShoppingList}
                            className={cn(
                                'w-full py-3.5 px-4 border text-xs sm:text-sm font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-98 shadow-xs',
                                selectedIngredients.size > 0
                                    ? 'bg-primary hover:bg-orange-600 border-primary text-white shadow-md shadow-primary/20'
                                    : 'bg-gray-100 hover:bg-orange-50 border-gray-200 text-gray-500 hover:text-primary'
                            )}
                        >
                            <ShoppingCart className="w-4 h-4 shrink-0" />
                            <span>
                                {selectedIngredients.size > 0
                                    ? t(
                                          selectedIngredients.size === 1
                                              ? 'recipe.add_selected_shopping_one'
                                              : 'recipe.add_selected_shopping_other',
                                          { count: selectedIngredients.size }
                                      )
                                    : t('recipe.add_selected_empty')}
                            </span>
                        </button>

                        {justAddedCount > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2"
                            >
                                <span className="text-xs font-bold text-emerald-900 leading-snug">
                                    ✓ {t('recipe.just_added_ready', { count: justAddedCount })}
                                </span>
                                <Link
                                    to={`/favorites?tab=shopping&recipe=${encodeURIComponent(recipe.title)}&find=1`}
                                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shrink-0 transition-colors"
                                >
                                    {t('recipe.see_matching_partners')}
                                </Link>
                            </motion.div>
                        )}

                        <button
                            type="button"
                            onClick={handleGoToPartnersWithSelection}
                            className="w-full py-3 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl flex items-center justify-between gap-3 transition-all shadow-sm group"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                                    <Store className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 text-left">
                                    <p className="text-xs font-bold text-amber-300 leading-snug break-words">
                                        {selectedIngredients.size > 0
                                            ? t('partners.recipe_bridge_selected_title', {
                                                  count: selectedIngredients.size,
                                              })
                                            : t('partners.recipe_bridge_title')}
                                    </p>
                                    <p className="text-[11px] text-white/80 leading-snug break-words mt-0.5">
                                        {t('partners.recipe_bridge_sub')}
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                </section>

                {/* Atomic Steps Preview — Fluid, Untruncated, Clickable to Jump Straight into Cooking Mode */}
                <section className="mb-12 h-auto min-h-fit">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <h2 className="text-2xl font-serif font-bold">{t('recipe.preparation')}</h2>
                        <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-primary text-xs font-bold">
                            {t('recipe.steps_count_badge', { count: atomicSteps.length })}
                        </span>
                    </div>

                    <div className="space-y-5 relative">
                        <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-orange-100" />
                        {atomicSteps.map((step, idx) => (
                            <div
                                key={step.stepNumber}
                                onClick={() => startCooking(idx)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        startCooking(idx);
                                    }
                                }}
                                className="relative pl-12 group cursor-pointer h-auto min-h-fit"
                            >
                                <span className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white border-2 border-primary text-primary group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center font-serif font-bold text-sm z-10 shadow-2xs">
                                    {step.stepNumber}
                                </span>

                                <div className="p-4 rounded-2xl bg-gray-50/70 group-hover:bg-orange-50/60 border border-gray-100 group-hover:border-orange-200/80 transition-all space-y-2 h-auto min-h-fit">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-base font-serif font-bold text-gray-900 leading-snug break-words">
                                            {step.title}
                                        </h3>
                                        {step.durationMinutes && step.durationMinutes > 0 && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100/90 text-orange-900 text-xs font-bold shrink-0">
                                                <Clock className="w-3 h-3" />
                                                {step.durationMinutes} min
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base break-words">
                                        {step.instruction}
                                    </p>

                                    {step.tip && (
                                        <div className="flex items-start gap-2 pt-2 mt-1 border-t border-orange-100/80 text-amber-900 text-xs sm:text-sm leading-relaxed">
                                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                            <span className="break-words">{step.tip}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Practical Tips / Secrets de Chef */}
                {recipe.practicalTips && recipe.practicalTips.length > 0 && (
                    <section className="mb-12 h-auto min-h-fit">
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-[2.5rem] p-6 sm:p-8 border border-orange-100 relative h-auto min-h-fit">
                            <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[2.5rem] pointer-events-none">
                                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
                            </div>

                            <div className="relative flex items-center gap-3 mb-5">
                                <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg font-serif font-bold text-gray-900 leading-snug">{t('recipe.chef_secrets')}</h2>
                            </div>

                            <ul className="relative space-y-3">
                                {recipe.practicalTips.map((tip, idx) => (
                                    <li key={idx} className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium break-words">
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
                                <p className="text-xs font-bold text-gray-900 break-words">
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
                                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                                            <h4 className="font-bold text-xs text-gray-900 break-words">{comment.userName}</h4>
                                            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-tight">{comment.date}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed break-words">{comment.text}</p>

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

            {/* FULLSCREEN COOKING MODE OVERLAY WITH ATOMIC STEPS, TIMER & OVERVIEW */}
            <CookingModeModal
                isOpen={isCookingMode}
                recipeTitle={recipe.title}
                steps={atomicSteps}
                currentStepIndex={currentStepIndex}
                timerSecondsLeft={timerSecondsLeft}
                isTimerRunning={isTimerRunning}
                timerFinished={timerFinished}
                onSelectStep={(idx) => setCurrentStepIndex(idx)}
                onPrevStep={prevStep}
                onNextStep={nextStep}
                onToggleTimer={() => setIsTimerRunning((r) => !r)}
                onResetTimer={resetActiveTimer}
                onPauseCooking={pauseCooking}
                onFinishRecipe={finishRecipe}
            />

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

            {/* INGREDIENT QUICK-PEEK DISCOVERY SHEET (for unfamiliar / specialized ingredients) */}
            <AnimatePresence>
                {activePeek && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActivePeek(null)}
                        className="fixed inset-0 z-[115] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 40, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1.5',
                                            activePeek.info.whereToFind === 'partner'
                                                ? 'bg-orange-100 text-primary'
                                                : 'bg-emerald-100 text-emerald-700'
                                        )}
                                    >
                                        <Store className="w-3 h-3" />
                                        {activePeek.info.whereToFind === 'partner'
                                            ? t('recipe.peek_where_partner')
                                            : t('recipe.peek_where_supermarket')}
                                    </span>
                                    <h3 className="text-xl font-serif font-black text-gray-900 leading-snug break-words">
                                        {activePeek.info.canonical?.label[normalizedLang] || activePeek.info.name}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setActivePeek(null)}
                                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 shrink-0"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {activePeek.info.description && (
                                <p className="text-sm text-gray-700 leading-relaxed break-words">
                                    {activePeek.info.description}
                                </p>
                            )}

                            {activePeek.info.aliases.length > 0 && (
                                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-900">
                                        {t('recipe.peek_aliases_title')}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {activePeek.info.aliases.map((alias) => (
                                            <span
                                                key={alias}
                                                className="px-2.5 py-1 rounded-full bg-white border border-amber-200 text-xs font-semibold text-amber-950"
                                            >
                                                {alias}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activePeek.info.substituteHint && (
                                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 flex items-start gap-2.5">
                                    <ArrowLeftRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-0.5">
                                            {t('recipe.peek_substitute_title')}
                                        </p>
                                        <p className="text-xs text-emerald-950 leading-relaxed break-words">
                                            {activePeek.info.substituteHint}
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => {
                                        toggleIngredient(activePeek.rawName);
                                        setActivePeek(null);
                                    }}
                                    className={cn(
                                        'py-3 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all',
                                        selectedIngredients.has(activePeek.rawName)
                                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                            : 'bg-orange-50 border-orange-200 text-primary hover:bg-orange-100'
                                    )}
                                >
                                    <Check className="w-4 h-4" />
                                    <span>
                                        {selectedIngredients.has(activePeek.rawName)
                                            ? t('recipe.peek_already_checked')
                                            : t('recipe.peek_check_btn')}
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        addIngredientsToShoppingList(recipe.title, recipe.id, [
                                            { name: activePeek.rawName, quantity: activePeek.quantity },
                                        ]);
                                        setActivePeek(null);
                                        navigate(
                                            `/favorites?tab=shopping&recipe=${encodeURIComponent(recipe.title)}&find=1`
                                        );
                                    }}
                                    className="py-3 px-4 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                                >
                                    <Store className="w-4 h-4 text-amber-400" />
                                    <span>{t('recipe.peek_find_partner')}</span>
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CELEBRATION MODAL */}
            <AnimatePresence>
                {showCelebration && (
                    <RecipeCelebrationModal
                        recipe={recipe}
                        totalSteps={atomicSteps.length}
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
