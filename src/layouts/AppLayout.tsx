import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FixedBottomNavigation } from './FixedBottomNavigation';
import { ProfileOnboardingModal } from '../components/ui/ProfileOnboardingModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, WifiOff, Sparkles, Play, PauseCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocalizedRecipes } from '../lib/localizedData';
import {
    getPausedCookingSession,
    clearPausedCookingSession,
    type PausedCookingSession
} from '../lib/cookingSession';

export function AppLayout() {
    const { t } = useTranslation();
    const localizedRecipes = useLocalizedRecipes();
    const location = useLocation();
    const navigate = useNavigate();
    const [installPrompt, setInstallPrompt] = useState<any>(null);
    const [showInstallBanner, setShowInstallBanner] = useState<boolean>(false);
    const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
    const [pausedSession, setPausedSession] = useState<PausedCookingSession | null>(null);
    const [resumePromptDismissed, setResumePromptDismissed] = useState<boolean>(false);

    useEffect(() => {
        // Load paused session on app mount & listen for updates
        const syncPausedSession = () => {
            setPausedSession(getPausedCookingSession());
        };

        syncPausedSession();
        window.addEventListener('cooking_session_updated', syncPausedSession);

        // Online / Offline listeners
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // PWA Install prompt listener
        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e);
            const dismissed = sessionStorage.getItem('pwa_prompt_dismissed');
            if (!dismissed) {
                setShowInstallBanner(true);
            }
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);

        return () => {
            window.removeEventListener('cooking_session_updated', syncPausedSession);
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!installPrompt) return;
        installPrompt.prompt();
        const { outcome } = await installPrompt.userChoice;
        if (outcome === 'accepted') {
            setShowInstallBanner(false);
            setInstallPrompt(null);
        }
    };

    const handleDismissInstall = () => {
        setShowInstallBanner(false);
        sessionStorage.setItem('pwa_prompt_dismissed', 'true');
    };

    const handleResumeCooking = () => {
        if (!pausedSession) return;
        setResumePromptDismissed(true);
        navigate(`/recipe/${pausedSession.recipeId}?resume=true`);
    };

    const handleDiscardPaused = () => {
        clearPausedCookingSession();
        setPausedSession(null);
    };

    const isOnPausedRecipePage = pausedSession && location.pathname === `/recipe/${pausedSession.recipeId}`;
    const pausedLocalizedTitle = pausedSession
        ? localizedRecipes.find((r) => r.id === pausedSession.recipeId)?.title || pausedSession.recipeTitle
        : '';
    const isAuthRoute = ['/login', '/register', '/auth/callback', '/reset-password'].includes(location.pathname);
    const showResumeBanner =
        pausedSession &&
        !resumePromptDismissed &&
        !isOnPausedRecipePage &&
        !isAuthRoute;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Offline Alert Banner */}
            {isOffline && (
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 text-center sticky top-0 z-50 flex items-center justify-center gap-2 shadow-sm">
                    <WifiOff className="w-3.5 h-3.5 shrink-0" />
                    <span>{t('common.offline_banner', { count: localizedRecipes.length })}</span>
                </div>
            )}

            {/* PWA Install Banner */}
            <AnimatePresence>
                {showInstallBanner && !isOffline && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-gray-900 text-white py-2.5 px-4 sticky top-0 z-50 shadow-md border-b border-gray-800"
                    >
                        <div className="max-w-md mx-auto flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="w-7 h-7 bg-primary rounded-xl flex items-center justify-center shrink-0">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <span className="font-medium truncate">
                                    {t('common.install_banner')}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    onClick={handleInstallClick}
                                    className="px-3 py-1 bg-primary hover:bg-orange-600 text-white font-bold rounded-lg transition-all active:scale-95 flex items-center gap-1 shadow-sm"
                                >
                                    <Download className="w-3 h-3" />
                                    {t('common.install_btn')}
                                </button>
                                <button
                                    onClick={handleDismissInstall}
                                    className="p-1 text-gray-400 hover:text-white rounded-md transition-colors"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Paused Recipe Resume Prompt */}
            <AnimatePresence>
                {showResumeBanner && pausedSession && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        className="fixed bottom-24 left-4 right-4 z-[65] max-w-md mx-auto"
                    >
                        <div className="bg-gray-900/95 backdrop-blur-md text-white p-4 rounded-3xl shadow-2xl border border-white/10 flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-white/15">
                                <img
                                    src={pausedSession.recipeImage}
                                    alt={pausedLocalizedTitle}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                    <PauseCircle className="w-5 h-5 text-amber-400" />
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                                    {t('common.paused_banner_step', { current: pausedSession.currentStepIndex + 1, total: pausedSession.totalSteps })}
                                </p>
                                <p className="text-xs font-bold text-white truncate">
                                    {t('common.paused_banner_ask', { title: pausedLocalizedTitle })}
                                </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                    type="button"
                                    onClick={handleResumeCooking}
                                    className="px-3 py-2 bg-primary hover:bg-orange-600 text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-md active:scale-95 transition-all"
                                >
                                    <Play className="w-3.5 h-3.5 fill-white" />
                                    {t('common.resume_btn')}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDiscardPaused}
                                    className="p-2 text-gray-400 hover:text-white rounded-xl transition-colors"
                                    title={t('common.discard_pause')}
                                    aria-label={t('common.discard_pause')}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-1">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>

            {!isAuthRoute && <ProfileOnboardingModal />}
            {!isAuthRoute && <FixedBottomNavigation />}
        </div>
    );
}
