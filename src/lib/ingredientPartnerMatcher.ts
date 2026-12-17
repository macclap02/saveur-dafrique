import type { Partner, CulinaryUniverse } from '../types';
import type { ShoppingItem } from './shoppingList';
import type { IngredientInfo } from '../data/ingredients';
import { buildTrackedPartnerUrl } from './partnerAnalytics';
import { getDistanceKm } from '../data/partners';

export interface CanonicalIngredient {
    id: string;
    label: { fr: string; en: string; pt: string };
    searchKeyword: string;
    aliases: string[];
    matchPatterns: string[];
    universes: CulinaryUniverse[];
    requiresFresh?: boolean;
    /** True when this ingredient differentiates specialty shops from standard Afro-Caribbean basics */
    isRare?: boolean;
    shortDesc: { fr: string; en: string; pt: string };
    substituteHint?: { fr: string; en: string; pt: string };
}

export type MatchTier = 'full' | 'partial' | 'basic';

export interface RankedPartnerMatch {
    partner: Partner;
    coverage: PartnerCoverage;
    tier: MatchTier;
    /** Up to 3 differentiating rare ingredient labels (never a wall of 80 chips) */
    highlights: string[];
    /** Deduplicated short labels of missing unique specialized ingredients */
    missingLabels: string[];
    uniqueMatchedCount: number;
    uniqueTotalCount: number;
    hasFreshBonus: boolean;
    distanceKm: number | null;
    score: number;
}

export interface ShoppingSelectionMatchResult {
    localGroceries: RankedPartnerMatch[];
    onlineShops: RankedPartnerMatch[];
    uniqueSpecializedCount: number;
    supermarketBasicsCount: number;
    needsFresh: boolean;
    activeZone: string;
}

export interface AnalyzedShoppingItem {
    item: ShoppingItem;
    isSpecialized: boolean;
    canonical: CanonicalIngredient | null;
    searchKeyword: string;
    aliases: string[];
}

export interface PartnerCoverage {
    partner: Partner;
    matchedItems: AnalyzedShoppingItem[];
    missingItems: AnalyzedShoppingItem[];
    matchedCount: number;
    totalSpecialized: number;
    coverageRatio: number; // 0..1
}

export interface TwoStoreCombo {
    primary: PartnerCoverage;
    secondary: PartnerCoverage;
    secondaryExclusiveItems: AnalyzedShoppingItem[];
    combinedCount: number;
    totalSpecialized: number;
}

export interface IngredientQuickPeekInfo {
    name: string;
    isSpecialized: boolean;
    canonical: CanonicalIngredient | null;
    glossary: IngredientInfo | null;
    aliases: string[];
    description: string;
    substituteHint?: string;
    whereToFind: 'partner' | 'supermarket';
}

export function normalizeIngredientText(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’']/g, ' ')
        .trim();
}

