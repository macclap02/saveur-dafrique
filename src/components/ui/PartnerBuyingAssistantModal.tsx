import { motion } from 'framer-motion';
import {
    X,
    Check,
    ExternalLink,
    Search,
    Copy,
    Store,
    Globe,
    Navigation,
    Phone,
    MessageCircle,
    Tag,
    ArrowLeftRight,
    ShoppingBag,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import {
    buildPartnerIngredientSearchUrl,
    buildGroceryWhatsAppCheckUrl,
    type PartnerCoverage,
} from '../../lib/ingredientPartnerMatcher';
import { buildTrackedPartnerUrl, trackPartnerEvent } from '../../lib/partnerAnalytics';

interface PartnerBuyingAssistantModalProps {
    coverage: PartnerCoverage;
    lang: 'fr' | 'en' | 'pt';
    onClose: () => void;
    onToggleItem: (itemId: string) => void;
    onCopyFeedback: (msg: string) => void;
}

export function PartnerBuyingAssistantModal({
    coverage,
    lang,
    onClose,
    onToggleItem,
    onCopyFeedback,
}: PartnerBuyingAssistantModalProps) {
    const { t } = useTranslation();
    const { partner, matchedItems, missingItems } = coverage;
    const isOnline = partner.type === 'online';

    const checkedMatchedCount = matchedItems.filter((m) => m.item.checked).length;
    const progressPct =
        matchedItems.length > 0 ? Math.round((checkedMatchedCount / matchedItems.length) * 100) : 0;

    const trackedHomeUrl = partner.website
        ? buildTrackedPartnerUrl(partner.website, partner.id, 'shopping_assistant')
        : '#';

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${partner.name}, ${partner.address}`
    )}`;

    const whatsappCheckUrl = buildGroceryWhatsAppCheckUrl(
        partner,
        matchedItems.filter((m) => !m.item.checked).length > 0
            ? matchedItems.filter((m) => !m.item.checked)
            : matchedItems,
        lang
    );

    const handleCopyMatchedList = async () => {
        const lines = matchedItems.map(
            (m) =>
                `${m.item.checked ? '✅' : '▫️'} ${m.item.name}${m.item.quantity ? ` (${m.item.quantity})` : ''}`
        );
        const promoLine = partner.promoCode
            ? `\n🎁 Code Tonoo : ${partner.promoCode}`
            : '';
        const text = `🛒 ${partner.name} (Tonoo)\n${lines.join('\n')}${promoLine}`;
        try {
            await navigator.clipboard.writeText(text);
            onCopyFeedback(t('partners.assistant_list_copied'));
        } catch {
            onCopyFeedback(text);
        }
    };

    const handleCopyPromo = async () => {
        if (!partner.promoCode) return;
        try {
            await navigator.clipboard.writeText(partner.promoCode);
            onCopyFeedback(`${t('partners.promo_copied')} (${partner.promoCode})`);
        } catch {
            onCopyFeedback(partner.promoCode);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
        >
            <motion.div
                initial={{ y: 40, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 40, opacity: 0, scale: 0.98 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-lg rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden"
            >
                {/* Header */}
                <div className="p-5 bg-gray-900 text-white shrink-0">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold">
                                    {isOnline ? <Globe className="w-3 h-3" /> : <Store className="w-3 h-3" />}
                                    {isOnline
                                        ? t('partners.assistant_badge_online')
                                        : t('partners.assistant_badge_grocery')}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold">
                                    ✓ {t('partners.coverage_ratio', {
                                        matched: coverage.matchedCount,
                                        total: coverage.totalSpecialized,
                                    })}
                                </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug break-words">
                                {partner.name}
                            </h3>
                            <p className="text-xs text-white/75 mt-0.5 leading-snug break-words">
                                {isOnline
                                    ? t('partners.assistant_sub_online')
                                    : t('partners.assistant_sub_grocery')}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t('common.close')}
                            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white shrink-0"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="text-white/80">{t('partners.assistant_progress_label')}</span>
                            <span className="text-amber-300">
                                {checkedMatchedCount}/{matchedItems.length}
                            </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                            <div
                                style={{ width: `${progressPct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                            />
                        </div>
                    </div>
                </div>

                {/* Scrollable Body */}
                <div className="p-5 overflow-y-auto space-y-4 flex-1">
                    {/* Optional Promo Code Banner */}
                    {partner.promoCode && (
                        <button
                            type="button"
                            onClick={handleCopyPromo}
                            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-amber-50 border border-amber-300/80 text-left hover:bg-amber-100/70 transition-colors"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <Tag className="w-4 h-4 text-primary shrink-0" />
                                <span className="text-xs font-bold text-gray-900 break-words">
                                    {partner.promoLabel || t('partners.promo_label')}
                                </span>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-amber-200 font-mono text-xs font-black text-primary shrink-0">
                                {partner.promoCode}
                                <Copy className="w-3 h-3" />
                            </span>
                        </button>
                    )}

                    {/* Matched Items Checklist + Direct Search Deep-Links */}
                    <div className="space-y-2.5">
                        {matchedItems.map((analyzed) => {
                            const checked = analyzed.item.checked;
                            const searchUrl = buildPartnerIngredientSearchUrl(
                                partner,
                                analyzed.searchKeyword
                            );
                            const shortDesc = analyzed.canonical?.shortDesc[lang];
                            return (
                                <div
                                    key={analyzed.item.id}
                                    className={cn(
                                        'p-3.5 rounded-2xl border transition-all space-y-2',
                                        checked
                                            ? 'bg-emerald-50/60 border-emerald-200 opacity-75'
                                            : 'bg-white border-gray-200/80 shadow-2xs'
                                    )}
                                >
                                    <div className="flex items-start gap-3">
                                        <button
                                            type="button"
                                            onClick={() => onToggleItem(analyzed.item.id)}
                                            aria-label={analyzed.item.name}
                                            className={cn(
                                                'mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all',
                                                checked
                                                    ? 'bg-emerald-500 border-emerald-500 text-white'
                                                    : 'border-gray-300 bg-white text-transparent hover:border-primary'
                                            )}
                                        >
                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                        </button>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <p
                                                    className={cn(
                                                        'text-sm font-bold leading-snug break-words',
                                                        checked
                                                            ? 'line-through text-gray-400'
                                                            : 'text-gray-900'
                                                    )}
                                                >
                                                    {analyzed.item.name}
                                                </p>
                                                {analyzed.item.quantity && (
                                                    <span className="text-[11px] font-bold text-gray-500 shrink-0">
                                                        {analyzed.item.quantity}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Storefront Aliases (vital for unknown ingredients!) */}
                                            {analyzed.aliases.length > 0 && (
                                                <p className="text-[11px] text-amber-900/90 mt-1 leading-snug break-words">
                                                    <span className="font-bold">
                                                        {t('partners.assistant_also_called')}
                                                    </span>{' '}
                                                    {analyzed.aliases.slice(0, 4).join(' · ')}
                                                </p>
                                            )}

                                            {/* Short visual helper in physical store mode */}
                                            {!isOnline && shortDesc && (
                                                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed break-words">
                                                    {shortDesc}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Per-ingredient 1-tap Search Deep-Link on E-commerce site */}
                                    {isOnline && (
                                        <div className="flex items-center justify-between gap-2 pl-9 pt-1">
                                            <a
                                                href={searchUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => trackPartnerEvent(partner.id, 'website')}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-primary text-primary hover:text-white border border-orange-200 hover:border-primary text-xs font-bold transition-colors"
                                            >
                                                <Search className="w-3.5 h-3.5 shrink-0" />
                                                <span>
                                                    {t('partners.assistant_search_item', {
                                                        keyword: analyzed.searchKeyword,
                                                    })}
                                                </span>
                                                <ExternalLink className="w-3 h-3 shrink-0" />
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => onToggleItem(analyzed.item.id)}
                                                className="text-[11px] font-bold text-gray-500 hover:text-emerald-700 shrink-0"
                                            >
                                                {checked
                                                    ? t('partners.assistant_in_cart')
                                                    : t('partners.assistant_mark_done')}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Missing Items + Substitute Hints */}
                    {missingItems.length > 0 && (
                        <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                {t('partners.assistant_missing_title', { count: missingItems.length })}
                            </p>
                            {missingItems.map((m) => {
                                const sub = m.canonical?.substituteHint?.[lang];
                                return (
                                    <div key={m.item.id} className="text-xs text-gray-700 space-y-0.5">
                                        <p className="font-bold">• {m.item.name}</p>
                                        {sub && (
                                            <p className="text-[11px] text-emerald-800 flex items-start gap-1 pl-2.5 leading-snug">
                                                <ArrowLeftRight className="w-3 h-3 shrink-0 mt-0.5 text-emerald-600" />
                                                <span>{sub}</span>
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Sticky Footer Actions */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 shrink-0 space-y-2">
                    {isOnline ? (
                        <div className="flex items-center gap-2">
                            <a
                                href={trackedHomeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackPartnerEvent(partner.id, 'website')}
                                className="flex-1 py-3 px-4 rounded-2xl bg-primary hover:bg-orange-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                            >
                                <ShoppingBag className="w-4 h-4 shrink-0" />
                                <span>{t('partners.visit_shop')}</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyMatchedList}
                                className="py-3 px-4 rounded-2xl bg-white hover:bg-gray-100 border border-gray-200 text-gray-800 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors"
                            >
                                <Copy className="w-4 h-4 text-primary" />
                                <span>{t('partners.assistant_copy_list')}</span>
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <a
                                href={whatsappCheckUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackPartnerEvent(partner.id, 'share')}
                                className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 shrink-0" />
                                <span>{t('partners.assistant_whatsapp_check')}</span>
                            </a>
                            <div className="flex items-center gap-2">
                                <a
                                    href={mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackPartnerEvent(partner.id, 'directions')}
                                    className="flex-1 py-2.5 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                                >
                                    <Navigation className="w-3.5 h-3.5 shrink-0" />
                                    <span>{t('partners.directions')}</span>
                                </a>
                                {partner.phone && (
                                    <a
                                        href={`tel:${partner.phone.replace(/\s+/g, '')}`}
                                        onClick={() => trackPartnerEvent(partner.id, 'call')}
                                        className="py-2.5 px-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                                    >
                                        <Phone className="w-3.5 h-3.5 text-primary" />
                                        <span>{t('partners.call')}</span>
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={handleCopyMatchedList}
                                    className="py-2.5 px-3 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-bold inline-flex items-center gap-1 shrink-0"
                                    title={t('partners.assistant_copy_list')}
                                >
                                    <Copy className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}
