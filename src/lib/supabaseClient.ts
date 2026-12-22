import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const supabaseKey =
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ||
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
    '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

const REMEMBER_ME_STORAGE_KEY = 'tonoo_remember_me';

export function getRememberMePreference(): boolean {
    try {
        const stored = window.localStorage.getItem(REMEMBER_ME_STORAGE_KEY);
        return stored !== '0';
    } catch {
        return true;
    }
}

export function setRememberMePreference(remember: boolean): void {
    try {
        window.localStorage.setItem(REMEMBER_ME_STORAGE_KEY, remember ? '1' : '0');
    } catch {
        // Ignore storage errors in restricted environments
    }
}

/**
 * Adaptive Auth storage:
 * - "Rester connecté" checked (default) -> persists tokens in localStorage across restarts
 * - "Rester connecté" unchecked -> keeps tokens in sessionStorage (clears when tab/browser closes)
 */
const adaptiveAuthStorage = {
    getItem(key: string): string | null {
        try {
            const primary = getRememberMePreference() ? window.localStorage : window.sessionStorage;
            const secondary = getRememberMePreference() ? window.sessionStorage : window.localStorage;
            return primary.getItem(key) ?? secondary.getItem(key);
        } catch {
            return null;
        }
    },
    setItem(key: string, value: string): void {
        try {
            const remember = getRememberMePreference();
            const target = remember ? window.localStorage : window.sessionStorage;
            const other = remember ? window.sessionStorage : window.localStorage;
            target.setItem(key, value);
            other.removeItem(key);
        } catch {
            // Ignore quota / privacy mode errors
        }
    },
    removeItem(key: string): void {
        try {
            window.localStorage.removeItem(key);
            window.sessionStorage.removeItem(key);
        } catch {
            // Ignore storage errors
        }
    },
};

export const supabase: SupabaseClient | null = isSupabaseConfigured
    ? createClient(supabaseUrl, supabaseKey, {
          auth: {
              persistSession: true,
              autoRefreshToken: true,
              detectSessionInUrl: true,
              flowType: 'pkce',
              storage: adaptiveAuthStorage,
          },
      })
    : null;
