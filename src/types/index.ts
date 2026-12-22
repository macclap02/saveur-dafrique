export interface Ingredient {
    name: string;
    quantity: string;
}

export interface Step {
    order: number;
    description: string;
    duration?: number; // minutes
    stepNumber?: number;
    title?: string;
    instruction?: string;
    durationMinutes?: number | null;
    tip?: string | null;
}

export interface AtomicStep {
    stepNumber: number;
    title: string;
    instruction: string;
    durationMinutes: number | null;
    tip: string | null;
}

export interface RecipeVariant {
    name: string;
    protein: string;
    adaptation: string;
    tag?: 'viande' | 'volaille' | 'poisson-fruits-de-mer' | 'vegetarien' | 'vegan';
}

export interface Recipe {
    id: string;
    title: string;
    origin: string;
    region: 'Afrique' | 'Amérique du Nord' | 'Amérique du Sud' | 'Caraïbes et Antilles' | 'Océan Indien';
    image: string;
    prepTime: number; // minutes
    cookTime: number; // minutes
    servings: number;
    difficulty: 'Facile' | 'Moyen' | 'Difficile';
    ingredients: Ingredient[];
    utensils: string[];
    steps: Step[];
    suggestedAccompaniments?: string[]; // For sauces: what to serve with
    relatedRecipes?: string[]; // IDs of related recipes
    practicalTips?: string[]; // Practical cooking tips
    intro?: string; // Evocative "mise en bouche"
    description?: string; // Historical context and origin story
    tags?: ('viande' | 'volaille' | 'poisson-fruits-de-mer' | 'vegetarien' | 'vegan' | 'grillades' | 'sucre')[];
    aliases?: string[]; // Regional names and cultural equivalents (e.g., Atassi, Ayimolou, Agoun)
    variants?: RecipeVariant[]; // Protein / dietary variations without duplicating full recipes
}

export type PartnerType = 'grocery' | 'restaurant' | 'online';

export type CulinaryUniverse = 'afrique' | 'antilles-ocean-indien' | 'bresil-latino';

export interface Partner {
    id: string;
    name: string;
    type: PartnerType;
    city: string;
    country: string;
    neighborhood: string;
    address: string;
    lat: number;
    lng: number;
    phone?: string;
    hours?: string;
    description: string;
    specialties: string[];
    image: string;
    isOfficialPartner: boolean;
    tonooBadge?: string;
    // E-commerce & monetization fields
    website?: string;
    deliveryZones?: string[];
    deliveryModes?: string[];
    hasFreshDelivery?: boolean;
    culinaryUniverse?: CulinaryUniverse[];
    promoCode?: string;
    promoLabel?: string;
}
