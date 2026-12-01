export interface PausedCookingSession {
    recipeId: string;
    recipeTitle: string;
    recipeImage: string;
    currentStepIndex: number;
    totalSteps: number;
    timerSecondsLeft: number;
    pausedAt: string;
}

const STORAGE_KEY = 'saveurs_afrique_paused_cooking';

export function getPausedCookingSession(): PausedCookingSession | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as PausedCookingSession;
        if (!parsed.recipeId || typeof parsed.currentStepIndex !== 'number') return null;
        return parsed;
    } catch {
        return null;
    }
}

export function savePausedCookingSession(session: PausedCookingSession): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        window.dispatchEvent(new Event('cooking_session_updated'));
    } catch (e) {
        console.error('Failed to save cooking session', e);
    }
}

export function clearPausedCookingSession(): void {
    try {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event('cooking_session_updated'));
    } catch (e) {
        console.error('Failed to clear cooking session', e);
    }
}
