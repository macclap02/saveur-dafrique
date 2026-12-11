import type { Partner } from '../types';

/**
 * Répertoire des partenaires Tonoo (épiceries africaines & restaurants africains).
 * Ces fiches servent de base initiale prête pour la démonstration terrain ;
 * elles pourront être remplacées ou synchronisées via Supabase/Airtable au fil des signatures.
 */
export const partners: Partner[] = [
    {
        id: 'paris-epicerie-chateau-rouge',
        name: 'Marché des Épices d’Abomey',
        type: 'grocery',
        city: 'Paris',
        country: 'France',
        neighborhood: '18e — Château Rouge',
        address: '42 Rue Dejean, 75018 Paris',
        lat: 48.8872,
        lng: 2.3496,
        phone: '+33 1 42 55 00 18',
        hours: 'Lun–Dim · 08h30 – 20h30',
        description:
            'Épicerie afro-caribéenne de référence : tubercules frais, feuilles traditionnelles, épices pilées maison et condiments rares d’Afrique de l’Ouest et Centrale.',
        specialties: ['Gombo frais', 'Akpi & Djansang', 'Feuilles de Ndolé', 'Huile de palme rouge', 'Igname & Plantain'],
        image: '/images/poudre-or-ancestrale.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Fondateur',
    },
    {
        id: 'paris-resto-table-du-mortier',
        name: 'La Table du Mortier',
        type: 'restaurant',
        city: 'Paris',
        country: 'France',
        neighborhood: '11e — Oberkampf',
        address: '84 Rue Jean-Pierre Timbaud, 75011 Paris',
        lat: 48.8675,
        lng: 2.3748,
        phone: '+33 1 43 38 00 11',
        hours: 'Mar–Dim · 12h00 – 15h00 / 19h00 – 23h00',
        description:
            'Gastronomie ouest-africaine authentique et conviviale : sauces mijotées sans cubes industriels, grillades au feu de bois et jus artisanaux.',
        specialties: ['Thiéboudienne', 'Mafé', 'Yassa Poulet', 'Alloco', 'Bissap maison'],
        image: '/images/thieboudienne.png',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'paris-resto-savane-moderne',
        name: 'Bistro Bénin & Saveurs',
        type: 'restaurant',
        city: 'Paris',
        country: 'France',
        neighborhood: '10e — Strasbourg Saint-Denis',
        address: '19 Rue du Faubourg Saint-Denis, 75010 Paris',
        lat: 48.8709,
        lng: 2.3533,
        phone: '+33 1 47 70 00 10',
        hours: 'Lun–Sam · 11h30 – 22h30',
        description:
            'Cuisine béninoise et panafricaine généreuse : amiwo, igname pilée, sauce gombo et poissons braisés dans une ambiance chaleureuse.',
        specialties: ['Amiwo', 'Sauce Gombo', 'Poisson braisé', 'Ablo', 'Gingembre frais'],
        image: '/images/amiwo djinkoume.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'lyon-epicerie-guillotiere',
        name: 'Comptoir Afro-Exotique Guillotière',
        type: 'grocery',
        city: 'Lyon',
        country: 'France',
        neighborhood: '7e — Guillotière',
        address: '28 Rue Paul Bert, 69003 Lyon',
        lat: 45.7564,
        lng: 4.8442,
        phone: '+33 4 78 60 00 69',
        hours: 'Lun–Sam · 09h00 – 20h00',
        description:
            'Tout le nécessaire pour cuisiner les recettes Tonoo à Lyon : farines de manioc et fonio, poissons fumés, épices naturelles et fruits tropicaux.',
        specialties: ['Fonio', 'Attiéké frais', 'Soumbala / Netetou', 'Manioc & Gari', 'Piment habanero'],
        image: '/images/condiment-marin-akpi.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'bruxelles-epicerie-matonge',
        name: 'Maison Matongé — Épices & Terroirs',
        type: 'grocery',
        city: 'Bruxelles',
        country: 'Belgique',
        neighborhood: 'Ixelles — Matongé',
        address: '15 Chaussée de Wavre, 1050 Ixelles',
        lat: 50.8365,
        lng: 4.3652,
        phone: '+32 2 511 00 50',
        hours: 'Lun–Dim · 09h30 – 20h30',
        description:
            'Épicerie incontournable au cœur de Matongé : feuilles de manioc (pondu), moambe, plantains mûrs, épices d’Afrique centrale et de l’Ouest.',
        specialties: ['Saka-Saka / Pondu', 'Noix de palme (Moambe)', 'Chikwangue', 'Poisson salé', 'Épices Mbongo'],
        image: '/images/saka saka pondu.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'bruxelles-resto-soleil-d-afrique',
        name: 'Le Foyer de Matongé',
        type: 'restaurant',
        city: 'Bruxelles',
        country: 'Belgique',
        neighborhood: 'Ixelles — Matongé',
        address: '71 Rue Longue Vie, 1050 Ixelles',
        lat: 50.8358,
        lng: 4.3647,
        phone: '+32 2 512 00 71',
        hours: 'Mar–Dim · 12h00 – 23h00',
        description:
            'Table conviviale célébrant la cuisine congolaise, camerounaise et ouest-africaine : poulet à la moambe, ndolé, liboké et grillades.',
        specialties: ['Poulet Moambe', 'Ndolé', 'Liboké de poisson', 'Poulet DG'],
        image: '/images/poulet-a-la-moambe.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'montreal-epicerie-jean-talon',
        name: 'Marché Afro-Créole Saint-Denis',
        type: 'grocery',
        city: 'Montréal',
        country: 'Canada',
        neighborhood: 'Villeray — Jean-Talon',
        address: '7240 Rue Saint-Denis, Montréal, QC',
        lat: 45.5396,
        lng: -73.6149,
        phone: '+1 514 270 00 40',
        hours: 'Lun–Dim · 09h00 – 20h00',
        description:
            'Produits frais d’Afrique et des Caraïbes à Montréal : épices créoles et africaines, farine de maïs, manioc, plantains et condiments naturels.',
        specialties: ['Gombo & Épinards', 'Épices Jerk & Suya', 'Fonio & Mil', 'Bananes plantains'],
        image: '/images/griot haitien.webp',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Officiel',
    },
    {
        id: 'cotonou-resto-maison-tonoo',
        name: 'La Cour des Saveurs — Cotonou',
        type: 'restaurant',
        city: 'Cotonou',
        country: 'Bénin',
        neighborhood: 'Haie Vive',
        address: 'Rue de la Haie Vive, Cotonou',
        lat: 6.3578,
        lng: 2.3912,
        phone: '+229 21 30 00 15',
        hours: 'Lun–Dim · 11h30 – 23h00',
        description:
            'Cuisine béninoise de terroir revisitée avec soin : igname pilée au mortier, sauce arachide, dakouin, atassi et akpan glacé.',
        specialties: ['Igname pilée', 'Amiwo au poulet', 'Sauce Crincrin', 'Akpan glacé'],
        image: '/images/akpan glacé.jpg',
        isOfficialPartner: true,
        tonooBadge: 'Partenaire Fondateur',
    },
];

/**
 * Calcule la distance en km entre deux points GPS (formule de Haversine).
 */
export function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
