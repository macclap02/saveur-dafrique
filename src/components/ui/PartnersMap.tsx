import { useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useTranslation } from 'react-i18next';
import type { Partner } from '../../types';
import type { GeocodedPlace } from '../../lib/partnersService';
import { trackPartnerEvent } from '../../lib/partnerAnalytics';

interface PartnersMapItem {
    partner: Partner;
    distanceKm: number | null;
}

interface PartnersMapProps {
    items: PartnersMapItem[];
    userCoords: { lat: number; lng: number } | null;
    userPlaceLabel?: string | null;
    focusPlace: GeocodedPlace | null;
    className?: string;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function createPinIcon(kind: 'grocery' | 'restaurant' | 'user' | 'focus', isOfficial = false): L.DivIcon {
    if (kind === 'user') {
        return L.divIcon({
            className: 'tonoo-map-pin-user',
            iconSize: [22, 22],
            iconAnchor: [11, 11],
            html: `<div style="position:relative;width:22px;height:22px;display:flex;align-items:center;justify-content:center;">
                <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(37,99,235,0.28);animation:ping 1.8s cubic-bezier(0,0,0.2,1) infinite;"></span>
                <span style="position:relative;width:14px;height:14px;border-radius:9999px;background:#2563eb;border:2.5px solid #ffffff;box-shadow:0 2px 6px rgba(37,99,235,0.5);"></span>
            </div>`,
        });
    }

    if (kind === 'focus') {
        return L.divIcon({
            className: 'tonoo-map-pin-focus',
            iconSize: [30, 30],
            iconAnchor: [15, 28],
            popupAnchor: [0, -26],
            html: `<div style="width:30px;height:30px;border-radius:9999px 9999px 9999px 4px;transform:rotate(-45deg);background:#d97706;border:2.5px solid #ffffff;box-shadow:0 4px 10px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;">
                <div style="transform:rotate(45deg);width:8px;height:8px;border-radius:9999px;background:#ffffff;"></div>
            </div>`,
        });
    }

    const bg = kind === 'grocery' ? '#059669' : '#ea580c';
    const ring = isOfficial ? '#fbbf24' : '#ffffff';
    const svgIcon =
        kind === 'grocery'
            ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20"/></svg>`
            : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;

    return L.divIcon({
        className: 'tonoo-map-pin-partner',
        iconSize: [34, 34],
        iconAnchor: [17, 32],
        popupAnchor: [0, -30],
        html: `<div style="width:34px;height:34px;border-radius:9999px;background:${bg};border:2.5px solid ${ring};box-shadow:0 4px 12px rgba(15,23,42,0.28);display:flex;align-items:center;justify-content:center;position:relative;">
            ${svgIcon}
        </div>`,
    });
}

export function PartnersMap({
    items,
    userCoords,
    userPlaceLabel,
    focusPlace,
    className = '',
}: PartnersMapProps) {
    const { t } = useTranslation();
    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const markersLayerRef = useRef<L.LayerGroup | null>(null);

    const physicalItems = useMemo(
        () =>
            items.filter(
                (entry) =>
                    entry.partner.type !== 'online' &&
                    Number.isFinite(entry.partner.lat) &&
                    Number.isFinite(entry.partner.lng) &&
                    (entry.partner.lat !== 0 || entry.partner.lng !== 0)
            ),
        [items]
    );

    // Initialize Leaflet map once
    useEffect(() => {
        const container = mapContainerRef.current;
        if (!container || mapInstanceRef.current) return;

        const map = L.map(container, {
            center: [46.65, 2.35],
            zoom: 5,
            zoomControl: true,
            scrollWheelZoom: false,
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19,
        }).addTo(map);

        markersLayerRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;

        // Ensure proper layout sizing after mount/animation
        const timer = window.setTimeout(() => {
            map.invalidateSize();
        }, 180);

        return () => {
            window.clearTimeout(timer);
            map.remove();
            mapInstanceRef.current = null;
            markersLayerRef.current = null;
        };
    }, []);

    // Render markers and fit bounds whenever data, GPS, or geocoded search changes
    useEffect(() => {
        const map = mapInstanceRef.current;
        const layer = markersLayerRef.current;
        if (!map || !layer) return;

        layer.clearLayers();

        const boundsPoints: L.LatLngExpression[] = [];

        // Physical partner pins
        for (const { partner, distanceKm } of physicalItems) {
            const latLng: L.LatLngExpression = [partner.lat, partner.lng];
            boundsPoints.push(latLng);

            const isGrocery = partner.type === 'grocery';
            const typeLabel = isGrocery ? t('partners.type_grocery') : t('partners.type_restaurant');
            const badgeBg = isGrocery ? '#ecfdf5' : '#fff7ed';
            const badgeColor = isGrocery ? '#047857' : '#c2410c';
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${partner.name}, ${partner.address}`
            )}`;
            const distanceText =
                distanceKm !== null
                    ? `<span style="display:inline-block;padding:2px 7px;border-radius:999px;background:#f1f5f9;color:#0f172a;font-size:11px;font-weight:700;">${escapeHtml(
                          t('partners.distance_km', {
                              km: distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm),
                          })
                      )}</span>`
                    : '';

            const officialBadge = partner.isOfficialPartner
                ? `<span style="display:inline-block;padding:2px 7px;border-radius:999px;background:#111827;color:#fcd34d;font-size:10px;font-weight:700;">★ ${escapeHtml(
                      partner.tonooBadge || t('partners.official_badge')
                  )}</span>`
                : '';

            const phoneBtn = partner.phone
                ? `<a href="tel:${escapeHtml(partner.phone.replace(/\s+/g, ''))}" style="display:inline-flex;align-items:center;justify-content:center;padding:6px 10px;border-radius:10px;background:#f3f4f6;color:#1f2937;font-size:11px;font-weight:700;text-decoration:none;">${escapeHtml(
                      t('partners.call')
                  )}</a>`
                : '';

            const popupHtml = `
                <div style="min-width:210px;max-width:255px;font-family:system-ui,-apple-system,sans-serif;line-height:1.4;">
                    <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
                        <span style="display:inline-block;padding:2px 7px;border-radius:999px;background:${badgeBg};color:${badgeColor};font-size:10px;font-weight:700;">${escapeHtml(
                            typeLabel
                        )}</span>
                        ${distanceText}
                        ${officialBadge}
                    </div>
                    <div style="font-size:14px;font-weight:800;color:#111827;margin-bottom:2px;">${escapeHtml(
                        partner.name
                    )}</div>
                    <div style="font-size:11px;color:#6b7280;margin-bottom:6px;">${escapeHtml(
                        `${partner.city}, ${partner.country}${partner.neighborhood ? ` · ${partner.neighborhood}` : ''}`
                    )}</div>
                    <div style="font-size:11px;color:#374151;margin-bottom:8px;">${escapeHtml(partner.address)}</div>
                    <div style="display:flex;gap:6px;align-items:center;">
                        <a href="${escapeHtml(
                            mapsUrl
                        )}" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;padding:6px 10px;border-radius:10px;background:#ea580c;color:#ffffff;font-size:11px;font-weight:700;text-decoration:none;">
                            ${escapeHtml(t('partners.directions'))} ↗
                        </a>
                        ${phoneBtn}
                    </div>
                </div>
            `;

            const marker = L.marker(latLng, {
                icon: createPinIcon(isGrocery ? 'grocery' : 'restaurant', partner.isOfficialPartner),
            });
            marker.bindPopup(popupHtml, { maxWidth: 270 });
            marker.on('popupopen', () => {
                trackPartnerEvent(partner.id, 'view');
            });
            marker.addTo(layer);
        }

        // User GPS pin
        if (userCoords) {
            const userLatLng: L.LatLngExpression = [userCoords.lat, userCoords.lng];
            const userMarker = L.marker(userLatLng, {
                icon: createPinIcon('user'),
                zIndexOffset: 900,
            });
            userMarker.bindPopup(
                `<div style="font-family:system-ui,sans-serif;font-size:12px;font-weight:700;color:#1e3a8a;">📍 ${escapeHtml(
                    userPlaceLabel || t('partners.map_legend_you')
                )}</div>`
            );
            userMarker.addTo(layer);
        }

        // Geocoded search target pin (e.g. "Portugal", "Lisbonne", "Bordeaux")
        if (focusPlace) {
            const focusLatLng: L.LatLngExpression = [focusPlace.lat, focusPlace.lng];
            const focusMarker = L.marker(focusLatLng, {
                icon: createPinIcon('focus'),
                zIndexOffset: 800,
            });
            focusMarker.bindPopup(
                `<div style="font-family:system-ui,sans-serif;font-size:12px;font-weight:700;color:#92400e;">🔎 ${escapeHtml(
                    focusPlace.displayName
                )}</div>`
            );
            focusMarker.addTo(layer);
        }

        // Smart camera framing
        if (focusPlace && physicalItems.length === 0) {
            if (focusPlace.boundingBox) {
                const [south, north, west, east] = focusPlace.boundingBox;
                map.fitBounds(
                    [
                        [south, west],
                        [north, east],
                    ],
                    { padding: [32, 32], maxZoom: 12, animate: true }
                );
            } else {
                map.setView([focusPlace.lat, focusPlace.lng], 7, { animate: true });
            }
        } else if (userCoords && physicalItems.length > 0) {
            // Frame user position + closest physical partners (up to 6) for clear local zoom
            const nearbySlice = physicalItems.slice(0, 6).map((m) => [m.partner.lat, m.partner.lng] as L.LatLngExpression);
            const focusBounds = L.latLngBounds([[userCoords.lat, userCoords.lng], ...nearbySlice]);
            map.fitBounds(focusBounds, { padding: [42, 42], maxZoom: 14, animate: true });
        } else if (userCoords && physicalItems.length === 0) {
            map.setView([userCoords.lat, userCoords.lng], 11, { animate: true });
        } else if (boundsPoints.length === 1) {
            map.setView(boundsPoints[0], 14, { animate: true });
        } else if (boundsPoints.length > 1) {
            const bounds = L.latLngBounds(boundsPoints);
            if (focusPlace) {
                bounds.extend([focusPlace.lat, focusPlace.lng]);
            }
            map.fitBounds(bounds, { padding: [36, 36], maxZoom: 13, animate: true });
        } else {
            map.setView([46.65, 2.35], 5, { animate: true });
        }
    }, [physicalItems, userCoords, userPlaceLabel, focusPlace, t]);

    return (
        <div
            className={`relative z-0 isolate rounded-3xl overflow-hidden border border-gray-200 shadow-sm bg-gray-100 ${className}`}
        >
            <div ref={mapContainerRef} className="w-full h-[340px] sm:h-[400px]" />

            {/* Top-right pin summary overlay */}
            <div className="pointer-events-none absolute top-3 right-3 z-[450]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-gray-800 shadow-md border border-gray-200/80">
                    {physicalItems.length > 0
                        ? t(
                              physicalItems.length === 1
                                  ? 'partners.results_count_one'
                                  : 'partners.results_count_other',
                              { count: physicalItems.length }
                          )
                        : t('partners.map_no_physical_pins')}
                </span>
            </div>

            {/* Bottom-left compact map legend */}
            <div className="pointer-events-none absolute bottom-3 left-3 z-[450] flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-md text-[10px] font-bold text-gray-700">
                <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                    {t('partners.map_legend_grocery')}
                </span>
                <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-600 inline-block" />
                    {t('partners.map_legend_restaurant')}
                </span>
                {userCoords && (
                    <span className="inline-flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                        {t('partners.map_legend_you')}
                    </span>
                )}
            </div>
        </div>
    );
}