export const CANONICAL_INGREDIENTS: CanonicalIngredient[] = [
    {
        id: 'feuilles-manioc',
        label: { fr: 'Feuilles de manioc', en: 'Cassava leaves', pt: 'Folhas de mandioca' },
        searchKeyword: 'feuilles de manioc',
        aliases: ['Pondu', 'Saka-Saka', 'Ravitoto', 'Matembele', 'Kpwem', 'Cassava leaves'],
        matchPatterns: ['feuilles de manioc', 'feuille de manioc', 'saka-saka', 'saka saka', 'pondu', 'ravitoto', 'cassava leaves', 'folhas de mandioca'],
        universes: ['afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Jeunes feuilles de manioc pilées (souvent vendues surgelées en bloc). Base du Saka-Saka, Pondu et Ravitoto.',
            en: 'Pounded young cassava leaves (usually sold frozen in blocks). Base of Saka-Saka, Pondu, and Ravitoto.',
            pt: 'Folhas jovens de mandioca piladas (vendidas congeladas). Base do Saka-Saka, Pondu e Ravitoto.',
        },
        substituteHint: {
            fr: 'En dépannage : épinards hachés + feuilles de chou vert (goût plus doux).',
            en: 'In a pinch: chopped spinach + collard greens (milder taste).',
            pt: 'Alternativa: espinafre picado + couve (sabor mais suave).',
        },
    },
    {
        id: 'ndole',
        label: { fr: 'Feuilles de Ndolé', en: 'Bitter leaf (Ndolé)', pt: 'Folhas de Ndolé' },
        searchKeyword: 'ndole',
        aliases: ['Vernonia', 'Bitter leaf', 'Onugbu', 'Feuilles amères'],
        matchPatterns: ['ndole', 'vernonia', 'bitter leaf', 'bitterleaf', 'onugbu', 'feuilles ameres'],
        universes: ['afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Feuilles amères camerounaises vendues fraîches, surgelées ou séchées, lavées plusieurs fois pour adoucir l’amertume.',
            en: 'Cameroonian bitter leaves sold fresh, frozen, or dried, washed thoroughly before simmering.',
            pt: 'Folhas amargas camaronesas vendidas frescas, congeladas ou secas.',
        },
        substituteHint: {
            fr: 'Épinards frais + une pointe de feuilles de pissenlit ou chou kale.',
            en: 'Fresh spinach mixed with a touch of dandelion greens or kale.',
            pt: 'Espinafre fresco com um pouco de couve ou chicória.',
        },
    },
    {
        id: 'huile-palme',
        label: { fr: 'Huile de palme rouge', en: 'Red palm oil', pt: 'Azeite de dendê' },
        searchKeyword: 'huile de palme',
        aliases: ['Huile rouge', 'Zomi (Bénin)', 'Azeite de Dendê (Brésil)', 'Red palm oil'],
        matchPatterns: ['huile de palme', 'huile rouge', 'zomi', 'dende', 'red palm oil', 'palm oil', 'azeite de dende'],
        universes: ['afrique', 'bresil-latino'],
        shortDesc: {
            fr: 'Huile vierge non raffinée rouge-orangé, riche en arôme boisé et caroténoïdes. Incontournable des sauces d’Afrique et de Bahia.',
            en: 'Unrefined vibrant red palm oil with a distinct earthy flavor, key to West/Central African & Bahian dishes.',
            pt: 'Óleo vermelho não refinado de sabor marcante, essencial na culinária africana e baiana.',
        },
        substituteHint: {
            fr: 'Huile neutre infusée au paprika doux ou graines de rocou (achiote) pour la couleur.',
            en: 'Neutral oil infused with sweet paprika or annatto (achiote) seeds for color.',
            pt: 'Óleo neutro aromatizado com colorau/urucum para a cor.',
        },
    },
    {
        id: 'noix-palme-moambe',
        label: { fr: 'Concentré de noix de palme (Moambe)', en: 'Palm nut cream (Moambe)', pt: 'Creme de dendê (Moambe)' },
        searchKeyword: 'sauce graine moambe',
        aliases: ['Sauce graine', 'Nyembwe', 'Palm nut cream', 'Banga', 'Trofai'],
        matchPatterns: ['noix de palme', 'sauce graine', 'moambe', 'nyembwe', 'palm nut', 'palm cream', 'banga', 'creme de palme'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Pulpe concentrée de noix de palme en boîte, base veloutée du Poulet Moambe, Nyembwé et Sauce Graine.',
            en: 'Canned palm nut concentrate used to build velvety Moambe, Nyembwe, and Banga stews.',
            pt: 'Polpa concentrada de dendê em lata, base cremosa do Moambe e molhos tradicionais.',
        },
    },
    {
        id: 'gombo',
        label: { fr: 'Gombo (Okra)', en: 'Okra (Gombo)', pt: 'Quiabo' },
        searchKeyword: 'gombo',
        aliases: ['Okra', 'Quiabo', 'Lady fingers', 'Bamia', 'Fétri'],
        matchPatterns: ['gombo', 'okra', 'okro', 'quiabo', 'fetri', 'bamia'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Légume vert tendre (frais, surgelé ou en poudre séchée) qui lie naturellement les sauces et ragoûts.',
            en: 'Tender green pod (fresh, frozen, or dried powder) prized for naturally thickening stews and gumbos.',
            pt: 'Legume verde macio (fresco ou congelado) essencial em ensopados, frango com quiabo e molhos africanos.',
        },
    },
    {
        id: 'attieke',
        label: { fr: 'Attiéké', en: 'Attiéké', pt: 'Attiéké' },
        searchKeyword: 'attieke',
        aliases: ['Couscous de manioc', 'Atcheke', 'Semoule de manioc fermentée'],
        matchPatterns: ['attieke', 'atcheke', 'couscous de manioc'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Semoule de manioc fermentée et cuite à la vapeur, légère et légèrement acidulée (spécialité ivoirienne).',
            en: 'Light, tangy steamed fermented cassava couscous from Côte d’Ivoire.',
            pt: 'Cuscuz leve de mandioca fermentada típico da Costa do Marfim.',
        },
    },
    {
        id: 'gari',
        label: { fr: 'Gari (Farine de manioc)', en: 'Garri (Cassava grits)', pt: 'Gari (Farinha de mandioca)' },
        searchKeyword: 'gari',
        aliases: ['Garri', 'Farine de manioc grillée', 'Eba', 'Farinha'],
        matchPatterns: ['gari', 'garri', 'eba'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Semoule fine de manioc fermenté et torréfié, utilisée pour l’Eba, le Pinon, ou en accompagnement croquant.',
            en: 'Roasted fermented cassava granules used for Eba, Pinon, or crunchy toppings.',
            pt: 'Granulado torrado de mandioca fermentada, primo africano da farinha de mandioca brasileira.',
        },
    },
    {
        id: 'manioc',
        label: { fr: 'Manioc (Yuca)', en: 'Cassava (Yuca)', pt: 'Mandioca (Aipim)' },
        searchKeyword: 'manioc',
        aliases: ['Yuca', 'Mandioca', 'Aipim', 'Macaxeira', 'Cassava'],
        matchPatterns: ['manioc', 'yuca', 'mandioca', 'aipim', 'cassava', 'kat kat'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Tubercule nourrissant vendu frais, pelé surgelé ou en farine. À toujours cuire complètement avant consommation.',
            en: 'Starchy tropical root sold fresh, peeled frozen, or as flour. Always cook thoroughly before eating.',
            pt: 'Raiz nutritiva vendida fresca, congelada ou em farinha.',
        },
    },
    {
        id: 'igname',
        label: { fr: 'Igname', en: 'Yam', pt: 'Inhame' },
        searchKeyword: 'igname',
        aliases: ['Pona Yam', 'Inhame', 'Ñame', 'Foutou igname'],
        matchPatterns: ['igname', 'yam', 'inhame', 'name'],
        universes: ['afrique', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Gros tubercule africain à chair dense et légèrement sucrée, idéal bouilli, frit ou pilé en foutou.',
            en: 'Dense, hearty West African tuber ideal boiled, fried, or pounded into fufu.',
            pt: 'Tubérculo de polpa firme ideal cozido, frito ou pilado.',
        },
    },
    {
        id: 'plantain',
        label: { fr: 'Banane plantain', en: 'Plantain', pt: 'Banana-da-terra' },
        searchKeyword: 'banane plantain',
        aliases: ['Alloco', 'Plátano macho', 'Banana-da-terra', 'Makemba', 'Dodo'],
        matchPatterns: ['plantain', 'platano', 'banana-da-terra', 'banana da terra', 'alloco'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Banane à cuire : verte pour les patacones/chips salés, jaune tachetée de noir pour l’Alloco fondant.',
            en: 'Cooking banana: green for crispy savory patacones, ripe yellow-black for sweet fried alloco.',
            pt: 'Banana de cozinhar: verde para patacones salgados, bem madura para fritar.',
        },
    },
    {
        id: 'pate-arachide',
        label: { fr: 'Pâte d’arachide nature', en: 'Unsweetened peanut paste', pt: 'Pasta de amendoim pura' },
        searchKeyword: 'pate arachide',
        aliases: ['Tigadèguèna', 'Beurre de cacahuète 100% nature', 'Groundnut paste', 'Dakéré'],
        matchPatterns: ['pate d arachide', 'pate arachide', 'beurre de cacahuete', 'peanut butter', 'groundnut paste', 'pasta de amendoim', 'arachide moulue', 'poudre d arachide'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Arachides grillées broyées 100 % nature (sans sucre ajouté). Base onctueuse du Mafé et du Domoda.',
            en: '100% pure unsweetened roasted peanut paste, foundation of Mafé and peanut stews.',
            pt: 'Pasta de amendoim 100% pura sem açúcar, base cremosa do Mafé.',
        },
    },
    {
        id: 'soumbala',
        label: { fr: 'Soumbala / Iru / Afintin', en: 'Locust beans (Soumbala / Iru)', pt: 'Soumbala / Iru' },
        searchKeyword: 'soumbala',
        aliases: ['Nététou (Sénégal)', 'Afintin / Afiti (Bénin)', 'Iru (Nigeria)', 'Dawadawa', 'Locust beans'],
        matchPatterns: ['soumbala', 'sumbala', 'netetou', 'afintin', 'afiti', 'iru', 'dawadawa', 'locust bean', 'nere'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Graines de néré fermentées : bombe d’umami 100 % naturelle qui remplace avantageusement les cubes industriels.',
            en: 'Fermented African locust beans — a natural umami powerhouse replacing artificial bouillon cubes.',
            pt: 'Sementes fermentadas de alfarroba africana: umami 100% natural para substituir caldos industriais.',
        },
        substituteHint: {
            fr: 'Miso brun ou sauce soja fermentée + une pointe d’ail rôti.',
            en: 'Dark miso paste or fermented soy sauce with roasted garlic.',
            pt: 'Missô escuro ou molho shoyu fermentado com alho assado.',
        },
    },
    {
        id: 'djansang',
        label: { fr: 'Djansang / Akpi', en: 'Djansang / Akpi seeds', pt: 'Sementes de Djansang / Akpi' },
        searchKeyword: 'djansang akpi',
        aliases: ['Akpi (Côte d’Ivoire)', 'Njangsa (Cameroun)', 'Ezesa'],
        matchPatterns: ['djansang', 'njangsa', 'akpi', 'djansan'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Graines forestières oléagineuses torréfiées et écrasées qui parfument et lient les poissons braisés et sauces d’Afrique Centrale.',
            en: 'Wild rainforest kernels toasted and ground to thicken and perfume Central/West African fish and stews.',
            pt: 'Sementes aromáticas da floresta tropical, torradas e moídas para engrossar e perfumar molhos.',
        },
        substituteHint: {
            fr: 'Noix de macadamia ou pignons de pin légèrement torréfiés + une pincée de poivre blanc.',
            en: 'Lightly toasted macadamia nuts or pine nuts + a pinch of white pepper.',
            pt: 'Castanha de macadâmia ou pinhão torrado com pimenta branca.',
        },
    },
    {
        id: 'mbongo',
        label: { fr: 'Épices Mbongo / Pébé / Rondelle', en: 'Mbongo / Calabash nutmeg spices', pt: 'Especiarias Mbongo / Pébé' },
        searchKeyword: 'mbongo',
        aliases: ['Hiomi', 'Rondelle (ail forestier)', 'Pébé', '4 côtés (Essese)'],
        matchPatterns: ['mbongo', 'pebe', 'rondelle', '4 cotes', 'quatre cotes', 'essese', 'hiomi'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Épices de forêt d’Afrique centrale (écorces et graines torréfiées) donnant la teinte noire fumée du Mbongo Tchobi.',
            en: 'Central African forest bark and charred spice blend behind iconic smoky black Mbongo Tchobi.',
            pt: 'Especiarias florestais da África Central usadas no Mbongo Tchobi.',
        },
    },
    {
        id: 'egusi',
        label: { fr: 'Graines d’Egusi (Pistache africaine)', en: 'Egusi (Melon seeds)', pt: 'Sementes de Egusi' },
        searchKeyword: 'egusi',
        aliases: ['Pistache africaine', 'Agushi', 'Graines de courge moulues', 'Melon seeds'],
        matchPatterns: ['egusi', 'egushi', 'agushi', 'pistache africaine', 'melon seeds', 'graines de courge'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Graines de courge/melon oléagineuses moulues qui forment de petits nuages moelleux dans les sauces ouest-africaines.',
            en: 'Ground protein-rich melon seeds that thicken into savory curds in West African soups.',
            pt: 'Sementes moídas de melão africano usadas para dar corpo e cremosidade aos ensopados.',
        },
        substituteHint: {
            fr: 'Graines de courge vertes (pépin de citrouille) finement mixées.',
            en: 'Finely ground raw pumpkin seeds (pepitas).',
            pt: 'Sementes de abóbora cruas bem trituradas.',
        },
    },
    {
        id: 'poisson-fume',
        label: { fr: 'Poisson fumé / séché', en: 'Smoked / dried fish', pt: 'Peixe defumado / seco' },
        searchKeyword: 'poisson fume',
        aliases: ['Maquereau fumé', 'Machoiron fumé', 'Stockfish', 'Lanhouin', 'Kétiakh'],
        matchPatterns: ['poisson fume', 'poisson seche', 'machoiron', 'stockfish', 'lanhouin', 'ketiakh', 'smoked fish', 'peixe defumado'],
        universes: ['afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Poisson fumé au bois ou séché : apporte une profondeur fumée irremplaçable aux sauces et légumes mijotés.',
            en: 'Wood-smoked or sun-dried fish delivering rich smoky umami to traditional stews.',
            pt: 'Peixe defumado ou seco que confere sabor profundo aos pratos tradicionais.',
        },
        substituteHint: {
            fr: 'Filets de maquereau fumé ou hareng fumé du rayon poissonnerie.',
            en: 'Smoked mackerel fillets from any supermarket fish counter.',
            pt: 'Filés de cavala ou sardinha defumada.',
        },
    },
    {
        id: 'yet-guedj',
        label: { fr: 'Yét & Guédj (Condiments marins)', en: 'Yét & Guédj (Fermented seafood)', pt: 'Yét & Guédj' },
        searchKeyword: 'yet guedj',
        aliases: ['Mollusque séché (Yét)', 'Poisson fermenté (Guédj)', 'Cymbium'],
        matchPatterns: ['yet', 'yeet', 'guedj', 'gedj', 'cymbium', 'mollusque seche'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Condiments marins séchés et fermentés du Sénégal : le secret umami du véritable Thiéboudienne.',
            en: 'Senegalese dried fermented sea snail and fish — the signature umami backbone of authentic Thieboudienne.',
            pt: 'Condimentos marinhos secos e fermentados típicos do Senegal.',
        },
        substituteHint: {
            fr: 'Un filet de sauce nuoc-mâm ou 2 anchois fondus dans la base tomate.',
            en: 'A splash of fish sauce or 2 anchovies melted into the tomato base.',
            pt: 'Um toque de molho de peixe ou 2 anchovas na base do molho.',
        },
    },
    {
        id: 'crevettes-sechees',
        label: { fr: 'Crevettes séchées / fumées', en: 'Dried / smoked shrimp', pt: 'Camarão seco' },
        searchKeyword: 'crevettes sechees',
        aliases: ['Crayfish (Nigeria)', 'Camarão seco (Brésil)', 'Crevettes en poudre'],
        matchPatterns: ['crevettes sechees', 'crevette sechee', 'crevettes fumees', 'crayfish', 'camarao seco', 'dried shrimp', 'poudre de crevette'],
        universes: ['afrique', 'bresil-latino'],
        shortDesc: {
            fr: 'Petites crevettes séchées entières ou moulues : exhausteur de goût naturel marin utilisé de Lagos à Salvador de Bahia.',
            en: 'Small dried or smoked shrimp (whole or ground) used as natural coastal umami from Nigeria to Bahia.',
            pt: 'Camarão seco salgado ou defumado, essencial no Vatapá, Acarajé e molhos africanos.',
        },
    },
    {
        id: 'bissap',
        label: { fr: 'Fleurs d’hibiscus (Bissap / Sorrel)', en: 'Dried hibiscus (Bissap / Sorrel)', pt: 'Flor de hibisco (Bissap)' },
        searchKeyword: 'bissap hibiscus',
        aliases: ['Sorrel (Caraïbes)', 'Groseille-pays', 'Zobo', 'Karkadé', 'Flor de Jamaica'],
        matchPatterns: ['bissap', 'hibiscus', 'sorrel', 'zobo', 'karkade', 'flor de jamaica', 'groseille-pays', 'groseille pays'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Calices d’hibiscus séchés pourpre rubis : infusion fraîche acidulée aux notes de fruits rouges.',
            en: 'Deep ruby dried hibiscus calyces brewed into refreshing tangy drinks across Africa, the Caribbean, and LatAm.',
            pt: 'Flores secas de hibisco de cor rubi para preparar bebidas refrescantes.',
        },
    },
    {
        id: 'fonio',
        label: { fr: 'Fonio', en: 'Fonio', pt: 'Fonio' },
        searchKeyword: 'fonio',
        aliases: ['Céréale ancestrale ouest-africaine', 'Fonio précuit'],
        matchPatterns: ['fonio'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Micro-céréale ancestrale d’Afrique de l’Ouest, naturellement sans gluten et prête en 5 minutes.',
            en: 'Ancient naturally gluten-free West African micro-grain that cooks fluffy in 5 minutes.',
            pt: 'Cereal ancestral da África Ocidental, naturalmente sem glúten e rápido de cozinhar.',
        },
    },
    {
        id: 'mil-thiakry',
        label: { fr: 'Semoule de mil (Thiakry / Dèguè)', en: 'Millet couscous (Thiakry / Dèguè)', pt: 'Cuscuz de painço (Thiakry)' },
        searchKeyword: 'thiakry mil',
        aliases: ['Dèguè', 'Araw', 'Couscous de mil', 'Millet granules'],
        matchPatterns: ['semoule de mil', 'couscous de mil', 'thiakry', 'degue', 'araw', 'farine de mil', 'millet'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Petites perles de mil roulées à la vapeur, servies avec du yaourt vanillé pour le Dèguè / Thiakry.',
            en: 'Steamed rolled millet pearls served chilled with spiced yogurt in Dèguè / Thiakry.',
            pt: 'Pérolas de painço cozidas no vapor para preparar o Dèguè / Thiakry.',
        },
    },
    {
        id: 'farine-fufu',
        label: { fr: 'Farine de Fufu / Maïs / Plantain', en: 'Fufu / Plantain / Corn flour', pt: 'Farinha de Fufu / Milho' },
        searchKeyword: 'farine fufu',
        aliases: ['Foufou', 'Foutou', 'Farine de manioc', 'Farine d’igname', 'Semolina', 'Pap'],
        matchPatterns: ['farine de fufu', 'farine fufu', 'farine de manioc', 'farine d igname', 'farine de plantain', 'farine de mais', 'semoule de mais', 'cornmeal', 'fuba'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Farines traditionnelles (manioc, igname, plantain ou maïs) pour préparer fufu, tô, akassa, pap ou ugali.',
            en: 'Traditional flours (cassava, yam, plantain, or maize) used to make fufu, pap, ugali, and akassa.',
            pt: 'Farinhas tradicionais de mandioca, inhame ou milho para preparar fufu, angu e pirão.',
        },
    },
    {
        id: 'panela',
        label: { fr: 'Panela / Rapadura', en: 'Panela / Rapadura cane sugar', pt: 'Rapadura / Panela' },
        searchKeyword: 'panela',
        aliases: ['Rapadura (Brésil)', 'Chancaca', 'Piloncillo', 'Sucre de canne complet non raffiné'],
        matchPatterns: ['panela', 'rapadura', 'chancaca', 'piloncillo', 'sucre galabe', 'galabe'],
        universes: ['bresil-latino', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Jus de canne à sucre pur évaporé et moulé en bloc (non raffiné), aux arômes riches de caramel et mélasse.',
            en: 'Whole unrefined evaporated sugarcane juice molded into blocks with rich caramel-molasses notes.',
            pt: 'Caldo de cana puro evaporado em blocos, rico em minerais e notas de caramelo.',
        },
        substituteHint: {
            fr: 'Sucre muscovado foncé ou sucre complet de canne bio en magasin bio.',
            en: 'Dark muscovado or organic whole cane sugar.',
            pt: 'Açúcar mascavo escuro integral.',
        },
    },
    {
        id: 'farofa-mandioca',
        label: { fr: 'Farinha de mandioca / Farofa', en: 'Toasted cassava flour (Farofa)', pt: 'Farinha de mandioca / Farofa' },
        searchKeyword: 'farofa mandioca',
        aliases: ['Farinha de mandioca torrada', 'Farine de manioc brésilienne'],
        matchPatterns: ['farofa', 'farinha de mandioca', 'farinha'],
        universes: ['bresil-latino'],
        shortDesc: {
            fr: 'Farine de manioc grossièrement torréfiée, croquante, indispensable pour la Feijoada et le Feijão Tropeiro.',
            en: 'Coarsely toasted crunchy Brazilian cassava flour essential for Feijoada and Feijão Tropeiro.',
            pt: 'Farinha de mandioca torrada crocante, indispensável na Feijoada e no Feijão Tropeiro.',
        },
    },
    {
        id: 'feijao-noir-carioca',
        label: { fr: 'Haricots noirs / Carioca / Rouges', en: 'Black / Carioca / Red beans', pt: 'Feijão preto / Carioca' },
        searchKeyword: 'feijao haricots',
        aliases: ['Feijão preto', 'Feijão carioca', 'Haricots rouges créoles', 'Pois rouges'],
        matchPatterns: ['feijao', 'haricots noirs', 'haricot noir', 'black beans', 'haricots rouges', 'pois rouges'],
        universes: ['bresil-latino', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Légumineuses emblématiques de la Feijoada brésilienne, des Dombrés antillais et du Riz & Pois caraïbe.',
            en: 'Signature beans for Brazilian Feijoada, Caribbean Rice & Peas, and Creole Dombrés.',
            pt: 'Leguminosas base da Feijoada, Feijão Tropeiro e pratos crioulos.',
        },
    },
    {
        id: 'canjiquinha-fuba',
        label: { fr: 'Canjiquinha / Maïs concassé', en: 'Cracked corn (Canjiquinha / Samp)', pt: 'Canjiquinha / Xerém' },
        searchKeyword: 'canjiquinha',
        aliases: ['Xerém', 'Quirera de milho', 'Samp', 'Maïs concassé'],
        matchPatterns: ['canjiquinha', 'xerem', 'quirera', 'mais concasse', 'samp'],
        universes: ['bresil-latino', 'afrique'],
        shortDesc: {
            fr: 'Grains de maïs jaune concassés qui mijotent en crème rustique avec côtes de porc ou légumes.',
            en: 'Coarsely cracked yellow corn kernels simmered creamy in Brazilian and Southern African comfort dishes.',
            pt: 'Milho amarelo quebrado que cozinha até ficar cremoso com costelinha.',
        },
    },
    {
        id: 'harina-pan',
        label: { fr: 'Farine de maïs précuite (Harina P.A.N.)', en: 'Precooked cornmeal (Harina P.A.N.)', pt: 'Farinha de milho pré-cozida' },
        searchKeyword: 'harina pan',
        aliases: ['Masa harina', 'Farine à arepas', 'Harina de maíz precocida'],
        matchPatterns: ['harina pan', 'harina p.a.n', 'farine de mais precuite', 'masa harina', 'arepa'],
        universes: ['bresil-latino'],
        shortDesc: {
            fr: 'Farine de maïs blanc ou jaune précuite à la vapeur pour façonner Arepas et Empanadas en quelques minutes.',
            en: 'Steam-precooked corn flour made specifically for shaping Arepas and Empanadas instantly.',
            pt: 'Farinha de milho pré-cozida específica para preparar Arepas.',
        },
    },
    {
        id: 'achiote-rocou',
        label: { fr: 'Achiote / Graines de Rocou / Colorau', en: 'Annatto / Achiote / Colorau', pt: 'Urucum / Colorau / Achiote' },
        searchKeyword: 'achiote colorau',
        aliases: ['Rocou', 'Urucum', 'Colorau (Brésil)', 'Annatto'],
        matchPatterns: ['achiote', 'rocou', 'urucum', 'colorau', 'annatto'],
        universes: ['bresil-latino', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Graines naturelles rouge-orangé aux notes douces légèrement poivrées, colorant naturel d’Amérique latine et des Antilles.',
            en: 'Natural crimson-orange seeds with earthy-sweet aroma used across Latin American and Caribbean cooking.',
            pt: 'Sementes naturais de urucum/colorau usadas para dar cor quente e sabor suave.',
        },
    },
    {
        id: 'aji-amarillo',
        label: { fr: 'Ají amarillo / Ají panca', en: 'Ají amarillo / Ají panca', pt: 'Ají amarillo / panca' },
        searchKeyword: 'aji amarillo',
        aliases: ['Pâte d’ají péruvien', 'Piment doux fruité andin'],
        matchPatterns: ['aji amarillo', 'aji panca', 'rocoto'],
        universes: ['bresil-latino'],
        shortDesc: {
            fr: 'Piments fruités péruviens (en pâte ou séchés), piliers des Anticuchos et sauces afro-péruviennes.',
            en: 'Fruity Peruvian chili pastes essential to Afro-Peruvian Anticuchos and coastal stews.',
            pt: 'Pimentas frutadas peruanas em pasta, base dos Anticuchos.',
        },
    },
    {
        id: 'colombo-massale',
        label: { fr: 'Poudre à Colombo / Massalé', en: 'Colombo / Massalé spice blend', pt: 'Tempero Colombo / Massalé' },
        searchKeyword: 'colombo massale',
        aliases: ['Curry antillais', 'Massalé réunionnais', 'Graines à roussir'],
        matchPatterns: ['colombo', 'massale', 'graines a roussir', 'curry antillais'],
        universes: ['antilles-ocean-indien'],
        shortDesc: {
            fr: 'Mélange d’épices torréfiées (curcuma, coriandre, cumin, fenugrec, moutarde) signature des Antilles et de La Réunion.',
            en: 'Toasted spice blend (turmeric, coriander, cumin, fenugreek) defining Antillean and Réunion dishes.',
            pt: 'Mistura aromática de especiarias torradas das Antilhas e Ilha da Reunião.',
        },
    },
    {
        id: 'bois-inde',
        label: { fr: 'Bois d’Inde / Piment de la Jamaïque', en: 'Allspice (Pimento)', pt: 'Pimenta-da-jamaica' },
        searchKeyword: 'bois inde piment jamaique',
        aliases: ['Allspice', 'Quatre-épices', 'Graines de bois d’Inde', 'Feuilles de bois d’Inde'],
        matchPatterns: ['bois d inde', 'bois inde', 'piment de la jamaique', 'allspice', 'quatre-epices', 'quatre epices', 'pimenta-da-jamaica', 'pimenta da jamaica'],
        universes: ['antilles-ocean-indien'],
        shortDesc: {
            fr: 'Baies et feuilles aromatiques non piquantes mêlant notes de girofle, cannelle et muscade. Cœur du Jerk et du Matoutou.',
            en: 'Fragrant non-spicy berries combining clove, cinnamon, and nutmeg notes — heart of Jerk and Caribbean stews.',
            pt: 'Bagas aromáticas não picantes com notas de cravo, canela e noz-moscada.',
        },
    },
    {
        id: 'piment-antillais',
        label: { fr: 'Piment antillais / Scotch Bonnet / Habanero', en: 'Scotch Bonnet / Habanero chili', pt: 'Pimenta Habanero / Scotch Bonnet' },
        searchKeyword: 'piment antillais scotch bonnet',
        aliases: ['Scotch Bonnet', 'Habanero', 'Bonda Man Jak', 'Piment oiseau', 'Malagueta'],
        matchPatterns: ['piment antillais', 'scotch bonnet', 'habanero', 'bonda man jak', 'piment oiseau', 'piment fort', 'malagueta', 'pili-pili', 'piri-piri', 'piment frais', 'piment rouge', 'piment vert'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Piment très aromatique et puissant : posé entier sans le percer, il parfume toute une marmite sans brûler !',
            en: 'Fragrant fiery chili: simmered whole without piercing, it perfumes the whole pot without burning.',
            pt: 'Pimenta aromática e forte: cozida inteira sem furar, perfuma o prato sem arder demais.',
        },
    },
    {
        id: 'piment-vegetarien',
        label: { fr: 'Piment végétarien (doux)', en: 'Sweet seasoning pepper (Aji dulce)', pt: 'Pimenta de cheiro (suave)' },
        searchKeyword: 'piment vegetarien',
        aliases: ['Ají dulce', 'Pimenta de cheiro (Brésil)', 'Piment doux antillais'],
        matchPatterns: ['piment vegetarien', 'aji dulce', 'pimenta de cheiro', 'piment doux antillais'],
        universes: ['antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Tout le parfum fruité du piment antillais avec ZÉRO piquant : adoré aux Antilles et au Brésil.',
            en: 'All the fruity aroma of Scotch Bonnet with ZERO heat — beloved across the Caribbean and Brazil.',
            pt: 'Todo o perfume tropical da pimenta com ZERO ardência.',
        },
    },
    {
        id: 'morue',
        label: { fr: 'Morue salée', en: 'Salted cod (Saltfish)', pt: 'Bacalhau salgado' },
        searchKeyword: 'morue salee',
        aliases: ['Saltfish', 'Bacalhau', 'Chiquetaille de morue'],
        matchPatterns: ['morue', 'saltfish', 'bacalhau'],
        universes: ['antilles-ocean-indien', 'bresil-latino', 'afrique'],
        shortDesc: {
            fr: 'Cabillaud salé et séché à dessaler 12–24h avant cuisson : star des Accras, du Rougail Morue et du Tapao.',
            en: 'Dry-salted cod soaked 12–24h before cooking: star of Accras, Rougail Morue, and Ackee & Saltfish.',
            pt: 'Bacalhau salgado para dessalgar antes do preparo de acarajés, accras e rougail.',
        },
    },
    {
        id: 'yaji-suya',
        label: { fr: 'Épices Suya (Yaji / Kan-Kan)', en: 'Suya spice blend (Yaji)', pt: 'Tempero Suya (Yaji)' },
        searchKeyword: 'suya yaji',
        aliases: ['Kan-Kan (Cameroun)', 'Kankan rogo', 'Poudre d’arachide épicée'],
        matchPatterns: ['yaji', 'suya', 'kan-kan', 'kankan'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Mélange nigérian/camerounais d’arachides grillées déshuilées, gingembre, girofle et piment pour grillades.',
            en: 'Savory West African roasted peanut, ginger, clove, and chili spice rub for skewers.',
            pt: 'Mistura picante de amendoim torrado, gengibre e especiarias para churrasco.',
        },
    },
    {
        id: 'jerk-seasoning',
        label: { fr: 'Marinade / Épices Jerk', en: 'Jamaican Jerk seasoning', pt: 'Tempero Jerk jamaicano' },
        searchKeyword: 'jerk seasoning',
        aliases: ['Jamaican Jerk paste', 'Épices Jerk'],
        matchPatterns: ['jerk'],
        universes: ['antilles-ocean-indien'],
        shortDesc: {
            fr: 'Marinade jamaïcaine parfumée au bois d’Inde, thym, ciboule et Scotch Bonnet.',
            en: 'Iconic Jamaican marinade built on allspice, thyme, scallions, and Scotch Bonnet.',
            pt: 'Marinada jamaicana com pimenta-da-jamaica, tomilho e especiarias.',
        },
    },
    {
        id: 'poivre-penja',
        label: { fr: 'Poivre de Penja', en: 'Penja pepper (Cameroon)', pt: 'Pimenta de Penja' },
        searchKeyword: 'poivre de penja',
        aliases: ['Poivre blanc de Penja IGP', 'Poivre volcanique du Cameroun'],
        matchPatterns: ['penja'],
        universes: ['afrique', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Grand cru IGP des terres volcaniques du Cameroun, aux notes fraîches, boisées et légèrement mentholées.',
            en: 'PGI-certified Cameroonian volcanic pepper prized for refined woody and fresh aromatic notes.',
            pt: 'Pimenta de origem controlada das terras vulcânicas de Camarões.',
        },
    },
    {
        id: 'berbere',
        label: { fr: 'Épices Berbéré', en: 'Ethiopian Berbere spice', pt: 'Tempero Berbere etíope' },
        searchKeyword: 'berbere',
        aliases: ['Mélange éthiopien', 'Mitmita'],
        matchPatterns: ['berbere', 'berbéré', 'mitmita'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Mélange chaud et complexe d’Éthiopie (piment rouge, fenugrec, cardamome, coriandre, gingembre).',
            en: 'Warm, complex Ethiopian chili spice blend with fenugreek, cardamom, coriander, and ginger.',
            pt: 'Mistura etíope complexa e quente de pimenta, feno-grego e cardamomo.',
        },
    },
    {
        id: 'haricot-niebe',
        label: { fr: 'Haricots Niébé (Cornille)', en: 'Black-eyed peas (Niébé)', pt: 'Feijão-fradinho (Niébé)' },
        searchKeyword: 'niebe haricot cornille',
        aliases: ['Black-eyed peas', 'Feijão-fradinho (Brésil)', 'Cornille', 'Koki beans'],
        matchPatterns: ['niebe', 'cornille', 'black-eyed', 'black eyed', 'feijao-fradinho', 'feijao fradinho', 'koki'],
        universes: ['afrique', 'bresil-latino'],
        shortDesc: {
            fr: 'Haricots blancs à œil noir : base de l’Acarajé brésilien, de l’Ata/Akara, du Koki et du Waakye.',
            en: 'Black-eyed peas powering Acarajé, Akara, Moi-Moi, Koki, and Waakye.',
            pt: 'Feijão-fradinho usado no Acarajé, Akara e pratos tradicionais africanos.',
        },
    },
    {
        id: 'tamarin',
        label: { fr: 'Pâte / Gousses de tamarin', en: 'Tamarind paste / pods', pt: 'Polpa de tamarindo' },
        searchKeyword: 'tamarin',
        aliases: ['Dakhar (Sénégal)', 'Tamarindo'],
        matchPatterns: ['tamarin', 'tamarind', 'dakhar'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Pulpe aigre-douce naturelle utilisée dans les jus, le Thiéboudienne et les sauces relevées.',
            en: 'Tangy sweet-sour fruit pulp used in drinks, sauces, and traditional stews.',
            pt: 'Polpa agridoce natural usada em bebidas e molhos.',
        },
    },
    {
        id: 'baobab',
        label: { fr: 'Poudre de Baobab (Bouye)', en: 'Baobab fruit powder (Bouye)', pt: 'Pó de Baobá (Bouye)' },
        searchKeyword: 'baobab bouye',
        aliases: ['Bouye (Sénégal)', 'Pain de singe'],
        matchPatterns: ['baobab', 'bouye', 'pain de singe'],
        universes: ['afrique'],
        shortDesc: {
            fr: 'Pulpe sèche du fruit du baobab, riche en vitamine C et au goût lacté-acidulé unique.',
            en: 'Vitamin-rich dried baobab pulp with a bright, creamy citrus tang.',
            pt: 'Polpa seca do fruto do baobá, rica em vitamina C.',
        },
    },
    {
        id: 'vanille-bourbon',
        label: { fr: 'Vanille Bourbon / Épices douces', en: 'Bourbon vanilla', pt: 'Baunilha Bourbon' },
        searchKeyword: 'vanille bourbon',
        aliases: ['Gousse de vanille de Madagascar / Réunion'],
        matchPatterns: ['vanille bourbon', 'gousse de vanille', 'vanille de madagascar'],
        universes: ['antilles-ocean-indien', 'afrique'],
        shortDesc: {
            fr: 'Gousses charnues de Madagascar ou de La Réunion au parfum profond de cacao et fleurs.',
            en: 'Plump Madagascar/Réunion vanilla pods prized for rich floral-cocoa sweetness.',
            pt: 'Favas aromáticas de Madagascar e Ilha da Reunião.',
        },
    },
    {
        id: 'bobolo-miondo',
        label: { fr: 'Bobolo / Miondo / Chikwangue', en: 'Bobolo / Chikwangue (Cassava baton)', pt: 'Chikwangue / Bobolo' },
        searchKeyword: 'bobolo chikwangue',
        aliases: ['Bâton de manioc', 'Kwanga', 'Miondo'],
        matchPatterns: ['bobolo', 'miondo', 'chikwangue', 'baton de manioc', 'kwanga'],
        universes: ['afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Pâte de manioc fermentée cuite à la vapeur dans des feuilles tropicales : accompagnement roi en Afrique Centrale.',
            en: 'Fermented cassava baton steamed in tropical leaves — iconic Central African side.',
            pt: 'Massa de mandioca fermentada cozida no vapor em folhas tropicais.',
        },
    },
    {
        id: 'viande-boucanee',
        label: { fr: 'Viande / Poulet boucané ou fumé', en: 'Smoked / Boucané meat', pt: 'Carne defumada / Carne seca' },
        searchKeyword: 'boucane viande fumee',
        aliases: ['Porc boucané', 'Carne-seca (Brésil)', 'Charque', 'Queue de porc fumée'],
        matchPatterns: ['boucane', 'carne-seca', 'carne seca', 'charque', 'viande fumee', 'porc fume', 'saucisse fumee', 'andouille'],
        universes: ['antilles-ocean-indien', 'bresil-latino', 'afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Viande fumée lentement au bois ou salée-séchée (Antilles, La Réunion, Brésil) pour parfumer ragoûts et haricots.',
            en: 'Slow wood-smoked or cured meats adding deep savory smokiness to Creole and Brazilian stews.',
            pt: 'Carne-seca, charque ou carnes defumadas para feijoadas e ensopados.',
        },
    },
    {
        id: 'tapioca-yuca',
        label: { fr: 'Amidon de manioc / Tapioca', en: 'Cassava starch / Tapioca', pt: 'Polvilho / Tapioca' },
        searchKeyword: 'tapioca amidon manioc',
        aliases: ['Polvilho azedo / doce (Brésil)', 'Fécule de manioc', 'Almidón de yuca'],
        matchPatterns: ['tapioca', 'amidon de manioc', 'fecule de manioc', 'polvilho', 'almidon de yuca'],
        universes: ['bresil-latino', 'afrique', 'antilles-ocean-indien'],
        shortDesc: {
            fr: 'Fécule pure extraite du manioc, naturellement sans gluten, utilisée pour Pão de Queijo, crêpes tapioca et galettes.',
            en: 'Naturally gluten-free cassava starch used for tapioca crepes, cheese bread, and thickeners.',
            pt: 'Polvilho/fécula de mandioca sem glúten para tapioca e quitutes.',
        },
    },
    {
        id: 'lait-coco',
        label: { fr: 'Lait / Crème de coco', en: 'Coconut milk / cream', pt: 'Leite de coco' },
        searchKeyword: 'lait de coco',
        aliases: ['Crème de coco', 'Noix de coco râpée', 'Leite de coco'],
        matchPatterns: ['lait de coco', 'creme de coco', 'coconut milk', 'leite de coco', 'noix de coco'],
        universes: ['antilles-ocean-indien', 'bresil-latino', 'afrique'],
        shortDesc: {
            fr: 'Indispensable des cuisines côtières (Moqueca, Pilau swahili, Matapa, Cocada, Dombrés).',
            en: 'Coastal staple across Moqueca, Swahili Pilau, Matapa, Cocada, and Caribbean dishes.',
            pt: 'Essencial na Moqueca, Matapa, Cocada e culinária costeira.',
        },
    },
    {
        id: 'gingembre',
        label: { fr: 'Gingembre frais / jus', en: 'Fresh ginger', pt: 'Gengibre fresco' },
        searchKeyword: 'gingembre',
        aliases: ['Gnamakoudji', 'Tangawisi', 'Gengibre'],
        matchPatterns: ['gingembre', 'ginger', 'gengibre', 'gnamakoudji'],
        universes: ['afrique', 'antilles-ocean-indien', 'bresil-latino'],
        shortDesc: {
            fr: 'Rhizome piquant et tonique : base du Gnamakoudji et des marinades africaines et créoles.',
            en: 'Zesty aromatic root used for Gnamakoudji ginger beer and vibrant marinades.',
            pt: 'Raiz picante e aromática usada em bebidas e marinadas.',
        },
    },
    {
        id: 'corossol-pulpes',
        label: { fr: 'Pulpes tropicales (Corossol, Maracujá, Mangue)', en: 'Tropical fruit pulps', pt: 'Polpas tropicais' },
        searchKeyword: 'pulpe corossol maracuja',
        aliases: ['Corossol (Graviola)', 'Fruit de la passion (Maracujá)', 'Goyave', 'Açaí'],
        matchPatterns: ['corossol', 'graviola', 'maracuja', 'acai', 'goyave', 'fruit de la passion'],
        universes: ['bresil-latino', 'antilles-ocean-indien', 'afrique'],
        requiresFresh: true,
        shortDesc: {
            fr: 'Pulpes de fruits tropicaux (souvent surgelées) pour jus, desserts et coulis authentiques.',
            en: 'Tropical fruit pulps (often frozen) for authentic juices and desserts.',
            pt: 'Polpas de frutas tropicais (graviola, maracujá, açaí, goiaba).',
        },
    },
];

