import type { Recipe } from '../types';

export interface NaturalBaseRecommendation {
    baseId: string;
    baseName: string;
    benefit: string;
    sodiumReduction: string;
}

export interface IngredientSubstitution {
    ingredientName: string;
    keyTerm: string;
    substitute: string;
    tip: string;
}

interface SubstitutionRule {
    patterns: string[];
    keyTerm: string;
    substitute: string;
    tip: string;
    nativeCountries: string[];
}

const SUBSTITUTION_RULES: SubstitutionRule[] = [
    {
        patterns: ['gboma', 'fotètè', 'fotete', 'amarante', 'adémè', 'ademe', 'bitawiri'],
        keyTerm: 'Feuilles africaines (Gboma / Amarante / Adémè)',
        substitute: 'Épinards frais + feuilles de blettes ou chou kale (avec 1/4 d’endive ou pissenlit pour l’amertume du gboma)',
        tip: 'Rayon frais de n’importe quel supermarché ou marché local.',
        nativeCountries: ['Bénin', 'Togo', 'Nigeria', 'Ghana', "Côte d'Ivoire", 'Cameroun'],
    },
    {
        patterns: ['wagashi'],
        keyTerm: 'Fromage Wagashi',
        substitute: 'Fromage Halloumi ferme ou Paneer indien coupé en dés et doré à la poêle',
        tip: 'La texture ferme qui ne fond pas à la cuisson est quasi identique au wagashi béninois.',
        nativeCountries: ['Bénin', 'Togo', 'Nigeria'],
    },
    {
        patterns: ['lanhouin'],
        keyTerm: 'Lanhouin (poisson fermenté)',
        substitute: '2 filets d’anchois écrasés ou 1 c.à.c de sauce poisson (nuoc-mâm) + un morceau de maquereau fumé',
        tip: 'Apporte instantanément la même profondeur marine fermentée (umami).',
        nativeCountries: ['Bénin', 'Togo', 'Ghana'],
    },
    {
        patterns: ['afintin', 'soumbala', 'dawadawa', 'néré'],
        keyTerm: 'Afintin / Soumbala (graines de néré)',
        substitute: '1 c.à.s de pâte de miso brune ou de sauce soja tamari + 1 gousse d’ail confite',
        tip: 'Fermentation protéique similaire pour remplacer les bouillons cubes naturellement.',
        nativeCountries: ['Bénin', 'Togo', 'Mali', 'Burkina Faso', 'Sénégal', "Côte d'Ivoire", 'Guinée', 'Ghana', 'Nigeria'],
    },
    {
        patterns: ['zomi', 'dendê', 'dende', 'huile de palme rouge', 'huile rouge'],
        keyTerm: 'Huile de palme rouge (Zomi / Dendê)',
        substitute: 'Huile neutre (tournesol/arachide) + 1 c.à.c de paprika doux + 1/2 c.à.c de curcuma (ou huile au rocou)',
        tip: 'Pour retrouver la couleur orangée et une note chaleureuse sans huile rouge sous la main.',
        nativeCountries: ['Bénin', 'Togo', 'Nigeria', 'Ghana', "Côte d'Ivoire", 'Cameroun', 'RD Congo', 'Congo', 'Gabon', 'Brésil'],
    },
    {
        patterns: ['akpi'],
        keyTerm: 'Graines d’Akpi',
        substitute: 'Noix de macadamia, noix de cajou crues ou amandes mondées finement mixées',
        tip: 'Épaissit et veloute naturellement les sauces sans farine.',
        nativeCountries: ["Côte d'Ivoire", 'Cameroun', 'Ghana', 'Nigeria'],
    },
    {
        patterns: ['achiote', 'onoto', 'rocou'],
        keyTerm: 'Achiote / Rocou (Onoto)',
        substitute: '1 c.à.c de paprika doux + 1 pincée de curcuma infusés 2 min dans l’huile tiède',
        tip: 'Reproduit fidèlement la robe rouge-dorée et le parfum boisé subtil.',
        nativeCountries: ['Brésil', 'Haïti', 'Guadeloupe', 'Martinique', 'Guyane'],
    },
    {
        patterns: ['chillangua', 'culantro', 'recao', 'coriandre longue'],
        keyTerm: 'Chillangua / Culantro (coriandre longue)',
        substitute: 'Coriandre fraîche classique ciselée + 1/2 zeste de citron vert',
        tip: 'Doublez la dose de coriandre classique pour compenser son parfum plus doux.',
        nativeCountries: ['Guadeloupe', 'Martinique', 'Guyane', 'Haïti'],
    },
    {
        patterns: ['papa seca'],
        keyTerm: 'Papa Seca (pomme de terre séchée)',
        substitute: 'Pommes de terre à chair ferme coupées en petits dés et dorées 10 min au four à sec',
        tip: 'Le passage au four recrée le goût légèrement toasté et la tenue ferme.',
        nativeCountries: [],
    },
    {
        patterns: ['calabaza'],
        keyTerm: 'Courge Calabaza',
        substitute: 'Courge butternut ou potimarron doux',
        tip: 'Même fondant sucré-salé pour velouter les ragoûts caribéens.',
        nativeCountries: ['Haïti', 'Guadeloupe', 'Martinique'],
    },
    {
        patterns: ['scotch bonnet', 'habanero', 'bonda man jak', 'madame jeanette', 'malagueta', 'ají amarillo', 'ají panca', 'aji amarillo', 'aji panca'],
        keyTerm: 'Piment fort traditionnel / Ají',
        substitute: 'Piment oiseau frais ou jalapeño (+ paprika fumé pour l’ají panca, ou poivron jaune + piment doux pour l’ají amarillo)',
        tip: 'Gardez le piment entier sans le percer si vous souhaitez le parfum sans brûlure.',
        nativeCountries: [],
    },
    {
        patterns: ['ndolé', 'ndole'],
        keyTerm: 'Feuilles de Ndolé',
        substitute: 'Feuilles d’épinards frais blanchies + 1 poignée de fanes de radis ou d’endives cuites',
        tip: 'Permet de retrouver la belle amertume végétale caractéristique.',
        nativeCountries: ['Cameroun'],
    },
    {
        patterns: ['feuilles de manioc', 'saka', 'pondu'],
        keyTerm: 'Feuilles de manioc pilées',
        substitute: 'Épinards frais + feuilles de blettes hachées très finement (ou surgelées en épicerie exotique)',
        tip: 'En Europe ou Amérique du Nord, les sachets surgelés de feuilles de manioc se trouvent aussi facilement en boutique afro-asiatique.',
        nativeCountries: ['RD Congo', 'Congo', 'Cameroun', 'Gabon', 'Madagascar', 'Côte d\'Ivoire'],
    },
    {
        patterns: ['akassa', 'akumé', 'akume', 'pâte de maïs fermentée'],
        keyTerm: 'Maïs fermenté (Akassa / Akumé)',
        substitute: 'Polenta blanche ou semoule fine de maïs + 1 c.à.s de yaourt nature ou filet de citron',
        tip: 'La pointe de yaourt ou citron reproduit la fraîcheur lactique de la fermentation.',
        nativeCountries: ['Bénin', 'Togo', 'Ghana'],
    },
    {
        patterns: ['oranges amères', 'orange amère'],
        keyTerm: 'Jus d’oranges amères (Sour Orange)',
        substitute: 'Mélange à parts égales : 1/2 jus d’orange douce + 1/2 jus de citron vert + un trait de pamplemousse',
        tip: 'Astuce classique de la diaspora haïtienne et cubaine à l’étranger.',
        nativeCountries: ['Haïti', 'Guadeloupe', 'Martinique'],
    },
    {
        patterns: ['cornilles', 'black-eyed peas', 'niébé', 'niebe'],
        keyTerm: 'Haricots cornilles / Niébé',
        substitute: 'Haricots blancs coco ou pois chiche cuits (ou rayon cuisines du monde des grands supermarchés)',
        tip: 'À faire tremper une nuit si achetés secs.',
        nativeCountries: ['Bénin', 'Togo', 'Nigeria', 'Sénégal', 'Mali', 'Ghana'],
    },
];

