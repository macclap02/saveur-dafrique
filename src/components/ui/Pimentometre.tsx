import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import type { SpiceLevel } from '../../context/AuthContext';
import type { Recipe } from '../../types';
import { getRecipesMatchingSpiceLevel } from '../../lib/recommendationEngine';

interface PimentometreProps {
    value: SpiceLevel;
    onChange: (level: SpiceLevel) => void;
    recipes: Recipe[];
    variant?: 'full' | 'compact';
    className?: string;
}

interface LevelMeta {
    id: SpiceLevel;
    icon: string;
    heatDots: string;
    fillPercent: number;
    barGradient: string;
    activeCardClass: string;
    badgeClass: string;
    accentTextClass: string;
}

const LEVELS: LevelMeta[] = [
    {
        id: 'mild',
        icon: '🌿',
        heatDots: '0%',
        fillPercent: 20,
        barGradient: 'from-emerald-400 to-teal-500',
        activeCardClass: 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        accentTextClass: 'text-emerald-700',
    },
    {
        id: 'medium',
        icon: '🌶️',
        heatDots: '45%',
        fillPercent: 48,
        barGradient: 'from-emerald-400 via-amber-400 to-amber-500',
        activeCardClass: 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20 shadow-sm',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        accentTextClass: 'text-amber-700',
    },
    {
        id: 'hot',
        icon: '🌶️🌶️',
        heatDots: '75%',
        fillPercent: 76,
        barGradient: 'from-amber-400 via-orange-500 to-red-500',
        activeCardClass: 'bg-orange-50 border-orange-500 ring-2 ring-orange-500/20 shadow-sm',
        badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
        accentTextClass: 'text-orange-700',
    },
    {
        id: 'volcano',
        icon: '🔥',
        heatDots: '100%',
        fillPercent: 100,
        barGradient: 'from-orange-500 via-red-600 to-rose-700',
        activeCardClass: 'bg-rose-50 border-rose-600 ring-2 ring-rose-500/20 shadow-sm',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
        accentTextClass: 'text-rose-700',
    },
];