// Core tags automatically carried by each culinary universe for grocery & online stores
const UNIVERSE_BASE_TAGS: Record<CulinaryUniverse, string[]> = {
    afrique: [
        'huile-palme',
        'noix-palme-moambe',
        'gombo',
        'attieke',
        'gari',
        'manioc',
        'igname',
        'plantain',
        'pate-arachide',
        'soumbala',
        'egusi',
        'poisson-fume',
        'crevettes-sechees',
        'bissap',
        'fonio',
        'mil-thiakry',
        'farine-fufu',
        'piment-antillais',
        'haricot-niebe',
        'tamarin',
        'baobab',
        'lait-coco',
        'gingembre',
        'tapioca-yuca',
    ],
    'antilles-ocean-indien': [
        'colombo-massale',
        'bois-inde',
        'piment-antillais',
        'piment-vegetarien',
        'morue',
        'bissap',
        'manioc',
        'igname',
        'plantain',
        'gombo',
        'vanille-bourbon',
        'panela',
        'lait-coco',
        'gingembre',
        'tamarin',
        'feijao-noir-carioca',
        'viande-boucanee',
        'farine-fufu',
        'tapioca-yuca',
        'poivre-penja',
    ],
    'bresil-latino': [
        'panela',
        'farofa-mandioca',
        'feijao-noir-carioca',
        'canjiquinha-fuba',
        'harina-pan',
        'achiote-rocou',
        'aji-amarillo',
        'tapioca-yuca',
        'huile-palme',
        'manioc',
        'plantain',
        'gombo',
        'crevettes-sechees',
        'haricot-niebe',
        'lait-coco',
        'bissap',
        'piment-antillais',
        'piment-vegetarien',
        'corossol-pulpes',
        'farine-fufu',
        'gingembre',
        'viande-boucanee',
    ],
};

