import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles, ChefHat, Facebook, AlertCircle, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';

export function LoginPage() {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [socialNotice, setSocialNotice] = useState<string | null>(null);
    const { login, loginDemo } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        const res = login(email, password);
        if (!res.success) {
            setError(res.error || t('auth.err_invalid_creds'));
            return;
        }
        navigate('/profile');
    };

    const handleDemoClick = () => {
        loginDemo();
        navigate('/profile');
    };

    const handleSocialClick = (provider: string) => {
        setSocialNotice(t('auth.social_login_notice', { provider }));
        setTimeout(() => setSocialNotice(null), 5000);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative overflow-hidden">
            {/* Language Switcher Top Right */}
            <div className="absolute top-5 right-5 z-20">
                <LanguageSwitcher compact />
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -right-20 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm relative z-10"
            >
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-inner">
                        <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-3xl font-serif font-black text-gray-900 mb-2">{t('auth.welcome_back')}</h1>
                    <p className="text-gray-500 font-medium text-sm mb-4">{t('auth.login_sub')}</p>
                    <button
                        type="button"
                        onClick={handleDemoClick}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 border border-orange-200 text-primary text-xs font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-sm"
                    >
                        <ChefHat className="w-4 h-4" />
                        {t('auth.demo_btn')}
                    </button>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 text-xs font-semibold leading-relaxed"
                    >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{error}</span>
                    </motion.div>
                )}

                {socialNotice && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-amber-800 text-xs font-medium leading-relaxed"
                    >
                        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>{socialNotice}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 ml-2">{t('auth.email')}</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError(null);
                                }}
                                placeholder="votre@email.com"
                                className="w-full bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white px-12 py-3.5 rounded-2xl outline-none transition-all font-medium text-gray-900 placeholder:text-gray-300 text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 ml-2">{t('auth.password')}</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (error) setError(null);
                                }}
                                placeholder="••••••••"
                                className="w-full bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white px-12 py-3.5 rounded-2xl outline-none transition-all font-medium text-gray-900 placeholder:text-gray-300 text-sm"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-2xl font-bold shadow-xl shadow-gray-900/10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm mt-2"
                    >
                        {t('auth.login_btn')}
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </form>

                <div className="mt-7 flex flex-col gap-3">
                    <div className="flex items-center gap-4 my-1">
                        <div className="h-[1px] flex-1 bg-gray-100" />
                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{t('auth.or_continue')}</span>
                        <div className="h-[1px] flex-1 bg-gray-100" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => handleSocialClick('Google')}
                            className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm active:scale-95"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-xs font-bold text-gray-700">Google</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSocialClick('Facebook')}
                            className="flex items-center justify-center gap-2 py-3 bg-[#1877F2] rounded-2xl hover:bg-[#166fe5] transition-colors shadow-sm active:scale-95 text-white"
                        >
                            <Facebook className="w-4 h-4 fill-white" />
                            <span className="text-xs font-bold">Facebook</span>
                        </button>
                    </div>
                </div>

                <div className="mt-8 text-center space-y-3">
                    <p className="text-sm border-t border-gray-100 pt-6">
                        <span className="text-gray-400">{t('auth.no_account')}</span>{' '}
                        <Link to="/register" className="text-primary font-bold hover:underline">{t('auth.register_link')}</Link>
                    </p>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                        <ChefHat className="w-3 h-3" />
                        {t('home.title')}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
