import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChefHat,
    Heart,
    Clock,
    Utensils,
    Settings,
    Award,
    LogOut,
    Flame,
    Globe2,
    Check,
    X,
    Camera,
    Lock,
    LogIn,
    Share2,
    BookOpen,
    MapPin,
    Upload,
    RotateCcw,
    StickyNote,
    SlidersHorizontal,
    Sparkles,
    ChevronRight,
    Info,
    Mail,
    ShieldAlert,
    Cloud,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth, type CookedRecipeRecord } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { PRESET_AVATARS } from '../data/avatars';
import { POPULAR_COUNTRIES, compressAvatarFile } from '../lib/imageUtils';
import { getLocalizedBadges, computeChefLevel, type Badge } from '../data/badges';
import { RecipeCard } from '../components/ui/RecipeCard';
import { Pimentometre } from '../components/ui/Pimentometre';
import { SocialLinks } from '../components/ui/SocialLinks';
import { useTranslation } from 'react-i18next';
import { useLocalizedRecipes } from '../lib/localizedData';
import type { Recipe } from '../types';

type CookedRecipeWithMeta = Recipe & {
    completedAt: string;
    satisfaction?: number;
    personalNote?: string;
    cookCount?: number;
};

const SATISFACTION_PRESETS = [60, 75, 85, 95, 100];