// Specific extra inventory tags per partner ID (for rare / specialty items)
const PARTNER_EXTRA_TAGS: Record<string, string[]> = {
    'online-cocotier-market': ['feuilles-manioc', 'ndole', 'bobolo-miondo', 'djansang', 'mbongo', 'poivre-penja', 'piment-vegetarien'],
    'online-sougou-express': ['feuilles-manioc', 'ndole', 'poivre-penja', 'djansang', 'piment-vegetarien', 'yet-guedj'],
    'online-nkosi-agro': ['djansang', 'mbongo', 'poivre-penja', 'feuilles-manioc', 'ndole', 'yaji-suya', 'berbere'],
    'online-saveurs-d-afrik': ['djansang', 'mbongo', 'poivre-penja', 'ndole', 'feuilles-manioc', 'yaji-suya', 'yet-guedj'],
    'online-magasin-stalingrad': ['yet-guedj', 'feuilles-manioc', 'ndole', 'bobolo-miondo', 'djansang', 'mbongo', 'morue'],
    'online-afk-epicerie': ['djansang', 'poivre-penja', 'berbere', 'yet-guedj'],
    'online-racines-shop': ['feuilles-manioc', 'vanille-bourbon', 'colombo-massale', 'poivre-penja', 'djansang'],
    'online-africomfort': ['yaji-suya', 'egusi', 'soumbala', 'ndole', 'feuilles-manioc', 'berbere'],
    'online-mama-t': ['feuilles-manioc', 'ndole', 'djansang', 'yaji-suya'],
    'online-afrika-market-be': ['feuilles-manioc', 'ndole', 'bobolo-miondo', 'djansang', 'mbongo', 'poivre-penja', 'yet-guedj'],
    'online-nkoh-shop-be': ['feuilles-manioc', 'ndole', 'djansang', 'mbongo', 'poivre-penja', 'bobolo-miondo'],
    'online-osina-ch': ['feuilles-manioc', 'ndole', 'yaji-suya', 'djansang', 'yet-guedj'],
    'online-inside-africa-ch': ['feuilles-manioc', 'djansang', 'yet-guedj', 'berbere'],
    'online-afrobuy-uk': ['feuilles-manioc', 'ndole', 'yaji-suya', 'jerk-seasoning', 'bois-inde', 'morue', 'djansang', 'berbere'],
    'online-windrush-bay-uk': ['jerk-seasoning', 'bois-inde', 'morue', 'piment-antillais', 'bissap', 'feijao-noir-carioca'],
    'online-afroleck-ca': ['yet-guedj', 'mil-thiakry', 'baobab', 'bissap', 'fonio', 'soumbala'],
    'online-distributeur-blais-ca': ['bobolo-miondo', 'feuilles-manioc', 'ndole', 'djansang', 'mbongo', 'poisson-fume'],
    'online-shalom-ca': ['yaji-suya', 'djansang', 'mbongo', 'ndole', 'feuilles-manioc', 'egusi'],
    'online-afridish-us': ['feuilles-manioc', 'ndole', 'yaji-suya', 'jerk-seasoning', 'bois-inde', 'djansang', 'berbere', 'yet-guedj'],
    'online-bienmanger-outremer': ['poivre-penja', 'vanille-bourbon', 'colombo-massale', 'bois-inde', 'panela', 'berbere'],
    'online-dominocho': ['colombo-massale', 'vanille-bourbon', 'panela', 'bois-inde', 'piment-antillais', 'piment-vegetarien'],
    'online-maison-des-antilles': ['bois-inde', 'colombo-massale', 'piment-vegetarien', 'bissap', 'manioc', 'morue'],
    'online-tilolo': ['colombo-massale', 'bois-inde', 'piment-vegetarien', 'feijao-noir-carioca', 'viande-boucanee'],
    'online-epicerie-reunion': ['colombo-massale', 'vanille-bourbon', 'panela', 'viande-boucanee', 'morue'],
    'online-bien-manger-creole': ['colombo-massale', 'bois-inde', 'piment-vegetarien', 'morue', 'viande-boucanee'],
    'online-mon-petit-bresil': ['farofa-mandioca', 'feijao-noir-carioca', 'canjiquinha-fuba', 'huile-palme', 'panela', 'tapioca-yuca', 'achiote-rocou', 'viande-boucanee'],
    'online-mercado-do-brasil': ['farofa-mandioca', 'feijao-noir-carioca', 'canjiquinha-fuba', 'huile-palme', 'panela', 'achiote-rocou', 'tapioca-yuca'],
    'online-bakacai': ['manioc', 'corossol-pulpes', 'tapioca-yuca', 'farofa-mandioca', 'panela', 'feijao-noir-carioca'],
    'online-latino-shop': ['panela', 'harina-pan', 'achiote-rocou', 'aji-amarillo', 'tapioca-yuca', 'farofa-mandioca', 'bissap', 'feijao-noir-carioca'],
    'online-latino-market': ['panela', 'harina-pan', 'achiote-rocou', 'aji-amarillo', 'feijao-noir-carioca', 'tapioca-yuca'],
    'epicerie-chez-gadi-lyon': ['feuilles-manioc', 'ndole', 'djansang', 'mbongo', 'bobolo-miondo', 'yet-guedj'],
};

