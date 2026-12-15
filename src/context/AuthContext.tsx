import React, { createContext, useContext, useState, useEffect } from 'react';
import { recipes } from '../data/recipes';
import { computeUnlockedBadges } from '../data/badges';

export type SpiceLevel = 'mild' | 'medium' | 'hot' | 'volcano';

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
    createdAt?: string;
}

export interface RegisteredUserRecord extends User {
    password?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    guestFavorites: string[];
    guestCooked: CookedRecipeRecord[];
    effectiveFavorites: string[];
    effectiveCooked: CookedRecipeRecord[];
    effectiveBadges: string[];
    effectiveSpiceLevel: SpiceLevel;
    effectiveDiets: string[];
    setSpiceLevel: (level: SpiceLevel) => void;
    setDiets: (diets: string[]) => void;
    login: (email: string, password?: string) => { success: boolean; error?: string };
    loginDemo: () => void;
    logout: () => void;
    register: (data: Partial<User> & { password?: string }) => { success: boolean; error?: string };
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

const INITIAL_DEMO_USER: RegisteredUserRecord = {
    id: '1',
    name: 'Chef Awa Diop',
    firstName: 'Awa',
    lastName: 'Diop',
    age: 34,
    country: 'Sénégal',
    email: 'chef.awa@saveurs-afrique.com',
    password: 'password123',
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
    createdAt: '2025-01-01T00:00:00.000Z',
};

function getUsersDb(): RegisteredUserRecord[] {
    const raw = localStorage.getItem('app_users_db');
    if (!raw) {
        localStorage.setItem('app_users_db', JSON.stringify([INITIAL_DEMO_USER]));
        return [INITIAL_DEMO_USER];
    }
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
        return [INITIAL_DEMO_USER];
    } catch {
        return [INITIAL_DEMO_USER];
    }
}

