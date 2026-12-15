import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface SplashScreenProps {
    visible: boolean;
    onFinish: () => void;
}

const FIRST_LOAD_DURATION_MS = 2280; // +20% vs previous 1900ms to comfortably read the slogan
const RELOAD_DURATION_MS = 1850; // Shortened duration on page refresh for snappy perceived speed
const SPLASH_SEEN_KEY = 'tonoo_splash_seen';

function detectQuickReload(): boolean {
    try {
        const navEntry = performance.getEntriesByType?.('navigation')?.[0] as
            | PerformanceNavigationTiming
            | undefined;
        if (navEntry?.type === 'reload') return true;
        return sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
    } catch {
        return false;
    }
}

export function SplashScreen({ visible, onFinish }: SplashScreenProps) {
    const { t } = useTranslation();

    const isQuickReload = useMemo(() => detectQuickReload(), []);
    const durationMs = isQuickReload ? RELOAD_DURATION_MS : FIRST_LOAD_DURATION_MS;
    const barDurationSec = isQuickReload ? 1.7 : 2.12;

    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(() => {
            try {
                sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
            } catch {
                // ignore storage errors
            }
            onFinish();
        }, durationMs);
        return () => clearTimeout(timer);
    }, [visible, onFinish, durationMs]);

    const handleDismissEarly = () => {
        try {
            sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
        } catch {
            // ignore
        }
        onFinish();
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeInOut' }}
                    onClick={handleDismissEarly}
                    role="status"
                    aria-label="Tonoo"
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-8 text-center select-none cursor-pointer"
                    style={{
                        background:
                            'radial-gradient(circle at center, #22252A 0%, #17191D 70%, #121417 100%)',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="flex flex-col items-center max-w-xs w-full"
                    >
                        <img
                            src="/tonoo-logo.png"
                            alt="Tonoo"
                            className="w-56 h-56 sm:w-64 sm:h-64 object-contain rounded-3xl"
                        />

                        <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            className="mt-2 text-sm sm:text-base font-serif text-amber-200/90 leading-relaxed tracking-wide"
                        >
                            {t('splash.slogan')}
                        </motion.p>

                        {/* Subtle loading bar */}
                        <div className="mt-8 w-36 h-1 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: '0%' }}
                                transition={{ duration: barDurationSec, ease: 'easeInOut' }}
                                className="h-full w-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