// Search URL templates per e-commerce partner (opens pre-filled search results directly on the partner site!)
const PARTNER_SEARCH_TEMPLATES: Record<string, string> = {
    'online-nkosi-agro': 'https://www.nkosiagro.com/search?q={q}',
    'online-sougou-express': 'https://www.sougouexpress.com/search?q={q}',
    'online-cocotier-market': 'https://www.cocotier-market.fr/search?q={q}',
    'online-saveurs-d-afrik': 'https://www.saveursdafrik.com/search?q={q}',
    'online-magasin-stalingrad': 'https://www.magasin-stalingrad.com/recherche?s={q}',
    'online-afk-epicerie': 'https://www.afk-epicerie.com/search?q={q}',
    'online-racines-shop': 'https://www.racines-shop.com/recherche?s={q}',
    'online-africomfort': 'https://www.africomfortfoods.com/search?q={q}',
    'online-mama-t': 'https://www.mama-t.de/search?q={q}',
    'online-dominocho': 'https://www.dominocho.com/recherche?s={q}',
    'online-maison-des-antilles': 'https://www.lamaisondesantilles.com/recherche?s={q}',
    'online-tilolo': 'https://www.tilolo.fr/search?q={q}',
    'online-epicerie-reunion': 'https://www.epicerie-reunion.fr/recherche?s={q}',
    'online-bien-manger-creole': 'https://www.bienmangercreole.com/?s={q}',
    'online-bienmanger-outremer': 'https://www.bienmanger.com/1R0_Recherche.html?s={q}',
    'online-mon-petit-bresil': 'https://www.monpetitbresil.com/recherche?s={q}',
    'online-mercado-do-brasil': 'https://www.omercadodobrasil.fr/?s={q}',
    'online-bakacai': 'https://www.bakacai.com/search?q={q}',
    'online-latino-shop': 'https://www.latinoshop.fr/recherche?s={q}',
    'online-latino-market': 'https://www.latinomarket.fr/recherche?s={q}',
    'online-afrika-market-be': 'https://www.afrika-market.com/?s={q}',
    'online-nkoh-shop-be': 'https://www.nkohshop.be/search?q={q}',
    'online-osina-ch': 'https://www.osina.ch/search?q={q}',
    'online-inside-africa-ch': 'https://www.insideafricashop.ch/?s={q}',
    'online-afrobuy-uk': 'https://www.afrobuy.co.uk/search?q={q}',
    'online-windrush-bay-uk': 'https://www.windrushbay.com/search?q={q}',
    'online-afroleck-ca': 'https://www.afroleck.com/search?q={q}',
    'online-distributeur-blais-ca': 'https://www.distributeurblais.com/?s={q}',
    'online-shalom-ca': 'https://www.shalomafricanfoods.ca/search?q={q}',
    'online-afridish-us': 'https://www.afridish.co/search?q={q}',
};

