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
    Mail,
    Map as MapIcon,
    List as ListIcon,
    Crosshair,
} from 'lucide-react';
import { partners as bundledPartners, getDistanceKm } from '../data/partners';
import {
    fetchPartnersDirectory,
    fetchNearbyDistancesPostGIS,
    geocodePlaceQuery,
    reverseGeocodeCoords,
    type GeocodedPlace,
} from '../lib/partnersService';
import { PartnersMap } from '../components/ui/PartnersMap';
import {
    trackPartnerEvent,
    trackPartnerImpressions,
    buildTrackedPartnerUrl,
    getDisplayDomain,
} from '../lib/partnerAnalytics';
import {
    getShoppingList,
    toggleShoppingItem,
    type ShoppingItem,
} from '../lib/shoppingList';
import { WhereToBuyDrawer } from '../components/ui/WhereToBuyDrawer';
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

/**
 * Top 4 curated e-commerce sites recommended for Pan-European delivery
 * (diverse coverage: West/Central Africa, EU hub, Antilles/Indian Ocean, Afro-Latin/Lusophone).
 */
const FEATURED_EUROPE_SHOP_IDS = [
    'online-nkosi-agro',
    'online-mama-t',
    'online-saveurs-d-afrik',
    'online-mon-petit-bresil',
];

