import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface LanguageSwitcherProps {
    compact?: boolean;
    className?: string;
}

const LANGS = [
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'pt', label: 'PT', flag: '🇧🇷' },
] as const;

export function LanguageSwitcher({ compact = false, className }: LanguageSwitcherProps) {
    const { i18n } = useTranslation();
    const current = (i18n.language || 'fr').slice(0, 2).toLowerCase();

    return (
        <div
            className={cn(
                'inline-flex items-center bg-gray-100 p-0.5 rounded-xl border border-gray-200/60',
                className
            )}
            role="group"
            aria-label="Language selector"
        >
            {LANGS.map((lang) => {
                const active = current === lang.code;
                return (
                    <button
                        key={lang.code}
                        type="button"
                        onClick={() => i18n.changeLanguage(lang.code)}
                        className={cn(
                            'rounded-lg font-bold transition-all flex items-center gap-1',
                            compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1.5 text-xs',
                            active
                                ? 'bg-white text-gray-900 shadow-xs'
                                : 'text-gray-400 hover:text-gray-700'
                        )}
                    >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