/**
 * Matches a free-text ingredient name to a canonical specialized ingredient (if any).
 */
export function matchCanonicalIngredient(ingredientName: string): CanonicalIngredient | null {
    const normalized = normalizeIngredientText(ingredientName);
    if (!normalized) return null;

    // Guard against false positives (e.g. sweet bell pepper / black pepper should not match hot Scotch bonnet)
    const isSweetPepper = /\b(poivron|bell pepper|sweet pepper|pimentao)\b/.test(normalized);

    for (const canonical of CANONICAL_INGREDIENTS) {
        if (canonical.id === 'piment-antillais' && (isSweetPepper || normalized.includes('vegetarien') || normalized.includes('jamaique'))) {
            continue;
        }
        if (canonical.matchPatterns.some((pat) => normalized.includes(normalizeIngredientText(pat)))) {
            return canonical;
        }
    }
    return null;
}

/**
 * Finds the matching Glossary entry (if any) for an ingredient name.
 */
export function findGlossaryEntryForIngredient(
    ingredientName: string,
    glossary: IngredientInfo[]
): IngredientInfo | null {
    const norm = normalizeIngredientText(ingredientName);
    if (!norm) return null;

    for (const entry of glossary) {
        const entryName = normalizeIngredientText(entry.name);
        if (entryName.length >= 3 && (norm.includes(entryName) || entryName.includes(norm))) {
            return entry;
        }
        for (const alt of entry.alternativeNames || []) {
            const altNorm = normalizeIngredientText(alt.replace(/\([^)]*\)/g, '').trim());
            if (altNorm.length >= 4 && norm.includes(altNorm)) {
                return entry;
            }
        }
    }
    return null;
}