export function isSavoryRecipe(recipe: Recipe): boolean {
    if (recipe.id.startsWith('base-naturel')) return false;
    if (recipe.tags?.includes('sucre') && !recipe.tags?.includes('viande') && !recipe.tags?.includes('poisson-fruits-de-mer')) {
        return false;
    }
    return true;
}

export function getNaturalAntiCubeRecommendation(recipe: Recipe): NaturalBaseRecommendation {
    const ingStr = recipe.ingredients.map((i) => i.name.toLowerCase()).join(' ') + ' ' + recipe.title.toLowerCase();

    if (
        recipe.tags?.includes('poisson-fruits-de-mer') ||
        ingStr.includes('poisson') ||
        ingStr.includes('crevette') ||
        ingStr.includes('crabe') ||
        ingStr.includes('morue')
    ) {
        return {
            baseId: 'base-naturel-marin-akpi',
            baseName: "Condiment Marin & Émulsion d'Akpi",
            benefit: 'Remplace les cubes crevette par de vraies écrevisses séchées, fretin et graines d’akpi torréfiées.',
            sodiumReduction: '-65% de sodium vs cube industriel',
        };
    }

    if (
        ingStr.includes('gombo') ||
        ingStr.includes('gboma') ||
        ingStr.includes('feuilles') ||
        ingStr.includes('ndolé') ||
        ingStr.includes('saka') ||
        ingStr.includes('févi') ||
        ingStr.includes('fétri')
    ) {
        return {
            baseId: 'base-naturel-tucupi-preto',
            baseName: 'Tucupi Preto ou Cube Fumé au Poivre de Selim',
            benefit: 'Profondeur umami 100% végétale issue de la réduction de manioc et d’épices fumées, zéro glutamate E621.',
            sodiumReduction: '-60% de sodium vs bouillon classique',
        };
    }

    if (recipe.tags?.includes('volaille') || ingStr.includes('poulet') || ingStr.includes('pintade')) {
        return {
            baseId: 'base-naturel-poulet',
            baseName: 'Base Naturelle Volaille & Curcuma (Sans Cube)',
            benefit: 'Mélange doré d’herbes, ail rôti, curcuma et poivre blanc sans additifs chimiques.',
            sodiumReduction: '-60% de sodium • 0 additif E621',
        };
    }

    return {
        baseId: 'base-naturel-soumbala-or',
        baseName: "Poudre d'Or : Soumbala (Afintin) & Kuli-Kuli",
        benefit: 'Protéines fermentées de néré, arachide déshuilée et curcuma activé pour un goût corsé authentique.',
        sodiumReduction: '-65% de sodium • 100% naturel',
    };
}

export function ingredientUsesIndustrialBouillon(ingredientName: string): boolean {
    return /\b(bouillon|cube|maggi|jumbo|fond de)\b/i.test(ingredientName);
}

export function getSubstitutionsForRecipe(recipe: Recipe, userCountry?: string): {
    substitutions: IngredientSubstitution[];
    isLocalContext: boolean;
} {
    const matched: IngredientSubstitution[] = [];
    const seenKeys = new Set<string>();

    for (const ing of recipe.ingredients) {
        const lower = ing.name.toLowerCase();
        for (const rule of SUBSTITUTION_RULES) {
            if (seenKeys.has(rule.keyTerm)) continue;
            if (rule.patterns.some((p) => lower.includes(p))) {
                seenKeys.add(rule.keyTerm);
                matched.push({
                    ingredientName: ing.name,
                    keyTerm: rule.keyTerm,
                    substitute: rule.substitute,
                    tip: rule.tip,
                });
                break;
            }
        }
    }

    // Check if the user's country is already one of the recipe's native/local countries
    const originLower = recipe.origin.toLowerCase();
    const isLocalContext = Boolean(userCountry && originLower.includes(userCountry.toLowerCase()));

    return {
        substitutions: matched,
        isLocalContext,
    };
}