export function Pimentometre({
    value,
    onChange,
    recipes,
    variant = 'full',
    className,
}: PimentometreProps) {
    const { t } = useTranslation();

    const activeMeta = LEVELS.find((l) => l.id === value) || LEVELS[1];

    const matchingRecipes = useMemo(
        () => getRecipesMatchingSpiceLevel(recipes, value),
        [recipes, value]
    );

    const previewRecipes = useMemo(() => {
        // Prefer diverse savory dishes in preview so mild users see real meals, not only drinks
        const savoryFirst = [
            ...matchingRecipes.filter((r) => !r.id.startsWith('base-naturel') && !r.tags?.includes('sucre')),
            ...matchingRecipes.filter((r) => r.tags?.includes('sucre')),
        ];
        return savoryFirst.slice(0, 3);
    }, [matchingRecipes]);

    if (variant === 'compact') {
        return (
            <div
                className={cn(
                    'mx-6 mb-4 p-3.5 rounded-2xl bg-white border border-gray-100 shadow-xs space-y-2.5',
                    className
                )}
            >
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-500 via-amber-500 to-rose-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                            <Flame className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-serif font-bold text-gray-900 leading-tight">
                                {t('pimentometre.title')}
                            </p>
                            <p className="text-[11px] text-gray-500 leading-snug break-words">
                                {t(`pimentometre.hint_${value}`)}
                            </p>
                        </div>
                    </div>

                    <span
                        className={cn(
                            'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border shrink-0',
                            activeMeta.badgeClass
                        )}
                    >
                        {value === 'mild' && <ShieldCheck className="w-3 h-3" />}
                        {t('pimentometre.matching_short', { count: matchingRecipes.length })}
                    </span>
                </div>

                {/* Thermometer Progress Track */}
                <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden p-0.5">
                    <motion.div
                        initial={false}
                        animate={{ width: `${activeMeta.fillPercent}%` }}
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        className={cn('h-full rounded-full bg-gradient-to-r', activeMeta.barGradient)}
                    />
                </div>

                {/* 4 Quick Selector Buttons */}
                <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={t('pimentometre.title')}>
                    {LEVELS.map((lvl) => {
                        const isSelected = value === lvl.id;
                        return (
                            <button
                                key={lvl.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => onChange(lvl.id)}
                                className={cn(
                                    'flex flex-col items-center justify-center py-2 px-1 rounded-xl border transition-all text-center active:scale-95',
                                    isSelected
                                        ? lvl.activeCardClass
                                        : 'bg-gray-50/70 border-gray-100 hover:border-gray-200 text-gray-600'
                                )}
                            >
                                <span className="text-sm leading-none mb-1">{lvl.icon}</span>
                                <span
                                    className={cn(
                                        'text-[10px] sm:text-[11px] font-bold leading-tight break-words',
                                        isSelected ? 'text-gray-900' : 'text-gray-600'
                                    )}
                                >
                                    {t(`profile.spice.${lvl.id}`)}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    // Full variant (ProfilePage showcase)
    return (
        <div className={cn('space-y-4', className)}>
            {/* Thermometer Track + Active Heat Readout */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-orange-50/40 border border-gray-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-xl leading-none">{activeMeta.icon}</span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                {t('pimentometre.current_setting')}
                            </p>
                            <p className={cn('text-sm font-serif font-black', activeMeta.accentTextClass)}>
                                {t(`profile.spice.${value}`)}
                            </p>
                        </div>
                    </div>
                    <span
                        className={cn(
                            'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border',
                            activeMeta.badgeClass
                        )}
                    >
                        {value === 'mild' ? (
                            <ShieldCheck className="w-3.5 h-3.5" />
                        ) : (
                            <Sparkles className="w-3.5 h-3.5" />
                        )}
                        {t('pimentometre.matching_count', { count: matchingRecipes.length })}
                    </span>
                </div>

                {/* Visual Thermometer Bar */}
                <div className="relative pt-1">
                    <div className="h-3.5 w-full rounded-full bg-gray-200/80 overflow-hidden p-0.5 shadow-inner">
                        <motion.div
                            initial={false}
                            animate={{ width: `${activeMeta.fillPercent}%` }}
                            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                            className={cn(
                                'h-full rounded-full bg-gradient-to-r relative flex items-center justify-end pr-1',
                                activeMeta.barGradient
                            )}
                        >
                            <span className="w-2 h-2 rounded-full bg-white shadow-sm" />
                        </motion.div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1.5 px-0.5">
                        <span>{t('pimentometre.scale_min')}</span>
                        <span>{t('pimentometre.scale_max')}</span>
                    </div>
                </div>

                {/* Reassuring / Descriptive Guidance for Current Level */}
                <p
                    className={cn(
                        'text-xs leading-relaxed font-medium rounded-xl p-2.5 border break-words',
                        value === 'mild'
                            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-900'
                            : 'bg-white border-gray-100 text-gray-600'
                    )}
                >
                    {t(`pimentometre.desc_${value}`)}
                </p>
            </div>

            {/* 4 Tactile Level Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label={t('pimentometre.title')}>
                {LEVELS.map((lvl) => {
                    const isSelected = value === lvl.id;
                    return (
                        <button
                            key={lvl.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onChange(lvl.id)}
                            className={cn(
                                'flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center active:scale-95',
                                isSelected
                                    ? lvl.activeCardClass
                                    : 'bg-gray-50/60 border-gray-100 hover:border-gray-200 hover:bg-white'
                            )}
                        >
                            <span className="text-xl mb-1 leading-none">{lvl.icon}</span>
                            <span className="text-xs font-bold text-gray-900 leading-snug break-words">
                                {t(`profile.spice.${lvl.id}`)}
                            </span>
                            <span className="text-[10px] text-gray-500 mt-0.5 leading-snug break-words">
                                {t(`pimentometre.short_${lvl.id}`)}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Instant Live Preview of Matching Recipes */}
            {previewRecipes.length > 0 && (
                <div className="pt-2 border-t border-gray-100 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-bold text-gray-700">
                            {t(`pimentometre.preview_title_${value}`)}
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline shrink-0"
                        >
                            {t('pimentometre.see_suggestions')}
                            <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {previewRecipes.map((r) => (
                            <Link
                                key={r.id}
                                to={`/recipe/${r.id}`}
                                className="group rounded-xl overflow-hidden bg-gray-50 border border-gray-100 hover:border-primary/30 transition-all flex flex-col"
                            >
                                <div className="h-16 w-full overflow-hidden bg-gray-100">
                                    <img
                                        src={r.image}
                                        alt={r.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                    />
                                </div>
                                <div className="p-2 flex-1">
                                    <p className="text-[11px] font-bold text-gray-900 leading-snug break-words group-hover:text-primary transition-colors">
                                        {r.title}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
