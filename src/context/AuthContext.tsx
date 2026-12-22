import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { recipes } from '../data/recipes';
import { computeUnlockedBadges } from '../data/badges';
import {
    supabase,
    isSupabaseConfigured,
    getRememberMePreference,
    setRememberMePreference,
} from '../lib/supabaseClient';
import { hydrateCollectionsFromCloud } from '../lib/collections';
import { hydrateShoppingListFromCloud } from '../lib/shoppingList';

export type SpiceLevel = 'mild' | 'medium' | 'hot' | 'volcano';
export type OAuthProvider = 'google' | 'facebook';

export interface CookedRecipeRecord {
    recipeId: string;
    completedAt: string;
    satisfaction?: number; // 0-100 satisfaction percentage
    personalNote?: string; // self-reminder for next time
    cookCount?: number;
}

export interface UserPreferences {
    spiceLevel: SpiceLevel;
    diets: string[];
    favoriteRegion: string;
}

export interface User {
    id: string;
    name: string;
    firstName?: string;
    lastName?: string;
    age?: number;
    country?: string;
    email: string;
    avatar: string;
    bio?: string;
    cookingLevel: 'Beginner' | 'Intermediate' | 'Pro' | 'Expert';
    badges: string[];
    diets: string[];
    favorites: string[];
    cookedRecipes: CookedRecipeRecord[];
    preferences: UserPreferences;
    isModerator?: boolean;
    isDemo?: boolean;
    authProvider?: string;
    marketingOptIn?: boolean;
    marketingOptInAt?: string;
    onboardingCompleted?: boolean;
    createdAt?: string;
}