const normalizeText = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/['’\-_/]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

interface ResolvedGeoZone {
    zone: string;
    isExplicitGeo: boolean;
    label: string;
}

function resolveGeoZoneFromQuery(q: string): ResolvedGeoZone {
    const n = normalizeText(q);
    if (!n) return { zone: 'France', isExplicitGeo: false, label: 'France' };

    if (/(suisse|geneve|lausanne|zurich|fribourg|bienne|sion|bale|berne|switzerland)/.test(n)) {
        return { zone: 'Suisse', isExplicitGeo: true, label: 'Suisse' };
    }
    if (/(belgique|bruxelles|brussels|liege|anvers|charleroi|namur|gand|belgium)/.test(n)) {
        return { zone: 'Belgique', isExplicitGeo: true, label: 'Belgique' };
    }
    if (/(canada|montreal|quebec|toronto|ottawa|gatineau|laval|vancouver)/.test(n)) {
        return { zone: 'Canada', isExplicitGeo: true, label: 'Canada' };
    }
    if (/(londres|london|royaume uni|angleterre|manchester|birmingham|glasgow|\buk\b)/.test(n)) {
        return { zone: 'Royaume-Uni', isExplicitGeo: true, label: 'Royaume-Uni' };
    }
    if (/(usa|etats unis|united states|new york|atlanta|houston|chicago|miami|washington)/.test(n)) {
        return { zone: 'États-Unis', isExplicitGeo: true, label: 'États-Unis' };
    }
    if (
        /(portugal|portugale|lisbonne|lisboa|porto|faro|coimbra|braga|espagne|spain|espana|madrid|barcelone|barcelona|valence|valencia|seville|malaga|italie|italy|italia|rome|roma|milan|milano|turin|naples|allemagne|germany|deutschland|berlin|munich|francfort|frankfurt|hambourg|cologne|pays bas|hollande|netherlands|amsterdam|rotterdam|luxembourg|irlande|ireland|dublin|autriche|austria|vienne|suede|sweden|stockholm|danemark|norvege|finlande|pologne|grece|europe|\bue\b|\beu\b)/.test(
            n
        )
    ) {
        return { zone: 'Europe', isExplicitGeo: true, label: 'Europe' };
    }
    if (/(france|paris|lyon|marseille|bordeaux|toulouse|nantes|strasbourg|nice|montpellier|lille|rennes|angers|dijon|bourges|grenoble|rouen|reims|metz|nancy)/.test(n)) {
        return { zone: 'France', isExplicitGeo: true, label: 'France' };
    }

    return { zone: 'France', isExplicitGeo: false, label: 'France' };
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
    const { t } = useTranslation();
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
    const [expandedFallbackKey, setExpandedFallbackKey] = useState<string | null>(null);
    const currentFallbackKey = `${query}|${activeFilter}|${selectedUniverse}|${selectedZone}`;
    const showAllFallbackShops = expandedFallbackKey === currentFallbackKey;

    // Lightweight live shopping list count + compact WhereToBuyDrawer (keeps directory 100% pure!)
    const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>(() => getShoppingList());
    const [showWhereToBuy, setShowWhereToBuy] = useState<boolean>(openListOnMount);

    const [directoryPartners, setDirectoryPartners] = useState<Partner[]>(bundledPartners);
    const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
    const [userCoords, setUserCoords] = useState<UserCoords | null>(null);
    const [detectedPlaceLabel, setDetectedPlaceLabel] = useState<string | null>(null);
    const [postgisDistances, setPostgisDistances] = useState<Record<string, number> | null>(null);
    const [geocodedFocus, setGeocodedFocus] = useState<GeocodedPlace | null>(null);
    const [isGeocoding, setIsGeocoding] = useState(false);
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
        let cancelled = false;
        void fetchPartnersDirectory().then(({ partners: livePartners }) => {
            if (!cancelled && livePartners.length > 0) {
                setDirectoryPartners(livePartners);
            }
        });
        return () => {
            cancelled = true;
        };
    }, []);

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
            setShowWhereToBuy(true);
            const next = new URLSearchParams(searchParams);
            next.delete('list');
            setSearchParams(next, { replace: true });
        }
    }, [searchParams, setSearchParams]);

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
        setExpandedFallbackKey(null);
        setGeocodedFocus(null);
        setSearchParams({}, { replace: true });
    };

    const handleClearGps = () => {
        setUserCoords(null);
        setPostgisDistances(null);
        setDetectedPlaceLabel(null);
    };

    const handleLocateMe = () => {
        if (userCoords) {
            handleClearGps();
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
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                setUserCoords({ lat, lng });
                setIsLocating(false);

                // Enrich with real Supabase PostGIS spatial distances & Nominatim city name
                void fetchNearbyDistancesPostGIS(lat, lng, 5000, 'all').then((distMap) => {
                    if (distMap) setPostgisDistances(distMap);
                });
                void reverseGeocodeCoords(lat, lng).then((place) => {
                    if (place) setDetectedPlaceLabel(place);
                });
            },
            () => {
                setGeoError(t('partners.geo_error'));
                setIsLocating(false);
            },
            { enableHighAccuracy: false, timeout: 8000 }
        );
    };

    const handleGeocodeQueryOnMap = async () => {
        const trimmed = query.trim();
        if (trimmed.length < 2) return;
        setIsGeocoding(true);
        if (activeFilter === 'online') {
            handleFilterChange('all');
        }
        setViewMode('map');
        const place = await geocodePlaceQuery(trimmed);
        setIsGeocoding(false);
        if (place) {
            setGeocodedFocus(place);
            void fetchNearbyDistancesPostGIS(place.lat, place.lng, 5000, 'all').then((distMap) => {
                if (distMap && !userCoords) setPostgisDistances(distMap);
            });
        }
    };

    const counts = useMemo(() => {
        const grocery = directoryPartners.filter((p) => p.type === 'grocery').length;
        const online = directoryPartners.filter((p) => p.type === 'online').length;
        const restaurant = directoryPartners.filter((p) => p.type === 'restaurant').length;
        return { all: directoryPartners.length, grocery, online, restaurant };
    }, [directoryPartners]);

    const remainingShoppingItems = useMemo(
        () => shoppingItems.filter((i) => !i.checked),
        [shoppingItems]
    );

    const resolvedGeo = useMemo(() => resolveGeoZoneFromQuery(query), [query]);

    const filteredPartners = useMemo(() => {
        const normalizedQuery = normalizeText(query);
        const tokens = normalizedQuery
            .split(/\s+/)
            .filter(
                (tok) =>
                    tok.length > 0 &&
                    !['africain', 'africaine', 'africains', 'african', 'afro'].includes(tok)
            );

        const matches = directoryPartners
            .filter((partner) => {
                if (activeFilter !== 'all' && partner.type !== activeFilter) {
                    return false;
                }

                // Recipe / culinary universe filter
                if (selectedUniverse !== 'all') {
                    if (partner.type === 'online') {
                        if (!partner.culinaryUniverse?.includes(selectedUniverse)) return false;
                    } else if (partner.type === 'restaurant' && recipeContext) {
                        return false;
                    } else if (selectedUniverse === 'bresil-latino' && partner.type === 'grocery') {
                        const spec = normalizeText(partner.specialties.join(' ') + ' ' + partner.description);
                        if (!/(bresil|latino|panela|manioc|plantain|farofa)/.test(spec)) return false;
                    }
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

                // On the "En ligne" tab, if the user typed a country/city (e.g. "portugal", "lisbonne", "espagne"),
                // directly match online stores shipping to that delivery zone!
                if (activeFilter === 'online' && partner.type === 'online' && resolvedGeo.isExplicitGeo) {
                    const zones = (partner.deliveryZones || []).map(normalizeText);
                    if (zones.includes(normalizeText(resolvedGeo.zone))) {
                        return true;
                    }
                }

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
            .map((partner) => {
                const postgisKm =
                    partner.type !== 'online' && postgisDistances && typeof postgisDistances[partner.id] === 'number'
                        ? postgisDistances[partner.id]
                        : null;
                const fallbackKm =
                    userCoords && partner.type !== 'online'
                        ? getDistanceKm(userCoords.lat, userCoords.lng, partner.lat, partner.lng)
                        : null;
                return {
                    partner,
                    distanceKm: userCoords ? (postgisKm ?? fallbackKm) : null,
                };
            });

        if (userCoords && activeFilter !== 'online') {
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
                if (activeFilter === 'online' && resolvedGeo.zone === 'Europe') {
                    const idxA = FEATURED_EUROPE_SHOP_IDS.indexOf(a.partner.id);
                    const idxB = FEATURED_EUROPE_SHOP_IDS.indexOf(b.partner.id);
                    const rankA = idxA === -1 ? 999 : idxA;
                    const rankB = idxB === -1 ? 999 : idxB;
                    if (rankA !== rankB) return rankA - rankB;
                }
                if (recipeContext) {
                    const onlineDiff = Number(b.partner.type === 'online') - Number(a.partner.type === 'online');
                    if (onlineDiff !== 0) return onlineDiff;
                }
                return 0;
            });
        }

        return matches;
    }, [
        directoryPartners,
        activeFilter,
        query,
        userCoords,
        postgisDistances,
        selectedZone,
        selectedUniverse,
        freshOnly,
        recipeContext,
        resolvedGeo,
    ]);

    // Anti-empty-state fallback: when a city/country yields 0 physical results (e.g. "portugal"),
    // surface the curated Top 4 online shops shipping to that delivery zone (with option to expand all).
    const allFallbackOnlineShops = useMemo(() => {
        if (filteredPartners.length > 0) return [];
        const targetZoneNorm = normalizeText(resolvedGeo.zone);

        const matching = directoryPartners.filter((p) => {
            if (p.type !== 'online') return false;
            if (selectedUniverse !== 'all' && !p.culinaryUniverse?.includes(selectedUniverse)) {
                return false;
            }
            if (freshOnly && !p.hasFreshDelivery) return false;
            const zones = (p.deliveryZones || []).map(normalizeText);
            return zones.includes(targetZoneNorm) || (targetZoneNorm === 'france' && zones.includes('europe'));
        });

        // Prioritize the 4 curated Europe-wide shops when zone is Europe
        return [...matching].sort((a, b) => {
            const officialDiff = Number(b.isOfficialPartner) - Number(a.isOfficialPartner);
            if (officialDiff !== 0) return officialDiff;
            if (targetZoneNorm === 'europe') {
                const idxA = FEATURED_EUROPE_SHOP_IDS.indexOf(a.id);
                const idxB = FEATURED_EUROPE_SHOP_IDS.indexOf(b.id);
                const rankA = idxA === -1 ? 999 : idxA;
                const rankB = idxB === -1 ? 999 : idxB;
                if (rankA !== rankB) return rankA - rankB;
            }
            return 0;
        });
    }, [directoryPartners, filteredPartners.length, resolvedGeo.zone, selectedUniverse, freshOnly]);

    const visibleFallbackOnlineShops = useMemo(
        () => (showAllFallbackShops ? allFallbackOnlineShops : allFallbackOnlineShops.slice(0, 4)),
        [allFallbackOnlineShops, showAllFallbackShops]
    );

    const physicalFilteredCount = useMemo(
        () => filteredPartners.filter((entry) => entry.partner.type !== 'online').length,
        [filteredPartners]
    );

    // Auto-geocode searched city/country on Map view when there are 0 physical listings (e.g. "Portugal")
    useEffect(() => {
        const trimmed = query.trim();
        if (viewMode !== 'map' || trimmed.length < 2 || physicalFilteredCount > 0) {
            return;
        }
        let cancelled = false;
        const timer = window.setTimeout(() => {
            void geocodePlaceQuery(trimmed).then((place) => {
                if (!cancelled && place) {
                    setGeocodedFocus(place);
                }
            });
        }, 420);

        return () => {
            cancelled = true;
            window.clearTimeout(timer);
        };
    }, [viewMode, query, physicalFilteredCount]);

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

    const renderPartnerCard = (partner: Partner, distanceKm: number | null) => {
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
                    <div className="flex items-center gap-2 pt-2">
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
                {/* Discrete 1-line Shopping List Pill (keeps Adresses directory 100% pure!) */}
                {remainingShoppingItems.length > 0 && (
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-orange-50/70 border border-orange-200/80">
                        <button
                            type="button"
                            onClick={() => setShowWhereToBuy(true)}
                            className="flex items-center gap-2 min-w-0 flex-1 text-left group"
                        >
                            <ShoppingCart className="w-4 h-4 text-primary shrink-0" />
                            <span className="text-xs font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug break-words">
                                {t('partners.discrete_list_pill', { count: remainingShoppingItems.length })}
                            </span>
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <button
                                type="button"
                                onClick={() => setShowWhereToBuy(true)}
                                className="px-2.5 py-1 rounded-xl bg-primary hover:bg-orange-600 text-white text-[11px] font-bold transition-colors"
                            >
                                {t('partners.discrete_list_cta')}
                            </button>
                            <Link
                                to="/favorites?tab=shopping"
                                className="px-2 py-1 rounded-xl bg-white border border-orange-200 text-[11px] font-bold text-gray-700 hover:text-primary transition-colors"
                            >
                                {t('partners.discrete_list_edit')}
                            </Link>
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
                                onClick={handleClearGps}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold whitespace-nowrap"
                            >
                                <Navigation className="w-3 h-3" />
                                {detectedPlaceLabel
                                    ? t('partners.geo_detected_place', { place: detectedPlaceLabel })
                                    : t('partners.geo_active')}
                                {postgisDistances && (
                                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-emerald-600/15 text-[9px] font-black uppercase">
                                        {t('partners.postgis_live_badge')}
                                    </span>
                                )}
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {filteredPartners.length > 0
                            ? t(
                                  filteredPartners.length === 1
                                      ? 'partners.results_count_one'
                                      : 'partners.results_count_other',
                                  { count: filteredPartners.length }
                              )
                            : allFallbackOnlineShops.length > 0
                            ? t('partners.results_online_delivery_summary', {
                                  count: visibleFallbackOnlineShops.length,
                                  zone: resolvedGeo.label,
                              })
                            : t('partners.results_count_other', { count: 0 })}
                    </p>

                    <div className="flex items-center gap-2">
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={handleResetAll}
                                className="text-xs font-bold text-primary hover:underline"
                            >
                                {t('partners.reset_filters')}
                            </button>
                        )}
                        {activeFilter !== 'online' && (
                            <div
                                className="inline-flex items-center p-0.5 rounded-xl bg-gray-100 border border-gray-200/80"
                                role="group"
                                aria-label="Mode d'affichage"
                            >
                                <button
                                    type="button"
                                    onClick={() => setViewMode('list')}
                                    className={cn(
                                        'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all',
                                        viewMode === 'list'
                                            ? 'bg-white text-gray-900 shadow-xs'
                                            : 'text-gray-500 hover:text-gray-800'
                                    )}
                                >
                                    <ListIcon className="w-3.5 h-3.5" />
                                    <span>{t('partners.view_list')}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setViewMode('map')}
                                    className={cn(
                                        'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all',
                                        viewMode === 'map'
                                            ? 'bg-gray-900 text-amber-300 shadow-xs'
                                            : 'text-gray-500 hover:text-gray-800'
                                    )}
                                >
                                    <MapIcon className="w-3.5 h-3.5" />
                                    <span>{t('partners.view_map')}</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Interactive Leaflet Map (with PostGIS distances & Nominatim geocoding) */}
                {viewMode === 'map' && activeFilter !== 'online' && (
                    <div className="space-y-2.5">
                        <PartnersMap
                            items={filteredPartners}
                            userCoords={userCoords}
                            userPlaceLabel={detectedPlaceLabel}
                            focusPlace={query.trim().length >= 2 ? geocodedFocus : null}
                        />
                        {query.trim().length >= 2 && (
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                                <button
                                    type="button"
                                    onClick={() => void handleGeocodeQueryOnMap()}
                                    disabled={isGeocoding}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 text-xs font-bold transition-colors disabled:opacity-60"
                                >
                                    {isGeocoding ? (
                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                        <Crosshair className="w-3.5 h-3.5" />
                                    )}
                                    <span>
                                        {isGeocoding
                                            ? t('partners.map_locating_query')
                                            : t('partners.map_locate_query', { query: query.trim() })}
                                    </span>
                                </button>
                                {geocodedFocus && (
                                    <button
                                        type="button"
                                        onClick={() => setGeocodedFocus(null)}
                                        className="text-[11px] font-bold text-gray-500 hover:text-gray-800 inline-flex items-center gap-1"
                                    >
                                        <X className="w-3 h-3" />
                                        {t('partners.map_focus_clear')}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Contextual banner when on Online tab with an explicit country/city query (e.g. "portugal") */}
                {filteredPartners.length > 0 && activeFilter === 'online' && resolvedGeo.isExplicitGeo && query.trim() && (
                    <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/80 flex items-start gap-2.5">
                        <Globe className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-xs text-orange-950 leading-relaxed">
                            {t('partners.online_zone_banner', {
                                query: query.trim(),
                                zone: resolvedGeo.label,
                                count: filteredPartners.length,
                            })}
                        </p>
                    </div>
                )}

                {filteredPartners.length > 0 ? (
                    <div className="space-y-4">
                        {filteredPartners.map(({ partner, distanceKm }) =>
                            renderPartnerCard(partner, distanceKm)
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* Clear, Compact Notice explaining absence of physical shops + immediate online delivery options */}
                        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-orange-100 shadow-xs space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-primary flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm sm:text-base font-serif font-bold text-gray-900 leading-snug">
                                        {query.trim()
                                            ? t('partners.empty_physical_for_query', { query: query.trim() })
                                            : t('partners.empty_title')}
                                    </h3>
                                    <p className="text-xs text-gray-600 leading-relaxed mt-1">
                                        {allFallbackOnlineShops.length > 0
                                            ? t('partners.empty_with_online_desc', {
                                                  query: query.trim() || resolvedGeo.label,
                                                  count: visibleFallbackOnlineShops.length,
                                                  zone: resolvedGeo.label,
                                              })
                                            : t('partners.empty_desc', { query: query || '—' })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {query.trim().length >= 2 && viewMode !== 'map' && (
                                    <button
                                        type="button"
                                        onClick={() => void handleGeocodeQueryOnMap()}
                                        disabled={isGeocoding}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-amber-300 text-xs font-bold transition-colors disabled:opacity-60"
                                    >
                                        {isGeocoding ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                            <MapIcon className="w-3.5 h-3.5" />
                                        )}
                                        {t('partners.map_locate_query', { query: query.trim() })}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSuggestCity(query);
                                        setShowSuggestModal(true);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-primary border border-orange-200/80 text-xs font-bold transition-colors"
                                >
                                    <PlusCircle className="w-3.5 h-3.5" />
                                    {t('partners.empty_cta')}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleResetAll}
                                    className="px-3.5 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold hover:bg-gray-200 transition-colors"
                                >
                                    {t('partners.reset_filters')}
                                </button>
                            </div>
                        </div>

                        {/* Curated Top 4 Online Delivery Shops (Immediately Visible!) */}
                        {visibleFallbackOnlineShops.length > 0 && (
                            <div className="space-y-3">
                                <div className="px-1 flex items-center justify-between gap-2">
                                    <div>
                                        <h3 className="text-base font-serif font-bold text-gray-900 flex items-center gap-2">
                                            <Globe className="w-4 h-4 text-primary shrink-0" />
                                            <span>
                                                {t('partners.online_fallback_zone_title', {
                                                    count: visibleFallbackOnlineShops.length,
                                                    zone: resolvedGeo.label,
                                                })}
                                            </span>
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-0.5">
                                            {t('partners.online_fallback_zone_sub', {
                                                query: query.trim() || resolvedGeo.label,
                                                zone: resolvedGeo.label,
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {visibleFallbackOnlineShops.map((shop) => renderPartnerCard(shop, null))}
                                </div>

                                {allFallbackOnlineShops.length > 4 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setExpandedFallbackKey((prev) =>
                                                prev === currentFallbackKey ? null : currentFallbackKey
                                            )
                                        }
                                        className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-200 text-xs font-bold text-gray-700 hover:text-primary transition-colors shadow-2xs"
                                    >
                                        {showAllFallbackShops
                                            ? t('partners.show_fewer_online', 'Afficher uniquement le Top 4')
                                            : t('partners.show_more_online', {
                                                  count: allFallbackOnlineShops.length - 4,
                                                  zone: resolvedGeo.label,
                                              })}
                                    </button>
                                )}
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

            {/* COMPACT WHERE-TO-BUY DRAWER (opened on demand from the discrete shopping pill) */}
            <WhereToBuyDrawer
                isOpen={showWhereToBuy}
                selectedItems={remainingShoppingItems}
                onClose={() => setShowWhereToBuy(false)}
                onToggleItem={handleToggleShoppingItem}
                onNotify={showToast}
            />
        </div>
    );
}