/**
 * Returns rich quick-peek info for any recipe ingredient (for the `ⓘ` discovery sheet on RecipeDetail).
 */
export function getIngredientQuickPeek(
    ingredientName: string,
    glossary: IngredientInfo[],
    lang: 'fr' | 'en' | 'pt' = 'fr',
    externalSubstitute?: string
): IngredientQuickPeekInfo {
    const canonical = matchCanonicalIngredient(ingredientName);
    const glossaryEntry = findGlossaryEntryForIngredient(ingredientName, glossary);

    const aliasSet = new Set<string>();
    (canonical?.aliases || []).forEach((a) => aliasSet.add(a));
    (glossaryEntry?.alternativeNames || []).forEach((a) => aliasSet.add(a));

    const description =
        glossaryEntry?.description ||
        canonical?.shortDesc[lang] ||
        canonical?.shortDesc.fr ||
        '';

    const substituteHint = externalSubstitute || canonical?.substituteHint?.[lang] || canonical?.substituteHint?.fr;

    return {
        name: ingredientName,
        isSpecialized: Boolean(canonical || glossaryEntry),
        canonical,
        glossary: glossaryEntry,
        aliases: Array.from(aliasSet).slice(0, 6),
        description,
        substituteHint,
        whereToFind: canonical ? 'partner' : 'supermarket',
    };
}

/**
 * Analyzes a user's shopping list and splits each item into Specialized (Partner) vs Supermarket basics.
 */
export function analyzeShoppingList(items: ShoppingItem[]): {
    all: AnalyzedShoppingItem[];
    specialized: AnalyzedShoppingItem[];
    supermarket: AnalyzedShoppingItem[];
} {
    const all: AnalyzedShoppingItem[] = items.map((item) => {
        const canonical = matchCanonicalIngredient(item.name);
        return {
            item,
            isSpecialized: Boolean(canonical),
            canonical,
            searchKeyword: canonical ? canonical.searchKeyword : item.name,
            aliases: canonical ? canonical.aliases : [],
        };
    });

    return {
        all,
        specialized: all.filter((a) => a.isSpecialized),
        supermarket: all.filter((a) => !a.isSpecialized),
    };
}

/**
 * Computes the set of canonical specialized ingredient IDs stocked by a grocery or online partner.
 */
export function getPartnerStockTags(partner: Partner): Set<string> {
    const tags = new Set<string>();
    if (partner.type === 'restaurant') return tags;

    // 1. Base tags from culinary universes (default physical groceries = afrique + partial antilles)
    const universes: CulinaryUniverse[] =
        partner.culinaryUniverse && partner.culinaryUniverse.length > 0
            ? partner.culinaryUniverse
            : ['afrique'];

    for (const u of universes) {
        (UNIVERSE_BASE_TAGS[u] || []).forEach((t) => tags.add(t));
    }

    // Physical Afro-Caribbean groceries typically stock fresh/frozen leaves & smoked fish too
    if (partner.type === 'grocery') {
        ['feuilles-manioc', 'ndole', 'djansang', 'bobolo-miondo', 'morue', 'poivre-penja', 'colombo-massale'].forEach((t) =>
            tags.add(t)
        );
    }

    // 2. Explicit extra tags by partner ID
    (PARTNER_EXTRA_TAGS[partner.id] || []).forEach((t) => tags.add(t));

    // 3. Infer additional tags directly from partner specialties & description text
    const blob = normalizeIngredientText(
        `${partner.name} ${partner.description} ${partner.specialties.join(' ')}`
    );
    for (const canonical of CANONICAL_INGREDIENTS) {
        if (canonical.matchPatterns.some((pat) => blob.includes(normalizeIngredientText(pat)))) {
            tags.add(canonical.id);
        }
    }

    return tags;
}

/**
 * Scores a partner against the user's specialized shopping items.
 */
export function evaluatePartnerCoverage(
    partner: Partner,
    specializedItems: AnalyzedShoppingItem[]
): PartnerCoverage | null {
    if (partner.type === 'restaurant' || specializedItems.length === 0) {
        return null;
    }

    const stockTags = getPartnerStockTags(partner);
    const matchedItems: AnalyzedShoppingItem[] = [];
    const missingItems: AnalyzedShoppingItem[] = [];

    for (const analyzed of specializedItems) {
        if (analyzed.canonical && stockTags.has(analyzed.canonical.id)) {
            matchedItems.push(analyzed);
        } else {
            missingItems.push(analyzed);
        }
    }

    return {
        partner,
        matchedItems,
        missingItems,
        matchedCount: matchedItems.length,
        totalSpecialized: specializedItems.length,
        coverageRatio: specializedItems.length > 0 ? matchedItems.length / specializedItems.length : 0,
    };
}

/**
 * When no single store covers 100% of a mixed-continent shopping list (e.g. Panela + Cassava leaves),
 * finds the optimal 2-store combination maximizing total ingredient coverage.
 */
export function findBestTwoStoreCombo(
    coverages: PartnerCoverage[],
    specializedItems: AnalyzedShoppingItem[]
): TwoStoreCombo | null {
    if (specializedItems.length < 2 || coverages.length < 2) return null;

    const sorted = [...coverages]
        .filter((c) => c.matchedCount > 0)
        .sort((a, b) => b.matchedCount - a.matchedCount);

    if (sorted.length < 2) return null;
    const primary = sorted[0];
    if (primary.missingItems.length === 0) return null; // Primary already covers 100%!

    const missingIds = new Set(primary.missingItems.map((m) => m.item.id));
    let bestSecondary: PartnerCoverage | null = null;
    let bestExclusive: AnalyzedShoppingItem[] = [];

    for (let i = 1; i < sorted.length; i++) {
        const candidate = sorted[i];
        const exclusive = candidate.matchedItems.filter((m) => missingIds.has(m.item.id));
        if (exclusive.length > bestExclusive.length) {
            bestExclusive = exclusive;
            bestSecondary = candidate;
        }
    }

    if (!bestSecondary || bestExclusive.length === 0) return null;

    return {
        primary,
        secondary: bestSecondary,
        secondaryExclusiveItems: bestExclusive,
        combinedCount: primary.matchedCount + bestExclusive.length,
        totalSpecialized: specializedItems.length,
    };
}

/**
 * Set of canonical ingredient IDs that truly differentiate specialty shops
 * (beyond universal Afro-Caribbean staples like plantain, okra, palm oil, or ginger).
 */
export const RARE_INGREDIENT_IDS = new Set<string>([
    'feuilles-manioc',
    'ndole',
    'djansang',
    'mbongo',
    'yet-guedj',
    'egusi',
    'yaji-suya',
    'poivre-penja',
    'berbere',
    'fonio',
    'bobolo-miondo',
    'panela',
    'farofa-mandioca',
    'canjiquinha-fuba',
    'harina-pan',
    'achiote-rocou',
    'aji-amarillo',
    'colombo-massale',
    'bois-inde',
    'piment-vegetarien',
    'jerk-seasoning',
    'vanille-bourbon',
    'corossol-pulpes',
    'viande-boucanee',
    'baobab',
    'morue',
]);

export const SUPPORTED_SHOPPING_ZONES = [
    'France',
    'Belgique',
    'Suisse',
    'Royaume-Uni',
    'Canada',
    'États-Unis',
    'Europe',
    'all',
] as const;