export interface AuthActionResult {
    success: boolean;
    error?: string;
    needsEmailConfirmation?: boolean;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isAuthLoading: boolean;
    isCloudAccount: boolean;
    isSupabaseReady: boolean;
    needsProfileOnboarding: boolean;
    guestFavorites: string[];
    guestCooked: CookedRecipeRecord[];
    effectiveFavorites: string[];
    effectiveCooked: CookedRecipeRecord[];
    effectiveBadges: string[];
    effectiveSpiceLevel: SpiceLevel;
    effectiveDiets: string[];
    setSpiceLevel: (level: SpiceLevel) => void;
    setDiets: (diets: string[]) => void;
    login: (email: string, password: string, rememberMe?: boolean) => Promise<AuthActionResult>;
    loginWithOAuth: (provider: OAuthProvider, rememberMe?: boolean) => Promise<AuthActionResult>;
    requestPasswordReset: (email: string) => Promise<AuthActionResult>;
    updatePassword: (newPassword: string) => Promise<AuthActionResult>;
    completeProfileOnboarding: (data: {
        country: string;
        age?: number;
        diets: string[];
        marketingOptIn: boolean;
    }) => Promise<void>;
    dismissProfileOnboarding: () => void;
    loginDemo: () => void;
    logout: () => Promise<void>;
    register: (
        data: Partial<User> & { password?: string; marketingOptIn?: boolean; rememberMe?: boolean }
    ) => Promise<AuthActionResult>;
    updateUser: (data: Partial<User>) => void;
    toggleFavorite: (recipeId: string) => void;
    markRecipeAsCooked: (recipeId: string, feedback?: { satisfaction?: number; personalNote?: string }) => void;
    updateCookedRecipeFeedback: (recipeId: string, feedback: { satisfaction?: number; personalNote?: string }) => void;
    isRecipeCooked: (recipeId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_PREFERENCES: UserPreferences = {
    spiceLevel: 'medium',
    diets: ['Halal'],
    favoriteRegion: 'Afrique de l’Ouest',
};

const INITIAL_DEMO_USER: User = {
    id: 'demo-chef-awa',
    name: 'Chef Awa Diop',
    firstName: 'Awa',
    lastName: 'Diop',
    age: 34,
    country: 'Sénégal',
    email: 'chef.awa@saveurs-afrique.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AwaChef&eyebrows=default&mouth=smile',
    bio: 'Passionnée de transmission et de cuisine afro-fusion depuis 2018. 🌍👨‍🍳',
    cookingLevel: 'Pro',
    badges: ['first_dish', 'spice_master', 'tradition_keeper'],
    diets: ['Halal', 'Fait Maison'],
    favorites: ['jollof-rice', 'poulet-dg'],
    cookedRecipes: [
        {
            recipeId: 'jollof-rice',
            completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
            satisfaction: 92,
            personalNote: 'Goût fumé parfait ! Réduire légèrement le piment la prochaine fois pour les enfants.',
            cookCount: 2,
        },
        {
            recipeId: 'puff-puff',
            completedAt: new Date(Date.now() - 86400000).toISOString(),
            satisfaction: 96,
            personalNote: 'Laisser reposer la pâte 1h complète pour un moelleux aérien.',
            cookCount: 1,
        },
    ],
    preferences: {
        spiceLevel: 'hot',
        diets: ['Halal'],
        favoriteRegion: 'Afrique de l’Ouest',
    },
    isModerator: true,
    isDemo: true,
    authProvider: 'demo',
    createdAt: '2025-01-01T00:00:00.000Z',
};

function formatSupabaseAuthError(message: string): string {
    const m = message.toLowerCase();
    if (m.includes('invalid login credentials')) {
        return 'Email ou mot de passe incorrect. Vérifiez vos identifiants ou réinitialisez votre mot de passe.';
    }
    if (m.includes('email not confirmed')) {
        return 'Votre adresse email n’est pas encore confirmée. Cliquez sur le lien reçu dans votre boîte mail.';
    }
    if (m.includes('user already registered')) {
        return 'Un compte existe déjà avec cette adresse email. Veuillez vous connecter.';
    }
    if (m.includes('password should be at least')) {
        return 'Le mot de passe doit contenir au moins 6 caractères.';
    }
    if (m.includes('provider is not enabled') || m.includes('unsupported provider')) {
        return 'La connexion Google doit encore être activée dans votre tableau de bord Supabase (Authentication > Providers > Google).';
    }
    if (m.includes('rate limit') || m.includes('too many requests')) {
        return 'Trop de tentatives. Patientez quelques instants avant de réessayer.';
    }
    return message;
}

function readLocalGuestFavorites(): string[] {
    try {
        const raw = localStorage.getItem('guest_favorites');
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function readLocalGuestCooked(): CookedRecipeRecord[] {
    try {
        const raw = localStorage.getItem('guest_cooked');
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthLoading, setIsAuthLoading] = useState<boolean>(isSupabaseConfigured);
    const [onboardingDismissed, setOnboardingDismissed] = useState<boolean>(false);
    const [guestFavorites, setGuestFavorites] = useState<string[]>(readLocalGuestFavorites);
    const [guestCooked, setGuestCooked] = useState<CookedRecipeRecord[]>(readLocalGuestCooked);
    const [guestSpiceLevel, setGuestSpiceLevel] = useState<SpiceLevel>(() => {
        try {
            const saved = localStorage.getItem('guest_spice_level') as SpiceLevel | null;
            if (saved && ['mild', 'medium', 'hot', 'volcano'].includes(saved)) {
                return saved;
            }
        } catch {
            // ignore
        }
        return 'medium';
    });
    const [guestDiets, setGuestDiets] = useState<string[]>(() => {
        try {
            const saved = localStorage.getItem('guest_diets');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch {
            // ignore
        }
        return [];
    });

    const syncedUserIdRef = useRef<string | null>(null);

    const hydrateCloudUser = useCallback(async (sbUser: SupabaseUser) => {
        if (!supabase) return;

        try {
            const meta = (sbUser.user_metadata || {}) as Record<string, unknown>;
            const provider = (sbUser.app_metadata?.provider as string | undefined) || 'email';

            const [profileRes, favsRes, cookedRes] = await Promise.all([
                supabase.from('profiles').select('*').eq('id', sbUser.id).maybeSingle(),
                supabase.from('user_favorites').select('recipe_id').eq('user_id', sbUser.id),
                supabase
                    .from('cooked_recipes')
                    .select('recipe_id, completed_at, satisfaction, personal_note, cook_count')
                    .eq('user_id', sbUser.id)
                    .order('completed_at', { ascending: false }),
            ]);

            let profile = profileRes.data;

            // Ensure profile row exists (e.g. if trigger raced or OAuth user arrived)
            if (!profile) {
                const fallbackName =
                    String(meta.full_name || meta.name || '').trim() ||
                    `${String(meta.first_name || '').trim()} ${String(meta.last_name || '').trim()}`.trim() ||
                    (sbUser.email ? sbUser.email.split('@')[0] : 'Chef Tonoo');
                const fallbackAvatar =
                    String(meta.avatar_url || meta.picture || '').trim() ||
                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(sbUser.email || sbUser.id)}`;

                const metaCountry = String(meta.country || '').trim();
                const { data: inserted } = await supabase
                    .from('profiles')
                    .upsert({
                        id: sbUser.id,
                        email: sbUser.email || '',
                        full_name: fallbackName,
                        first_name: String(meta.first_name || fallbackName.split(' ')[0] || ''),
                        last_name: String(meta.last_name || fallbackName.split(' ').slice(1).join(' ') || ''),
                        country: metaCountry || null,
                        avatar_url: fallbackAvatar,
                        onboarding_completed: Boolean(metaCountry && meta.age),
                    })
                    .select('*')
                    .maybeSingle();
                profile = inserted;
            }

            const cloudFavs = (favsRes.data || []).map((r) => r.recipe_id as string);
            const cloudCooked: CookedRecipeRecord[] = (cookedRes.data || []).map((r) => ({
                recipeId: r.recipe_id as string,
                completedAt: r.completed_at as string,
                satisfaction: r.satisfaction ?? undefined,
                personalNote: r.personal_note ?? undefined,
                cookCount: r.cook_count ?? 1,
            }));

            // Merge any local guest favorites & cooked recipes into the cloud account on first login
            const localGuestFavs = readLocalGuestFavorites();
            const localGuestCooked = readLocalGuestCooked();

            const newFavsToSync = localGuestFavs.filter((id) => !cloudFavs.includes(id));
            if (newFavsToSync.length > 0) {
                await supabase
                    .from('user_favorites')
                    .upsert(
                        newFavsToSync.map((recipe_id) => ({ user_id: sbUser.id, recipe_id })),
                        { onConflict: 'user_id,recipe_id' }
                    );
            }

            const existingCookedIds = new Set(cloudCooked.map((c) => c.recipeId));
            const newCookedToSync = localGuestCooked.filter((c) => !existingCookedIds.has(c.recipeId));
            if (newCookedToSync.length > 0) {
                await supabase.from('cooked_recipes').upsert(
                    newCookedToSync.map((c) => ({
                        user_id: sbUser.id,
                        recipe_id: c.recipeId,
                        completed_at: c.completedAt || new Date().toISOString(),
                        satisfaction: c.satisfaction ?? null,
                        personal_note: c.personalNote ?? null,
                        cook_count: c.cookCount ?? 1,
                    })),
                    { onConflict: 'user_id,recipe_id' }
                );
            }

            if (localGuestFavs.length > 0 || localGuestCooked.length > 0) {
                setGuestFavorites([]);
                setGuestCooked([]);
                localStorage.removeItem('guest_favorites');
                localStorage.removeItem('guest_cooked');
            }

            const mergedFavorites = Array.from(new Set([...cloudFavs, ...newFavsToSync]));
            const mergedCooked = [...cloudCooked, ...newCookedToSync];
            const cookedIds = mergedCooked.map((c) => c.recipeId);

            const spiceLevel = (profile?.spice_level as SpiceLevel) || DEFAULT_PREFERENCES.spiceLevel;
            const diets = Array.isArray(profile?.diets) ? (profile.diets as string[]) : [];
            const favoriteRegion = (profile?.favorite_region as string) || DEFAULT_PREFERENCES.favoriteRegion;
            const displayName =
                (profile?.full_name as string) ||
                String(meta.full_name || meta.name || '') ||
                (sbUser.email ? sbUser.email.split('@')[0] : 'Chef Tonoo');

            const hydratedUser: User = {
                id: sbUser.id,
                email: (profile?.email as string) || sbUser.email || '',
                name: displayName,
                firstName: (profile?.first_name as string) || displayName.split(' ')[0],
                lastName: (profile?.last_name as string) || displayName.split(' ').slice(1).join(' '),
                age: typeof profile?.age === 'number' ? profile.age : undefined,
                country: (profile?.country as string) || undefined,
                avatar:
                    (profile?.avatar_url as string) ||
                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(sbUser.email || sbUser.id)}`,
                bio: (profile?.bio as string) || 'Passionné des trésors de la cuisine africaine et caribéenne.',
                cookingLevel: (profile?.cooking_level as User['cookingLevel']) || 'Beginner',
                badges: computeUnlockedBadges(cookedIds, mergedFavorites, recipes),
                diets,
                favorites: mergedFavorites,
                cookedRecipes: mergedCooked,
                preferences: {
                    spiceLevel,
                    diets,
                    favoriteRegion,
                },
                isDemo: false,
                authProvider: provider,
                marketingOptIn: Boolean(profile?.marketing_opt_in),
                marketingOptInAt: (profile?.marketing_opt_in_at as string) || undefined,
                onboardingCompleted: Boolean(
                    profile?.onboarding_completed || (profile?.country && typeof profile?.age === 'number')
                ),
                createdAt: (profile?.created_at as string) || sbUser.created_at,
            };

            setUser(hydratedUser);
            try {
                if (getRememberMePreference()) {
                    localStorage.setItem('chef_user', JSON.stringify(hydratedUser));
                } else {
                    localStorage.removeItem('chef_user');
                }
            } catch {
                // ignore
            }

            // Sync collections & shopping list once per user session
            if (syncedUserIdRef.current !== sbUser.id) {
                syncedUserIdRef.current = sbUser.id;
                void Promise.all([
                    hydrateCollectionsFromCloud(sbUser.id),
                    hydrateShoppingListFromCloud(sbUser.id),
                ]);
            }
        } catch (err) {
            console.warn('Error hydrating cloud profile:', err);
        } finally {
            setIsAuthLoading(false);
        }
    }, []);

    // Initialize session (Supabase cloud session first, fallback to saved Demo session)
    useEffect(() => {
        let mounted = true;

        const restoreDemoIfPresent = () => {
            const saved = localStorage.getItem('chef_user');
            if (!saved) return;
            try {
                const parsed = JSON.parse(saved) as User;
                if (parsed.isDemo) {
                    if (!parsed.cookedRecipes) parsed.cookedRecipes = [];
                    if (!parsed.preferences) parsed.preferences = DEFAULT_PREFERENCES;
                    setUser(parsed);
                }
            } catch {
                localStorage.removeItem('chef_user');
            }
        };

        if (!supabase) {
            restoreDemoIfPresent();
            setIsAuthLoading(false);
            return;
        }

        const handleSession = (session: Session | null) => {
            if (!mounted) return;
            if (session?.user) {
                void hydrateCloudUser(session.user);
            } else {
                syncedUserIdRef.current = null;
                restoreDemoIfPresent();
                setIsAuthLoading(false);
            }
        };

        supabase.auth
            .getSession()
            .then(({ data }) => handleSession(data.session))
            .catch(() => {
                if (mounted) {
                    restoreDemoIfPresent();
                    setIsAuthLoading(false);
                }
            });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (!mounted) return;
            if (event === 'SIGNED_OUT') {
                syncedUserIdRef.current = null;
                setUser(null);
                localStorage.removeItem('chef_user');
                setIsAuthLoading(false);
                return;
            }
            if (session?.user) {
                void hydrateCloudUser(session.user);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [hydrateCloudUser]);

    const isCloudAccount = Boolean(user && !user.isDemo && isSupabaseConfigured);
    const needsProfileOnboarding = Boolean(
        isCloudAccount && user && !user.onboardingCompleted && !onboardingDismissed && (!user.country || !user.age)
    );

    // Effective values (User if logged in, Guest otherwise)
    const effectiveFavorites = user ? user.favorites || [] : guestFavorites;
    const effectiveCooked = user ? user.cookedRecipes || [] : guestCooked;
    const cookedIds = effectiveCooked.map((c) => c.recipeId);
    const effectiveBadges = computeUnlockedBadges(cookedIds, effectiveFavorites, recipes);
    const effectiveSpiceLevel: SpiceLevel = user?.preferences?.spiceLevel || guestSpiceLevel;
    const effectiveDiets: string[] = user ? user.preferences?.diets || user.diets || [] : guestDiets;

    const loginDemo = () => {
        const mergedFavorites = Array.from(new Set([...INITIAL_DEMO_USER.favorites, ...guestFavorites]));
        const existingIds = new Set(INITIAL_DEMO_USER.cookedRecipes.map((c) => c.recipeId));
        const mergedCooked = [
            ...INITIAL_DEMO_USER.cookedRecipes,
            ...guestCooked.filter((g) => !existingIds.has(g.recipeId)),
        ];
        const demoUser: User = {
            ...INITIAL_DEMO_USER,
            favorites: mergedFavorites,
            cookedRecipes: mergedCooked,
            badges: computeUnlockedBadges(
                mergedCooked.map((c) => c.recipeId),
                mergedFavorites,
                recipes
            ),
        };
        setUser(demoUser);
        localStorage.setItem('chef_user', JSON.stringify(demoUser));
    };

    const login = async (email: string, password: string, rememberMe = true): Promise<AuthActionResult> => {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail) {
            return { success: false, error: 'Veuillez saisir votre adresse email.' };
        }

        // Allow logging into the Demo account directly with its demo credentials
        if (cleanEmail === INITIAL_DEMO_USER.email && password === 'password123') {
            loginDemo();
            return { success: true };
        }

        if (!supabase) {
            return {
                success: false,
                error: 'Le service de connexion cloud n’est pas encore configuré. Utilisez le compte Démo.',
            };
        }

        setRememberMePreference(rememberMe);
        setOnboardingDismissed(false);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: cleanEmail,
                password,
            });
            if (error) {
                return { success: false, error: formatSupabaseAuthError(error.message) };
            }
            if (data.user) {
                await hydrateCloudUser(data.user);
            }
            return { success: true };
        } catch {
            return { success: false, error: 'Erreur réseau lors de la connexion. Vérifiez votre connexion internet.' };
        }
    };

    const loginWithOAuth = async (provider: OAuthProvider, rememberMe = true): Promise<AuthActionResult> => {
        if (!supabase) {
            return {
                success: false,
                error: 'Supabase n’est pas encore configuré pour la connexion OAuth.',
            };
        }

        setRememberMePreference(rememberMe);
        setOnboardingDismissed(false);

        try {
            const redirectTo = `${window.location.origin}/auth/callback`;
            const { error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo,
                    ...(provider === 'google'
                        ? { queryParams: { access_type: 'offline', prompt: 'select_account' } }
                        : { scopes: 'email,public_profile' }),
                },
            });
            if (error) {
                return { success: false, error: formatSupabaseAuthError(error.message) };
            }
            return { success: true };
        } catch {
            return {
                success: false,
                error: `Impossible de lancer la connexion ${provider === 'google' ? 'Google' : 'Facebook'}.`,
            };
        }
    };

