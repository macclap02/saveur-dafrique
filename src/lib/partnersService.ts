import { supabase } from './supabaseClient';
import { partners as localPartners } from '../data/partners';
import type { Partner, PartnerType, CulinaryUniverse } from '../types';

export interface GeocodedPlace {
    lat: number;
    lng: number;
    displayName: string;
    boundingBox?: [number, number, number, number]; // [south, north, west, east]
}

interface PartnerDbRow {
    id: string;
    name: string;
    type: PartnerType;
    city: string;
    country: string;
    neighborhood: string;
    address: string;
    lat: number;
    lng: number;
    phone: string | null;
    hours: string | null;
    description: string;
    specialties: string[] | null;
    image: string;
    is_official_partner: boolean;
    tonoo_badge: string | null;
    website: string | null;
    delivery_zones: string[] | null;
    delivery_modes: string[] | null;
    has_fresh_delivery: boolean;
    culinary_universe: CulinaryUniverse[] | null;
    promo_code: string | null;
    promo_label: string | null;
    distance_km?: number;
}

function mapRowToPartner(row: PartnerDbRow): Partner {
    return {
        id: row.id,
        name: row.name,
        type: row.type,
        city: row.city,
        country: row.country,
        neighborhood: row.neighborhood || '',
        address: row.address,
        lat: Number(row.lat),
        lng: Number(row.lng),
        phone: row.phone || undefined,
        hours: row.hours || undefined,
        description: row.description,
        specialties: Array.isArray(row.specialties) ? row.specialties : [],
        image: row.image || '',
        isOfficialPartner: Boolean(row.is_official_partner),
        tonooBadge: row.tonoo_badge || undefined,
        website: row.website || undefined,
        deliveryZones: Array.isArray(row.delivery_zones) && row.delivery_zones.length > 0 ? row.delivery_zones : undefined,
        deliveryModes: Array.isArray(row.delivery_modes) && row.delivery_modes.length > 0 ? row.delivery_modes : undefined,
        hasFreshDelivery: Boolean(row.has_fresh_delivery),
        culinaryUniverse:
            Array.isArray(row.culinary_universe) && row.culinary_universe.length > 0
                ? row.culinary_universe
                : undefined,
        promoCode: row.promo_code || undefined,
        promoLabel: row.promo_label || undefined,
    };
}

/**
 * Fetches live published partners from Supabase (`public.partners`),
 * gracefully falling back to the bundled offline directory if offline.
 */
export async function fetchPartnersDirectory(): Promise<{ partners: Partner[]; source: 'supabase' | 'local' }> {
    if (!supabase) {
        return { partners: localPartners, source: 'local' };
    }
    try {
        const { data, error } = await supabase
            .from('partners')
            .select(
                'id, name, type, city, country, neighborhood, address, lat, lng, phone, hours, description, specialties, image, is_official_partner, tonoo_badge, website, delivery_zones, delivery_modes, has_fresh_delivery, culinary_universe, promo_code, promo_label'
            )
            .eq('is_published', true);

        if (error || !data || data.length === 0) {
            return { partners: localPartners, source: 'local' };
        }
        return {
            partners: (data as PartnerDbRow[]).map(mapRowToPartner),
            source: 'supabase',
        };
    } catch {
        return { partners: localPartners, source: 'local' };
    }
}

/**
 * Runs a real PostGIS geospatial query (`public.nearby_partners`) to compute exact
 * geodesic distances (ST_Distance + ST_DWithin + GIST spatial index) around any lat/lng.
 */
export async function fetchNearbyDistancesPostGIS(
    lat: number,
    lng: number,
    radiusKm = 2500,
    filterType: 'all' | PartnerType = 'all'
): Promise<Record<string, number> | null> {
    if (!supabase) return null;
    try {
        const { data, error } = await supabase.rpc('nearby_partners', {
            user_lat: lat,
            user_lng: lng,
            radius_km: radiusKm,
            filter_type: filterType === 'all' ? null : filterType,
        });
        if (error || !Array.isArray(data)) return null;
        const distanceMap: Record<string, number> = {};
        for (const row of data as PartnerDbRow[]) {
            if (typeof row.distance_km === 'number') {
                distanceMap[row.id] = row.distance_km;
            }
        }
        return distanceMap;
    } catch {
        return null;
    }
}

/**
 * Saves a community address suggestion, Partner Pro lead, or contact inquiry into
 * Supabase (`public.partner_submissions`) so every lead is persisted in Postgres.
 */
export async function saveSubmissionToSupabase(payload: {
    submissionKind: 'community_suggestion' | 'partner_pro' | 'contact';
    businessName?: string;
    partnerType?: PartnerType;
    cityOrZone?: string;
    addressOrWebsite?: string;
    contactInfo?: string;
    plan?: string;
    message?: string;
}): Promise<boolean> {
    if (!supabase) return false;
    try {
        const { data: sessionData } = await supabase.auth.getSession();
        const userId = sessionData.session?.user?.id ?? null;

        const { error } = await supabase.from('partner_submissions').insert({
            submission_kind: payload.submissionKind,
            user_id: userId,
            business_name: payload.businessName || null,
            partner_type: payload.partnerType || null,
            city_or_zone: payload.cityOrZone || null,
            address_or_website: payload.addressOrWebsite || null,
            contact_info: payload.contactInfo || null,
            plan: payload.plan || null,
            message: payload.message || null,
            status: 'pending',
        });
        return !error;
    } catch {
        return false;
    }
}

const geocodeCache = new Map<string, GeocodedPlace | null>();

/**
 * Geocodes a city, address, or country string using OpenStreetMap Nominatim (free, zero API key).
 */
export async function geocodePlaceQuery(query: string): Promise<GeocodedPlace | null> {
    const clean = query.trim();
    if (clean.length < 2) return null;
    const key = clean.toLowerCase();
    if (geocodeCache.has(key)) return geocodeCache.get(key) ?? null;

    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(clean)}`;
        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
            },
        });
        if (!response.ok) return null;
        const results = (await response.json()) as {
            lat?: string;
            lon?: string;
            display_name?: string;
            boundingbox?: [string, string, string, string];
        }[];
        const first = results?.[0];
        if (!first?.lat || !first?.lon) {
            geocodeCache.set(key, null);
            return null;
        }
        let boundingBox: [number, number, number, number] | undefined;
        if (Array.isArray(first.boundingbox) && first.boundingbox.length === 4) {
            const parsedBox = first.boundingbox.map((v) => Number.parseFloat(v));
            if (parsedBox.every((n) => !Number.isNaN(n))) {
                boundingBox = parsedBox as [number, number, number, number];
            }
        }
        const parsed: GeocodedPlace = {
            lat: Number.parseFloat(first.lat),
            lng: Number.parseFloat(first.lon),
            displayName: first.display_name || clean,
            boundingBox,
        };
        if (Number.isNaN(parsed.lat) || Number.isNaN(parsed.lng)) return null;
        geocodeCache.set(key, parsed);
        return parsed;
    } catch {
        return null;
    }
}

/**
 * Reverse-geocodes GPS coordinates into a human-readable city/country name.
 */
export async function reverseGeocodeCoords(lat: number, lng: number): Promise<string | null> {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&lat=${lat}&lon=${lng}`;
        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!response.ok) return null;
        const data = (await response.json()) as {
            address?: { city?: string; town?: string; village?: string; country?: string };
        };
        const locality = data?.address?.city || data?.address?.town || data?.address?.village;
        const country = data?.address?.country;
        if (locality && country) return `${locality}, ${country}`;
        return locality || country || null;
    } catch {
        return null;
    }
}
