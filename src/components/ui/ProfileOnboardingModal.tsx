import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, Calendar, Check, Loader2, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { POPULAR_COUNTRIES } from '../../lib/imageUtils';
import { cn } from '../../lib/utils';

const ONBOARDING_DIETS = [
    '100% Naturel (Sans Cubes)',
    'Végétarien',
    'Halal',
    'Sans Piment',
    'Pimenté',
    'Rapide',
];

export function ProfileOnboardingModal() {
    const { t } = useTranslation();
    const { user, needsProfileOnboarding, completeProfileOnboarding, dismissProfileOnboarding } = useAuth();

    const [country, setCountry] = useState<string>(user?.country || 'France');
    const [customCountry, setCustomCountry] = useState<string>('');
    const [age, setAge] = useState<string>(user?.age ? String(user.age) : '');
    const [selectedDiets, setSelectedDiets] = useState<string[]>(user?.diets || []);
    const [marketingOptIn, setMarketingOptIn] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);

    if (!needsProfileOnboarding || !user) return null;

    const toggleDiet = (diet: string) => {
        setSelectedDiets((prev) => (prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const finalCountry = country === 'Autre' ? customCountry.trim() : country.trim();
        if (!finalCountry) {
            setError(t('auth.err_country'));
            return;
        }

        const parsedAge = Number(age);
        if (!age || Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge > 110) {
            setError(t('auth.err_age'));
            return;
        }

        setIsSaving(true);
        await completeProfileOnboarding({
            country: finalCountry,
            age: parsedAge,
            diets: selectedDiets,
            marketingOptIn,
        });
        setIsSaving(false);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            >
                <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 24, scale: 0.97 }}
                    className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                >
                    <div className="text-center mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-serif font-black text-gray-900">
                            {t('auth.onboarding_title', { name: user.firstName || user.name })}
                        </h2>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                            {t('auth.onboarding_sub')}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-2 text-red-700 text-xs font-semibold">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">
                                    {t('auth.country')}
                                </label>
                                <div className="relative">
                                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    <select
                                        value={country}
                                        onChange={(e) => {
                                            setCountry(e.target.value);
                                            if (error) setError(null);
                                        }}
                                        className="w-full bg-gray-50 border border-gray-200 focus:border-primary/40 focus:bg-white pl-10 pr-3 py-3 rounded-2xl outline-none text-sm font-medium text-gray-900 appearance-none cursor-pointer"
                                    >
                                        {POPULAR_COUNTRIES.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">
                                    {t('auth.age')}
                                </label>
                                <div className="relative">
                                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="number"
                                        min={10}
                                        max={110}
                                        required
                                        value={age}
                                        onChange={(e) => {
                                            setAge(e.target.value);
                                            if (error) setError(null);
                                        }}
                                        placeholder="28"
                                        className="w-full bg-gray-50 border border-gray-200 focus:border-primary/40 focus:bg-white pl-10 pr-3 py-3 rounded-2xl outline-none text-sm font-medium text-gray-900"
                                    />
                                </div>
                            </div>
                        </div>

                        {country === 'Autre' && (
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">
                                    {t('auth.specify_country')}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={customCountry}
                                    onChange={(e) => setCustomCountry(e.target.value)}
                                    placeholder="Portugal, Sénégal, Brésil..."
                                    className="w-full bg-gray-50 border border-gray-200 focus:border-primary/40 focus:bg-white px-4 py-3 rounded-2xl outline-none text-sm font-medium text-gray-900"
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">
                                {t('auth.diet_prefs')}
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                                {ONBOARDING_DIETS.map((diet) => {
                                    const active = selectedDiets.includes(diet);
                                    return (
                                        <button
                                            key={diet}
                                            type="button"
                                            onClick={() => toggleDiet(diet)}
                                            className={cn(
                                                'px-3 py-1.5 rounded-xl text-xs font-bold transition-all border',
                                                active
                                                    ? 'bg-primary border-primary text-white shadow-xs'
                                                    : 'bg-white border-gray-200 text-gray-600 hover:border-primary/40'
                                            )}
                                        >
                                            {t(`diets.${diet}`, diet)}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <label className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/70 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={marketingOptIn}
                                onChange={(e) => setMarketingOptIn(e.target.checked)}
                                className="mt-0.5 w-4 h-4 rounded border-orange-300 text-primary focus:ring-primary accent-primary shrink-0 cursor-pointer"
                            />
                            <span className="text-[11px] text-gray-700 leading-relaxed">
                                {t('auth.marketing_opt_in_label')}
                            </span>
                        </label>

                        <div className="flex flex-col gap-2 pt-1">
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="w-full py-3.5 rounded-2xl bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                            >
                                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                <span>{t('auth.onboarding_save_btn')}</span>
                            </button>
                            <button
                                type="button"
                                onClick={dismissProfileOnboarding}
                                className="w-full py-2 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                {t('auth.onboarding_later_btn')}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
