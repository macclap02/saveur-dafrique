/**
 * Service unifié d'envoi de messages & demandes pour Tonoo.
 * - Si `VITE_WEB3FORMS_KEY` est configuré (gratuit sur https://web3forms.com),
 *   envoie directement le message par email sans exposer de boîte personnelle.
 * - Sauvegarde toujours un historique local de secours et génère un lien `mailto:`
 *   pré-rempli en repli si la clé Web3Forms n'est pas encore activée.
 */

import { saveSubmissionToSupabase } from './partnersService';

export const TONOO_CONTACT_EMAIL: string =
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ||
    'contact.tonoo@gmail.com';

const WEB3FORMS_ACCESS_KEY: string =
    (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '';

export function isWeb3FormsConfigured(): boolean {
    return WEB3FORMS_ACCESS_KEY.length > 0;
}

export interface ContactSubmissionPayload {
    category: 'contact' | 'partner_pro' | 'community_suggestion';
    subject: string;
    senderName?: string;
    senderEmail?: string;
    message: string;
    metadata?: Record<string, string | undefined>;
}

export interface ContactSubmissionResult {
    ok: boolean;
    deliveredVia: 'web3forms' | 'mailto_fallback';
    mailtoUrl: string;
}

export function buildMailtoUrl(subject: string, body: string): string {
    return `mailto:${TONOO_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitTonooMessage(
    payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
    const metadataLines = Object.entries(payload.metadata || {})
        .filter(([, value]) => Boolean(value && value.trim()))
        .map(([key, value]) => `${key} : ${value}`);

    const formattedBody = [
        payload.senderName ? `Nom : ${payload.senderName}` : null,
        payload.senderEmail ? `Email / Contact : ${payload.senderEmail}` : null,
        ...metadataLines,
        '',
        payload.message,
        '',
        '— Envoyé depuis l’application Tonoo',
    ]
        .filter((line) => line !== null)
        .join('\n');

    const mailtoUrl = buildMailtoUrl(payload.subject, formattedBody);

    // Local archive backup
    try {
        const key = 'tonoo_sent_messages';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.unshift({
            ...payload,
            createdAt: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
    } catch {
        // Ignore storage errors
    }

    // Persist directly to Supabase Postgres (`public.partner_submissions`) when online
    const savedInSupabase = await saveSubmissionToSupabase({
        submissionKind: payload.category,
        businessName: payload.metadata?.['Établissement'] || payload.metadata?.['Nom'] || payload.senderName,
        partnerType:
            payload.metadata?.['Catégorie'] === 'grocery' ||
            payload.metadata?.['Catégorie'] === 'restaurant' ||
            payload.metadata?.['Catégorie'] === 'online'
                ? payload.metadata['Catégorie']
                : undefined,
        cityOrZone: payload.metadata?.['Ville / Zone'] || payload.metadata?.['Ville'],
        addressOrWebsite: payload.metadata?.['Adresse / Site'],
        contactInfo: payload.metadata?.['Contact'] || payload.senderEmail,
        plan: payload.metadata?.['Formule'],
        message: payload.message,
    });

    if (!WEB3FORMS_ACCESS_KEY) {
        return {
            ok: true,
            deliveredVia: savedInSupabase ? 'web3forms' : 'mailto_fallback',
            mailtoUrl,
        };
    }

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: payload.subject,
                from_name: payload.senderName || 'Utilisateur Tonoo',
                email: payload.senderEmail || TONOO_CONTACT_EMAIL,
                replyto: payload.senderEmail || undefined,
                message: formattedBody,
                category: payload.category,
                ...(payload.metadata || {}),
            }),
        });

        const data = await response.json().catch(() => ({ success: false }));
        if (response.ok && data?.success) {
            return {
                ok: true,
                deliveredVia: 'web3forms',
                mailtoUrl,
            };
        }
    } catch {
        // Network offline or blocked — degrade gracefully to mailto fallback
    }

    return {
        ok: true,
        deliveredVia: 'mailto_fallback',
        mailtoUrl,
    };
}