export function inferDefaultShoppingZone(userCountry?: string, lang: 'fr' | 'en' | 'pt' = 'fr'): string {
    if (userCountry) {
        const norm = normalizeIngredientText(userCountry);
        if (norm.includes('belg')) return 'Belgique';
        if (norm.includes('suiss') || norm.includes('switz')) return 'Suisse';
        if (norm.includes('canad') || norm.includes('quebec')) return 'Canada';
        if (norm.includes('royaume') || norm.includes('uk') || norm.includes('united kingdom') || norm.includes('angleterre')) return 'Royaume-Uni';
        if (norm.includes('etats-unis') || norm.includes('usa') || norm.includes('united states')) return 'États-Unis';
        if (norm.includes('france') || norm.includes('guadeloupe') || norm.includes('martinique') || norm.includes('reunion')) return 'France';
        if (/(allemagne|espagne|italie|portugal|pays-bas|luxembourg|europe)/.test(norm)) return 'Europe';
    }
    return lang === 'en' ? 'all' : 'France';
}

export function partnerServesZone(partner: Partner, zone: string): boolean {
    if (!zone || zone === 'all') return true;
    const normZone = normalizeIngredientText(zone);
    if (partner.type === 'online') {
        const zones = (partner.deliveryZones || []).map(normalizeIngredientText);
        if (zones.includes(normZone)) return true;
        if (['france', 'belgique', 'suisse'].includes(normZone) && zones.includes('europe')) {
            return true;
        }
        return false;
    }
    return normalizeIngredientText(partner.country) === normZone;
}

/**
 * Deduplicates specialized shopping items by canonical ingredient ID
 * (so "huile de palme" across 4 recipes counts as 1 unique ingredient, not 4!).
 */
export function deduplicateSpecializedItems(
    specializedItems: AnalyzedShoppingItem[]
): AnalyzedShoppingItem[] {
    const seen = new Set<string>();
    const unique: AnalyzedShoppingItem[] = [];
    for (const entry of specializedItems) {
        const key = entry.canonical ? entry.canonical.id : normalizeIngredientText(entry.item.name);
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(entry);
    }
    return unique;
}

/**
 * Ranks local physical groceries & online stores for a specific selection of shopping items:
 * - Deduplicates identical ingredients across recipes (eliminates bloated 82/95 ratios)
 * - Weights rare / differentiating ingredients and fresh/frozen delivery when needed
 * - Filters online shops to the user's active country/zone
 * - Returns concise highlights (max 3 rare items) and qualitative match tiers
 */
export function findTopPartnersForSelection(
    allPartners: Partner[],
    selectedItems: ShoppingItem[],
    options: {
        zone?: string;
        userCoords?: { lat: number; lng: number } | null;
        lang?: 'fr' | 'en' | 'pt';
    } = {}
): ShoppingSelectionMatchResult {
    const lang = options.lang || 'fr';
    const activeZone = options.zone || 'France';
    const analyzed = analyzeShoppingList(selectedItems);
    const uniqueSpecialized = deduplicateSpecializedItems(analyzed.specialized);
    const needsFresh = uniqueSpecialized.some((u) => Boolean(u.canonical?.requiresFresh));

    const buildMatch = (partner: Partner): RankedPartnerMatch | null => {
        if (partner.type === 'restaurant') return null;

        // If user selected only supermarket basics, still rank nearby/zone shops gracefully as 'basic'
        const coverage = evaluatePartnerCoverage(partner, uniqueSpecialized) || {
            partner,
            matchedItems: [],
            missingItems: [],
            matchedCount: 0,
            totalSpecialized: 0,
            coverageRatio: 0,
        };

        const uniqueTotalCount = uniqueSpecialized.length;
        const uniqueMatchedCount = coverage.matchedCount;

        if (uniqueTotalCount > 0 && uniqueMatchedCount === 0) {
            return null;
        }

        const rareMatched = coverage.matchedItems.filter(
            (m) => m.canonical && (m.canonical.isRare || RARE_INGREDIENT_IDS.has(m.canonical.id))
        );
        const hasFreshBonus =
            needsFresh && (partner.type === 'grocery' || Boolean(partner.hasFreshDelivery));

        const tier: MatchTier =
            uniqueTotalCount === 0
                ? 'basic'
                : uniqueMatchedCount === uniqueTotalCount
                ? 'full'
                : coverage.coverageRatio >= 0.6
                ? 'partial'
                : 'basic';

        // Prioritize up to 3 rare ingredients as the differentiating "why this shop?" highlights
        const highlightSource = rareMatched.length > 0 ? rareMatched : coverage.matchedItems;
        const highlights = highlightSource
            .slice(0, 3)
            .map((m) => m.canonical?.label[lang] || m.item.name);

        const missingLabels = coverage.missingItems.map(
            (m) => m.canonical?.label[lang] || m.item.name
        );

        const distanceKm =
            options.userCoords && partner.type === 'grocery'
                ? getDistanceKm(options.userCoords.lat, options.userCoords.lng, partner.lat, partner.lng)
                : null;

        // Smart differentiating score
        let score = 0;
        if (uniqueTotalCount > 0) {
            score += coverage.coverageRatio * 100;
            score += rareMatched.length * 22;
            score += uniqueMatchedCount * 4;
        }
        if (hasFreshBonus) score += 28;
        if (partner.isOfficialPartner) score += 24;
        if (partner.promoCode) score += 8;

        // Slight bonus for exact-country match over broad "Europe" match
        if (
            partner.type === 'online' &&
            activeZone !== 'all' &&
            activeZone !== 'Europe' &&
            (partner.deliveryZones || []).some(
                (z) => normalizeIngredientText(z) === normalizeIngredientText(activeZone)
            )
        ) {
            score += 12;
        }

        return {
            partner,
            coverage,
            tier,
            highlights,
            missingLabels,
            uniqueMatchedCount,
            uniqueTotalCount,
            hasFreshBonus,
            distanceKm,
            score,
        };
    };

    const localGroceries = allPartners
        .filter((p) => p.type === 'grocery' && (activeZone === 'all' || partnerServesZone(p, activeZone) || ['Europe'].includes(activeZone)))
        .map(buildMatch)
        .filter((m): m is RankedPartnerMatch => Boolean(m))
        .sort((a, b) => {
            if (a.distanceKm !== null && b.distanceKm !== null) {
                // Within 15km prefer higher relevance/coverage; otherwise prefer closer grocery
                if (Math.abs(a.distanceKm - b.distanceKm) > 15) {
                    return a.distanceKm - b.distanceKm;
                }
            }
            if (b.score !== a.score) return b.score - a.score;
            if (a.distanceKm !== null && b.distanceKm !== null) return a.distanceKm - b.distanceKm;
            return a.partner.name.localeCompare(b.partner.name);
        });

    const onlineShops = allPartners
        .filter((p) => p.type === 'online' && partnerServesZone(p, activeZone))
        .map(buildMatch)
        .filter((m): m is RankedPartnerMatch => Boolean(m))
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.partner.name.localeCompare(b.partner.name);
        });

    return {
        localGroceries,
        onlineShops,
        uniqueSpecializedCount: uniqueSpecialized.length,
        supermarketBasicsCount: analyzed.supermarket.length,
        needsFresh,
        activeZone,
    };
}

/**
 * Builds a tracked deep-link URL directly to the e-commerce partner's internal search results
 * for a given ingredient keyword so the user never has to type unfamiliar names manually.
 */
export function buildPartnerIngredientSearchUrl(
    partner: Partner,
    searchKeyword: string
): string {
    const template = PARTNER_SEARCH_TEMPLATES[partner.id];
    const cleanKeyword = searchKeyword.trim();
    if (template && cleanKeyword) {
        const rawUrl = template.replace('{q}', encodeURIComponent(cleanKeyword));
        return buildTrackedPartnerUrl(rawUrl, partner.id, 'shopping_assistant');
    }
    if (partner.website) {
        return buildTrackedPartnerUrl(partner.website, partner.id, 'shopping_assistant');
    }
    return '#';
}

/**
 * Builds a pre-filled WhatsApp availability inquiry message for physical groceries
 * (proves real Tonoo traffic to shop owners during the 60-90 day pilot!).
 */
export function buildGroceryWhatsAppCheckUrl(
    partner: Partner,
    items: AnalyzedShoppingItem[],
    lang: 'fr' | 'en' | 'pt' = 'fr'
): string {
    const listText = items
        .map((i) => `• ${i.item.name}${i.item.quantity ? ` (${i.item.quantity})` : ''}`)
        .join('\n');

    const message =
        lang === 'en'
            ? `Hello ${partner.name}! I found your store on the Tonoo app 🍲\nDo you currently have these ingredients in stock?\n\n${listText}\n\nThank you!`
            : lang === 'pt'
            ? `Olá ${partner.name}! Encontrei sua loja no app Tonoo 🍲\nVocês têm esses ingredientes em estoque hoje?\n\n${listText}\n\nObrigado(a)!`
            : `Bonjour ${partner.name} ! Je vous ai trouvé sur l'application Tonoo 🍲\nAvez-vous ces ingrédients en stock aujourd'hui ?\n\n${listText}\n\nMerci beaucoup !`;

    const cleanPhone = (partner.phone || '').replace(/[^\d+]/g, '').replace(/^\+/, '');
    if (cleanPhone.length >= 8) {
        return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    }
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
}
