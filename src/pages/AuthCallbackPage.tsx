import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabaseClient';

export function AuthCallbackPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        const finishAuth = async () => {
            if (!supabase) {
                if (!cancelled) {
                    setStatus('error');
                    setErrorMessage(t('auth.callback_not_configured', 'Connexion cloud non configurée.'));
                }
                return;
            }

            try {
                const params = new URLSearchParams(window.location.search);
                const errParam = params.get('error_description') || params.get('error');
                if (errParam) {
                    if (!cancelled) {
                        setStatus('error');
                        setErrorMessage(errParam);
                    }
                    return;
                }

                const code = params.get('code');
                if (code) {
                    const { error } = await supabase.auth.exchangeCodeForSession(code);
                    if (error) {
                        // Session may already have been exchanged automatically by detectSessionInUrl
                        const { data: sessionCheck } = await supabase.auth.getSession();
                        if (!sessionCheck.session) {
                            if (!cancelled) {
                                setStatus('error');
                                setErrorMessage(error.message);
                            }
                            return;
                        }
                    }
                } else {
                    await supabase.auth.getSession();
                }

                if (!cancelled) {
                    setStatus('success');
                    setTimeout(() => navigate('/profile', { replace: true }), 650);
                }
            } catch (err) {
                if (!cancelled) {
                    setStatus('error');
                    setErrorMessage(err instanceof Error ? err.message : t('auth.err_invalid_creds'));
                }
            }
        };

        void finishAuth();
        return () => {
            cancelled = true;
        };
    }, [navigate, t]);

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
            <div className="w-full max-w-sm bg-gray-50/70 border border-gray-100 rounded-3xl p-8 shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    {status === 'loading' && <Loader2 className="w-8 h-8 animate-spin" />}
                    {status === 'success' && <CheckCircle2 className="w-8 h-8 text-emerald-600" />}
                    {status === 'error' && <AlertCircle className="w-8 h-8 text-red-600" />}
                </div>

                {status === 'loading' && (
                    <>
                        <h1 className="text-xl font-serif font-black text-gray-900">
                            {t('auth.callback_loading_title', 'Connexion en cours…')}
                        </h1>
                        <p className="text-xs text-gray-500 leading-relaxed">
                            {t('auth.callback_loading_sub', 'Synchronisation de votre profil Chef Tonoo et de vos favoris.')}
                        </p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <h1 className="text-xl font-serif font-black text-gray-900 flex items-center justify-center gap-1.5">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span>{t('auth.callback_success_title', 'Bienvenue sur Tonoo !')}</span>
                        </h1>
                        <p className="text-xs text-gray-500">
                            {t('auth.callback_success_sub', 'Redirection vers votre profil Chef…')}
                        </p>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <h1 className="text-xl font-serif font-black text-gray-900">
                            {t('auth.callback_error_title', 'Connexion interrompue')}
                        </h1>
                        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-2xl p-3 leading-relaxed">
                            {errorMessage}
                        </p>
                        <Link
                            to="/login"
                            className="inline-block w-full py-3 rounded-2xl bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 transition-colors"
                        >
                            {t('auth.back_to_login', 'Retour à la connexion')}
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}
