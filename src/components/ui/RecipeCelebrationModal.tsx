import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Sparkles, CheckCircle2, Clock, Users, Share2, X, Utensils, StickyNote } from 'lucide-react';
import type { Recipe } from '../../types';
import { Confetti } from './Confetti';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

interface RecipeCelebrationModalProps {
    recipe: Recipe;
    totalSteps?: number;
    onClose: () => void;
}

function playCelebrationChime() {
    try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        // African kalimba/marimba joyful pentatonic arpeggio (C5 - E5 - G5 - C6)
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.11);
            gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.11);
            gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + idx * 0.11 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.11 + 0.55);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.11);
            osc.stop(ctx.currentTime + idx * 0.11 + 0.6);
        });
    } catch {
        // AudioContext might be muted or blocked by browser policy
    }
}

export function RecipeCelebrationModal({ recipe, totalSteps, onClose }: RecipeCelebrationModalProps) {
    const { t } = useTranslation();
    const { effectiveCooked, updateCookedRecipeFeedback } = useAuth();
    const existingRecord = effectiveCooked.find((c) => c.recipeId === recipe.id);
    const [copied, setCopied] = useState(false);
    const [satisfaction, setSatisfaction] = useState<number>(existingRecord?.satisfaction ?? 90);
    const [personalNote, setPersonalNote] = useState<string>(existingRecord?.personalNote ?? '');
    const stepCount = totalSteps ?? recipe.steps.length;

    const quickSuggestions = [
        t('profile.note_suggestion_1'),
        t('profile.note_suggestion_2'),
        t('profile.note_suggestion_5'),
    ];

    const handleCloseAndSave = () => {
        updateCookedRecipeFeedback(recipe.id, {
            satisfaction,
            personalNote: personalNote.trim(),
        });
        onClose();
    };

    useEffect(() => {
        playCelebrationChime();
    }, []);

    const handleShare = async () => {
        const shareData = {
            title: t('celebration.share_title', { title: recipe.title }),
            text: t('celebration.share_text', { title: recipe.title }),
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                // User cancelled or share failed
            }
        } else {
            try {
                await navigator.clipboard.writeText(
                    `${t('celebration.share_text', { title: recipe.title })} ${window.location.href}`
                );
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
            } catch {
                // Clipboard write failed
            }
        }
    };

    const totalTime = recipe.prepTime + recipe.cookTime;

    return (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
            <Confetti />

            <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-white rounded-[2.5rem] p-6 sm:p-7 shadow-2xl border border-orange-100 text-center my-auto"
            >
                {/* Decorative warm aura */}
                <div className="absolute -top-20 -left-20 w-44 h-44 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={handleCloseAndSave}
                    className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors z-20"
                    aria-label={t('common.close')}
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Animated Badge Icon */}
                <div className="relative mx-auto w-24 h-24 mb-5 flex items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                    />
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.15, 1] }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary via-orange-500 to-amber-400 text-white flex items-center justify-center shadow-xl shadow-orange-500/30"
                    >
                        <ChefHat className="w-10 h-10 drop-shadow" />
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.35, type: 'spring' }}
                        className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border-2 border-white"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                    </motion.div>

                    <motion.div
                        animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute -top-2 -left-1 text-amber-400"
                    >
                        <Sparkles className="w-6 h-6 fill-amber-300" />
                    </motion.div>
                </div>

                {/* Title & Congratulations */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-100/80 text-primary text-[11px] font-bold uppercase tracking-widest rounded-full mb-2">
                        <Sparkles className="w-3.5 h-3.5" /> {t('celebration.badge')}
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 leading-tight mb-2">
                        {t('celebration.title')}
                    </h2>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
                        {t('celebration.subtitle', { title: recipe.title })}
                    </p>
                </motion.div>

                {/* Recipe Mini Card / Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-orange-50/70 border border-orange-100/80 rounded-2xl p-4 mb-6"
                >
                    <div className="flex items-center gap-3 text-left mb-3 pb-3 border-b border-orange-100">
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-12 h-12 rounded-xl object-cover shadow-sm flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-serif font-bold text-gray-900 leading-snug break-words text-sm">
                                {recipe.title}
                            </h4>
                            <p className="text-xs text-primary font-bold uppercase tracking-wider">
                                {recipe.origin}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-white/80 rounded-xl p-2 border border-orange-100/50">
                            <Clock className="w-4 h-4 text-primary mx-auto mb-1" />
                            <div className="text-xs font-bold text-gray-900">{totalTime} {t('common.minutes')}</div>
                            <div className="text-[9px] text-gray-400 font-bold uppercase">{t('recipe.time')}</div>
                        </div>
                        <div className="bg-white/80 rounded-xl p-2 border border-orange-100/50">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                            <div className="text-xs font-bold text-gray-900">{stepCount}</div>
                            <div className="text-[9px] text-gray-400 font-bold uppercase">{t('celebration.steps_count', { count: stepCount }).replace(/^\d+\s*/, '')}</div>
                        </div>
                        <div className="bg-white/80 rounded-xl p-2 border border-orange-100/50">
                            <Users className="w-4 h-4 text-primary mx-auto mb-1" />
                            <div className="text-xs font-bold text-gray-900">{recipe.servings}</div>
                            <div className="text-[9px] text-gray-400 font-bold uppercase">{t('recipe.servings')}</div>
                        </div>
                    </div>
                </motion.div>

                {/* Satisfaction % & Self-Reminder Memo */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-4 mb-5 text-left space-y-2.5"
                >
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            <StickyNote className="w-3.5 h-3.5 text-amber-600" />
                            {t('profile.satisfaction_label')}
                        </span>
                        <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white text-primary border border-orange-200">
                            {satisfaction}%
                        </span>
                    </div>

                    <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={satisfaction}
                        onChange={(e) => setSatisfaction(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                    />

                    <textarea
                        rows={2}
                        value={personalNote}
                        onChange={(e) => setPersonalNote(e.target.value)}
                        placeholder={t('profile.memo_input_placeholder')}
                        className="w-full bg-white border border-amber-200 rounded-xl p-2.5 text-xs text-gray-800 outline-none focus:border-primary resize-none leading-relaxed"
                    />

                    <div className="flex flex-wrap gap-1.5">
                        {quickSuggestions.map((sug) => (
                            <button
                                key={sug}
                                type="button"
                                onClick={() =>
                                    setPersonalNote((prev) =>
                                        prev.trim()
                                            ? prev.toLowerCase().includes(sug.toLowerCase())
                                                ? prev
                                                : `${prev.trim()} • ${sug}`
                                            : sug
                                    )
                                }
                                className="px-2 py-1 rounded-full bg-white hover:bg-amber-100 border border-amber-200 text-[10px] font-semibold text-amber-950 transition-colors"
                            >
                                + {sug}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-3"
                >
                    <button
                        onClick={handleCloseAndSave}
                        className="w-full bg-primary hover:bg-primary/95 text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all text-sm flex items-center justify-center gap-2"
                    >
                        <Utensils className="w-4 h-4" /> {t('celebration.button_done')}
                    </button>

                    <button
                        onClick={handleShare}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        <Share2 className="w-3.5 h-3.5" />
                        {copied ? t('celebration.copied_btn') : t('celebration.share_btn')}
                    </button>
                </motion.div>
            </motion.div>
        </div>
    );
}
