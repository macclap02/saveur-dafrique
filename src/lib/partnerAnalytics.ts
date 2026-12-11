export type PartnerEventType = 'view' | 'directions' | 'call';

export interface PartnerMetrics {
    partnerId: string;
    views: number;
    directions: number;
    calls: number;
    lastInteractionAt: string;
}

const STORAGE_KEY = 'tonoo_partner_analytics_v1';

function readStore(): Record<string, PartnerMetrics> {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return {};
        return JSON.parse(raw) as Record<string, PartnerMetrics>;
    } catch {
        return {};
    }
}

function writeStore(store: Record<string, PartnerMetrics>): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
        // Ignore storage quota / privacy mode errors
    }
}

/**
 * Enregistre un événement analytique (vue, clic itinéraire, clic appel)
 * pour constituer un historique de preuve de valeur avant la prospection terrain.
 */
export function trackPartnerEvent(partnerId: string, event: PartnerEventType): void {
    const store = readStore();
    const current: PartnerMetrics = store[partnerId] || {
        partnerId,
        views: 0,
        directions: 0,
        calls: 0,
        lastInteractionAt: new Date().toISOString(),
    };

    if (event === 'view') current.views += 1;
    if (event === 'directions') current.directions += 1;
    if (event === 'call') current.calls += 1;
    current.lastInteractionAt = new Date().toISOString();

    store[partnerId] = current;
    writeStore(store);
}

/**
 * Enregistre en une fois les vues des fiches affichées à l'écran (1 fois par session par fiche).
 */
export function trackPartnerImpressions(partnerIds: string[]): void {
    const sessionKey = 'tonoo_partner_seen_session';
    let seen: Set<string>;
    try {
        seen = new Set<string>(JSON.parse(sessionStorage.getItem(sessionKey) || '[]'));
    } catch {
        seen = new Set<string>();
    }

    const store = readStore();
    const now = new Date().toISOString();
    let changed = false;

    for (const id of partnerIds) {
        if (seen.has(id)) continue;
        seen.add(id);
        const current: PartnerMetrics = store[id] || {
            partnerId: id,
            views: 0,
            directions: 0,
            calls: 0,
            lastInteractionAt: now,
        };
        current.views += 1;
        current.lastInteractionAt = now;
        store[id] = current;
        changed = true;
    }

    if (changed) {
        writeStore(store);
        try {
            sessionStorage.setItem(sessionKey, JSON.stringify(Array.from(seen)));
        } catch {
            // Ignore
        }
    }
}

/**
 * Retourne les statistiques consolidées par établissement (pour suivi & prospection terrain).
 */
export function getPartnerAnalyticsSummary(): PartnerMetrics[] {
    const store = readStore();
    return Object.values(store).sort(
        (a, b) => b.directions * 5 + b.calls * 5 + b.views - (a.directions * 5 + a.calls * 5 + a.views)
    );
}
