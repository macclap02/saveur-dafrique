import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

export function ResetPasswordPage() {
    const { t } = useTranslation();
    const { updatePassword } = useAuth();
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password.length < 6) {
            setError(t('auth.err_password_short_6', 'Le mot de passe doit comporter au moins 6 caractères.'));
            return;
        }
        if (password !== confirmPassword) {
            setError(t('auth.err_password_mismatch'));
            return;
        }

        setIsSaving(true);
        const res = await updatePassword(password);
        setIsSaving(false);

        if (!res.success) {
            setError(res.error || t('auth.err_invalid_creds'));
            return;
        }

        setDone(true);
        setTimeout(() => navigate('/profile', { replace: true }), 1400);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-sm space-y-6">
                <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-2xl font-serif font-black text-gray-900">
                        {t('auth.reset_page_title', 'Nouveau mot de passe')}
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">
                        {t('auth.reset_page_sub', 'Choisissez un nouveau mot de passe sécurisé (min. 6 caractères).')}
                    </p>
                </div>

                {done ? (
                    <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-3xl text-center space-y-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                        <p className="text-sm font-bold text-emerald-950">
                            {t('auth.reset_success_title', 'Mot de passe mis à jour !')}
                        </p>
                        <p className="text-xs text-emerald-800">
                            {t('auth.callback_success_sub', 'Redirection vers votre profil Chef…')}
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-2.5 text-red-700 text-xs font-semibold">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                {t('auth.password')}
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="password"
                                    required
                                    minLength={6}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min. 6 caractères"
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white pl-11 pr-4 py-3.5 rounded-2xl outline-none text-sm font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                {t('auth.confirm_password')}
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="password"
                                    required
                                    minLength={6}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white pl-11 pr-4 py-3.5 rounded-2xl outline-none text-sm font-medium"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="w-full bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm shadow-lg"
                        >
                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                            <span>{t('auth.reset_save_btn', 'Enregistrer le mot de passe')}</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </form>
                )}

                <div className="text-center">
                    <Link to="/login" className="text-xs font-bold text-primary hover:underline">
                        {t('auth.back_to_login', 'Retour à la connexion')}
                    </Link>
                </div>
            </div>
        </div>
    );
}
