import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    X,
    MapPin,
    Globe,
    Store,
    Navigation,
    ExternalLink,
    Snowflake,
    Award,
    ShoppingCart,
    ListChecks,
    Loader2,
    CheckCircle2,
    ChevronDown,
    Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { partners } from '../../data/partners';
import { useAuth } from '../../context/AuthContext';
import type { ShoppingItem } from '../../lib/shoppingList';
import {
    findTopPartnersForSelection,
    inferDefaultShoppingZone,
    SUPPORTED_SHOPPING_ZONES,
    type RankedPartnerMatch,
} from '../../lib/ingredientPartnerMatcher';
import {
    buildTrackedPartnerUrl,
    getDisplayDomain,
    trackPartnerEvent,
} from '../../lib/partnerAnalytics';
import { PartnerBuyingAssistantModal } from './PartnerBuyingAssistantModal';

interface WhereToBuyDrawerProps {
    isOpen: boolean;
    selectedItems: ShoppingItem[];
    contextLabel?: string;
    onClose: () => void;
    onToggleItem: (itemId: string) => void;
    onNotify: (msg: string) => void;
}

const DEFAULT_VISIBLE_LIMIT = 3;

export function WhereToBuyDrawer({
    isOpen,
    selectedItems,
    contextLabel,
    onClose,
    onToggleItem,
    onNotify,
}: WhereToBuyDrawerProps) {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const langRaw = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const lang: 'fr' | 'en' | 'pt' = langRaw === 'en' || langRaw === 'pt' ? langRaw : 'fr';

    const [zone, setZone] = useState<string>(() => inferDefaultShoppingZone(user?.country, lang));
    const [tab, setTab] = useState<'local' | 'online'>('local');
    const [showAllLocal, setShowAllLocal] = useState(false);
    const [showAllOnline, setShowAllOnline] = useState(false);
    const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [isLocating, setIsLocating] = useState(false);
    const [assistantPartnerId, setAssistantPartnerId] = useState<string | null>(null);

    const matchResult = useMemo(
        () =>
            findTopPartnersForSelection(partners, selectedItems, {
                zone,
                userCoords,
                lang,
            }),
        [selectedItems, zone, userCoords, lang]
    );

    // If the user's selected zone has no physical groceries listed yet, automatically switch to Online
    useEffect(() => {
        if (!isOpen) return;
        setShowAllLocal(false);
        setShowAllOnline(false);
        if (matchResult.localGroceries.length === 0 && matchResult.onlineShops.length > 0) {
            setTab('online');
        } else {
            setTab('local');
        }
    }, [isOpen, zone, matchResult.localGroceries.length, matchResult.onlineShops.length]);

    const handleLocateMe = () => {
        if (userCoords) {
            setUserCoords(null);
            return;
        }
        if (!navigator.geolocation) {
            onNotify(t('partners.geo_error'));
            return;
        }
        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setIsLocating(false);
                setTab('local');
            },
            () => {
                onNotify(t('partners.geo_error'));
                setIsLocating(false);
            },
            { enableHighAccuracy: false, timeout: 8000 }
        );
    };

    const activeAssistantMatch = useMemo(() => {
        if (!assistantPartnerId) return null;
        return (
            matchResult.localGroceries.find((m) => m.partner.id === assistantPartnerId) ||
            matchResult.onlineShops.find((m) => m.partner.id === assistantPartnerId) ||
            null
        );
    }, [assistantPartnerId, matchResult]);

    const renderCompactRow = (match: RankedPartnerMatch) => {
        const { partner, tier, highlights, missingLabels, uniqueMatchedCount, uniqueTotalCount, hasFreshBonus, distanceKm } = match;
        const isOnline = partner.type === 'online';
        const domain = getDisplayDomain(partner.website);
        const trackedUrl = partner.website
            ? buildTrackedPartnerUrl(partner.website, partner.id, 'where_to_buy_drawer')
            : '#';
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${partner.name}, ${partner.address}`
        )}`;

        const missingPreview =
            missingLabels.length <= 2
                ? missingLabels.join(', ')
                : `${missingLabels.slice(0, 2).join(', ')} +${missingLabels.length - 2}`;

        return (
            <div
                key={partner.id}
                className="p-3.5 rounded-2xl bg-white border border-gray-100 shadow-2xs space-y-2.5"
            >
                {/* Line 1: Name, location/domain & micro-badges */}
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="text-sm font-serif font-bold text-gray-900 leading-snug break-words">
                                {partner.name}
                            </h4>
                            {partner.isOfficialPartner && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[9px] font-black uppercase">
                                    <Award className="w-2.5 h-2.5" />
                                    {t('where_to_buy.official_short')}
                                </span>
                            )}
                            {hasFreshBonus && isOnline && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[9px] font-bold">
                                    <Snowflake className="w-2.5 h-2.5" />
                                    {t('where_to_buy.fresh_short')}
                                </span>
                            )}
                            {partner.promoCode && (
                                <span className="px-1.5 py-0.5 rounded-full bg-orange-100 text-primary text-[9px] font-black font-mono">
                                    {partner.promoCode}
                                </span>
                            )}
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5 leading-snug break-words">
                            {isOnline
                                ? domain || partner.city
                                : `${partner.city} · ${partner.neighborhood}`}
                        </p>
                    </div>
                    {distanceKm !== null && (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold shrink-0">
                            {distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)} km
                        </span>
                    )}
                </div>

                {/* Line 2: Single crisp qualitative status + at most 3 differentiating highlights */}
                {uniqueTotalCount > 0 && (
                    <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span
                                className={cn(
                                    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border',
                                    tier === 'full'
                                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                        : tier === 'partial'
                                        ? 'bg-amber-50 text-amber-900 border-amber-200'
                                        : 'bg-gray-50 text-gray-700 border-gray-200'
                                )}
                            >
                                {tier === 'full' && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                                {tier === 'full'
                                    ? t('where_to_buy.tier_full', { count: uniqueTotalCount })
                                    : tier === 'partial'
                                    ? t('where_to_buy.tier_partial', {
                                          matched: uniqueMatchedCount,
                                          total: uniqueTotalCount,
                                      })
                                    : t('where_to_buy.tier_basic', {
                                          matched: uniqueMatchedCount,
                                          total: uniqueTotalCount,
                                      })}
                            </span>
                            {missingLabels.length > 0 && (
                                <span className="text-[11px] text-gray-500 leading-snug break-words">
                                    {t('where_to_buy.missing_inline', { items: missingPreview })}
                                </span>
                            )}
                        </div>
                        {highlights.length > 0 && (
                            <p className="text-[11px] text-gray-500 leading-snug break-words flex items-start gap-1">
                                <Sparkles className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                                <span>
                                    {t('where_to_buy.highlights_prefix')}{' '}
                                    <span className="font-semibold text-gray-700">
                                        {highlights.join(' · ')}
                                    </span>
                                </span>
                            </p>
                        )}
                    </div>
                )}

                {/* Line 3: Compact action buttons */}
                <div className="flex items-center gap-2 pt-0.5">
                    {isOnline ? (
                        uniqueMatchedCount > 0 ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setAssistantPartnerId(partner.id)}
                                    className="flex-1 py-2 px-3 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                                >
                                    <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                                    <span>{t('where_to_buy.btn_assistant_online')}</span>
                                </button>
                                <a
                                    href={trackedUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackPartnerEvent(partner.id, 'website')}
                                    aria-label={t('partners.visit_shop')}
                                    title={t('partners.visit_shop')}
                                    className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </>
                        ) : (
                            <a
                                href={trackedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackPartnerEvent(partner.id, 'website')}
                                className="flex-1 py-2 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                            >
                                <span>{t('partners.visit_shop')}</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                        )
                    ) : uniqueMatchedCount > 0 ? (
                        <>
                            <button
                                type="button"
                                onClick={() => setAssistantPartnerId(partner.id)}
                                className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                            >
                                <ListChecks className="w-3.5 h-3.5 shrink-0" />
                                <span>{t('where_to_buy.btn_assistant_grocery')}</span>
                            </button>
                            <a
                                href={mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackPartnerEvent(partner.id, 'directions')}
                                aria-label={t('partners.directions')}
                                title={t('partners.directions')}
                                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0"
                            >
                                <Navigation className="w-4 h-4" />
                            </a>
                        </>
                    ) : (
                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackPartnerEvent(partner.id, 'directions')}
                            className="flex-1 py-2 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                        >
                            <Navigation className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('partners.directions')}</span>
                        </a>
                    )}
                </div>
            </div>
        );
    };

    const currentList = tab === 'local' ? matchResult.localGroceries : matchResult.onlineShops;
    const isExpanded = tab === 'local' ? showAllLocal : showAllOnline;
    const visibleList = isExpanded ? currentList : currentList.slice(0, DEFAULT_VISIBLE_LIMIT);
    const hiddenCount = Math.max(0, currentList.length - visibleList.length);

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-gray-50 w-full max-w-lg rounded-3xl shadow-2xl max-h-[85vh] flex flex-col overflow-hidden border border-gray-200"
                        >
                            {/* Drawer Header */}
                            <div className="p-4 sm:p-5 bg-white border-b border-gray-100 space-y-3 shrink-0">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        {contextLabel && (
                                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-primary bg-orange-50 px-2 py-0.5 rounded-full mb-1">
                                                {contextLabel}
                                            </span>
                                        )}
                                        <h3 className="text-lg font-serif font-black text-gray-900 leading-tight">
                                            {t('where_to_buy.title')}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-0.5 leading-snug break-words">
                                            {matchResult.uniqueSpecializedCount > 0
                                                ? t('where_to_buy.summary_specialized', {
                                                      count: matchResult.uniqueSpecializedCount,
                                                  })
                                                : t('where_to_buy.summary_basics_only', {
                                                      count: selectedItems.length,
                                                  })}
                                            {matchResult.needsFresh && ` • ❄️ ${t('where_to_buy.fresh_hint')}`}
                                            {matchResult.uniqueSpecializedCount > 0 &&
                                                matchResult.supermarketBasicsCount > 0 &&
                                                ` • ${t('where_to_buy.plus_basics', {
                                                    count: matchResult.supermarketBasicsCount,
                                                })}`}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        aria-label={t('common.close')}
                                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 shrink-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Compact Zone Selector + GPS */}
                                <div className="flex items-center gap-2">
                                    <div className="relative flex-1">
                                        <MapPin className="w-3.5 h-3.5 text-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        <select
                                            value={zone}
                                            onChange={(e) => setZone(e.target.value)}
                                            aria-label={t('where_to_buy.zone_aria')}
                                            className="w-full appearance-none pl-8 pr-8 py-2 rounded-xl bg-gray-100 hover:bg-gray-200/70 text-xs font-bold text-gray-800 outline-none cursor-pointer transition-colors"
                                        >
                                            {SUPPORTED_SHOPPING_ZONES.map((z) => (
                                                <option key={z} value={z}>
                                                    {z === 'all' ? t('partners.zone_all') : z}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleLocateMe}
                                        disabled={isLocating}
                                        className={cn(
                                            'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all shrink-0',
                                            userCoords
                                                ? 'bg-emerald-600 text-white border-emerald-600'
                                                : 'bg-orange-50 text-primary border-orange-200 hover:bg-orange-100'
                                        )}
                                    >
                                        {isLocating ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                            <Navigation className="w-3.5 h-3.5" />
                                        )}
                                        <span>{userCoords ? 'GPS ✓' : t('partners.near_me')}</span>
                                    </button>
                                </div>

                                {/* 2 Clean Tabs: Nearby / Online */}
                                <div className="grid grid-cols-2 gap-1.5 bg-gray-100 p-1 rounded-2xl">
                                    <button
                                        type="button"
                                        onClick={() => setTab('local')}
                                        className={cn(
                                            'py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all',
                                            tab === 'local'
                                                ? 'bg-white text-gray-900 shadow-xs'
                                                : 'text-gray-500 hover:text-gray-700'
                                        )}
                                    >
                                        <Store className="w-3.5 h-3.5 text-emerald-600" />
                                        <span>
                                            {t('where_to_buy.tab_local')} ({matchResult.localGroceries.length})
                                        </span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setTab('online')}
                                        className={cn(
                                            'py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all',
                                            tab === 'online'
                                                ? 'bg-white text-gray-900 shadow-xs'
                                                : 'text-gray-500 hover:text-gray-700'
                                        )}
                                    >
                                        <Globe className="w-3.5 h-3.5 text-primary" />
                                        <span>
                                            {t('where_to_buy.tab_online')} ({matchResult.onlineShops.length})
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Compact Results Body */}
                            <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
                                {matchResult.uniqueSpecializedCount === 0 && (
                                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium leading-relaxed">
                                        {t('where_to_buy.basics_notice')}
                                    </div>
                                )}

                                {visibleList.length > 0 ? (
                                    <>
                                        {visibleList.map(renderCompactRow)}

                                        {hiddenCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    tab === 'local'
                                                        ? setShowAllLocal(true)
                                                        : setShowAllOnline(true)
                                                }
                                                className="w-full py-2.5 rounded-xl bg-white hover:bg-orange-50 border border-gray-200 text-xs font-bold text-gray-700 hover:text-primary transition-colors"
                                            >
                                                {t('where_to_buy.show_more', { count: hiddenCount })}
                                            </button>
                                        )}
                                    </>
                                ) : (
                                    <div className="p-6 rounded-2xl bg-white border border-gray-100 text-center space-y-2">
                                        <p className="text-sm font-serif font-bold text-gray-900">
                                            {t('where_to_buy.empty_tab_title')}
                                        </p>
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            {tab === 'local'
                                                ? t('where_to_buy.empty_local_hint')
                                                : t('where_to_buy.empty_online_hint')}
                                        </p>
                                        {tab === 'local' && matchResult.onlineShops.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => setTab('online')}
                                                className="mt-1 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                                            >
                                                {t('where_to_buy.switch_online_btn', {
                                                    count: matchResult.onlineShops.length,
                                                })}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Slim Footer */}
                            <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center justify-between gap-2 shrink-0">
                                <Link
                                    to="/partners"
                                    onClick={onClose}
                                    className="text-xs font-bold text-primary hover:underline"
                                >
                                    {t('where_to_buy.open_directory_link')}
                                </Link>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700"
                                >
                                    {t('common.close')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stacked Buying Assistant Modal (per-ingredient search deep-links + WhatsApp check) */}
            <AnimatePresence>
                {activeAssistantMatch && (
                    <PartnerBuyingAssistantModal
                        coverage={activeAssistantMatch.coverage}
                        lang={lang}
                        onClose={() => setAssistantPartnerId(null)}
                        onToggleItem={onToggleItem}
                        onCopyFeedback={onNotify}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
