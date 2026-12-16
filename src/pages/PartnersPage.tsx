import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin,
    Search,
    Navigation,
    Store,
    Utensils,
    Phone,
    Clock,
    Award,
    X,
    CheckCircle2,
    Sparkles,
    Loader2,
    ExternalLink,
    Globe,
    Truck,
    Snowflake,
    Share2,
    Check,
    PlusCircle,
    Tag,
    Copy,
    ShoppingBag,
    ShoppingCart,
    ChevronDown,
    Trash2,
    ListChecks,
    Mail,
} from 'lucide-react';
import { partners, getDistanceKm } from '../data/partners';
import {
    trackPartnerEvent,
    trackPartnerImpressions,
    buildTrackedPartnerUrl,
    getDisplayDomain,
} from '../lib/partnerAnalytics';
import {
    getShoppingList,
    toggleShoppingItem,
    removeShoppingItem,
    formatShoppingListForShare,
    type ShoppingItem,
} from '../lib/shoppingList';
import {
    analyzeShoppingList,
    evaluatePartnerCoverage,
    findBestTwoStoreCombo,
    type PartnerCoverage,
} from '../lib/ingredientPartnerMatcher';
import { PartnerBuyingAssistantModal } from '../components/ui/PartnerBuyingAssistantModal';
import { submitTonooMessage } from '../lib/contactService';
import type { Partner, PartnerType, CulinaryUniverse } from '../types';
import { cn } from '../lib/utils';

type FilterType = 'all' | PartnerType;
type UniverseFilter = 'all' | CulinaryUniverse;

interface UserCoords {
    lat: number;
    lng: number;
}

const QUICK_CITIES = ['Paris', 'Lyon', 'Lille', 'Angers', 'Dijon', 'Bourges', 'Rennes'];
const DELIVERY_ZONES = ['France', 'Europe', 'Belgique', 'Suisse', 'Royaume-Uni', 'Canada', 'États-Unis'];

const normalizeText = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

function inferZoneFromQuery(q: string): string | null {
    const n = normalizeText(q);
    if (!n) return null;
    if (/(suisse|geneve|lausanne|zurich|fribourg|bienne|sion|switzerland)/.test(n)) return 'Suisse';
    if (/(belgique|bruxelles|liege|anvers|charleroi|namur|belgium)/.test(n)) return 'Belgique';
    if (/(canada|montreal|quebec|toronto|ottawa|gatineau|laval)/.test(n)) return 'Canada';
    if (/(londres|london|uk|royaume|manchester|birmingham)/.test(n)) return 'Royaume-Uni';
    if (/(usa|etats-unis|new york|atlanta|houston|chicago|miami)/.test(n)) return 'États-Unis';
    if (/(allemagne|berlin|espagne|madrid|italie|portugal|lisbonne|europe)/.test(n)) return 'Europe';
    return 'France';
}

function getOnlineBannerGradient(universes?: CulinaryUniverse[]): string {
    if (universes?.includes('bresil-latino') && !universes.includes('afrique')) {
        return 'from-emerald-950 via-emerald-900 to-amber-900';
    }
    if (universes?.includes('antilles-ocean-indien') && !universes.includes('afrique')) {
        return 'from-teal-950 via-cyan-900 to-amber-800';
    }
    return 'from-gray-900 via-orange-950 to-amber-900';
}