export function ProfilePage() {
    const {
        user,
        isAuthenticated,
        isCloudAccount,
        effectiveFavorites,
        effectiveCooked,
        effectiveBadges,
        effectiveSpiceLevel,
        effectiveDiets,
        setSpiceLevel,
        setDiets,
        updateUser,
        updateCookedRecipeFeedback,
        logout,
        loginDemo,
    } = useAuth();
    const { t, i18n } = useTranslation();
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const localizedRecipes = useLocalizedRecipes();

    const [isEditing, setIsEditing] = useState(false);
    const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
    const [activeTab, setActiveTab] = useState<'cooked' | 'favorites'>('cooked');
    const [copiedLink, setCopiedLink] = useState(false);
    const [photoError, setPhotoError] = useState<string | null>(null);
    const [editingFeedbackId, setEditingFeedbackId] = useState<string | null>(null);
    const [draftSatisfaction, setDraftSatisfaction] = useState<number>(90);
    const [draftNote, setDraftNote] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const badgesScrollRef = useRef<HTMLDivElement>(null);
    const inProgressBadgeRef = useRef<HTMLButtonElement>(null);

    const localizedBadges = useMemo(() => getLocalizedBadges(lang), [lang]);

    // Order badges in a single timeline row: [unlocked...] -> [current in-progress (centered)] -> [upcoming locked...]
    const { orderedBadges, inProgressBadgeId } = useMemo(() => {
        const unlocked = localizedBadges.filter((b) => effectiveBadges.includes(b.id));
        const locked = localizedBadges.filter((b) => !effectiveBadges.includes(b.id));
        const currentFocus = locked[0] || unlocked[unlocked.length - 1] || localizedBadges[0];
        const ordered = [...unlocked, ...locked];
        return {
            orderedBadges: ordered,
            inProgressBadgeId: currentFocus?.id || null,
        };
    }, [localizedBadges, effectiveBadges]);

    // Horizontally center the in-progress badge on mount / badge change (without hijacking vertical page scroll)
    useEffect(() => {
        const container = badgesScrollRef.current;
        const target = inProgressBadgeRef.current;
        if (!container || !target) return;
        const raf = requestAnimationFrame(() => {
            const left = target.offsetLeft - container.clientWidth / 2 + target.clientWidth / 2;
            container.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
        });
        return () => cancelAnimationFrame(raf);
    }, [inProgressBadgeId, effectiveBadges.length]);

    // Edit form state
    const [editData, setEditData] = useState({
        name: user?.name || 'Chef Savoureux',
        firstName: user?.firstName || user?.name?.split(' ')[0] || '',
        lastName: user?.lastName || user?.name?.split(' ').slice(1).join(' ') || '',
        age: user?.age ? String(user.age) : '',
        country: user?.country || 'Bénin',
        bio: user?.bio || 'Passionné des trésors culinaires africains.',
        avatar: user?.avatar || PRESET_AVATARS[0].url,
        cookingLevel: user?.cookingLevel || 'Intermediate',
        spiceLevel: user?.preferences?.spiceLevel || 'hot',
        favoriteRegion: user?.preferences?.favoriteRegion || 'Afrique de l’Ouest',
        diets: user?.preferences?.diets || ['Halal', 'Fait Maison'],
    });

    useEffect(() => {
        if (user) {
            setEditData({
                name: user.name,
                firstName: user.firstName || user.name.split(' ')[0] || '',
                lastName: user.lastName || user.name.split(' ').slice(1).join(' ') || '',
                age: user.age ? String(user.age) : '',
                country: user.country || 'Bénin',
                bio: user.bio || 'Passionné des trésors culinaires africains.',
                avatar: user.avatar || PRESET_AVATARS[0].url,
                cookingLevel: user.cookingLevel || 'Intermediate',
                spiceLevel: user.preferences?.spiceLevel || 'hot',
                favoriteRegion: user.preferences?.favoriteRegion || 'Afrique de l’Ouest',
                diets: user.preferences?.diets || ['Halal', 'Fait Maison'],
            });
        }
    }, [user]);

    const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setPhotoError(null);
        try {
            const compressed = await compressAvatarFile(file, 256, 0.82);
            setEditData((prev) => ({ ...prev, avatar: compressed }));
        } catch (err: any) {
            setPhotoError(err?.message || t('auth.err_create'));
        }
    };

    const handleSave = () => {
        const fullName = `${editData.firstName.trim()} ${editData.lastName.trim()}`.trim() || editData.name;
        const parsedAge = editData.age ? Number(editData.age) : undefined;
        updateUser({
            name: fullName,
            firstName: editData.firstName.trim(),
            lastName: editData.lastName.trim(),
            age: parsedAge && !Number.isNaN(parsedAge) ? parsedAge : undefined,
            country: editData.country.trim(),
            bio: editData.bio,
            avatar: editData.avatar,
            cookingLevel: editData.cookingLevel as any,
            preferences: {
                spiceLevel: editData.spiceLevel as any,
                favoriteRegion: editData.favoriteRegion,
                diets: editData.diets,
            },
        });
        setIsEditing(false);
    };

    // Calculate chef level & progression
    const chefLevelInfo = computeChefLevel(effectiveCooked.length, lang);

    // Recipes cooked with satisfaction & personal reminder notes
    const cookedRecipeObjects = effectiveCooked
        .map((entry: CookedRecipeRecord) => {
            const recipe = localizedRecipes.find((r) => r.id === entry.recipeId);
            return recipe
                ? {
                      ...recipe,
                      completedAt: entry.completedAt,
                      satisfaction: entry.satisfaction,
                      personalNote: entry.personalNote,
                      cookCount: entry.cookCount,
                  }
                : null;
        })
        .filter(Boolean) as CookedRecipeWithMeta[];

    const openFeedbackEditor = (recipe: CookedRecipeWithMeta) => {
        setEditingFeedbackId(recipe.id);
        setDraftSatisfaction(recipe.satisfaction ?? 90);
        setDraftNote(recipe.personalNote ?? '');
    };

    const handleSaveFeedback = (recipeId: string) => {
        updateCookedRecipeFeedback(recipeId, {
            satisfaction: draftSatisfaction,
            personalNote: draftNote.trim(),
        });
        setEditingFeedbackId(null);
    };

    const noteSuggestions = useMemo(
        () => [
            t('profile.note_suggestion_1'),
            t('profile.note_suggestion_2'),
            t('profile.note_suggestion_3'),
            t('profile.note_suggestion_4'),
            t('profile.note_suggestion_5'),
        ],
        [t]
    );

    const handleAppendSuggestion = (suggestion: string) => {
        setDraftNote((prev) => {
            const clean = prev.trim();
            if (!clean) return suggestion;
            if (clean.toLowerCase().includes(suggestion.toLowerCase())) return prev;
            return `${clean} • ${suggestion}`;
        });
    };

    // Recipes favorited
    const favoriteRecipeObjects = localizedRecipes.filter((r) => effectiveFavorites.includes(r.id));

    // Total cooked time
    const totalCookedMinutes = cookedRecipeObjects.reduce(
        (acc, r) => acc + (r.prepTime + r.cookTime),
        0
    );
    const formattedCookedHours =
        totalCookedMinutes > 60
            ? `${Math.floor(totalCookedMinutes / 60)}h${totalCookedMinutes % 60 > 0 ? (totalCookedMinutes % 60) + 'm' : ''}`
            : `${totalCookedMinutes} ${t('common.minutes')}`;

    const stats = [
        {
            label: t('profile.stat_cooked'),
            value: effectiveCooked.length.toString(),
            icon: Utensils,
            color: 'text-orange-500',
            bg: 'bg-orange-50',
        },
        {
            label: t('profile.stat_favorites'),
            value: effectiveFavorites.length.toString(),
            icon: Heart,
            color: 'text-rose-500',
            bg: 'bg-rose-50',
        },
        {
            label: t('profile.stat_time'),
            value: totalCookedMinutes > 0 ? formattedCookedHours : `0 ${t('common.minutes')}`,
            icon: Clock,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
        },
        {
            label: t('profile.stat_badges'),
            value: `${effectiveBadges.length}/${localizedBadges.length}`,
            icon: Award,
            color: 'text-purple-500',
            bg: 'bg-purple-50',
        },
    ];

    const handleQuickSpiceChange = (level: 'mild' | 'medium' | 'hot' | 'volcano') => {
        setEditData((prev) => ({ ...prev, spiceLevel: level }));
        setSpiceLevel(level);
    };

    const handleDietToggle = (diet: string) => {
        const currentDiets = effectiveDiets || [];
        const nextDiets = currentDiets.includes(diet)
            ? currentDiets.filter((d) => d !== diet)
            : [...currentDiets, diet];
        setEditData((prev) => ({ ...prev, diets: nextDiets }));
        setDiets(nextDiets);
    };

    const handleShareProfile = async () => {
        const shareData = {
            title: t('home.title'),
            text: `${t('home.title')} — ${effectiveCooked.length} ${t('profile.stat_cooked')}, ${effectiveBadges.length} ${t('profile.stat_badges')} 🍲✨`,
            url: window.location.href,
        };
        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                // ignore
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2000);
        }
    };

    const toggleLanguage = (newLang: string) => {
        i18n.changeLanguage(newLang);
    };

    const dateLocale = lang === 'en' ? 'en-US' : lang === 'pt' ? 'pt-BR' : 'fr-FR';

    return (
        <div className="min-h-screen bg-gray-50/50 pb-36">
            {/* Header Profil */}
            <div className="bg-white px-6 pt-12 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-gray-100">
                {/* Guest banner if not authenticated */}
                {!isAuthenticated && (
                    <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-between shadow-lg shadow-orange-500/20">
                        <div>
                            <p className="font-bold text-sm">{t('profile.guest_mode')}</p>
                            <p className="text-xs text-white/90">{t('profile.guest_sub')}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={loginDemo}
                                className="px-3 py-1.5 bg-white text-primary text-xs font-bold rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
                            >
                                {t('profile.demo_btn')}
                            </button>
                            <Link
                                to="/login"
                                className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors text-white"
                                title={t('auth.login_btn')}
                            >
                                <LogIn className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Top Info Bar */}
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-[1.8rem] bg-gradient-to-tr from-primary to-amber-400 p-1 shadow-lg shadow-orange-500/20">
                                <div className="w-full h-full rounded-[1.6rem] bg-white overflow-hidden">
                                    <img
                                        src={
                                            user?.avatar ||
                                            'https://api.dicebear.com/7.x/avataaars/svg?seed=GuestChef'
                                        }
                                        alt="Avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-xl flex items-center justify-center shadow-md border border-gray-50">
                                <ChefHat className="w-4 h-4 text-primary" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-serif font-black text-gray-900 leading-tight">
                                {user ? user.name : t('profile.chef_explorer')}
                            </h1>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                                    {chefLevelInfo.title}
                                </span>
                                {isCloudAccount && (
                                    <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-bold px-2 py-0.5 rounded-lg">
                                        <Cloud className="w-3 h-3" />
                                        {t('profile.cloud_synced_badge')}
                                    </span>
                                )}
                                {(user?.country || user?.age) && (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-gray-500 font-semibold">
                                        <MapPin className="w-3 h-3 text-primary" />
                                        {[user?.country, user?.age ? t('profile.years_old', { age: user.age }) : null].filter(Boolean).join(' • ')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {isAuthenticated && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="p-2.5 bg-gray-50 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                                title={t('profile.edit_title')}
                            >
                                <Settings className="w-5 h-5" />
                            </button>
                        )}
                        <button
                            onClick={handleShareProfile}
                            className="p-2.5 bg-gray-50 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                        >
                            <Share2 className="w-5 h-5" />
                        </button>
                        {isAuthenticated && (
                            <button
                                onClick={() => void logout()}
                                className="p-2.5 bg-rose-50 rounded-xl text-rose-400 hover:text-rose-600 hover:bg-rose-100 transition-colors"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {copiedLink && (
                    <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4 text-xs font-bold text-center text-primary bg-primary/10 py-1.5 rounded-xl"
                    >
                        {t('profile.link_copied')}
                    </motion.div>
                )}

                {/* Bio Section */}
                <p className="text-gray-600 text-xs italic mb-6 px-3 py-2 bg-orange-50/50 rounded-xl border border-orange-100/40">
                    « {user?.bio || editData.bio} »
                </p>

                {/* Progression Bar */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                    <div className="flex justify-between items-end mb-2">
                        <div>
                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                                {t('profile.progression_label')}
                            </p>
                            <p className="text-xs font-bold text-gray-800">
                                {t('profile.objective', { level: chefLevelInfo.nextLevel })}
                            </p>
                        </div>
                        <p className="text-xs font-black text-primary">{chefLevelInfo.progress}%</p>
                    </div>
                    <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-gray-100">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${chefLevelInfo.progress}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className={`h-full bg-gradient-to-r ${chefLevelInfo.color}`}
                        />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2 text-right">
                        {t(effectiveCooked.length > 1 ? 'profile.cooked_progress_plural' : 'profile.cooked_progress', {
                            count: effectiveCooked.length,
                            remaining: Math.max(1, chefLevelInfo.targetCount - effectiveCooked.length),
                        })}
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-2.5">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex flex-col items-center bg-gray-50/80 p-3 rounded-2xl border border-gray-100/60"
                        >
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-1.5 shadow-sm', stat.bg)}>
                                <stat.icon className={cn('w-4 h-4', stat.color)} />
                            </div>
                            <span className="text-sm font-serif font-black text-gray-900">{stat.value}</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">{stat.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Badges Section — Single-row horizontal timeline with in-progress badge centered */}
            <section className="mt-8">
                <div className="px-6 flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        <h2 className="text-xl font-serif font-bold text-gray-900">{t('profile.badges_title')}</h2>
                    </div>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg">
                        {t('profile.badges_unlocked', { unlocked: effectiveBadges.length, total: localizedBadges.length })}
                    </span>
                </div>

                <p className="px-6 text-[11px] text-gray-500 mb-3 flex items-center gap-1.5">
                    <span>{t('profile.badges_swipe_hint')}</span>
                </p>

                <div className="bg-white py-4 border-y border-gray-100 shadow-xs">
                    <div
                        ref={badgesScrollRef}
                        className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory px-[18%] sm:px-[28%] py-2 scrollbar-hide"
                    >
                        {orderedBadges.map((badge) => {
                            const isUnlocked = effectiveBadges.includes(badge.id);
                            const isInProgress = badge.id === inProgressBadgeId && !isUnlocked;
                            const isCenteredSpotlight = badge.id === inProgressBadgeId;

                            return (
                                <button
                                    key={badge.id}
                                    ref={isCenteredSpotlight ? inProgressBadgeRef : undefined}
                                    type="button"
                                    onClick={() => setSelectedBadge(badge)}
                                    className={cn(
                                        'snap-center shrink-0 flex flex-col items-center justify-between rounded-3xl p-4 transition-all text-center relative border',
                                        isInProgress
                                            ? 'w-48 sm:w-52 bg-gradient-to-b from-orange-50/90 via-amber-50/40 to-white border-2 border-primary shadow-lg shadow-orange-500/15 scale-[1.02]'
                                            : isUnlocked
                                            ? 'w-36 sm:w-40 bg-gradient-to-b from-emerald-50/60 to-white border-emerald-200/80 shadow-xs hover:scale-[1.02]'
                                            : 'w-36 sm:w-40 bg-gray-50/90 border-gray-200/70 opacity-60 grayscale hover:opacity-85'
                                    )}
                                >
                                    {/* Status Pill */}
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider mb-2.5',
                                            isInProgress
                                                ? 'bg-primary text-white shadow-xs'
                                                : isUnlocked
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-gray-200 text-gray-600'
                                        )}
                                    >
                                        {isInProgress
                                            ? t('profile.badge_in_progress')
                                            : isUnlocked
                                            ? t('profile.badge_acquired_short')
                                            : t('profile.badge_to_unlock_short')}
                                    </span>

                                    {/* Badge Icon */}
                                    <div
                                        className={cn(
                                            'rounded-2xl flex items-center justify-center shadow-sm mb-2.5 relative border transition-colors',
                                            isInProgress
                                                ? 'w-16 h-16 text-3xl bg-white border-orange-200 ring-4 ring-primary/15'
                                                : isUnlocked
                                                ? 'w-14 h-14 text-2xl bg-gradient-to-tr from-orange-100 via-amber-50 to-orange-50 border-orange-200'
                                                : 'w-14 h-14 text-2xl bg-gray-100 border-gray-200'
                                        )}
                                    >
                                        <span>{badge.emoji}</span>
                                        {isUnlocked && (
                                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        )}
                                        {!isUnlocked && !isInProgress && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-600 text-white rounded-full flex items-center justify-center border-2 border-white">
                                                <Lock className="w-2.5 h-2.5" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Full Title & Goal Hint (zero truncation) */}
                                    <div className="w-full space-y-1">
                                        <p
                                            className={cn(
                                                'font-serif font-bold leading-snug break-words',
                                                isInProgress ? 'text-sm text-gray-900' : 'text-xs text-gray-800'
                                            )}
                                        >
                                            {badge.title}
                                        </p>
                                        {isInProgress && (
                                            <p className="text-[11px] text-orange-900/80 leading-snug break-words font-medium">
                                                {badge.hint}
                                            </p>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Préférences Culinaires & Pimentomètre */}
            <section className="px-6 mt-8">
                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Flame className="w-5 h-5 text-orange-500" />
                            <h2 className="text-lg font-serif font-bold text-gray-900">{t('profile.spice_title')}</h2>
                        </div>
                        <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            {t('profile.personalized')}
                        </span>
                    </div>

                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                        {t('profile.spice_desc')}
                    </p>

                    {/* Redesigned Interactive Pimentomètre */}
                    <Pimentometre
                        variant="full"
                        value={effectiveSpiceLevel}
                        onChange={handleQuickSpiceChange}
                        recipes={localizedRecipes}
                        className="mb-6"
                    />

                    {/* Diets & Preferences Tags */}
                    <div className="pt-4 border-t border-gray-100">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                            {t('profile.diets_title')}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['100% Naturel (Sans Cubes)', 'Halal', 'Végétarien', 'Sans Piment', 'Sans Gluten', 'Pescétarien', 'Fait Maison'].map(
                                (diet) => {
                                    const active = (effectiveDiets || []).includes(diet);
                                    return (
                                        <button
                                            key={diet}
                                            type="button"
                                            onClick={() => handleDietToggle(diet)}
                                            className={cn(
                                                'px-3 py-1.5 rounded-xl text-xs font-bold transition-all border',
                                                active
                                                    ? 'bg-primary text-white border-primary shadow-sm'
                                                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
                                            )}
                                        >
                                            {t(`diets.${diet}`, diet)} {active && '✓'}
                                        </button>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Carnet de Chef : Onglets Plats Cuisinés & Favoris */}
            <section className="px-6 mt-8">
                <div className="flex gap-2 mb-4 bg-gray-100/80 p-1.5 rounded-2xl">
                    <button
                        type="button"
                        onClick={() => setActiveTab('cooked')}
                        className={cn(
                            'flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5',
                            activeTab === 'cooked'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                        )}
                    >
                        <Utensils className="w-3.5 h-3.5 text-primary" />
                        <span>{t('profile.tab_cooked')} ({cookedRecipeObjects.length})</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('favorites')}
                        className={cn(
                            'flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5',
                            activeTab === 'favorites'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                        )}
                    >
                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                        <span>{t('profile.tab_favorites')} ({favoriteRecipeObjects.length})</span>
                    </button>
                </div>

                {activeTab === 'cooked' ? (
                    cookedRecipeObjects.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            {cookedRecipeObjects.map((recipe) => {
                                const isEditingThis = editingFeedbackId === recipe.id;
                                const sat = recipe.satisfaction;
                                const satColorClass =
                                    sat === undefined
                                        ? 'text-gray-500 bg-gray-100'
                                        : sat >= 80
                                        ? 'text-emerald-700 bg-emerald-100'
                                        : sat >= 55
                                        ? 'text-amber-800 bg-amber-100'
                                        : 'text-rose-700 bg-rose-100';
                                const satBarClass =
                                    sat === undefined
                                        ? 'bg-gray-300'
                                        : sat >= 80
                                        ? 'from-emerald-400 to-emerald-600'
                                        : sat >= 55
                                        ? 'from-amber-400 to-orange-500'
                                        : 'from-rose-400 to-rose-600';

                                return (
                                    <div
                                        key={recipe.id}
                                        className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-3.5"
                                    >
                                        {/* Recipe Top Info */}
                                        <Link
                                            to={`/recipe/${recipe.id}`}
                                            className="flex items-start gap-3.5 group"
                                        >
                                            <img
                                                src={recipe.image}
                                                alt={recipe.title}
                                                className="w-16 h-16 rounded-2xl object-cover shadow-sm shrink-0 group-hover:scale-105 transition-transform"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md uppercase tracking-wider">
                                                        {t('profile.success_badge')}
                                                    </span>
                                                    {recipe.cookCount && recipe.cookCount > 1 && (
                                                        <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-50 text-primary rounded-md">
                                                            ×{recipe.cookCount}
                                                        </span>
                                                    )}
                                                    <span className="text-[11px] text-gray-400">
                                                        {recipe.completedAt
                                                            ? new Date(recipe.completedAt).toLocaleDateString(dateLocale, {
                                                                  day: 'numeric',
                                                                  month: 'short',
                                                              })
                                                            : t('profile.recently')}
                                                    </span>
                                                </div>
                                                <h3 className="font-serif font-bold text-gray-900 text-base leading-snug break-words group-hover:text-primary transition-colors">
                                                    {recipe.title}
                                                </h3>
                                                <p className="text-xs text-gray-400 mt-0.5">
                                                    {recipe.prepTime + recipe.cookTime} {t('common.minutes')} • {recipe.origin}
                                                </p>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors shrink-0 mt-1" />
                                        </Link>

                                        {/* Satisfaction % Display & Self-Reminder Memo */}
                                        {!isEditingThis ? (
                                            <div className="space-y-2.5 pt-2 border-t border-gray-100">
                                                {/* Satisfaction Bar */}
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className="flex-1 space-y-1.5">
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="text-[11px] font-bold text-gray-600">
                                                                {t('profile.satisfaction_label')}
                                                            </span>
                                                            <span
                                                                className={cn(
                                                                    'text-xs font-black px-2 py-0.5 rounded-full',
                                                                    satColorClass
                                                                )}
                                                            >
                                                                {sat !== undefined
                                                                    ? `${sat}%`
                                                                    : t('profile.satisfaction_unrated')}
                                                            </span>
                                                        </div>
                                                        <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                                                            <div
                                                                style={{ width: `${sat ?? 0}%` }}
                                                                className={cn(
                                                                    'h-full rounded-full bg-gradient-to-r transition-all duration-300',
                                                                    satBarClass
                                                                )}
                                                            />
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => openFeedbackEditor(recipe)}
                                                        className="px-2.5 py-1.5 rounded-xl bg-gray-50 hover:bg-orange-50 text-gray-600 hover:text-primary border border-gray-200/80 text-[11px] font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
                                                    >
                                                        <SlidersHorizontal className="w-3 h-3" />
                                                        {t('profile.edit_memo_btn')}
                                                    </button>
                                                </div>

                                                {/* Personal Self-Reminder Note */}
                                                {recipe.personalNote ? (
                                                    <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 flex items-start gap-2.5">
                                                        <StickyNote className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                        <div className="min-w-0 flex-1">
                                                            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800/80 mb-0.5">
                                                                {t('profile.next_time_memo')}
                                                            </p>
                                                            <p className="text-xs text-amber-950 leading-relaxed break-words">
                                                                {recipe.personalNote}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => openFeedbackEditor(recipe)}
                                                        className="w-full p-2.5 rounded-2xl bg-gray-50/80 hover:bg-amber-50/60 border border-dashed border-gray-200 hover:border-amber-300 text-left flex items-center gap-2 text-xs text-gray-500 hover:text-amber-900 transition-colors"
                                                    >
                                                        <StickyNote className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                                        <span>{t('profile.add_memo_placeholder')}</span>
                                                    </button>
                                                )}
                                            </div>
                                        ) : (
                                            /* Inline Satisfaction % + Auto-Suggestion Reminder Editor */
                                            <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-bold text-gray-900">
                                                        {t('profile.satisfaction_label')}
                                                    </span>
                                                    <span className="text-sm font-black text-primary">
                                                        {draftSatisfaction}%
                                                    </span>
                                                </div>

                                                <input
                                                    type="range"
                                                    min={0}
                                                    max={100}
                                                    step={5}
                                                    value={draftSatisfaction}
                                                    onChange={(e) => setDraftSatisfaction(Number(e.target.value))}
                                                    className="w-full accent-primary cursor-pointer"
                                                />

                                                <div className="flex flex-wrap gap-1.5">
                                                    {SATISFACTION_PRESETS.map((pct) => (
                                                        <button
                                                            key={pct}
                                                            type="button"
                                                            onClick={() => setDraftSatisfaction(pct)}
                                                            className={cn(
                                                                'px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all',
                                                                draftSatisfaction === pct
                                                                    ? 'bg-primary text-white border-primary'
                                                                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary/40'
                                                            )}
                                                        >
                                                            {pct}%
                                                        </button>
                                                    ))}
                                                </div>

                                                <div className="space-y-1.5 pt-1">
                                                    <label className="text-[11px] font-bold text-gray-700 flex items-center gap-1.5">
                                                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                                                        {t('profile.next_time_memo')}
                                                    </label>
                                                    <textarea
                                                        rows={2}
                                                        value={draftNote}
                                                        onChange={(e) => setDraftNote(e.target.value)}
                                                        placeholder={t('profile.memo_input_placeholder')}
                                                        className="w-full bg-white border border-orange-200 rounded-xl p-2.5 text-xs text-gray-800 outline-none focus:border-primary resize-none leading-relaxed"
                                                    />

                                                    {/* Quick Auto-Suggestion Chips */}
                                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                                        {noteSuggestions.map((sug) => (
                                                            <button
                                                                key={sug}
                                                                type="button"
                                                                onClick={() => handleAppendSuggestion(sug)}
                                                                className="px-2.5 py-1 rounded-full bg-white hover:bg-amber-100/80 border border-amber-200/80 text-[10px] font-semibold text-amber-950 transition-colors"
                                                            >
                                                                + {sug}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-end gap-2 pt-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingFeedbackId(null)}
                                                        className="px-3 py-2 rounded-xl text-xs font-bold text-gray-500 hover:text-gray-800"
                                                    >
                                                        {t('common.cancel')}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSaveFeedback(recipe.id)}
                                                        className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                                                    >
                                                        <Check className="w-3.5 h-3.5" />
                                                        {t('common.save')}
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Prominent "Recuisiner cette recette" CTA */}
                                        <div className="flex items-center gap-2 pt-1">
                                            <Link
                                                to={`/recipe/${recipe.id}?cook=true`}
                                                className="flex-1 py-2.5 px-4 rounded-2xl bg-primary hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-primary/20 active:scale-98 transition-all"
                                            >
                                                <RotateCcw className="w-3.5 h-3.5" />
                                                <span>{t('profile.recook_btn')}</span>
                                            </Link>
                                            <Link
                                                to={`/recipe/${recipe.id}`}
                                                className="py-2.5 px-3.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors shrink-0"
                                            >
                                                {t('profile.view_recipe_btn')}
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center">
                            <div className="w-14 h-14 rounded-2xl bg-orange-50 text-primary flex items-center justify-center mx-auto mb-3">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <h3 className="font-serif font-bold text-gray-900 mb-1">
                                {t('profile.empty_cooked_title')}
                            </h3>
                            <p className="text-xs text-gray-500 mb-5 max-w-xs mx-auto">
                                {t('profile.empty_cooked_desc')}
                            </p>
                            <Link
                                to="/recipes"
                                className="inline-block px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-md shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                            >
                                {t('profile.choose_recipe')}
                            </Link>
                        </div>
                    )
                ) : favoriteRecipeObjects.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                        {favoriteRecipeObjects.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-3">
                            <Heart className="w-6 h-6" />
                        </div>
                        <h3 className="font-serif font-bold text-gray-900 mb-1">{t('profile.empty_fav_title')}</h3>
                        <p className="text-xs text-gray-500 mb-5 max-w-xs mx-auto">
                            {t('profile.empty_fav_desc')}
                        </p>
                        <Link
                            to="/recipes"
                            className="inline-block px-5 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all"
                        >
                            {t('profile.browse_recipes')}
                        </Link>
                    </div>
                )}
            </section>

            {/* Paramètres & Sélecteur de Langue */}
            <section className="px-6 mt-8">
                <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Globe2 className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-900">{t('profile.language_title')}</p>
                            <p className="text-[10px] text-gray-400">{t('profile.language_sub')}</p>
                        </div>
                    </div>
                    <div className="flex items-center bg-gray-100 p-1 rounded-xl">
                        <button
                            onClick={() => toggleLanguage('fr')}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                                lang === 'fr'
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-400 hover:text-gray-700'
                            )}
                        >
                            🇫🇷 FR
                        </button>
                        <button
                            onClick={() => toggleLanguage('en')}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                                lang === 'en'
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-400 hover:text-gray-700'
                            )}
                        >
                            🇬🇧 EN
                        </button>
                        <button
                            onClick={() => toggleLanguage('pt')}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                                lang === 'pt'
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-400 hover:text-gray-700'
                            )}
                        >
                            🇧🇷 PT
                        </button>
                    </div>
                </div>
            </section>

            {/* À propos, Contact & Mentions légales (Discret & léger) */}
            <section className="px-6 mt-5">
                <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
                    <Link
                        to="/about"
                        className="p-4 flex items-center justify-between gap-3 hover:bg-orange-50/40 transition-colors group"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-orange-50 text-primary flex items-center justify-center shrink-0">
                                <Info className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-gray-900">{t('about.profile_link_about')}</p>
                                <p className="text-[11px] text-gray-400 leading-snug">{t('about.profile_link_about_sub')}</p>
                            </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary shrink-0" />
                    </Link>

                    <Link
                        to="/about?section=contact"
                        className="p-4 flex items-center justify-between gap-3 hover:bg-orange-50/40 transition-colors group"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                <Mail className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-gray-900">{t('about.profile_link_contact')}</p>
                                <p className="text-[11px] text-gray-400 leading-snug">{t('about.profile_link_contact_sub')}</p>
                            </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary shrink-0" />
                    </Link>

                    <Link
                        to="/about?section=legal"
                        className="p-4 flex items-center justify-between gap-3 hover:bg-orange-50/40 transition-colors group"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                                <ShieldAlert className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-gray-900">{t('about.profile_link_legal')}</p>
                                <p className="text-[11px] text-gray-400 leading-snug">{t('about.profile_link_legal_sub')}</p>
                            </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary shrink-0" />
                    </Link>
                </div>
            </section>

            {/* Réseaux Sociaux : YouTube, Instagram, TikTok */}
            <section className="px-6 mt-5">
                <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm">
                    <SocialLinks variant="light" compact />
                </div>
            </section>

            {/* Badge Detail Modal */}
            <AnimatePresence>
                {selectedBadge && (
                    <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white rounded-3xl p-6 max-w-xs w-full text-center relative border border-orange-100 shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedBadge(null)}
                                className="absolute top-4 right-4 p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-400 rounded-full"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="w-20 h-20 rounded-3xl bg-orange-50 border border-orange-100 flex items-center justify-center text-4xl mx-auto mb-4 shadow-sm">
                                {selectedBadge.emoji}
                            </div>

                            <span
                                className={cn(
                                    'inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2',
                                    effectiveBadges.includes(selectedBadge.id)
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : 'bg-gray-100 text-gray-500'
                                )}
                            >
                                {effectiveBadges.includes(selectedBadge.id) ? t('profile.badge_obtained') : t('profile.badge_locked')}
                            </span>

                            <h3 className="text-xl font-serif font-black text-gray-900 mb-2">
                                {selectedBadge.title}
                            </h3>

                            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                                {selectedBadge.description}
                            </p>

                            <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-[11px] text-gray-500 mb-4">
                                <span className="font-bold text-gray-700">{t('profile.badge_how')}</span>{' '}
                                {selectedBadge.hint}
                            </div>

                            <button
                                onClick={() => setSelectedBadge(null)}
                                className="w-full py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all"
                            >
                                {t('profile.understood')}
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Editing Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center">
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        className="bg-white w-full max-w-lg rounded-t-[3rem] p-8 pb-12 shadow-2xl relative overflow-y-auto max-h-[90vh]"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-serif font-black text-gray-900">{t('profile.edit_title')}</h2>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="p-2 bg-gray-50 rounded-full text-gray-400"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-8">
                            {/* Avatar Picker + Custom Upload */}
                            <div className="flex flex-col items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative group cursor-pointer"
                                    title={t('profile.upload_own_photo')}
                                >
                                    <div className="w-24 h-24 rounded-[2rem] p-1 bg-gradient-to-br from-primary to-orange-400 overflow-hidden">
                                        <div className="w-full h-full rounded-[1.8rem] bg-white overflow-hidden">
                                            <img src={editData.avatar} alt="Current" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="bg-black/30 backdrop-blur-sm rounded-[1.8rem] w-full h-full flex items-center justify-center">
                                            <Camera className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                </button>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                />

                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 hover:bg-orange-100 text-primary border border-orange-200/80 rounded-xl text-xs font-bold transition-all active:scale-95"
                                >
                                    <Upload className="w-3.5 h-3.5" />
                                    {t('profile.upload_own_photo')}
                                </button>

                                {photoError && (
                                    <p className="text-xs text-red-600 font-semibold">{photoError}</p>
                                )}

                                <div className="w-full">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 text-center">
                                        {t('profile.or_choose_avatar')}
                                    </p>
                                    <div className="grid grid-cols-4 gap-3 bg-gray-50 p-4 rounded-3xl border border-gray-100">
                                        {PRESET_AVATARS.map((av) => (
                                            <button
                                                key={av.id}
                                                type="button"
                                                onClick={() => setEditData({ ...editData, avatar: av.url })}
                                                className={cn(
                                                    'relative aspect-square rounded-2xl overflow-hidden transition-all',
                                                    editData.avatar === av.url
                                                        ? 'ring-4 ring-primary ring-offset-2 scale-90'
                                                        : 'opacity-40 hover:opacity-100'
                                                )}
                                            >
                                                <img src={av.url} alt={av.label} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div className="space-y-5">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                            {t('auth.first_name')}
                                        </label>
                                        <input
                                            value={editData.firstName}
                                            onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-4 py-3.5 rounded-2xl outline-none transition-all font-bold text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                            {t('auth.last_name')}
                                        </label>
                                        <input
                                            value={editData.lastName}
                                            onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-4 py-3.5 rounded-2xl outline-none transition-all font-bold text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                            {t('auth.age')}
                                        </label>
                                        <input
                                            type="number"
                                            min={10}
                                            max={110}
                                            value={editData.age}
                                            onChange={(e) => setEditData({ ...editData, age: e.target.value })}
                                            placeholder="28"
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-4 py-3.5 rounded-2xl outline-none transition-all font-bold text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                            {t('auth.country')}
                                        </label>
                                        <select
                                            value={editData.country}
                                            onChange={(e) => setEditData({ ...editData, country: e.target.value })}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-4 py-3.5 rounded-2xl outline-none transition-all font-bold text-sm"
                                        >
                                            {!POPULAR_COUNTRIES.includes(editData.country) && editData.country && (
                                                <option value={editData.country}>{editData.country}</option>
                                            )}
                                            {POPULAR_COUNTRIES.map((c) => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                        {t('profile.bio_label')}
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={editData.bio}
                                        onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-6 py-4 rounded-2xl outline-none transition-all font-medium text-sm italic"
                                        placeholder={t('profile.bio_placeholder')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                        {t('profile.fav_region_label')}
                                    </label>
                                    <select
                                        value={editData.favoriteRegion}
                                        onChange={(e) => setEditData({ ...editData, favoriteRegion: e.target.value })}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 px-6 py-4 rounded-2xl outline-none transition-all font-bold text-sm"
                                    >
                                        <option value="Afrique de l’Ouest">Afrique de l’Ouest</option>
                                        <option value="Afrique Centrale">Afrique Centrale</option>
                                        <option value="Afrique de l’Est">Afrique de l’Est</option>
                                        <option value="Afrique Australe">Afrique Australe</option>
                                        <option value="Caraïbes & Antilles">Caraïbes & Antilles</option>
                                        <option value="Amérique du Sud & Afro-descendance">Amérique du Sud</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                className="w-full bg-gray-900 text-white py-5 rounded-[2rem] font-black shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
                            >
                                <Check className="w-5 h-5" />
                                {t('profile.save_changes')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
