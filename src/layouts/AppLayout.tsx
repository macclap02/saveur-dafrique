import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FixedBottomNavigation } from './FixedBottomNavigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, WifiOff, Sparkles } from 'lucide-react';

export function AppLayout() {
    const location = useLocation();
    const [installPrompt, setInstallPrompt] = useState<any>(null);
    const [showInstallBanner, setShowInstallBanner] = useState<boolean>(false);
    const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

    useEffect(() => {
        // Online / Offline listeners
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // PWA Install prompt listener
        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e);
            // Check if dismissed previously
            const dismissed = sessionStorage.getItem('pwa_prompt_dismissed');
            if (!dismissed) {
                setShowInstallBanner(true);
            }
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);

        return () => {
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

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Offline Alert Banner */}
            {isOffline && (
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 text-center sticky top-0 z-50 flex items-center justify-center gap-2 shadow-sm">
                    <WifiOff className="w-3.5 h-3.5 shrink-0" />
                    <span>Mode Hors-Ligne activé — Vos 93 recettes restent disponibles sans connexion.</span>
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
                                    Installez l'App sur votre téléphone
                                </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    onClick={handleInstallClick}
                                    className="px-3 py-1 bg-primary hover:bg-orange-600 text-white font-bold rounded-lg transition-all active:scale-95 flex items-center gap-1 shadow-sm"
                                >
                                    <Download className="w-3 h-3" />
                                    Installer
                                </button>
                                <button
                                    onClick={handleDismissInstall}
                                    className="p-1 text-gray-400 hover:text-white rounded-md transition-colors"
                                    aria-label="Fermer"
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

            {!['/login', '/register'].includes(location.pathname) && <FixedBottomNavigation />}
        </div>
    );
}