export function PartnersPage() {
    const { t, i18n } = useTranslation();
    const langRaw = (i18n.language || 'fr').slice(0, 2).toLowerCase();
    const lang: 'fr' | 'en' | 'pt' = langRaw === 'en' || langRaw === 'pt' ? langRaw : 'fr';
    const [searchParams, setSearchParams] = useSearchParams();

    const initialType = searchParams.get('type');
    const initialUniverse = searchParams.get('universe');
    const initialRecipeContext = searchParams.get('recipe') || '';
    const openListOnMount = searchParams.get('list') === '1';

    const [activeFilter, setActiveFilter] = useState<FilterType>(
        initialType === 'grocery' || initialType === 'restaurant' || initialType === 'online'
            ? initialType
            : 'all'
    );
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [selectedZone, setSelectedZone] = useState<string>('all');
    const [selectedUniverse, setSelectedUniverse] = useState<UniverseFilter>(
        initialUniverse === 'afrique' ||
            initialUniverse === 'antilles-ocean-indien' ||
            initialUniverse === 'bresil-latino'
            ? initialUniverse
            : 'all'
    );
    const [freshOnly, setFreshOnly] = useState(false);
    const [recipeContext, setRecipeContext] = useState(initialRecipeContext);

    // Live Shopping List & Partner Matching State
    const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>(() => getShoppingList());
    const [showActiveListDrawer, setShowActiveListDrawer] = useState<boolean>(openListOnMount);
    const [showSupermarketBasics, setShowSupermarketBasics] = useState<boolean>(false);
    const [matchShoppingMode, setMatchShoppingMode] = useState<boolean>(true);
    const [assistantPartnerId, setAssistantPartnerId] = useState<string | null>(null);

    const [userCoords, setUserCoords] = useState<UserCoords | null>(null);
    const [isLocating, setIsLocating] = useState(false);
    const [geoError, setGeoError] = useState<string | null>(null);
    const [toastMsg, setToastMsg] = useState<string | null>(null);

    // B2B Partner Pro modal state
    const [showPartnerModal, setShowPartnerModal] = useState(false);
    const [leadSubmitted, setLeadSubmitted] = useState(false);
    const [leadSending, setLeadSending] = useState(false);
    const [leadMailtoFallback, setLeadMailtoFallback] = useState<string | null>(null);
    const [leadName, setLeadName] = useState('');
    const [leadType, setLeadType] = useState<PartnerType>('grocery');
    const [leadCity, setLeadCity] = useState('');
    const [leadPhone, setLeadPhone] = useState('');
    const [leadPlan, setLeadPlan] = useState<string>('early');

    // Free Community Suggestion modal state
    const [showSuggestModal, setShowSuggestModal] = useState(false);
    const [suggestSubmitted, setSuggestSubmitted] = useState(false);
    const [suggestSending, setSuggestSending] = useState(false);
    const [suggestMailtoFallback, setSuggestMailtoFallback] = useState<string | null>(null);
    const [suggestName, setSuggestName] = useState('');
    const [suggestType, setSuggestType] = useState<PartnerType>('grocery');
    const [suggestCity, setSuggestCity] = useState('');
    const [suggestAddress, setSuggestAddress] = useState('');

    useEffect(() => {
        const syncList = () => setShoppingItems(getShoppingList());
        syncList();
        window.addEventListener('shopping_list_updated', syncList);
        return () => window.removeEventListener('shopping_list_updated', syncList);
    }, []);

    useEffect(() => {
        const paramType = searchParams.get('type');
        if (paramType === 'grocery' || paramType === 'restaurant' || paramType === 'online') {
            setActiveFilter(paramType);
        }
        const paramUni = searchParams.get('universe');
        if (
            paramUni === 'afrique' ||
            paramUni === 'antilles-ocean-indien' ||
            paramUni === 'bresil-latino'
        ) {
            setSelectedUniverse(paramUni);
        }
        const paramRecipe = searchParams.get('recipe');
        if (paramRecipe) {
            setRecipeContext(paramRecipe);
        }
        if (searchParams.get('list') === '1') {
            setShowActiveListDrawer(true);
            setMatchShoppingMode(true);
        }
    }, [searchParams]);

    const showToast = (msg: string) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(null), 2600);
    };

    const handleFilterChange = (next: FilterType) => {
        setActiveFilter(next);
        const nextParams = new URLSearchParams(searchParams);
        if (next === 'all') {
            nextParams.delete('type');
        } else {
            nextParams.set('type', next);
        }
        setSearchParams(nextParams, { replace: true });
    };

    const clearRecipeContext = () => {
        setRecipeContext('');
        setSelectedUniverse('all');
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete('recipe');
        nextParams.delete('universe');
        setSearchParams(nextParams, { replace: true });
    };

    const handleResetAll = () => {
        setQuery('');
        setSelectedZone('all');
        setSelectedUniverse('all');
        setFreshOnly(false);
        setRecipeContext('');
        setActiveFilter('all');
        setSearchParams({}, { replace: true });
    };

    const handleLocateMe = () => {
        if (userCoords) {
            setUserCoords(null);
            return;
        }
        if (!navigator.geolocation) {
            setGeoError(t('partners.geo_error'));
            return;
        }
        setIsLocating(true);
        setGeoError(null);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setUserCoords({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
                setIsLocating(false);
            },
            () => {
                setGeoError(t('partners.geo_error'));
                setIsLocating(false);
            },
            { enableHighAccuracy: false, timeout: 8000 }
        );
    };

    const counts = useMemo(() => {
        const grocery = partners.filter((p) => p.type === 'grocery').length;
        const online = partners.filter((p) => p.type === 'online').length;
        const restaurant = partners.filter((p) => p.type === 'restaurant').length;
        return { all: partners.length, grocery, online, restaurant };
    }, []);

    // Analyze the user's shopping list: Specialized (partner) vs Supermarket basics
    const analyzedShopping = useMemo(() => analyzeShoppingList(shoppingItems), [shoppingItems]);
    const activeSpecializedItems = useMemo(() => {
        const unchecked = analyzedShopping.specialized.filter((a) => !a.item.checked);
        return unchecked.length > 0 ? unchecked : analyzedShopping.specialized;
    }, [analyzedShopping.specialized]);
    const isCoverageMatchingActive =
        matchShoppingMode && activeSpecializedItems.length > 0 && activeFilter !== 'restaurant';

    const coverageMap = useMemo(() => {
        const map = new Map<string, PartnerCoverage>();
        if (analyzedShopping.specialized.length === 0) return map;
        for (const p of partners) {
            const cov = evaluatePartnerCoverage(p, analyzedShopping.specialized);
            if (cov) map.set(p.id, cov);
        }
        return map;
    }, [analyzedShopping.specialized]);

    const filteredPartners = useMemo(() => {
        const normalizedQuery = normalizeText(query);
        const tokens = normalizedQuery
            .split(/\s+/)
            .filter(
                (tok) =>
                    tok.length > 0 &&
                    !['africain', 'africaine', 'africains', 'african', 'afro'].includes(tok)
            );

        const matches = partners
            .filter((partner) => {
                if (activeFilter !== 'all' && partner.type !== activeFilter) {
                    return false;
                }

                // Recipe / culinary universe filter
                if (selectedUniverse !== 'all') {
                    if (partner.type === 'online') {
                        if (!partner.culinaryUniverse?.includes(selectedUniverse)) return false;
                    } else if (partner.type === 'restaurant' && (recipeContext || isCoverageMatchingActive)) {
                        return false;
                    } else if (selectedUniverse === 'bresil-latino' && partner.type === 'grocery') {
                        const spec = normalizeText(partner.specialties.join(' ') + ' ' + partner.description);
                        if (!/(bresil|latino|panela|manioc|plantain|farofa)/.test(spec)) return false;
                    }
                } else if (isCoverageMatchingActive && activeFilter === 'all' && partner.type === 'restaurant') {
                    // When actively matching a grocery shopping list in "All", focus on groceries & online stores
                    return false;
                }

                // Online-specific filters
                if (selectedZone !== 'all') {
                    if (partner.type === 'online') {
                        const zones = (partner.deliveryZones || []).map(normalizeText);
                        if (!zones.includes(normalizeText(selectedZone))) return false;
                    } else {
                        if (normalizeText(partner.country) !== normalizeText(selectedZone)) return false;
                    }
                }

                if (freshOnly && partner.type === 'online' && !partner.hasFreshDelivery) {
                    return false;
                }

                if (!normalizedQuery) return true;

                const searchable = normalizeText(
                    [
                        partner.name,
                        partner.city,
                        partner.country,
                        partner.neighborhood,
                        partner.address,
                        partner.description,
                        partner.website || '',
                        ...(partner.deliveryZones || []),
                        ...(partner.deliveryModes || []),
                        ...(partner.culinaryUniverse || []),
                        partner.type === 'grocery'
                            ? 'epicerie epiceries marche ingredients magasin grocery store mercearia'
                            : partner.type === 'online'
                            ? 'en ligne ecommerce e-commerce boutique livraison delivery online shop commander'
                            : 'restaurant restaurants resto table gastronomie bistro',
                        ...partner.specialties,
                    ].join(' ')
                );

                if (tokens.length === 0) return true;
                return tokens.every((token) => searchable.includes(token));
            })
            .map((partner) => ({
                partner,
                distanceKm:
                    userCoords && partner.type !== 'online'
                        ? getDistanceKm(userCoords.lat, userCoords.lng, partner.lat, partner.lng)
                        : null,
                coverage: coverageMap.get(partner.id) || null,
            }));

        if (isCoverageMatchingActive) {
            matches.sort((a, b) => {
                const covA = a.coverage?.matchedCount ?? -1;
                const covB = b.coverage?.matchedCount ?? -1;
                if (covB !== covA) return covB - covA;
                const officialDiff =
                    Number(b.partner.isOfficialPartner) - Number(a.partner.isOfficialPartner);
                if (officialDiff !== 0) return officialDiff;
                if (a.distanceKm !== null && b.distanceKm !== null) {
                    return a.distanceKm - b.distanceKm;
                }
                if (a.distanceKm !== null) return -1;
                if (b.distanceKm !== null) return 1;
                return Number(b.partner.type === 'online') - Number(a.partner.type === 'online');
            });
        } else if (userCoords && activeFilter !== 'online') {
            matches.sort((a, b) => {
                if (a.distanceKm !== null && b.distanceKm !== null) {
                    return a.distanceKm - b.distanceKm;
                }
                if (a.distanceKm !== null) return -1;
                if (b.distanceKm !== null) return 1;
                return Number(b.partner.isOfficialPartner) - Number(a.partner.isOfficialPartner);
            });
        } else {
            matches.sort((a, b) => {
                const officialDiff = Number(b.partner.isOfficialPartner) - Number(a.partner.isOfficialPartner);
                if (officialDiff !== 0) return officialDiff;
                if (recipeContext) {
                    const onlineDiff = Number(b.partner.type === 'online') - Number(a.partner.type === 'online');
                    if (onlineDiff !== 0) return onlineDiff;
                }
                return 0;
            });
        }

        return matches;
    }, [
        activeFilter,
        query,
        userCoords,
        selectedZone,
        selectedUniverse,
        freshOnly,
        recipeContext,
        isCoverageMatchingActive,
        coverageMap,
    ]);

    const bestTwoStoreCombo = useMemo(() => {
        if (!isCoverageMatchingActive) return null;
        const visibleCoverages = filteredPartners
            .map((m) => m.coverage)
            .filter((c): c is PartnerCoverage => Boolean(c));
        return findBestTwoStoreCombo(visibleCoverages, analyzedShopping.specialized);
    }, [isCoverageMatchingActive, filteredPartners, analyzedShopping.specialized]);

    const activeAssistantCoverage = useMemo(() => {
        if (!assistantPartnerId) return null;
        return coverageMap.get(assistantPartnerId) || null;
    }, [assistantPartnerId, coverageMap]);

    // Anti-empty-state fallback: when a city/search yields 0 physical results, suggest online shops shipping there
    const fallbackOnlineShops = useMemo(() => {
        if (filteredPartners.length > 0 || activeFilter === 'restaurant') return [];
        const inferredZone = inferZoneFromQuery(query) || 'France';
        return partners
            .filter((p) => {
                if (p.type !== 'online') return false;
                if (selectedUniverse !== 'all' && !p.culinaryUniverse?.includes(selectedUniverse)) {
                    return false;
                }
                const zones = (p.deliveryZones || []).map(normalizeText);
                return zones.includes(normalizeText(inferredZone)) || zones.includes('europe');
            })
            .slice(0, 6);
    }, [filteredPartners.length, activeFilter, query, selectedUniverse]);

    useEffect(() => {
        if (filteredPartners.length > 0) {
            trackPartnerImpressions(filteredPartners.map((m) => m.partner.id));
        }
    }, [filteredPartners]);

    const handleSharePartner = async (partner: Partner) => {
        trackPartnerEvent(partner.id, 'share');
        const shareText =
            partner.type === 'online' && partner.website
                ? `${partner.name} — ${partner.website}`
                : `${partner.name} — ${partner.address}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: partner.name,
                    text: shareText,
                    url: partner.type === 'online' && partner.website ? partner.website : window.location.href,
                });
                return;
            } catch {
                // User cancelled
            }
        }
        try {
            await navigator.clipboard.writeText(shareText);
            showToast(t('partners.share_copied'));
        } catch {
            showToast(shareText);
        }
    };

    const handleCopyPromo = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code);
            showToast(`${t('partners.promo_copied')} (${code})`);
        } catch {
            showToast(code);
        }
    };

    const handleToggleShoppingItem = (itemId: string) => {
        setShoppingItems(toggleShoppingItem(itemId));
    };

    const handleRemoveShoppingItem = (itemId: string) => {
        setShoppingItems(removeShoppingItem(itemId));
    };

    const handleCopyActiveList = async () => {
        const text = formatShoppingListForShare(shoppingItems);
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            showToast(t('partners.assistant_list_copied'));
        } catch {
            showToast(text);
        }
    };

    const handleLeadSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!leadName.trim() || !leadCity.trim() || !leadPhone.trim()) return;
        setLeadSending(true);
        try {
            const key = 'tonoo_partner_leads';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push({
                name: leadName.trim(),
                type: leadType,
                city: leadCity.trim(),
                phone: leadPhone.trim(),
                plan: leadPlan,
                createdAt: new Date().toISOString(),
            });
            localStorage.setItem(key, JSON.stringify(existing));
        } catch {
            // Ignore storage errors
        }

        const res = await submitTonooMessage({
            category: 'partner_pro',
            subject: `[Tonoo • Partenaire Pro] ${leadName.trim()} (${leadCity.trim()})`,
            senderName: leadName.trim(),
            senderEmail: leadPhone.includes('@') ? leadPhone.trim() : undefined,
            message: `Demande d'adhésion Partenaire Pro Tonoo.`,
            metadata: {
                Établissement: leadName.trim(),
                Catégorie: leadType,
                'Ville / Zone': leadCity.trim(),
                Contact: leadPhone.trim(),
                Formule: leadPlan,
            },
        });
        setLeadMailtoFallback(res.deliveredVia === 'mailto_fallback' ? res.mailtoUrl : null);
        setLeadSending(false);
        setLeadSubmitted(true);
    };

    const handleSuggestSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!suggestName.trim() || !suggestCity.trim()) return;
        setSuggestSending(true);
        try {
            const key = 'tonoo_community_suggestions';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push({
                name: suggestName.trim(),
                type: suggestType,
                city: suggestCity.trim(),
                address: suggestAddress.trim(),
                createdAt: new Date().toISOString(),
            });
            localStorage.setItem(key, JSON.stringify(existing));
        } catch {
            // Ignore storage errors
        }

        const res = await submitTonooMessage({
            category: 'community_suggestion',
            subject: `[Tonoo • Suggestion Adresse] ${suggestName.trim()} (${suggestCity.trim()})`,
            senderName: 'Communauté Tonoo',
            message: `Nouvelle adresse recommandée par un utilisateur.`,
            metadata: {
                Nom: suggestName.trim(),
                Catégorie: suggestType,
                Ville: suggestCity.trim(),
                'Adresse / Site': suggestAddress.trim() || 'Non renseignée',
            },
        });
        setSuggestMailtoFallback(res.deliveredVia === 'mailto_fallback' ? res.mailtoUrl : null);
        setSuggestSending(false);
        setSuggestSubmitted(true);
    };

    const resetProModal = () => {
        setShowPartnerModal(false);
        setTimeout(() => {
            setLeadSubmitted(false);
            setLeadMailtoFallback(null);
            setLeadName('');
            setLeadCity('');
            setLeadPhone('');
            setLeadPlan('early');
        }, 250);
    };

    const resetSuggestModal = () => {
        setShowSuggestModal(false);
        setTimeout(() => {
            setSuggestSubmitted(false);
            setSuggestMailtoFallback(null);
            setSuggestName('');
            setSuggestCity('');
            setSuggestAddress('');
        }, 250);
    };

    const hasActiveFilters = Boolean(
        query || activeFilter !== 'all' || selectedZone !== 'all' || selectedUniverse !== 'all' || freshOnly
    );

    const renderPartnerCard = (
        partner: Partner,
        distanceKm: number | null,
        coverage: PartnerCoverage | null = null
    ) => {
        const showCoverage = Boolean(coverage && coverage.totalSpecialized > 0 && coverage.matchedCount > 0);
        const isFullMatch = Boolean(coverage && coverage.matchedCount === coverage.totalSpecialized && coverage.totalSpecialized > 0);

        if (partner.type === 'online') {
            const trackedUrl = partner.website
                ? buildTrackedPartnerUrl(
                      partner.website,
                      partner.id,
                      recipeContext ? 'recipe_bridge' : 'adresses_tonoo'
                  )
                : '#';
            const domain = getDisplayDomain(partner.website);

            return (
                <motion.article
                    key={partner.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                    {/* Editorial Branded E-Commerce Header */}
                    <div
                        className={cn(
                            'relative p-4 sm:p-5 bg-gradient-to-br text-white',
                            getOnlineBannerGradient(partner.culinaryUniverse)
                        )}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {partner.isOfficialPartner ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold border border-amber-400/40">
                                        <Award className="w-3 h-3" />
                                        {partner.tonooBadge || t('partners.official_badge')}
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-white/90 text-[10px] font-semibold border border-white/15">
                                        <Truck className="w-3 h-3 text-amber-300" />
                                        {t('partners.online_badge')}
                                    </span>
                                )}
                                {partner.hasFreshDelivery && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/25 text-sky-100 text-[10px] font-bold border border-sky-300/30">
                                        <Snowflake className="w-3 h-3" />
                                        {t('partners.fresh_badge')}
                                    </span>
                                )}
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-white text-[10px] font-bold">
                                <Globe className="w-3 h-3 text-amber-300" />
                                {t('partners.type_online')}
                            </span>
                        </div>

                        <div className="space-y-1">
                            <h2 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug break-words">
                                {partner.name}
                            </h2>
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/80">
                                {domain && (
                                    <span className="font-mono text-[11px] text-amber-200 bg-black/25 px-2 py-0.5 rounded-md">
                                        {domain}
                                    </span>
                                )}
                                {partner.deliveryZones && partner.deliveryZones.length > 0 && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                                        {partner.deliveryZones.join(' · ')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 space-y-3">
                        {/* Active Shopping List Coverage Match Strip */}
                        {showCoverage && coverage && (
                            <div
                                className={cn(
                                    'p-3 rounded-2xl border space-y-2',
                                    isFullMatch
                                        ? 'bg-emerald-50/80 border-emerald-200'
                                        : 'bg-amber-50/70 border-amber-200'
                                )}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1 text-xs font-black',
                                            isFullMatch ? 'text-emerald-800' : 'text-amber-900'
                                        )}
                                    >
                                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                        {t('partners.coverage_ratio', {
                                            matched: coverage.matchedCount,
                                            total: coverage.totalSpecialized,
                                        })}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                        {isFullMatch
                                            ? t('partners.coverage_complete_badge')
                                            : t('partners.coverage_partial_badge')}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {coverage.matchedItems.map((m) => (
                                        <span
                                            key={m.item.id}
                                            className="px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-[11px] font-semibold text-emerald-900"
                                        >
                                            ✓ {m.item.name}
                                        </span>
                                    ))}
                                    {coverage.missingItems.map((m) => (
                                        <span
                                            key={m.item.id}
                                            className="px-2 py-0.5 rounded-full bg-white/70 border border-gray-200 text-[11px] font-medium text-gray-400 line-through"
                                        >
                                            {m.item.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed break-words">
                            {partner.description}
                        </p>

                        {/* Delivery Modes */}
                        {partner.deliveryModes && partner.deliveryModes.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                {partner.deliveryModes.map((mode) => (
                                    <span
                                        key={mode}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-[11px] font-semibold"
                                    >
                                        <Truck className="w-3 h-3 shrink-0" />
                                        {mode}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Clickable Specialties */}
                        <div className="flex flex-wrap gap-1.5">
                            {partner.specialties.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setQuery(item)}
                                    className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/70 text-[11px] font-semibold transition-colors"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {/* Optional Tonoo Promo Code Banner (ready for 1-line activation once signed!) */}
                        {partner.promoCode && (
                            <button
                                type="button"
                                onClick={() => handleCopyPromo(partner.promoCode!)}
                                className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300/80 text-left hover:brightness-98 transition-all"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <Tag className="w-4 h-4 text-primary shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                            {t('partners.promo_label')}
                                        </p>
                                        <p className="text-xs font-bold text-gray-900 break-words">
                                            {partner.promoLabel || partner.promoCode}
                                        </p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-amber-200 font-mono text-xs font-black text-primary shrink-0">
                                    {partner.promoCode}
                                    <Copy className="w-3 h-3" />
                                </span>
                            </button>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-1">
                            {showCoverage && coverage ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setAssistantPartnerId(partner.id)}
                                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
                                    >
                                        <ShoppingCart className="w-4 h-4 shrink-0" />
                                        <span>
                                            {t('partners.open_assistant_online', {
                                                matched: coverage.matchedCount,
                                                total: coverage.totalSpecialized,
                                            })}
                                        </span>
                                    </button>
                                    <a
                                        href={trackedUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackPartnerEvent(partner.id, 'website')}
                                        title={t('partners.visit_shop')}
                                        aria-label={t('partners.visit_shop')}
                                        className="p-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white transition-colors shrink-0"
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
                                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
                                >
                                    <ShoppingBag className="w-4 h-4 shrink-0" />
                                    <span>{t('partners.visit_shop')}</span>
                                    <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={() => handleSharePartner(partner)}
                                aria-label={t('partners.share_btn')}
                                className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors shrink-0"
                            >
                                <Share2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </motion.article>
            );
        }

        // Physical Grocery or Restaurant Card
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${partner.name}, ${partner.address}`
        )}`;

        return (
            <motion.article
                key={partner.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
                <div className="relative min-h-[10.5rem] bg-gray-900 flex flex-col justify-between p-3.5">
                    <img
                        src={encodeURI(partner.image)}
                        alt={partner.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />

                    {/* Top badges */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                        {partner.isOfficialPartner ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-900/90 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-400/30">
                                <Award className="w-3 h-3" />
                                {partner.tonooBadge || t('partners.official_badge')}
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white/90 text-[10px] font-semibold border border-white/15">
                                <MapPin className="w-3 h-3 text-amber-300" />
                                {t('partners.listed_badge')}
                            </span>
                        )}
                        <span
                            className={cn(
                                'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md',
                                partner.type === 'grocery'
                                    ? 'bg-emerald-600/90 text-white'
                                    : 'bg-primary/90 text-white'
                            )}
                        >
                            {partner.type === 'grocery' ? (
                                <Store className="w-3 h-3" />
                            ) : (
                                <Utensils className="w-3 h-3" />
                            )}
                            {partner.type === 'grocery'
                                ? t('partners.type_grocery')
                                : t('partners.type_restaurant')}
                        </span>
                    </div>

                    {/* Bottom title overlay — ZERO truncation */}
                    <div className="relative z-10 pt-10 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                            <h2 className="text-lg font-serif font-bold text-white leading-snug break-words">
                                {partner.name}
                            </h2>
                            <p className="text-xs text-white/85 flex items-center gap-1 mt-0.5 leading-snug break-words">
                                <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                                <span>
                                    {partner.city}, {partner.country} · {partner.neighborhood}
                                </span>
                            </p>
                        </div>
                        {distanceKm !== null && (
                            <span className="shrink-0 px-2.5 py-1 rounded-xl bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                                {t('partners.distance_km', {
                                    km: distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm),
                                })}
                            </span>
                        )}
                    </div>
                </div>

                <div className="p-4 space-y-3">
                    {/* Active Shopping List Coverage Match Strip for Physical Groceries */}
                    {showCoverage && coverage && (
                        <div
                            className={cn(
                                'p-3 rounded-2xl border space-y-2',
                                isFullMatch
                                    ? 'bg-emerald-50/80 border-emerald-200'
                                    : 'bg-amber-50/70 border-amber-200'
                            )}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span
                                    className={cn(
                                        'inline-flex items-center gap-1 text-xs font-black',
                                        isFullMatch ? 'text-emerald-800' : 'text-amber-900'
                                    )}
                                >
                                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                    {t('partners.coverage_ratio', {
                                        matched: coverage.matchedCount,
                                        total: coverage.totalSpecialized,
                                    })}
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                    {isFullMatch
                                        ? t('partners.coverage_complete_badge')
                                        : t('partners.coverage_partial_badge')}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {coverage.matchedItems.map((m) => (
                                    <span
                                        key={m.item.id}
                                        className="px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-[11px] font-semibold text-emerald-900"
                                    >
                                        ✓ {m.item.name}
                                    </span>
                                ))}
                                {coverage.missingItems.map((m) => (
                                    <span
                                        key={m.item.id}
                                        className="px-2 py-0.5 rounded-full bg-white/70 border border-gray-200 text-[11px] font-medium text-gray-400 line-through"
                                    >
                                        {m.item.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed break-words">
                        {partner.description}
                    </p>

                    {/* Clickable Specialties */}
                    <div className="flex flex-wrap gap-1.5">
                        {partner.specialties.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setQuery(item)}
                                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/70 text-[11px] font-semibold transition-colors"
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Address & Hours */}
                    <div className="pt-1 space-y-1 text-xs text-gray-500">
                        <p className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                            <span className="break-words">{partner.address}</span>
                        </p>
                        {partner.hours && (
                            <p className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                <span>{partner.hours}</span>
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                        {showCoverage && coverage && (
                            <button
                                type="button"
                                onClick={() => setAssistantPartnerId(partner.id)}
                                className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                            >
                                <ListChecks className="w-4 h-4 shrink-0" />
                                <span>
                                    {t('partners.open_assistant_grocery', {
                                        matched: coverage.matchedCount,
                                        total: coverage.totalSpecialized,
                                    })}
                                </span>
                            </button>
                        )}
                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackPartnerEvent(partner.id, 'directions')}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
                        >
                            <Navigation className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('partners.directions')}</span>
                            <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                        </a>
                        {partner.phone && (
                            <a
                                href={`tel:${partner.phone.replace(/\s+/g, '')}`}
                                onClick={() => trackPartnerEvent(partner.id, 'call')}
                                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-colors shrink-0"
                            >
                                <Phone className="w-3.5 h-3.5 text-primary" />
                                <span>{t('partners.call')}</span>
                            </a>
                        )}
                        <button
                            type="button"
                            onClick={() => handleSharePartner(partner)}
                            aria-label={t('partners.share_btn')}
                            className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors shrink-0"
                        >
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.article>
        );
    };

    return (
        <div className="min-h-screen pb-28 bg-gray-50/50">
            {/* Toast Feedback */}
            <AnimatePresence>
                {toastMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] max-w-[90vw] px-4 py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-bold shadow-xl flex items-center gap-2"
                    >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{toastMsg}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Non-Sticky Top Hero Header (keeps mobile viewport clean on scroll!) */}
            <header className="px-5 sm:px-6 pt-5 pb-3 bg-white">
                <div className="max-w-2xl mx-auto flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h1 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary shrink-0" />
                            <span>{t('partners.title')}</span>
                        </h1>
                        <p className="text-xs text-gray-500 mt-0.5 leading-snug">
                            {t('partners.subtitle')}
                        </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => setShowSuggestModal(true)}
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-primary border border-orange-200/80 text-xs font-bold transition-colors"
                        >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span className="hidden xs:inline sm:inline">{t('partners.suggest_btn')}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowPartnerModal(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-900 text-amber-300 text-xs font-bold hover:bg-gray-800 transition-colors shadow-sm"
                        >
                            <Award className="w-3.5 h-3.5" />
                            <span>{t('partners.pro_btn')}</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Slim Sticky Search + 4-Tab Bar */}
            <div className="px-5 sm:px-6 py-3 bg-white/95 backdrop-blur-md sticky top-0 z-40 shadow-xs border-b border-gray-100">
                <div className="max-w-2xl mx-auto space-y-2.5">
                    {/* Search + Explicit Near Me */}
                    <div className="flex items-center gap-2">
                        <div className="flex-1 flex items-center gap-2 bg-gray-100 px-3.5 py-2.5 rounded-2xl focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/30 transition-all">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('partners.search_placeholder')}
                                className="flex-1 bg-transparent outline-none text-sm font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal min-w-0"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery('')}
                                    className="p-0.5 text-gray-400 hover:text-gray-700"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={handleLocateMe}
                            disabled={isLocating}
                            title={userCoords ? t('partners.geo_clear') : t('partners.near_me')}
                            className={cn(
                                'shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-bold border transition-all',
                                userCoords
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                    : 'bg-orange-50 text-primary border-orange-200 hover:bg-orange-100'
                            )}
                        >
                            {isLocating ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Navigation className="w-4 h-4" />
                            )}
                            <span className="text-[11px] sm:text-xs">
                                {isLocating
                                    ? t('partners.locating')
                                    : userCoords
                                    ? 'GPS ✓'
                                    : t('partners.near_me')}
                            </span>
                        </button>
                    </div>

                    {geoError && (
                        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                            {geoError}
                        </p>
                    )}

                    {/* 4 Filter Tabs: All / Local Groceries / Online Shops / Restaurants */}
                    <div className="grid grid-cols-4 gap-1.5">
                        {(
                            [
                                { id: 'all', label: t('partners.filter_all'), count: counts.all, icon: Sparkles },
                                { id: 'grocery', label: t('partners.filter_grocery'), count: counts.grocery, icon: Store },
                                { id: 'online', label: t('partners.filter_online'), count: counts.online, icon: Globe },
                                { id: 'restaurant', label: t('partners.filter_restaurant'), count: counts.restaurant, icon: Utensils },
                            ] as const
                        ).map((tab) => {
                            const Icon = tab.icon;
                            const active = activeFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => handleFilterChange(tab.id)}
                                    className={cn(
                                        'flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 py-2 px-1.5 sm:px-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all border',
                                        active
                                            ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                    )}
                                >
                                    <div className="flex items-center gap-1">
                                        <Icon className={cn('w-3.5 h-3.5 shrink-0', active ? 'text-amber-400' : 'text-gray-400')} />
                                        <span className="leading-tight">{tab.label}</span>
                                    </div>
                                    <span
                                        className={cn(
                                            'text-[10px] px-1.5 py-0.2 rounded-full',
                                            active ? 'bg-white/15 text-amber-300' : 'bg-gray-100 text-gray-500'
                                        )}
                                    >
                                        {tab.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Contextual Quick Filters (Non-Sticky — Zero Mobile Clutter) */}
            <div className="px-5 sm:px-6 pt-3.5 max-w-2xl mx-auto space-y-2.5">
                {/* PERSISTENT CONSULTABLE ACTIVE SHOPPING LIST BANNER */}
                {shoppingItems.length > 0 && (
                    <div className="rounded-3xl bg-white border-2 border-primary/25 shadow-sm overflow-hidden">
                        <div className="p-3.5 sm:p-4 bg-gradient-to-r from-orange-50/90 via-amber-50/50 to-white flex items-center justify-between gap-2.5">
                            <button
                                type="button"
                                onClick={() => setShowActiveListDrawer((v) => !v)}
                                className="flex items-center gap-3 min-w-0 flex-1 text-left"
                            >
                                <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm shadow-primary/20">
                                    <ShoppingCart className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-serif font-bold text-gray-900 leading-snug break-words">
                                        {t('partners.active_list_title', { count: shoppingItems.length })}
                                    </p>
                                    <p className="text-[11px] text-orange-900/80 leading-snug break-words">
                                        {analyzedShopping.specialized.length > 0
                                            ? t('partners.active_list_sub_specialized', {
                                                  specialized: analyzedShopping.specialized.length,
                                                  basics: analyzedShopping.supermarket.length,
                                              })
                                            : t('partners.active_list_sub_basics_only')}
                                    </p>
                                </div>
                            </button>

                            <div className="flex items-center gap-1.5 shrink-0">
                                {analyzedShopping.specialized.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setMatchShoppingMode((v) => !v)}
                                        className={cn(
                                            'px-2.5 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold border transition-all',
                                            matchShoppingMode
                                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-primary/40'
                                        )}
                                    >
                                        {matchShoppingMode
                                            ? t('partners.match_sort_on')
                                            : t('partners.match_sort_off')}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setShowActiveListDrawer((v) => !v)}
                                    aria-expanded={showActiveListDrawer}
                                    className="p-2 rounded-xl bg-white border border-orange-200 text-primary hover:bg-orange-50 transition-colors"
                                >
                                    <ChevronDown
                                        className={cn(
                                            'w-4 h-4 transition-transform duration-200',
                                            showActiveListDrawer && 'rotate-180'
                                        )}
                                    />
                                </button>
                            </div>
                        </div>

                        <AnimatePresence initial={false}>
                            {showActiveListDrawer && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden border-t border-orange-100"
                                >
                                    <div className="p-4 space-y-3.5 bg-white">
                                        {/* Specialized Partner Ingredients */}
                                        {analyzedShopping.specialized.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-[10px] font-black uppercase tracking-wider text-primary flex items-center gap-1.5">
                                                    <Store className="w-3.5 h-3.5" />
                                                    {t('partners.active_list_partner_group', {
                                                        count: analyzedShopping.specialized.length,
                                                    })}
                                                </p>
                                                <div className="space-y-1.5">
                                                    {analyzedShopping.specialized.map((a) => (
                                                        <div
                                                            key={a.item.id}
                                                            className={cn(
                                                                'p-2.5 rounded-2xl border flex items-start gap-2.5 transition-all',
                                                                a.item.checked
                                                                    ? 'bg-gray-50 border-gray-100 opacity-60'
                                                                    : 'bg-orange-50/40 border-orange-100'
                                                            )}
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() => handleToggleShoppingItem(a.item.id)}
                                                                className={cn(
                                                                    'mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors',
                                                                    a.item.checked
                                                                        ? 'bg-emerald-500 border-emerald-500 text-white'
                                                                        : 'bg-white border-orange-300 text-transparent'
                                                                )}
                                                            >
                                                                <Check className="w-3 h-3 stroke-[3]" />
                                                            </button>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex items-center justify-between gap-2">
                                                                    <span
                                                                        className={cn(
                                                                            'text-xs sm:text-sm font-bold text-gray-900 break-words',
                                                                            a.item.checked && 'line-through text-gray-400'
                                                                        )}
                                                                    >
                                                                        {a.item.name}
                                                                    </span>
                                                                    {a.item.quantity && (
                                                                        <span className="text-[11px] font-semibold text-gray-500 shrink-0">
                                                                            {a.item.quantity}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                {a.aliases.length > 0 && (
                                                                    <p className="text-[10px] text-amber-900/80 mt-0.5 leading-snug break-words">
                                                                        {t('partners.assistant_also_called')}{' '}
                                                                        {a.aliases.slice(0, 3).join(' · ')}
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleRemoveShoppingItem(a.item.id)}
                                                                className="p-1 text-gray-300 hover:text-rose-500 shrink-0"
                                                                aria-label={t('common.delete')}
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Classic Supermarket Basics (collapsible sub-section so partner matching stays accurate) */}
                                        {analyzedShopping.supermarket.length > 0 && (
                                            <div className="pt-2 border-t border-gray-100">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowSupermarketBasics((v) => !v)}
                                                    className="w-full flex items-center justify-between text-[11px] font-bold text-gray-500 hover:text-gray-800 py-1"
                                                >
                                                    <span>
                                                        🛒 {t('partners.active_list_supermarket_group', {
                                                            count: analyzedShopping.supermarket.length,
                                                        })}
                                                    </span>
                                                    <ChevronDown
                                                        className={cn(
                                                            'w-3.5 h-3.5 transition-transform',
                                                            showSupermarketBasics && 'rotate-180'
                                                        )}
                                                    />
                                                </button>
                                                {showSupermarketBasics && (
                                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                                        {analyzedShopping.supermarket.map((a) => (
                                                            <button
                                                                key={a.item.id}
                                                                type="button"
                                                                onClick={() => handleToggleShoppingItem(a.item.id)}
                                                                className={cn(
                                                                    'px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all',
                                                                    a.item.checked
                                                                        ? 'bg-gray-100 text-gray-400 border-gray-200 line-through'
                                                                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-primary/40'
                                                                )}
                                                            >
                                                                {a.item.checked ? '✓ ' : ''}
                                                                {a.item.name}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Footer Actions */}
                                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                                            <button
                                                type="button"
                                                onClick={handleCopyActiveList}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-colors"
                                            >
                                                <Copy className="w-3.5 h-3.5 text-primary" />
                                                <span>{t('partners.assistant_copy_list')}</span>
                                            </button>
                                            <Link
                                                to="/favorites?tab=shopping"
                                                className="text-xs font-bold text-primary hover:underline"
                                            >
                                                {t('partners.manage_full_list_link')}
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {/* Optimal 2-Store Combo Card (when no single store covers 100% of mixed-continent list) */}
                {bestTwoStoreCombo && (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 text-white space-y-2.5 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-300">
                                <Sparkles className="w-3.5 h-3.5" />
                                {t('partners.combo_title', {
                                    combined: bestTwoStoreCombo.combinedCount,
                                    total: bestTwoStoreCombo.totalSpecialized,
                                })}
                            </span>
                        </div>
                        <p className="text-xs text-white/80 leading-relaxed break-words">
                            {t('partners.combo_desc')}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setAssistantPartnerId(bestTwoStoreCombo.primary.partner.id)}
                                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                            >
                                <p className="text-xs font-bold text-amber-300 break-words">
                                    1. {bestTwoStoreCombo.primary.partner.name}
                                </p>
                                <p className="text-[11px] text-white/80 mt-0.5 break-words">
                                    {bestTwoStoreCombo.primary.matchedItems
                                        .map((i) => i.item.name)
                                        .join(', ')}
                                </p>
                            </button>
                            <button
                                type="button"
                                onClick={() => setAssistantPartnerId(bestTwoStoreCombo.secondary.partner.id)}
                                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                            >
                                <p className="text-xs font-bold text-emerald-300 break-words">
                                    2. {bestTwoStoreCombo.secondary.partner.name}
                                </p>
                                <p className="text-[11px] text-white/80 mt-0.5 break-words">
                                    +{' '}
                                    {bestTwoStoreCombo.secondaryExclusiveItems
                                        .map((i) => i.item.name)
                                        .join(', ')}
                                </p>
                            </button>
                        </div>
                    </div>
                )}

                {/* Recipe Ingredient Context Banner */}
                {recipeContext && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-gray-900 leading-snug break-words">
                                🛒 {t('partners.recipe_context_title', { recipe: recipeContext })}
                            </p>
                            <p className="text-[11px] text-orange-900/80 mt-0.5 leading-snug">
                                {t('partners.recipe_context_sub')}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={clearRecipeContext}
                            className="p-1 text-orange-700 hover:bg-orange-100 rounded-lg shrink-0"
                            aria-label={t('common.close')}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Contextual Chips: Online Zones & Universes vs Physical Cities */}
                {activeFilter === 'online' ? (
                    <div className="space-y-2">
                        {/* Delivery Zones */}
                        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                            <button
                                type="button"
                                onClick={() => setSelectedZone('all')}
                                className={cn(
                                    'px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors',
                                    selectedZone === 'all'
                                        ? 'bg-gray-900 text-white border-gray-900'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-orange-200'
                                )}
                            >
                                {t('partners.zone_all')}
                            </button>
                            {DELIVERY_ZONES.map((zone) => {
                                const active = selectedZone === zone;
                                return (
                                    <button
                                        key={zone}
                                        type="button"
                                        onClick={() => setSelectedZone(active ? 'all' : zone)}
                                        className={cn(
                                            'px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors',
                                            active
                                                ? 'bg-primary text-white border-primary'
                                                : 'bg-white text-gray-600 border-gray-200 hover:bg-orange-50 hover:text-primary'
                                        )}
                                    >
                                        {zone}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Culinary Universes + Fresh Delivery Toggle */}
                        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                            {(
                                [
                                    { id: 'all', label: t('partners.universe_all') },
                                    { id: 'afrique', label: t('partners.universe_afrique') },
                                    { id: 'antilles-ocean-indien', label: t('partners.universe_antilles') },
                                    { id: 'bresil-latino', label: t('partners.universe_latino') },
                                ] as const
                            ).map((u) => {
                                const active = selectedUniverse === u.id;
                                return (
                                    <button
                                        key={u.id}
                                        type="button"
                                        onClick={() => setSelectedUniverse(u.id)}
                                        className={cn(
                                            'px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-colors',
                                            active
                                                ? 'bg-amber-100 text-amber-950 border-amber-300'
                                                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-amber-50'
                                        )}
                                    >
                                        {u.label}
                                    </button>
                                );
                            })}
                            <button
                                type="button"
                                onClick={() => setFreshOnly((v) => !v)}
                                className={cn(
                                    'inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-colors',
                                    freshOnly
                                        ? 'bg-sky-600 text-white border-sky-600'
                                        : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'
                                )}
                            >
                                <Snowflake className="w-3 h-3" />
                                {t('partners.fresh_filter')}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                        {userCoords && (
                            <button
                                type="button"
                                onClick={() => setUserCoords(null)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold whitespace-nowrap"
                            >
                                <Navigation className="w-3 h-3" />
                                {t('partners.geo_active')}
                                <X className="w-3 h-3 ml-0.5" />
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => handleFilterChange('online')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-50 text-primary border border-orange-200 text-xs font-bold whitespace-nowrap hover:bg-orange-100 transition-colors"
                        >
                            <Globe className="w-3.5 h-3.5" />
                            {t('partners.filter_online')} ({counts.online})
                        </button>
                        {QUICK_CITIES.map((city) => {
                            const isSelected = normalizeText(query) === normalizeText(city);
                            return (
                                <button
                                    key={city}
                                    type="button"
                                    onClick={() => setQuery(isSelected ? '' : city)}
                                    className={cn(
                                        'px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors',
                                        isSelected
                                            ? 'bg-primary text-white border-primary'
                                            : 'bg-white text-gray-600 border-gray-200 hover:bg-orange-50 hover:text-primary'
                                    )}
                                >
                                    {city}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Results Area */}
            <div className="px-5 sm:px-6 pt-4 space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t(
                            filteredPartners.length === 1
                                ? 'partners.results_count_one'
                                : 'partners.results_count_other',
                            { count: filteredPartners.length }
                        )}
                    </p>
                    {hasActiveFilters && (
                        <button
                            type="button"
                            onClick={handleResetAll}
                            className="text-xs font-bold text-primary hover:underline"
                        >
                            {t('partners.reset_filters')}
                        </button>
                    )}
                </div>

                {filteredPartners.length > 0 ? (
                    <div className="space-y-4">
                        {filteredPartners.map(({ partner, distanceKm, coverage }) =>
                            renderPartnerCard(partner, distanceKm, coverage)
                        )}
                    </div>
                ) : (
                    <div className="space-y-5">
                        {/* Friendly Notice + Free Community Suggestion CTA */}
                        <div className="bg-white rounded-3xl p-6 text-center border border-gray-100 shadow-sm">
                            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-primary flex items-center justify-center mx-auto mb-3">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-serif font-bold text-gray-900 mb-1">
                                {t('partners.empty_title')}
                            </h3>
                            <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto mb-4">
                                {t('partners.empty_desc', { query: query || '—' })}
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSuggestCity(query);
                                        setShowSuggestModal(true);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-orange-600 transition-colors"
                                >
                                    <PlusCircle className="w-4 h-4" />
                                    {t('partners.empty_cta')}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleResetAll}
                                    className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold hover:bg-gray-200 transition-colors"
                                >
                                    {t('partners.reset_filters')}
                                </button>
                            </div>
                        </div>

                        {/* Zero Dead-End E-Commerce Fallback */}
                        {fallbackOnlineShops.length > 0 && (
                            <div className="space-y-3">
                                <div className="px-1">
                                    <h3 className="text-base font-serif font-bold text-gray-900 flex items-center gap-2">
                                        <Globe className="w-4 h-4 text-primary shrink-0" />
                                        <span>{t('partners.online_fallback_title')}</span>
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {t('partners.online_fallback_sub')}
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    {fallbackOnlineShops.map((shop) => renderPartnerCard(shop, null))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* B2B Partner Pro Offer Card */}
                <section className="pt-4">
                    <div className="relative overflow-hidden rounded-3xl bg-gray-900 text-white p-6 border border-amber-500/20 shadow-lg">
                        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-primary/25 blur-3xl pointer-events-none" />
                        <div className="relative z-10">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-3">
                                <Award className="w-3.5 h-3.5" />
                                {t('partners.b2b_badge')}
                            </span>

                            <h2 className="text-xl font-serif font-bold text-white leading-tight">
                                {t('partners.b2b_title')}
                            </h2>
                            <p className="text-xs text-white/75 leading-relaxed mt-2">
                                {t('partners.b2b_desc')}
                            </p>

                            {/* Pricing Highlight */}
                            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-amber-400/25">
                                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-amber-300 mb-1">
                                    {t('partners.b2b_early_badge')}
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-3xl font-serif font-bold text-amber-400">
                                        {t('partners.b2b_early_price')}
                                    </span>
                                    <span className="text-xs text-white/75">
                                        {t('partners.b2b_early_period')}
                                    </span>
                                </div>
                                <p className="text-[11px] text-amber-200/90 mt-1.5 font-medium leading-relaxed">
                                    {t('partners.b2b_standard_note')}
                                </p>
                            </div>

                            <ul className="mt-4 space-y-2 text-xs text-white/85">
                                {[
                                    t('partners.b2b_perk_1'),
                                    t('partners.b2b_perk_2'),
                                    t('partners.b2b_perk_3'),
                                ].map((perk) => (
                                    <li key={perk} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                                        <span>{perk}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                onClick={() => setShowPartnerModal(true)}
                                className="mt-5 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-gray-950 font-bold text-sm transition-all shadow-md"
                            >
                                {t('partners.b2b_cta')}
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            {/* FREE COMMUNITY SUGGESTION MODAL */}
            <AnimatePresence>
                {showSuggestModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
                        onClick={resetSuggestModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.97 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex items-start justify-between gap-3 mb-4">
                                <div>
                                    <h3 className="text-lg font-serif font-bold text-gray-900">
                                        {t('partners.suggest_title')}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                        {t('partners.suggest_sub')}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetSuggestModal}
                                    className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {suggestSubmitted ? (
                                <div className="py-6 text-center space-y-3">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                        <CheckCircle2 className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-base font-serif font-bold text-gray-900">
                                        {t('partners.suggest_success_title')}
                                    </h4>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        {t('partners.suggest_success_desc', { name: suggestName })}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                                        {suggestMailtoFallback && (
                                            <a
                                                href={suggestMailtoFallback}
                                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold"
                                            >
                                                <Mail className="w-3.5 h-3.5" />
                                                {t('about.send_via_mail_app')}
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            onClick={resetSuggestModal}
                                            className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold"
                                        >
                                            {t('common.close')}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSuggestSubmit} className="space-y-3.5">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_name')}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={suggestName}
                                            onChange={(e) => setSuggestName(e.target.value)}
                                            placeholder={t('partners.field_name_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_type')}
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {(
                                                [
                                                    { id: 'grocery', label: t('partners.filter_grocery'), icon: Store },
                                                    { id: 'online', label: t('partners.filter_online'), icon: Globe },
                                                    { id: 'restaurant', label: t('partners.filter_restaurant'), icon: Utensils },
                                                ] as const
                                            ).map((opt) => {
                                                const Icon = opt.icon;
                                                return (
                                                    <button
                                                        key={opt.id}
                                                        type="button"
                                                        onClick={() => setSuggestType(opt.id)}
                                                        className={cn(
                                                            'flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-bold border transition-all',
                                                            suggestType === opt.id
                                                                ? 'bg-orange-50 border-primary text-primary'
                                                                : 'bg-white border-gray-200 text-gray-600'
                                                        )}
                                                    >
                                                        <Icon className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{opt.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_city')}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={suggestCity}
                                            onChange={(e) => setSuggestCity(e.target.value)}
                                            placeholder={t('partners.field_city_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.suggest_address')}
                                        </label>
                                        <input
                                            type="text"
                                            value={suggestAddress}
                                            onChange={(e) => setSuggestAddress(e.target.value)}
                                            placeholder={t('partners.suggest_address_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={suggestSending}
                                        className="w-full py-3 rounded-2xl bg-primary hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-bold transition-colors shadow-md flex items-center justify-center gap-2"
                                    >
                                        {suggestSending && <Loader2 className="w-4 h-4 animate-spin" />}
                                        {t('partners.suggest_submit')}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* B2B PARTNER PRO LEAD MODAL */}
            <AnimatePresence>
                {showPartnerModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
                        onClick={resetProModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.97 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex items-start justify-between gap-3 mb-4">
                                <div>
                                    <h3 className="text-lg font-serif font-bold text-gray-900">
                                        {t('partners.modal_title')}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                        {t('partners.modal_sub')}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetProModal}
                                    className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {leadSubmitted ? (
                                <div className="py-6 text-center space-y-3">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                        <CheckCircle2 className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-base font-serif font-bold text-gray-900">
                                        {t('partners.success_title')}
                                    </h4>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        {t('partners.success_desc', { name: leadName })}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                                        {leadMailtoFallback && (
                                            <a
                                                href={leadMailtoFallback}
                                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold"
                                            >
                                                <Mail className="w-3.5 h-3.5" />
                                                {t('about.send_via_mail_app')}
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            onClick={resetProModal}
                                            className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold"
                                        >
                                            {t('common.close')}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleLeadSubmit} className="space-y-3.5">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_name')}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={leadName}
                                            onChange={(e) => setLeadName(e.target.value)}
                                            placeholder={t('partners.field_name_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_type')}
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {(
                                                [
                                                    { id: 'grocery', label: t('partners.filter_grocery'), icon: Store },
                                                    { id: 'online', label: t('partners.filter_online'), icon: Globe },
                                                    { id: 'restaurant', label: t('partners.filter_restaurant'), icon: Utensils },
                                                ] as const
                                            ).map((opt) => {
                                                const Icon = opt.icon;
                                                return (
                                                    <button
                                                        key={opt.id}
                                                        type="button"
                                                        onClick={() => {
                                                            setLeadType(opt.id);
                                                            if (opt.id === 'online') setLeadPlan('ecom_affiliate');
                                                            else if (leadPlan.startsWith('ecom_')) setLeadPlan('early');
                                                        }}
                                                        className={cn(
                                                            'flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-bold border transition-all',
                                                            leadType === opt.id
                                                                ? 'bg-orange-50 border-primary text-primary'
                                                                : 'bg-white border-gray-200 text-gray-600'
                                                        )}
                                                    >
                                                        <Icon className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{opt.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_city')}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={leadCity}
                                            onChange={(e) => setLeadCity(e.target.value)}
                                            placeholder={t('partners.field_city_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_phone')}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={leadPhone}
                                            onChange={(e) => setLeadPhone(e.target.value)}
                                            placeholder={t('partners.field_phone_placeholder')}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">
                                            {t('partners.field_plan')}
                                        </label>
                                        <select
                                            value={leadPlan}
                                            onChange={(e) => setLeadPlan(e.target.value)}
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium focus:outline-none focus:border-primary"
                                        >
                                            <option value="ecom_affiliate">{t('partners.plan_ecom_affiliate')}</option>
                                            <option value="ecom_pro">{t('partners.plan_ecom_pro')}</option>
                                            <option value="early">{t('partners.plan_early')}</option>
                                            <option value="annual">{t('partners.plan_annual')}</option>
                                            <option value="monthly">{t('partners.plan_monthly')}</option>
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={leadSending}
                                        className="w-full py-3 rounded-2xl bg-primary hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-bold transition-colors shadow-md flex items-center justify-center gap-2"
                                    >
                                        {leadSending && <Loader2 className="w-4 h-4 animate-spin" />}
                                        {t('partners.submit_btn')}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* BUYING ASSISTANT MODAL (Deep-Link Search for E-Commerce + In-Aisle / WhatsApp Check for Groceries) */}
            <AnimatePresence>
                {activeAssistantCoverage && (
                    <PartnerBuyingAssistantModal
                        coverage={activeAssistantCoverage}
                        lang={lang}
                        onClose={() => setAssistantPartnerId(null)}
                        onToggleItem={handleToggleShoppingItem}
                        onCopyFeedback={showToast}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
