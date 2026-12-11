import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
} from 'lucide-react';
import { partners, getDistanceKm } from '../data/partners';
import { trackPartnerEvent, trackPartnerImpressions } from '../lib/partnerAnalytics';
import type { Partner, PartnerType } from '../types';
import { cn } from '../lib/utils';

type FilterType = 'all' | PartnerType;

interface UserCoords {
    lat: number;
    lng: number;
}

const QUICK_CITIES = ['Paris', 'Lyon', 'Lille', 'Angers', 'Dijon', 'Bourges', 'Rennes'];

const normalizeText = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

export function PartnersPage() {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();

    const initialType = searchParams.get('type');
    const [activeFilter, setActiveFilter] = useState<FilterType>(
        initialType === 'grocery' || initialType === 'restaurant' ? initialType : 'all'
    );
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [userCoords, setUserCoords] = useState<UserCoords | null>(null);
    const [isLocating, setIsLocating] = useState(false);
    const [geoError, setGeoError] = useState<string | null>(null);

    // B2B Partner modal state
    const [showPartnerModal, setShowPartnerModal] = useState(false);
    const [leadSubmitted, setLeadSubmitted] = useState(false);
    const [leadName, setLeadName] = useState('');
    const [leadType, setLeadType] = useState<PartnerType>('grocery');
    const [leadCity, setLeadCity] = useState('');
    const [leadPhone, setLeadPhone] = useState('');
    const [leadPlan, setLeadPlan] = useState<'early' | 'annual' | 'monthly'>('early');

    useEffect(() => {
        const paramType = searchParams.get('type');
        if (paramType === 'grocery' || paramType === 'restaurant') {
            setActiveFilter(paramType);
        }
    }, [searchParams]);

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

    const handleLocateMe = () => {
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

    const filteredPartners = useMemo(() => {
        const normalizedQuery = normalizeText(query);
        const tokens = normalizedQuery
            .split(/\s+/)
            .filter((tok) => tok.length > 0 && !['africain', 'africaine', 'africains', 'african', 'afro'].includes(tok));

        const matches = partners
            .filter((partner) => {
                if (activeFilter !== 'all' && partner.type !== activeFilter) {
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
                        partner.type === 'grocery'
                            ? 'epicerie epiceries marche ingredients magasin grocery store mercearia'
                            : 'restaurant restaurants resto table gastronomie bistro',
                        ...partner.specialties,
                    ].join(' ')
                );

                // If query was only generic words like "africain", show all matching current filter
                if (tokens.length === 0) return true;

                return tokens.every((token) => searchable.includes(token));
            })
            .map((partner) => ({
                partner,
                distanceKm: userCoords
                    ? getDistanceKm(userCoords.lat, userCoords.lng, partner.lat, partner.lng)
                    : null,
            }));

        if (userCoords) {
            matches.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
        } else {
            // Put official paying partners first, then keep natural order
            matches.sort((a, b) => Number(b.partner.isOfficialPartner) - Number(a.partner.isOfficialPartner));
        }

        return matches;
    }, [activeFilter, query, userCoords]);

    // Track impressions for displayed establishments (1x per session per venue)
    useEffect(() => {
        if (filteredPartners.length > 0) {
            trackPartnerImpressions(filteredPartners.map((m) => m.partner.id));
        }
    }, [filteredPartners]);

    const counts = useMemo(() => {
        const groceries = partners.filter((p) => p.type === 'grocery').length;
        const restaurants = partners.filter((p) => p.type === 'restaurant').length;
        return { all: partners.length, grocery: groceries, restaurant: restaurants };
    }, []);

    const trackPartnerClick = (partner: Partner, action: 'directions' | 'call') => {
        trackPartnerEvent(partner.id, action);
    };

    const handleLeadSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!leadName.trim() || !leadCity.trim() || !leadPhone.trim()) return;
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
        setLeadSubmitted(true);
    };

    const resetModal = () => {
        setShowPartnerModal(false);
        setTimeout(() => {
            setLeadSubmitted(false);
            setLeadName('');
            setLeadCity('');
            setLeadPhone('');
            setLeadPlan('early');
        }, 250);
    };

    return (
        <div className="min-h-screen pb-28 bg-gray-50/50">
            {/* Sticky Header */}
            <div className="px-6 pt-6 pb-4 bg-white sticky top-0 z-40 shadow-sm border-b border-gray-100">
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                        <h1 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary shrink-0" />
                            <span className="truncate">{t('partners.title')}</span>
                        </h1>
                        <p className="text-xs text-gray-500 mt-0.5">{t('partners.subtitle')}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowPartnerModal(true)}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-900 text-amber-300 text-xs font-bold hover:bg-gray-800 transition-colors shadow-sm"
                    >
                        <Award className="w-3.5 h-3.5" />
                        <span>{t('partners.pro_btn')}</span>
                    </button>
                </div>

                {/* Search + Near Me */}
                <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center gap-2.5 bg-gray-100 px-3.5 py-2.5 rounded-2xl focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/30 transition-all">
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
                        className={cn(
                            'shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold border transition-all',
                            userCoords
                                ? 'bg-primary text-white border-primary shadow-sm'
                                : 'bg-orange-50 text-primary border-orange-200 hover:bg-orange-100'
                        )}
                    >
                        {isLocating ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Navigation className="w-4 h-4" />
                        )}
                        <span className="hidden sm:inline">
                            {isLocating ? t('partners.locating') : t('partners.near_me')}
                        </span>
                    </button>
                </div>

                {geoError && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 mt-2">
                        {geoError}
                    </p>
                )}

                {/* Quick Cities */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pt-3">
                    {userCoords && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold whitespace-nowrap">
                            <Navigation className="w-3 h-3" />
                            {t('partners.geo_active')}
                        </span>
                    )}
                    {QUICK_CITIES.map((city) => {
                        const isSelected = normalizeText(query) === normalizeText(city);
                        return (
                            <button
                                key={city}
                                type="button"
                                onClick={() => setQuery(isSelected ? '' : city)}
                                className={cn(
                                    'px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors',
                                    isSelected
                                        ? 'bg-primary text-white border-primary'
                                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-orange-50 hover:text-primary'
                                )}
                            >
                                {city}
                            </button>
                        );
                    })}
                </div>

                {/* Type Filter Tabs */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                    {(
                        [
                            { id: 'all', label: t('partners.filter_all'), count: counts.all, icon: Sparkles },
                            { id: 'grocery', label: t('partners.filter_grocery'), count: counts.grocery, icon: Store },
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
                                    'flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-bold transition-all border',
                                    active
                                        ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                )}
                            >
                                <Icon className={cn('w-3.5 h-3.5', active ? 'text-amber-400' : 'text-gray-400')} />
                                <span className="truncate">{tab.label}</span>
                                <span
                                    className={cn(
                                        'text-[10px] px-1.5 py-0.5 rounded-full',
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

            {/* Results Area */}
            <div className="px-6 pt-5 space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t(
                            filteredPartners.length === 1
                                ? 'partners.results_count_one'
                                : 'partners.results_count_other',
                            { count: filteredPartners.length }
                        )}
                    </p>
                    {(query || activeFilter !== 'all') && (
                        <button
                            type="button"
                            onClick={() => {
                                setQuery('');
                                handleFilterChange('all');
                            }}
                            className="text-xs font-bold text-primary hover:underline"
                        >
                            {t('partners.reset_filters')}
                        </button>
                    )}
                </div>

                {filteredPartners.length > 0 ? (
                    <div className="space-y-4">
                        {filteredPartners.map(({ partner, distanceKm }) => {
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
                                    <div className="relative h-40 bg-gray-900">
                                        <img
                                            src={encodeURI(partner.image)}
                                            alt={partner.name}
                                            className="w-full h-full object-cover opacity-90"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                                        {/* Top badges */}
                                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                                            {partner.isOfficialPartner ? (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-900/90 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-400/30">
                                                    <Award className="w-3 h-3" />
                                                    {partner.tonooBadge || t('partners.official_badge')}
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white/85 text-[10px] font-semibold border border-white/15">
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

                                        {/* Bottom title overlay */}
                                        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                                            <div className="min-w-0">
                                                <h2 className="text-lg font-serif font-bold text-white leading-tight truncate">
                                                    {partner.name}
                                                </h2>
                                                <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5 truncate">
                                                    <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                                                    <span className="truncate">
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
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            {partner.description}
                                        </p>

                                        {/* Specialties */}
                                        <div className="flex flex-wrap gap-1.5">
                                            {partner.specialties.map((item) => (
                                                <span
                                                    key={item}
                                                    className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/70 text-[11px] font-semibold"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Address & Hours */}
                                        <div className="pt-1 space-y-1 text-xs text-gray-500">
                                            <p className="flex items-center gap-2">
                                                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                                <span>{partner.address}</span>
                                            </p>
                                            {partner.hours && (
                                                <p className="flex items-center gap-2">
                                                    <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                                    <span>{partner.hours}</span>
                                                </p>
                                            )}
                                        </div>

                                        {/* Actions */}
                                        <div className={cn('grid gap-2 pt-2', partner.phone ? 'grid-cols-2' : 'grid-cols-1')}>
                                            <a
                                                href={mapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => trackPartnerClick(partner, 'directions')}
                                                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs font-bold transition-colors shadow-sm"
                                            >
                                                <Navigation className="w-3.5 h-3.5" />
                                                <span>{t('partners.directions')}</span>
                                                <ExternalLink className="w-3 h-3 opacity-80" />
                                            </a>
                                            {partner.phone && (
                                                <a
                                                    href={`tel:${partner.phone.replace(/\s+/g, '')}`}
                                                    onClick={() => trackPartnerClick(partner, 'call')}
                                                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-colors"
                                                >
                                                    <Phone className="w-3.5 h-3.5 text-primary" />
                                                    <span>{t('partners.call')}</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-primary flex items-center justify-center mx-auto mb-3">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="text-base font-serif font-bold text-gray-900 mb-1">
                            {t('partners.empty_title')}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto mb-4">
                            {t('partners.empty_desc', { query: query || '—' })}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setLeadCity(query);
                                    setShowPartnerModal(true);
                                }}
                                className="px-4 py-2.5 rounded-xl bg-gray-900 text-amber-300 text-xs font-bold hover:bg-gray-800 transition-colors"
                            >
                                {t('partners.empty_cta')}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery('');
                                    handleFilterChange('all');
                                }}
                                className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold hover:bg-gray-200 transition-colors"
                            >
                                {t('partners.reset_filters')}
                            </button>
                        </div>
                    </div>
                )}

                {/* B2B Partner Offer Card */}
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
                                <p className="text-[11px] text-white/60 mt-1">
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

            {/* B2B Partner Lead Modal */}
            <AnimatePresence>
                {showPartnerModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
                        onClick={resetModal}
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
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {t('partners.modal_sub')}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetModal}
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
                                    <button
                                        type="button"
                                        onClick={resetModal}
                                        className="mt-2 px-6 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold"
                                    >
                                        {t('common.close')}
                                    </button>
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
                                        <div className="grid grid-cols-2 gap-2">
                                            {(
                                                [
                                                    { id: 'grocery', label: t('partners.type_grocery'), icon: Store },
                                                    { id: 'restaurant', label: t('partners.type_restaurant'), icon: Utensils },
                                                ] as const
                                            ).map((opt) => {
                                                const Icon = opt.icon;
                                                return (
                                                    <button
                                                        key={opt.id}
                                                        type="button"
                                                        onClick={() => setLeadType(opt.id)}
                                                        className={cn(
                                                            'flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all',
                                                            leadType === opt.id
                                                                ? 'bg-orange-50 border-primary text-primary'
                                                                : 'bg-white border-gray-200 text-gray-600'
                                                        )}
                                                    >
                                                        <Icon className="w-3.5 h-3.5" />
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
                                            type="tel"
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
                                            onChange={(e) =>
                                                setLeadPlan(e.target.value as 'early' | 'annual' | 'monthly')
                                            }
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium focus:outline-none focus:border-primary"
                                        >
                                            <option value="early">{t('partners.plan_early')}</option>
                                            <option value="annual">{t('partners.plan_annual')}</option>
                                            <option value="monthly">{t('partners.plan_monthly')}</option>
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-3 rounded-2xl bg-primary hover:bg-orange-600 text-white text-sm font-bold transition-colors shadow-md"
                                    >
                                        {t('partners.submit_btn')}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