    const requestPasswordReset = async (email: string): Promise<AuthActionResult> => {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail) {
            return { success: false, error: 'Veuillez saisir votre adresse email.' };
        }
        if (!supabase) {
            return { success: false, error: 'Service cloud indisponible hors-ligne.' };
        }
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
                redirectTo: `${window.location.origin}/reset-password`,
            });
            if (error) {
                return { success: false, error: formatSupabaseAuthError(error.message) };
            }
            return { success: true };
        } catch {
            return { success: false, error: 'Erreur réseau lors de l’envoi de l’email de réinitialisation.' };
        }
    };

    const updatePassword = async (newPassword: string): Promise<AuthActionResult> => {
        if (newPassword.length < 6) {
            return { success: false, error: 'Le nouveau mot de passe doit comporter au moins 6 caractères.' };
        }
        if (!supabase) {
            return { success: false, error: 'Service cloud indisponible.' };
        }
        try {
            const { error } = await supabase.auth.updateUser({ password: newPassword });
            if (error) {
                return { success: false, error: formatSupabaseAuthError(error.message) };
            }
            return { success: true };
        } catch {
            return { success: false, error: 'Impossible de mettre à jour le mot de passe.' };
        }
    };

    const register = async (
        data: Partial<User> & { password?: string; marketingOptIn?: boolean; rememberMe?: boolean }
    ): Promise<AuthActionResult> => {
        const cleanEmail = (data.email || '').trim().toLowerCase();
        if (!cleanEmail) {
            return { success: false, error: 'Veuillez renseigner une adresse email.' };
        }
        const firstName = (data.firstName || '').trim();
        const lastName = (data.lastName || '').trim();
        const computedName = (data.name || `${firstName} ${lastName}`).trim();

        if (!computedName) {
            return { success: false, error: 'Veuillez renseigner votre prénom et votre nom.' };
        }
        if (
            data.age !== undefined &&
            (Number.isNaN(Number(data.age)) || Number(data.age) < 10 || Number(data.age) > 110)
        ) {
            return { success: false, error: 'Veuillez saisir un âge valide (entre 10 et 110 ans).' };
        }
        if (!data.country || data.country.trim().length === 0) {
            return { success: false, error: 'Veuillez indiquer votre pays.' };
        }
        if (!data.password || data.password.length < 6) {
            return { success: false, error: 'Le mot de passe doit comporter au moins 6 caractères.' };
        }
        if (!supabase) {
            return { success: false, error: 'Service d’inscription cloud non configuré.' };
        }

        setRememberMePreference(data.rememberMe ?? true);

        try {
            const { data: signUpData, error } = await supabase.auth.signUp({
                email: cleanEmail,
                password: data.password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                    data: {
                        full_name: computedName,
                        first_name: firstName || computedName.split(' ')[0],
                        last_name: lastName || computedName.split(' ').slice(1).join(' '),
                        age: data.age ? Number(data.age) : null,
                        country: data.country.trim(),
                        avatar_url:
                            data.avatar ||
                            `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`,
                        diets: data.diets || [],
                        marketing_opt_in: Boolean(data.marketingOptIn),
                    },
                },
            });

            if (error) {
                return { success: false, error: formatSupabaseAuthError(error.message) };
            }

            if (signUpData.session && signUpData.user) {
                await hydrateCloudUser(signUpData.user);
                return { success: true, needsEmailConfirmation: false };
            }

            // Email confirmation required by Supabase project settings
            return { success: true, needsEmailConfirmation: true };
        } catch {
            return { success: false, error: 'Erreur réseau lors de la création du compte.' };
        }
    };

    const completeProfileOnboarding = async (data: {
        country: string;
        age?: number;
        diets: string[];
        marketingOptIn: boolean;
    }) => {
        if (!user) return;
        const optInTimestamp = data.marketingOptIn ? new Date().toISOString() : undefined;
        const updated: User = {
            ...user,
            country: data.country.trim(),
            age: data.age,
            diets: data.diets,
            preferences: {
                ...(user.preferences || DEFAULT_PREFERENCES),
                diets: data.diets,
            },
            marketingOptIn: data.marketingOptIn,
            marketingOptInAt: optInTimestamp,
            onboardingCompleted: true,
        };
        setUser(updated);
        setOnboardingDismissed(true);
        if (getRememberMePreference()) {
            localStorage.setItem('chef_user', JSON.stringify(updated));
        }

        if (supabase && !user.isDemo) {
            await supabase
                .from('profiles')
                .update({
                    country: data.country.trim(),
                    age: data.age ?? null,
                    diets: data.diets,
                    marketing_opt_in: data.marketingOptIn,
                    marketing_opt_in_at: optInTimestamp ?? null,
                    onboarding_completed: true,
                })
                .eq('id', user.id);
        }
    };

    const dismissProfileOnboarding = () => {
        setOnboardingDismissed(true);
    };

    const logout = async () => {
        if (supabase && user && !user.isDemo) {
            try {
                await supabase.auth.signOut();
            } catch {
                // ignore
            }
        }
        syncedUserIdRef.current = null;
        setOnboardingDismissed(false);
        setUser(null);
        localStorage.removeItem('chef_user');
    };

    const updateUser = (data: Partial<User>) => {
        if (!user) return;
        const updated: User = { ...user, ...data };
        setUser(updated);
        if (user.isDemo || getRememberMePreference()) {
            localStorage.setItem('chef_user', JSON.stringify(updated));
        }

        if (supabase && !user.isDemo) {
            const profilePatch: Record<string, unknown> = {};
            if (data.name !== undefined) profilePatch.full_name = data.name;
            if (data.firstName !== undefined) profilePatch.first_name = data.firstName;
            if (data.lastName !== undefined) profilePatch.last_name = data.lastName;
            if (data.age !== undefined) profilePatch.age = data.age ?? null;
            if (data.country !== undefined) profilePatch.country = data.country;
            if (data.bio !== undefined) profilePatch.bio = data.bio;
            if (data.avatar !== undefined) profilePatch.avatar_url = data.avatar;
            if (data.cookingLevel !== undefined) profilePatch.cooking_level = data.cookingLevel;
            if (data.marketingOptIn !== undefined) {
                profilePatch.marketing_opt_in = data.marketingOptIn;
                profilePatch.marketing_opt_in_at = data.marketingOptIn ? new Date().toISOString() : null;
            }
            if (data.onboardingCompleted !== undefined) {
                profilePatch.onboarding_completed = data.onboardingCompleted;
            }
            if (data.preferences?.spiceLevel !== undefined) {
                profilePatch.spice_level = data.preferences.spiceLevel;
            }
            if (data.preferences?.favoriteRegion !== undefined) {
                profilePatch.favorite_region = data.preferences.favoriteRegion;
            }
            if (data.preferences?.diets !== undefined || data.diets !== undefined) {
                profilePatch.diets = data.preferences?.diets ?? data.diets ?? [];
            }

            if (Object.keys(profilePatch).length > 0) {
                void supabase.from('profiles').update(profilePatch).eq('id', user.id);
            }
        }
    };

    const toggleFavorite = (recipeId: string) => {
        if (user) {
            const isFav = user.favorites?.includes(recipeId);
            const updatedFavorites = isFav
                ? user.favorites.filter((id) => id !== recipeId)
                : [...(user.favorites || []), recipeId];
            updateUser({ favorites: updatedFavorites });

            if (supabase && !user.isDemo) {
                if (isFav) {
                    void supabase
                        .from('user_favorites')
                        .delete()
                        .eq('user_id', user.id)
                        .eq('recipe_id', recipeId);
                } else {
                    void supabase
                        .from('user_favorites')
                        .upsert({ user_id: user.id, recipe_id: recipeId }, { onConflict: 'user_id,recipe_id' });
                }
            }
        } else {
            const isFav = guestFavorites.includes(recipeId);
            const updated = isFav
                ? guestFavorites.filter((id) => id !== recipeId)
                : [...guestFavorites, recipeId];
            setGuestFavorites(updated);
            localStorage.setItem('guest_favorites', JSON.stringify(updated));
        }
    };

    const setSpiceLevel = (level: SpiceLevel) => {
        setGuestSpiceLevel(level);
        try {
            localStorage.setItem('guest_spice_level', level);
        } catch {
            // ignore
        }
        if (user) {
            updateUser({
                preferences: {
                    ...(user.preferences || DEFAULT_PREFERENCES),
                    spiceLevel: level,
                },
            });
        }
    };

    const setDiets = (diets: string[]) => {
        setGuestDiets(diets);
        try {
            localStorage.setItem('guest_diets', JSON.stringify(diets));
        } catch {
            // ignore
        }
        if (user) {
            updateUser({
                diets,
                preferences: {
                    ...(user.preferences || DEFAULT_PREFERENCES),
                    diets,
                },
            });
        }
    };

    const markRecipeAsCooked = (
        recipeId: string,
        feedback?: { satisfaction?: number; personalNote?: string }
    ) => {
        const list = user ? user.cookedRecipes || [] : guestCooked;
        const previous = list.find((c) => c.recipeId === recipeId);
        const newRecord: CookedRecipeRecord = {
            recipeId,
            completedAt: new Date().toISOString(),
            satisfaction:
                feedback?.satisfaction !== undefined ? feedback.satisfaction : previous?.satisfaction,
            personalNote:
                feedback?.personalNote !== undefined ? feedback.personalNote : previous?.personalNote,
            cookCount: (previous?.cookCount || 0) + 1,
        };

        if (user) {
            const existing = user.cookedRecipes || [];
            const filtered = existing.filter((c) => c.recipeId !== recipeId);
            const updated = [newRecord, ...filtered];
            const updatedBadges = computeUnlockedBadges(
                updated.map((c) => c.recipeId),
                user.favorites || [],
                recipes
            );
            updateUser({
                cookedRecipes: updated,
                badges: updatedBadges,
            });

            if (supabase && !user.isDemo) {
                void supabase.from('cooked_recipes').upsert(
                    {
                        user_id: user.id,
                        recipe_id: recipeId,
                        completed_at: newRecord.completedAt,
                        satisfaction: newRecord.satisfaction ?? null,
                        personal_note: newRecord.personalNote ?? null,
                        cook_count: newRecord.cookCount ?? 1,
                    },
                    { onConflict: 'user_id,recipe_id' }
                );
            }
        } else {
            const filtered = guestCooked.filter((c) => c.recipeId !== recipeId);
            const updated = [newRecord, ...filtered];
            setGuestCooked(updated);
            localStorage.setItem('guest_cooked', JSON.stringify(updated));
        }
    };

    const updateCookedRecipeFeedback = (
        recipeId: string,
        feedback: { satisfaction?: number; personalNote?: string }
    ) => {
        const applyUpdate = (records: CookedRecipeRecord[]): CookedRecipeRecord[] => {
            const exists = records.some((c) => c.recipeId === recipeId);
            if (!exists) {
                return [
                    {
                        recipeId,
                        completedAt: new Date().toISOString(),
                        satisfaction: feedback.satisfaction,
                        personalNote: feedback.personalNote,
                        cookCount: 1,
                    },
                    ...records,
                ];
            }
            return records.map((c) =>
                c.recipeId === recipeId
                    ? {
                          ...c,
                          ...(feedback.satisfaction !== undefined
                              ? {
                                    satisfaction: Math.min(100, Math.max(0, Math.round(feedback.satisfaction))),
                                }
                              : {}),
                          ...(feedback.personalNote !== undefined
                              ? { personalNote: feedback.personalNote }
                              : {}),
                      }
                    : c
            );
        };

        if (user) {
            const updated = applyUpdate(user.cookedRecipes || []);
            updateUser({ cookedRecipes: updated });

            if (supabase && !user.isDemo) {
                const rec = updated.find((c) => c.recipeId === recipeId);
                if (rec) {
                    void supabase.from('cooked_recipes').upsert(
                        {
                            user_id: user.id,
                            recipe_id: recipeId,
                            completed_at: rec.completedAt,
                            satisfaction: rec.satisfaction ?? null,
                            personal_note: rec.personalNote ?? null,
                            cook_count: rec.cookCount ?? 1,
                        },
                        { onConflict: 'user_id,recipe_id' }
                    );
                }
            }
        } else {
            const updated = applyUpdate(guestCooked);
            setGuestCooked(updated);
            localStorage.setItem('guest_cooked', JSON.stringify(updated));
        }
    };

    const isRecipeCooked = (recipeId: string) => {
        return effectiveCooked.some((c) => c.recipeId === recipeId);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isAuthLoading,
                isCloudAccount,
                isSupabaseReady: isSupabaseConfigured,
                needsProfileOnboarding,
                guestFavorites,
                guestCooked,
                effectiveFavorites,
                effectiveCooked,
                effectiveBadges,
                effectiveSpiceLevel,
                effectiveDiets,
                setSpiceLevel,
                setDiets,
                login,
                loginWithOAuth,
                requestPasswordReset,
                updatePassword,
                completeProfileOnboarding,
                dismissProfileOnboarding,
                loginDemo,
                logout,
                register,
                updateUser,
                toggleFavorite,
                markRecipeAsCooked,
                updateCookedRecipeFeedback,
                isRecipeCooked,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
