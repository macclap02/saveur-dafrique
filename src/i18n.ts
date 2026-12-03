import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr.json';
import en from './locales/en.json';
import pt from './locales/pt.json';

const SUPPORTED_LANGS = ['fr', 'en', 'pt'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

const LANG_STORAGE_KEY = 'saveurs_afrique_lang';

function detectInitialLanguage(): SupportedLang {
    try {
        const stored = localStorage.getItem(LANG_STORAGE_KEY);
        if (stored && (SUPPORTED_LANGS as readonly string[]).includes(stored)) {
            return stored as SupportedLang;
        }
        const navLang = (navigator.language || 'fr').slice(0, 2).toLowerCase();
        if ((SUPPORTED_LANGS as readonly string[]).includes(navLang)) {
            return navLang as SupportedLang;
        }
    } catch {
        // ignore storage errors
    }
    return 'fr';
}

const resources = {
    fr: { translation: fr },
    en: { translation: en },
    pt: { translation: pt },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: detectInitialLanguage(),
        fallbackLng: 'fr',
        interpolation: {
            escapeValue: false,
        },
    });

i18n.on('languageChanged', (lng) => {
    try {
        const short = lng.slice(0, 2).toLowerCase();
        if ((SUPPORTED_LANGS as readonly string[]).includes(short)) {
            localStorage.setItem(LANG_STORAGE_KEY, short);
            document.documentElement.lang = short;
        }
    } catch {
        // ignore storage errors
    }
});

export default i18n;
