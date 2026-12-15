export type PartnerEventType = 'view' | 'directions' | 'call' | 'website' | 'share';

export interface PartnerMetrics {
    partnerId: string;
    views: number;
    directions: number;
    calls: number;
    websites: number;
    shares: number;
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

function ensureMetrics(store: Record<string, PartnerMetrics>, partnerId: string, now: string): PartnerMetrics {
    const existing = store[partnerId];
    return {
        partnerId,
        views: existing?.views ?? 0,
        directions: existing?.directions ?? 0,
        calls: existing?.calls ?? 0,
        websites: existing?.websites ?? 0,
        shares: existing?.shares ?? 0,
        lastInteractionAt: existing?.lastInteractionAt ?? now,
    };
}

/**
 * Construit une URL sortante e-commerce taguée UTM afin que le marchand voie
 * le trafic qualifié provenant de Tonoo dès la période de test (60-90 jours).
 */
export function buildTrackedPartnerUrl(
    rawUrl: string,
    partnerId: string,
    campaign = 'adresses_tonoo'
): string {
    try {
        const parsed = new URL(rawUrl);
        parsed.searchParams.set('utm_source', 'tonoo');
        parsed.searchParams.set('utm_medium', 'app');
        parsed.searchParams.set('utm_campaign', campaign);
        parsed.searchParams.set('utm_content', partnerId);
        return parsed.toString();
    } catch {
        return rawUrl;
    }
}

/**
 * Extrait un nom de domaine lisible (ex. "nkosiagro.com") pour affichage sur les cartes e-commerce.
 */
export function getDisplayDomain(rawUrl?: string): string {
    if (!rawUrl) return '';
    try {
        return new URL(rawUrl).hostname.replace(/^www\./i, '');
    } catch {
        return rawUrl;
    }
}

/**
 * Enregistre un événement analytique (vue, itinéraire, appel, clic boutique en ligne, partage)
 * pour constituer un historique de preuve de valeur avant la conversion partenaire.
 */
export function trackPartnerEvent(partnerId: string, event: PartnerEventType): void {
    const store = readStore();
    const now = new Date().toISOString();
    const current = ensureMetrics(store, partnerId, now);

    if (event === 'view') current.views += 1;
    if (event === 'directions') current.directions += 1;
    if (event === 'call') current.calls += 1;
    if (event === 'website') current.websites += 1;
    if (event === 'share') current.shares += 1;
    current.lastInteractionAt = now;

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
        const current = ensureMetrics(store, id, now);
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
 * Retourne les statistiques consolidées par établissement (pour suivi & prospection terrain/e-commerce).
 */
export function getPartnerAnalyticsSummary(): PartnerMetrics[] {
    const store = readStore();
    const score = (m: PartnerMetrics) =>
        (m.directions + m.calls + m.websites) * 5 + m.shares * 3 + m.views;
    return Object.values(store).sort((a, b) => score(b) - score(a));
}