function saveUsersDb(users: RegisteredUserRecord[]) {
    localStorage.setItem('app_users_db', JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [guestFavorites, setGuestFavorites] = useState<string[]>([]);
    const [guestCooked, setGuestCooked] = useState<CookedRecipeRecord[]>([]);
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

    // Initial check (session & guest data)
    useEffect(() => {
        // Ensure user DB is initialized
        getUsersDb();

        const savedUser = localStorage.getItem('chef_user');
        if (savedUser) {
            try {
                const parsed = JSON.parse(savedUser);
                if (!parsed.cookedRecipes) parsed.cookedRecipes = [];
                if (!parsed.preferences) parsed.preferences = DEFAULT_PREFERENCES;
                setUser(parsed);
            } catch {
                localStorage.removeItem('chef_user');
            }
        }

        const savedGuestFavs = localStorage.getItem('guest_favorites');
        if (savedGuestFavs) {
            try {
                setGuestFavorites(JSON.parse(savedGuestFavs));
            } catch {
                // ignore
            }
        }

        const savedGuestCooked = localStorage.getItem('guest_cooked');
        if (savedGuestCooked) {
            try {
                setGuestCooked(JSON.parse(savedGuestCooked));
            } catch {
                // ignore
            }
        }
    }, []);

    // Effective values (User if logged in, Guest otherwise)
    const effectiveFavorites = user ? user.favorites || [] : guestFavorites;
    const effectiveCooked = user ? user.cookedRecipes || [] : guestCooked;
    const cookedIds = effectiveCooked.map((c) => c.recipeId);
    const effectiveBadges = computeUnlockedBadges(cookedIds, effectiveFavorites, recipes);
    const effectiveSpiceLevel: SpiceLevel = user?.preferences?.spiceLevel || guestSpiceLevel;
    const effectiveDiets: string[] = user ? user.preferences?.diets || user.diets || [] : guestDiets;

    const login = (email: string, password?: string): { success: boolean; error?: string } => {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail) {
            return { success: false, error: 'Veuillez saisir votre adresse email.' };
        }

        const users = getUsersDb();
        const found = users.find((u) => u.email.toLowerCase() === cleanEmail);

        if (!found) {
            return {
                success: false,
                error: "Aucun compte trouvé avec cet email. N'hésitez pas à vous inscrire en 1 clic !",
            };
        }

        // If password provided, check it
        if (found.password && password !== undefined && password !== '') {
            if (found.password !== password) {
                return { success: false, error: 'Mot de passe incorrect. Veuillez réessayer.' };
            }
        }

        // Merge guest data into user account
        const mergedFavorites = Array.from(new Set([...(found.favorites || []), ...guestFavorites]));
        const existingCookedIds = new Set((found.cookedRecipes || []).map((c) => c.recipeId));
        const mergedCooked = [
            ...(found.cookedRecipes || []),
            ...guestCooked.filter((g) => !existingCookedIds.has(g.recipeId)),
        ];

        const updatedUser: RegisteredUserRecord = {
            ...found,
            favorites: mergedFavorites,
            cookedRecipes: mergedCooked,
            badges: computeUnlockedBadges(
                mergedCooked.map((c) => c.recipeId),
                mergedFavorites,
                recipes
            ),
        };

        // Update in DB
        const updatedDb = users.map((u) => (u.id === found.id ? updatedUser : u));
        saveUsersDb(updatedDb);

        // Set session
        setUser(updatedUser);
        localStorage.setItem('chef_user', JSON.stringify(updatedUser));

        // Clear guest temporary data after merge
        setGuestFavorites([]);
        setGuestCooked([]);
        localStorage.removeItem('guest_favorites');
        localStorage.removeItem('guest_cooked');

        return { success: true };
    };

    const loginDemo = () => {
        login('chef.awa@saveurs-afrique.com', 'password123');
    };

    const register = (data: Partial<User> & { password?: string }): { success: boolean; error?: string } => {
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
        if (data.age !== undefined && (Number.isNaN(Number(data.age)) || Number(data.age) < 10 || Number(data.age) > 110)) {
            return { success: false, error: 'Veuillez saisir un âge valide (entre 10 et 110 ans).' };
        }
        if (!data.country || data.country.trim().length === 0) {
            return { success: false, error: 'Veuillez indiquer votre pays.' };
        }
        if (data.password && data.password.length < 4) {
            return { success: false, error: 'Le mot de passe doit comporter au moins 4 caractères.' };
        }

        const users = getUsersDb();
        const existing = users.find((u) => u.email.toLowerCase() === cleanEmail);
        if (existing) {
            return {
                success: false,
                error: 'Un compte existe déjà avec cette adresse email. Veuillez vous connecter.',
            };
        }

        // Merge guest progress into new account
        const mergedFavorites = Array.from(new Set(guestFavorites));
        const mergedCooked = [...guestCooked];
        const nowIso = new Date().toISOString();

        const newUser: RegisteredUserRecord = {
            id: 'chef_' + Math.random().toString(36).substring(2, 9),
            name: computedName,
            firstName: firstName || computedName.split(' ')[0],
            lastName: lastName || computedName.split(' ').slice(1).join(' '),
            age: data.age ? Number(data.age) : undefined,
            country: data.country.trim(),
            email: cleanEmail,
            password: data.password || '123456',
            avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanEmail}`,
            bio: data.bio || 'Passionné des trésors de la cuisine africaine et caribéenne.',
            cookingLevel: 'Beginner',
            badges: computeUnlockedBadges(
                mergedCooked.map((c) => c.recipeId),
                mergedFavorites,
                recipes
            ),
            diets: data.diets || [],
            favorites: mergedFavorites,
            cookedRecipes: mergedCooked,
            preferences: {
                ...DEFAULT_PREFERENCES,
                spiceLevel: guestSpiceLevel || DEFAULT_PREFERENCES.spiceLevel,
                diets: data.diets || (guestDiets.length > 0 ? guestDiets : DEFAULT_PREFERENCES.diets),
            },
            createdAt: nowIso,
        };

        const updatedDb = [...users, newUser];
        saveUsersDb(updatedDb);

        // Save lightweight analytics record locally
        try {
            const analyticsKey = 'saveurs_afrique_analytics_users';
            const existingAnalytics = JSON.parse(localStorage.getItem(analyticsKey) || '[]');
            existingAnalytics.push({
                userId: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                age: newUser.age,
                country: newUser.country,
                diets: newUser.diets,
                registeredAt: nowIso,
            });
            localStorage.setItem(analyticsKey, JSON.stringify(existingAnalytics));
        } catch {
            // ignore storage errors
        }

        setUser(newUser);
        localStorage.setItem('chef_user', JSON.stringify(newUser));

        // Clear guest temporary data after merge
        setGuestFavorites([]);
        setGuestCooked([]);
        localStorage.removeItem('guest_favorites');
        localStorage.removeItem('guest_cooked');

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('chef_user');
    };

    const updateUser = (data: Partial<User>) => {
        if (!user) return;

        const updated: User = { ...user, ...data };
        setUser(updated);
        localStorage.setItem('chef_user', JSON.stringify(updated));

        // Also update in users db
        const users = getUsersDb();
        const updatedDb = users.map((u) => (u.id === user.id ? { ...u, ...data } : u));
        saveUsersDb(updatedDb);
    };

    const toggleFavorite = (recipeId: string) => {
        if (user) {
            const isFav = user.favorites?.includes(recipeId);
            const updatedFavorites = isFav
                ? user.favorites.filter((id) => id !== recipeId)
                : [...(user.favorites || []), recipeId];
            updateUser({ favorites: updatedFavorites });
        } else {
            // Guest mode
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
                feedback?.satisfaction !== undefined
                    ? feedback.satisfaction
                    : previous?.satisfaction,
            personalNote:
                feedback?.personalNote !== undefined
                    ? feedback.personalNote
                    : previous?.personalNote,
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
                              ? { satisfaction: Math.min(100, Math.max(0, Math.round(feedback.satisfaction))) }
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
