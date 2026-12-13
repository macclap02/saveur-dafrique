import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PauseCircle,
    ListOrdered,
    Clock,
    Play,
    Pause,
    RotateCcw,
    Bell,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    Check,
    Lightbulb,
    X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AtomicStep } from '../../types';
import { cn } from '../../lib/utils';

interface CookingModeModalProps {
    isOpen: boolean;
    recipeTitle: string;
    steps: AtomicStep[];
    currentStepIndex: number;
    timerSecondsLeft: number;
    isTimerRunning: boolean;
    timerFinished: boolean;
    onSelectStep: (index: number) => void;
    onPrevStep: () => void;
    onNextStep: () => void;
    onToggleTimer: () => void;
    onResetTimer: () => void;
    onPauseCooking: () => void;
    onFinishRecipe: () => void;
}

function formatTimerDisplay(seconds: number): string {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
        return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function CookingModeModal({
    isOpen,
    recipeTitle,
    steps,
    currentStepIndex,
    timerSecondsLeft,
    isTimerRunning,
    timerFinished,
    onSelectStep,
    onPrevStep,
    onNextStep,
    onToggleTimer,
    onResetTimer,
    onPauseCooking,
    onFinishRecipe,
}: CookingModeModalProps) {
    const { t } = useTranslation();
    const [showAllSteps, setShowAllSteps] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);

    const safeIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
    const activeStep = steps[safeIndex];
    const totalSteps = steps.length;
    const isFirstStep = safeIndex === 0;
    const isLastStep = safeIndex === totalSteps - 1;
    const progressPercent = totalSteps > 0 ? ((safeIndex + 1) / totalSteps) * 100 : 0;

    // Reset scroll position to top whenever step or view changes so top text is always immediately readable
    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [safeIndex, showAllSteps, isOpen]);

    // Reset drawer when modal closes
    useEffect(() => {
        if (!isOpen) setShowAllSteps(false);
    }, [isOpen]);

    // Keyboard shortcuts when Cooking Mode is open
    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && showAllSteps) {
                setShowAllSteps(false);
            } else if (!showAllSteps && e.key === 'ArrowRight' && !isLastStep) {
                onNextStep();
            } else if (!showAllSteps && e.key === 'ArrowLeft' && !isFirstStep) {
                onPrevStep();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, showAllSteps, isFirstStep, isLastStep, onNextStep, onPrevStep]);

    const stepTotalSeconds = (activeStep?.durationMinutes ?? 0) * 60;
    const timerProgress =
        stepTotalSeconds > 0 ? Math.max(0, Math.min(100, (timerSecondsLeft / stepTotalSeconds) * 100)) : 0;

    return (
        <AnimatePresence>
            {isOpen && activeStep && (
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-[100] bg-white flex flex-col h-[100dvh] w-full overflow-x-hidden"
                    role="dialog"
                    aria-modal="true"
                    aria-label={recipeTitle}
                >
                    {/* Top Bar: Pause + Progress + All Steps Toggle */}
                    <header className="shrink-0 border-b border-gray-100 bg-white px-4 sm:px-6 pt-4 pb-3 space-y-3">
                        <div className="flex items-center justify-between gap-2 max-w-3xl mx-auto">
                            <button
                                type="button"
                                onClick={onPauseCooking}
                                className="inline-flex items-center gap-1.5 px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-xl text-xs font-bold transition-all active:scale-95 shrink-0"
                            >
                                <PauseCircle className="w-4 h-4 shrink-0" />
                                <span>{t('recipe.pause_btn')}</span>
                            </button>

                            <p className="hidden sm:block text-sm font-serif font-bold text-gray-800 text-center leading-snug px-2">
                                {recipeTitle}
                            </p>

                            <button
                                type="button"
                                onClick={() => setShowAllSteps((prev) => !prev)}
                                className={cn(
                                    'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95 shrink-0',
                                    showAllSteps
                                        ? 'bg-gray-900 text-white border-gray-900'
                                        : 'bg-orange-50 hover:bg-orange-100 text-primary border-orange-200/80'
                                )}
                            >
                                {showAllSteps ? (
                                    <>
                                        <X className="w-4 h-4 shrink-0" />
                                        <span>{t('recipe.back_to_step')}</span>
                                    </>
                                ) : (
                                    <>
                                        <ListOrdered className="w-4 h-4 shrink-0" />
                                        <span>{t('recipe.all_steps')}</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Clear Progress Label + Bar */}
                        <div className="max-w-3xl mx-auto space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-bold">
                                <span className="text-primary">
                                    {t('recipe.step_progress', {
                                        current: activeStep.stepNumber,
                                        total: totalSteps,
                                    })}
                                </span>
                                <span className="text-gray-400">{Math.round(progressPercent)}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full"
                                    initial={false}
                                    animate={{ width: `${progressPercent}%` }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </div>
                    </header>

                    {/* Scrollable Main Area — Fluid, zero clipping, zero horizontal scroll */}
                    <div
                        ref={scrollContainerRef}
                        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-5 sm:px-8 py-6"
                    >
                        {showAllSteps ? (
                            /* ALL STEPS OVERVIEW DRAWER (ZERO TRUNCATION) */
                            <div className="w-full max-w-2xl mx-auto space-y-4 pb-6">
                                <div className="mb-2">
                                    <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900 leading-snug">
                                        {t('recipe.steps_overview_title')}
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                        {t('recipe.steps_overview_sub')}
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {steps.map((step, idx) => {
                                        const isCurrent = idx === safeIndex;
                                        const isCompleted = idx < safeIndex;
                                        return (
                                            <button
                                                key={step.stepNumber}
                                                type="button"
                                                onClick={() => {
                                                    onSelectStep(idx);
                                                    setShowAllSteps(false);
                                                }}
                                                className={cn(
                                                    'w-full text-left p-4 sm:p-5 rounded-2xl border transition-all h-auto min-h-fit',
                                                    isCurrent
                                                        ? 'bg-orange-50/90 border-primary ring-2 ring-primary/20 shadow-sm'
                                                        : isCompleted
                                                        ? 'bg-emerald-50/40 border-emerald-200/80 hover:border-emerald-300'
                                                        : 'bg-white border-gray-200/80 hover:border-orange-200 hover:bg-orange-50/30'
                                                )}
                                            >
                                                <div className="flex items-start gap-3.5">
                                                    <span
                                                        className={cn(
                                                            'w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-sm shrink-0 mt-0.5',
                                                            isCurrent
                                                                ? 'bg-primary text-white shadow-sm'
                                                                : isCompleted
                                                                ? 'bg-emerald-500 text-white'
                                                                : 'bg-gray-100 text-gray-700'
                                                        )}
                                                    >
                                                        {isCompleted ? (
                                                            <Check className="w-4 h-4" />
                                                        ) : (
                                                            step.stepNumber
                                                        )}
                                                    </span>

                                                    <div className="flex-1 min-w-0 space-y-2">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <h3 className="text-base sm:text-lg font-serif font-bold text-gray-900 leading-snug break-words">
                                                                {step.title}
                                                            </h3>
                                                            {step.durationMinutes && step.durationMinutes > 0 && (
                                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-900 text-xs font-bold">
                                                                    <Clock className="w-3 h-3" />
                                                                    {step.durationMinutes} min
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
                                                            {step.instruction}
                                                        </p>

                                                        {step.tip && (
                                                            <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-950 text-xs sm:text-sm leading-relaxed">
                                                                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                                <span className="break-words">{step.tip}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            /* ACTIVE STEP FOCUS VIEW (100% READABLE, ZERO CLIPPING) */
                            <div className="min-h-full flex flex-col">
                                <div className="my-auto w-full max-w-2xl mx-auto py-2">
                                    <AnimatePresence mode="wait">
                                        <motion.article
                                            key={safeIndex}
                                            initial={{ opacity: 0, x: 18 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -18 }}
                                            transition={{ duration: 0.2 }}
                                            className="w-full h-auto min-h-fit bg-white sm:bg-orange-50/20 sm:border sm:border-orange-100/80 rounded-3xl sm:p-8 space-y-6"
                                        >
                                            {/* Step Badge & Optional Duration Pill */}
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="inline-flex items-center px-3.5 py-1.5 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-wider">
                                                    {t('recipe.step_progress', {
                                                        current: activeStep.stepNumber,
                                                        total: totalSteps,
                                                    })}
                                                </span>
                                                {activeStep.durationMinutes && activeStep.durationMinutes > 0 && (
                                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-100/80 text-amber-950 rounded-full font-bold text-xs">
                                                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                                                        {t('recipe.quick_timer_btn', {
                                                            minutes: activeStep.durationMinutes,
                                                        })}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Short Action Title */}
                                            <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 leading-snug break-words">
                                                {activeStep.title}
                                            </h2>

                                            {/* Complete, High-Contrast Kitchen Instruction */}
                                            <p className="text-lg sm:text-xl text-gray-800 leading-relaxed font-normal break-words">
                                                {activeStep.instruction}
                                            </p>

                                            {/* Optional Step-Specific Technical Tip */}
                                            {activeStep.tip && (
                                                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0">
                                                        <Lightbulb className="w-5 h-5" />
                                                    </div>
                                                    <div className="min-w-0 space-y-1">
                                                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                                                            {t('recipe.step_tip_label')}
                                                        </p>
                                                        <p className="text-sm sm:text-base text-amber-950 leading-relaxed break-words">
                                                            {activeStep.tip}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Optional Interactive Quick Countdown Timer */}
                                            {activeStep.durationMinutes && activeStep.durationMinutes > 0 && (
                                                <div className="p-5 sm:p-6 bg-gradient-to-br from-orange-50 to-amber-50/90 rounded-3xl border border-orange-200/80 shadow-xs space-y-4">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                                                            <Clock className="w-4 h-4" />
                                                            {t('recipe.timer_label')}
                                                        </span>
                                                        <span className="text-xs font-bold text-orange-900/70">
                                                            {activeStep.durationMinutes} min
                                                        </span>
                                                    </div>

                                                    <div className="text-center font-mono text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
                                                        {formatTimerDisplay(timerSecondsLeft)}
                                                    </div>

                                                    <div className="h-2 bg-orange-200/70 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-primary transition-all duration-700 ease-linear"
                                                            style={{ width: `${timerProgress}%` }}
                                                        />
                                                    </div>

                                                    {timerFinished && (
                                                        <motion.div
                                                            initial={{ scale: 0.9, opacity: 0 }}
                                                            animate={{ scale: 1, opacity: 1 }}
                                                            className="px-4 py-2 bg-emerald-500 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
                                                        >
                                                            <Bell className="w-4 h-4 animate-bounce shrink-0" />
                                                            <span>{t('recipe.timer_done')}</span>
                                                        </motion.div>
                                                    )}

                                                    <div className="flex items-center justify-center gap-3">
                                                        <button
                                                            type="button"
                                                            onClick={onToggleTimer}
                                                            className={cn(
                                                                'flex-1 max-w-[200px] py-3 px-5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 text-white',
                                                                isTimerRunning
                                                                    ? 'bg-amber-600 hover:bg-amber-700'
                                                                    : 'bg-primary hover:bg-orange-600'
                                                            )}
                                                        >
                                                            {isTimerRunning ? (
                                                                <Pause className="w-4 h-4" />
                                                            ) : (
                                                                <Play className="w-4 h-4 fill-white" />
                                                            )}
                                                            <span>
                                                                {isTimerRunning
                                                                    ? t('recipe.timer_pause')
                                                                    : t('recipe.timer_start')}
                                                            </span>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={onResetTimer}
                                                            className="p-3 bg-white border border-orange-200 hover:bg-orange-50 rounded-2xl text-gray-700 transition-all active:scale-95"
                                                            title={t('recipe.timer_reset')}
                                                            aria-label={t('recipe.timer_reset')}
                                                        >
                                                            <RotateCcw className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.article>
                                    </AnimatePresence>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Large Thumb-Friendly Bottom Navigation */}
                    {!showAllSteps && (
                        <footer className="shrink-0 border-t border-gray-100 bg-gray-50/90 backdrop-blur-md px-4 sm:px-8 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
                                <button
                                    type="button"
                                    onClick={onPrevStep}
                                    disabled={isFirstStep}
                                    className={cn(
                                        'min-h-[56px] sm:min-h-[60px] px-3 sm:px-5 py-3 rounded-2xl sm:rounded-3xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-all leading-tight text-center',
                                        isFirstStep
                                            ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                            : 'bg-white text-gray-800 border border-gray-200 shadow-xs hover:bg-gray-50 active:scale-98'
                                    )}
                                >
                                    <ChevronLeft className="w-5 h-5 shrink-0" />
                                    <span>{t('recipe.prev_step')}</span>
                                </button>

                                {isLastStep ? (
                                    <button
                                        type="button"
                                        onClick={onFinishRecipe}
                                        className="min-h-[56px] sm:min-h-[60px] px-3 sm:px-5 py-3 rounded-2xl sm:rounded-3xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-primary to-orange-500 text-white shadow-lg shadow-primary/30 hover:brightness-105 active:scale-98 transition-all leading-tight text-center"
                                    >
                                        <span>{t('recipe.finish_recipe')}</span>
                                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={onNextStep}
                                        className="min-h-[56px] sm:min-h-[60px] px-3 sm:px-5 py-3 rounded-2xl sm:rounded-3xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 bg-primary text-white shadow-lg shadow-primary/25 hover:bg-orange-600 active:scale-98 transition-all leading-tight text-center"
                                    >
                                        <span>{t('recipe.next_step')}</span>
                                        <ChevronRight className="w-5 h-5 shrink-0" />
                                    </button>
                                )}
                            </div>
                        </footer>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
