import type { Recipe } from '../types';
import i18n from '../i18n';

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

interface LocalizedEntry {
    keyTerm: string;
    substitute: string;
    tip: string;
}

interface SubstitutionRule {
    patterns: string[];
    fr: LocalizedEntry;
    en: LocalizedEntry;
    pt: LocalizedEntry;
}

const SUBSTITUTION_RULES: SubstitutionRule[] = [
    {
        patterns: ['gboma', 'fotètè', 'fotete', 'amarante', 'amaranth', 'adémè', 'ademe', 'bitawiri', 'nightshade'],
        fr: {
            keyTerm: 'Feuilles africaines (Gboma / Amarante / Adémè)',
            substitute: 'Épinards frais + feuilles de blettes ou chou kale (avec 1/4 d’endive ou pissenlit pour l’amertume du gboma)',
            tip: 'Rayon frais de n’importe quel supermarché ou marché local.',
        },
        en: {
            keyTerm: 'African leafy greens (Gboma / Amaranth / Adémè)',
            substitute: 'Fresh spinach + Swiss chard or kale leaves (with a little endive or dandelion greens to mirror gboma’s gentle bitterness)',
            tip: 'Available in the fresh produce aisle of any local supermarket.',
        },
        pt: {
            keyTerm: 'Folhas africanas (Gboma / Amaranto / Adémè)',
            substitute: 'Espinafre fresco + acelga ou couve (com um toque de escarola ou chicória para lembrar o amargor do gboma)',
            tip: 'Fácil de encontrar na feira ou hortifrúti de qualquer supermercado.',
        },
    },
    {
        patterns: ['wagashi'],
        fr: {
            keyTerm: 'Fromage Wagashi',
            substitute: 'Fromage Halloumi ferme ou Paneer indien coupé en dés et doré à la poêle',
            tip: 'La texture ferme qui ne fond pas à la cuisson est quasi identique au wagashi béninois.',
        },
        en: {
            keyTerm: 'Wagashi Cheese',
            substitute: 'Firm Halloumi or Indian Paneer cut into cubes and pan-seared',
            tip: 'Its firm non-melting texture closely matches traditional Beninese wagashi.',
        },
        pt: {
            keyTerm: 'Queijo Wagashi',
            substitute: 'Queijo Coalho firme, Halloumi ou Paneer cortado em cubos e grelhado',
            tip: 'A textura firme que não derrete no cozimento é praticamente idêntica ao wagashi.',
        },
    },
    {
        patterns: ['lanhouin', 'fermented fish', 'peixe fermentado'],
        fr: {
            keyTerm: 'Lanhouin (poisson fermenté)',
            substitute: '2 filets d’anchois écrasés ou 1 c.à.c de sauce poisson (nuoc-mâm) + un morceau de maquereau fumé',
            tip: 'Apporte instantanément la même profondeur marine fermentée (umami).',
        },
        en: {
            keyTerm: 'Lanhouin (fermented fish)',
            substitute: '2 mashed anchovy fillets or 1 tsp fish sauce + a piece of smoked mackerel',
            tip: 'Delivers the same rich, savory marine umami depth.',
        },
        pt: {
            keyTerm: 'Lanhouin (peixe fermentado)',
            substitute: '2 filés de anchova amassados ou 1 col. de chá de molho de peixe + cavala defumada',
            tip: 'Garante a mesma profundidade marinha fermentada (umami).',
        },
    },
    {
        patterns: ['afintin', 'soumbala', 'dawadawa', 'néré', 'locust bean', 'alferce'],
        fr: {
            keyTerm: 'Afintin / Soumbala (graines de néré)',
            substitute: '1 c.à.s de pâte de miso brune ou de sauce soja tamari + 1 gousse d’ail confite',
            tip: 'Fermentation protéique similaire pour remplacer les bouillons cubes naturellement.',
        },
        en: {
            keyTerm: 'Afintin / Soumbala (fermented locust beans)',
            substitute: '1 tbsp dark miso paste or tamari soy sauce + 1 roasted garlic clove',
            tip: 'Similar protein fermentation to replace industrial stock cubes naturally.',
        },
        pt: {
            keyTerm: 'Afintin / Soumbala (grãos fermentados)',
            substitute: '1 col. de sopa de missô escuro ou shoyu artesanal + 1 dente de alho assado',
            tip: 'Fermentação natural rica em umami para substituir caldos prontos.',
        },
    },
    {
        patterns: ['zomi', 'dendê', 'dende', 'huile de palme rouge', 'huile rouge', 'red palm oil', 'azeite de dendê', 'óleo de palma'],
        fr: {
            keyTerm: 'Huile de palme rouge (Zomi / Dendê)',
            substitute: 'Huile neutre (tournesol/arachide) + 1 c.à.c de paprika doux + 1/2 c.à.c de curcuma (ou huile au rocou)',
            tip: 'Pour retrouver la couleur orangée et une note chaleureuse sans huile rouge sous la main.',
        },
        en: {
            keyTerm: 'Red Palm Oil (Zomi / Dendê)',
            substitute: 'Neutral oil (sunflower/peanut) + 1 tsp sweet paprika + 1/2 tsp turmeric (or annatto oil)',
            tip: 'Recreates the warm amber hue and earthy warmth when red palm oil isn’t on hand.',
        },
        pt: {
            keyTerm: 'Azeite de Dendê (Zomi)',
            substitute: 'Óleo vegetal neutro + 1 col. de chá de colorau (urucum) + 1/2 col. de cúrcuma',
            tip: 'Reproduz a cor alaranjada e o calor aromático caso não encontre dendê.',
        },
    },
    {
        patterns: ['akpi'],
        fr: {
            keyTerm: 'Graines d’Akpi',
            substitute: 'Noix de macadamia, noix de cajou crues ou amandes mondées finement mixées',
            tip: 'Épaissit et veloute naturellement les sauces sans farine.',
        },
        en: {
            keyTerm: 'Akpi Seeds',
            substitute: 'Finely blended macadamia nuts, raw cashews, or blanched almonds',
            tip: 'Naturally thickens and gives sauces a velvety richness without flour.',
        },
        pt: {
            keyTerm: 'Sementes de Akpi',
            substitute: 'Castanha-de-caju crua, macadâmia ou amêndoas bem trituradas',
            tip: 'Espessa e aveluda naturalmente os molhos sem farinha.',
        },
    },
    {
        patterns: ['achiote', 'onoto', 'rocou', 'annatto', 'urucum'],
        fr: {
            keyTerm: 'Achiote / Rocou (Onoto)',
            substitute: '1 c.à.c de paprika doux + 1 pincée de curcuma infusés 2 min dans l’huile tiède',
            tip: 'Reproduit fidèlement la robe rouge-dorée et le parfum boisé subtil.',
        },
        en: {
            keyTerm: 'Achiote / Annatto',
            substitute: '1 tsp sweet paprika + a pinch of turmeric gently warmed in oil for 2 minutes',
            tip: 'Faithfully reproduces the golden-red color and subtle earthy aroma.',
        },
        pt: {
            keyTerm: 'Achiote / Urucum (Onoto)',
            substitute: 'Colorau brasileiro ou 1 col. de chá de páprica doce + cúrcuma no óleo morno',
            tip: 'Reproduz com precisão a cor vermelho-dourada característica.',
        },
    },
    {
        patterns: ['chillangua', 'culantro', 'recao', 'coriandre longue'],
        fr: {
            keyTerm: 'Chillangua / Culantro (coriandre longue)',
            substitute: 'Coriandre fraîche classique ciselée + 1/2 zeste de citron vert',
            tip: 'Doublez la dose de coriandre classique pour compenser son parfum plus doux.',
        },
        en: {
            keyTerm: 'Chillangua / Culantro (long coriander)',
            substitute: 'Fresh cilantro chopped finely + half a lime’s zest',
            tip: 'Use double the amount of regular cilantro to match culantro’s intensity.',
        },
        pt: {
            keyTerm: 'Chillangua / Coentro-do-pará (Culantro)',
            substitute: 'Coentro fresco tradicional picado + raspas de meio limão-taiti',
            tip: 'Dobre a quantidade de coentro comum para compensar a suavidade.',
        },
    },
    {
        patterns: ['papa seca', 'dried potato', 'batata seca'],
        fr: {
            keyTerm: 'Papa Seca (pomme de terre séchée)',
            substitute: 'Pommes de terre à chair ferme coupées en petits dés et dorées 10 min au four à sec',
            tip: 'Le passage au four recrée le goût légèrement toasté et la tenue ferme.',
        },
        en: {
            keyTerm: 'Papa Seca (dried Andean potato)',
            substitute: 'Waxy potatoes diced small and dry-roasted in the oven for 10 min',
            tip: 'Dry-roasting recreates the nutty toasted flavor and firm bite.',
        },
        pt: {
            keyTerm: 'Papa Seca (batata desidratada)',
            substitute: 'Batatas firmes cortadas em cubinhos e assadas secas ao forno por 10 min',
            tip: 'Tostar no forno recria o aroma amendoado e a textura firme.',
        },
    },
    {
        patterns: ['calabaza'],
        fr: {
            keyTerm: 'Courge Calabaza',
            substitute: 'Courge butternut ou potimarron doux',
            tip: 'Même fondant sucré-salé pour velouter les ragoûts caribéens.',
        },
        en: {
            keyTerm: 'Calabaza Squash',
            substitute: 'Butternut squash or kabocha pumpkin',
            tip: 'Same sweet-savory creaminess to enrich Caribbean stews.',
        },
        pt: {
            keyTerm: 'Abóbora Calabaza',
            substitute: 'Abóbora cabotiã ou abóbora-menina',
            tip: 'Mesma cremosidade adocicada para encorpar ensopados caribenhos.',
        },
    },
    {
        patterns: ['scotch bonnet', 'habanero', 'bonda man jak', 'madame jeanette', 'malagueta', 'ají amarillo', 'ají panca', 'aji amarillo', 'aji panca', 'piment fort'],
        fr: {
            keyTerm: 'Piment fort traditionnel / Ají',
            substitute: 'Piment oiseau frais ou jalapeño (+ paprika fumé pour l’ají panca, ou poivron jaune + piment doux pour l’ají amarillo)',
            tip: 'Gardez le piment entier sans le percer si vous souhaitez le parfum sans brûlure.',
        },
        en: {
            keyTerm: 'Traditional Chili / Scotch Bonnet / Ají',
            substitute: 'Fresh bird’s eye chili or jalapeño (+ smoked paprika for ají panca, or yellow bell pepper + mild chili for ají amarillo)',
            tip: 'Drop the chili in whole without piercing to infuse aroma without excessive heat.',
        },
        pt: {
            keyTerm: 'Pimenta Tradicional / Habanero / Ají',
            substitute: 'Pimenta dedo-de-moça, malagueta ou jalapeño (+ páprica defumada para ají panca)',
            tip: 'Coloque a pimenta inteira sem furar para perfumar suavemente sem arder demais.',
        },
    },
    {
        patterns: ['ndolé', 'ndole'],
        fr: {
            keyTerm: 'Feuilles de Ndolé',
            substitute: 'Feuilles d’épinards frais blanchies + 1 poignée de fanes de radis ou d’endives cuites',
            tip: 'Permet de retrouver la belle amertume végétale caractéristique.',
        },
        en: {
            keyTerm: 'Ndolé (Bitterleaf)',
            substitute: 'Blanched fresh spinach + a handful of radish greens or cooked Belgian endive',
            tip: 'Captures the signature balanced herbal bitterness.',
        },
        pt: {
            keyTerm: 'Folhas de Ndolé',
            substitute: 'Espinafre fresco escaldado + folhas de rabanete ou chicória cozida',
            tip: 'Reproduz o equilíbrio característico entre cremosidade e leve amargor.',
        },
    },
    {
        patterns: ['feuilles de manioc', 'cassava leaves', 'folhas de mandioca', 'saka', 'pondu'],
        fr: {
            keyTerm: 'Feuilles de manioc pilées',
            substitute: 'Épinards frais + feuilles de blettes hachées très finement (ou surgelées en épicerie exotique)',
            tip: 'En Europe ou Amérique du Nord, les sachets surgelés de feuilles de manioc se trouvent aussi facilement en boutique afro-asiatique.',
        },
        en: {
            keyTerm: 'Pounded Cassava Leaves',
            substitute: 'Fresh spinach + finely minced Swiss chard (or frozen cassava leaves from Afro-Asian markets)',
            tip: 'Frozen bags of pre-pounded cassava leaves are widely stocked in specialty grocers.',
        },
        pt: {
            keyTerm: 'Folhas de Mandioca Piladas',
            substitute: 'Espinafre fresco + acelga ou couve bem picadinha (ou folhas de mandioca congeladas)',
            tip: 'Cozinhe bem para atingir a textura macia e aveludada.',
        },
    },
    {
        patterns: ['akassa', 'akumé', 'akume', 'pâte de maïs fermentée', 'fermented corn'],
        fr: {
            keyTerm: 'Maïs fermenté (Akassa / Akumé)',
            substitute: 'Polenta blanche ou semoule fine de maïs + 1 c.à.s de yaourt nature ou filet de citron',
            tip: 'La pointe de yaourt ou citron reproduit la fraîcheur lactique de la fermentation.',
        },
        en: {
            keyTerm: 'Fermented Corn Dough (Akassa / Akumé)',
            substitute: 'Fine white polenta / cornmeal + 1 tbsp plain yogurt or a squeeze of lemon',
            tip: 'A touch of yogurt or lemon recreates the subtle tangy fermented brightness.',
        },
        pt: {
            keyTerm: 'Massa de Milho Fermentada (Akassa / Akumé)',
            substitute: 'Fubá fino branco ou polenta + 1 col. de sopa de iogurte natural ou gotas de limão',
            tip: 'O toque de iogurte ou limão recria a acidez suave da fermentação.',
        },
    },
    {
        patterns: ['oranges amères', 'orange amère', 'sour orange', 'laranjas azedas'],
        fr: {
            keyTerm: 'Jus d’oranges amères (Sour Orange)',
            substitute: 'Mélange à parts égales : 1/2 jus d’orange douce + 1/2 jus de citron vert + un trait de pamplemousse',
            tip: 'Astuce classique de la diaspora haïtienne et cubaine à l’étranger.',
        },
        en: {
            keyTerm: 'Sour / Bitter Orange Juice',
            substitute: 'Equal mix: 1/2 sweet orange juice + 1/2 lime juice + a splash of grapefruit juice',
            tip: 'Classic Haitian and Cuban diaspora kitchen hack abroad.',
        },
        pt: {
            keyTerm: 'Suco de Laranja Azeda',
            substitute: 'Mistura em partes iguais de suco de laranja doce + limão-taiti + toque de toranja',
            tip: 'Truque clássico da diáspora caribenha fora da ilha.',
        },
    },
    {
        patterns: ['cornilles', 'black-eyed peas', 'niébé', 'niebe', 'feijão-fradinho'],
        fr: {
            keyTerm: 'Haricots cornilles / Niébé',
            substitute: 'Haricots blancs coco ou pois chiche cuits (ou rayon cuisines du monde des grands supermarchés)',
            tip: 'À faire tremper une nuit si achetés secs.',
        },
        en: {
            keyTerm: 'Black-Eyed Peas / Cowpeas',
            substitute: 'Navy beans or cooked chickpeas (or dried black-eyed peas from the international aisle)',
            tip: 'Soak overnight if using dried beans.',
        },
        pt: {
            keyTerm: 'Feijão-Fradinho / Niébé',
            substitute: 'Feijão-fradinho seco comum (muito popular no Brasil) ou feijão branco',
            tip: 'Deixe de molho na véspera se usar o grão seco.',
        },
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
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase() as 'fr' | 'en' | 'pt';
    const ingStr = recipe.ingredients.map((i) => i.name.toLowerCase()).join(' ') + ' ' + recipe.title.toLowerCase();

    const copy = {
        seafood: {
            fr: {
                baseName: "Condiment Marin & Émulsion d'Akpi",
                benefit: 'Remplace les cubes crevette par de vraies écrevisses séchées, fretin et graines d’akpi torréfiées.',
                sodiumReduction: '-65% de sodium vs cube industriel',
            },
            en: {
                baseName: 'Marine Condiment & Akpi Emulsion',
                benefit: 'Replaces shrimp cubes with real dried crayfish, smoked minnows, and roasted akpi seeds.',
                sodiumReduction: '-65% sodium vs stock cube',
            },
            pt: {
                baseName: 'Condimento Marinho & Emulsão de Akpi',
                benefit: 'Substitui cubos de camarão por camarões secos reais, peixe defumado e sementes de akpi.',
                sodiumReduction: '-65% sódio vs cubo pronto',
            },
        },
        leafy: {
            fr: {
                baseName: 'Tucupi Preto ou Cube Fumé au Poivre de Selim',
                benefit: 'Profondeur umami 100% végétale issue de la réduction de manioc et d’épices fumées, zéro glutamate E621.',
                sodiumReduction: '-60% de sodium vs bouillon classique',
            },
            en: {
                baseName: 'Tucupi Preto or Smoked Selim Pepper Base',
                benefit: '100% plant-based umami depth from reduced cassava juice and smoked spices, zero MSG E621.',
                sodiumReduction: '-60% sodium vs stock cube',
            },
            pt: {
                baseName: 'Tucupi Preto ou Caldo Defumado de Selim',
                benefit: 'Profundidade umami 100% vegetal vinda da redução de mandioca e especiarias, zero glutamato E621.',
                sodiumReduction: '-60% sódio vs caldo pronto',
            },
        },
        poultry: {
            fr: {
                baseName: 'Base Naturelle Volaille & Curcuma (Sans Cube)',
                benefit: 'Mélange doré d’herbes, ail rôti, curcuma et poivre blanc sans additifs chimiques.',
                sodiumReduction: '-60% de sodium • 0 additif E621',
            },
            en: {
                baseName: 'Natural Poultry & Turmeric Base (Cube-Free)',
                benefit: 'Golden blend of herbs, roasted garlic, turmeric, and white pepper with zero synthetic additives.',
                sodiumReduction: '-60% sodium • 0 E621 additives',
            },
            pt: {
                baseName: 'Base Natural de Aves & Cúrcuma (Sem Caldo)',
                benefit: 'Mistura dourada de ervas, alho assado, cúrcuma e pimenta branca sem aditivos químicos.',
                sodiumReduction: '-60% sódio • 0 aditivos E621',
            },
        },
        universal: {
            fr: {
                baseName: "Poudre d'Or : Soumbala (Afintin) & Kuli-Kuli",
                benefit: 'Protéines fermentées de néré, arachide déshuilée et curcuma activé pour un goût corsé authentique.',
                sodiumReduction: '-65% de sodium • 100% naturel',
            },
            en: {
                baseName: 'Golden Powder: Soumbala (Afintin) & Kuli-Kuli',
                benefit: 'Fermented locust bean proteins, defatted peanut cake, and activated turmeric for bold natural flavor.',
                sodiumReduction: '-65% sodium • 100% natural',
            },
            pt: {
                baseName: 'Pó de Ouro: Soumbala (Afintin) & Kuli-Kuli',
                benefit: 'Proteínas fermentadas de néré, amendoim torrado e cúrcuma ativada para sabor autêntico.',
                sodiumReduction: '-65% sódio • 100% natural',
            },
        },
    };

    const pick = (cat: keyof typeof copy) => copy[cat][lang] || copy[cat].fr;

    if (
        recipe.tags?.includes('poisson-fruits-de-mer') ||
        ingStr.includes('poisson') ||
        ingStr.includes('fish') ||
        ingStr.includes('peixe') ||
        ingStr.includes('crevette') ||
        ingStr.includes('shrimp') ||
        ingStr.includes('camar') ||
        ingStr.includes('crabe') ||
        ingStr.includes('morue') ||
        ingStr.includes('cod') ||
        ingStr.includes('bacalhau')
    ) {
        return { baseId: 'base-naturel-marin-akpi', ...pick('seafood') };
    }

    if (
        ingStr.includes('gombo') ||
        ingStr.includes('okra') ||
        ingStr.includes('quiabo') ||
        ingStr.includes('gboma') ||
        ingStr.includes('feuilles') ||
        ingStr.includes('leaves') ||
        ingStr.includes('folhas') ||
        ingStr.includes('ndolé') ||
        ingStr.includes('ndole') ||
        ingStr.includes('saka') ||
        ingStr.includes('efo') ||
        ingStr.includes('févi') ||
        ingStr.includes('fétri')
    ) {
        return { baseId: 'base-naturel-tucupi-preto', ...pick('leafy') };
    }

    if (recipe.tags?.includes('volaille') || ingStr.includes('poulet') || ingStr.includes('chicken') || ingStr.includes('frango') || ingStr.includes('pintade')) {
        return { baseId: 'base-naturel-poulet', ...pick('poultry') };
    }

    return { baseId: 'base-naturel-soumbala-or', ...pick('universal') };
}

export function ingredientUsesIndustrialBouillon(ingredientName: string): boolean {
    return /\b(bouillon|cube|cubes|maggi|jumbo|fond de|stock|broth|caldo)\b/i.test(ingredientName);
}

export function getSubstitutionsForRecipe(recipe: Recipe, userCountry?: string): {
    substitutions: IngredientSubstitution[];
    isLocalContext: boolean;
} {
    const lang = (i18n.language || 'fr').slice(0, 2).toLowerCase() as 'fr' | 'en' | 'pt';
    const matched: IngredientSubstitution[] = [];
    const seenKeys = new Set<string>();

    for (const ing of recipe.ingredients) {
        const lower = ing.name.toLowerCase();
        for (const rule of SUBSTITUTION_RULES) {
            const loc = rule[lang] || rule.fr;
            if (seenKeys.has(loc.keyTerm)) continue;
            if (rule.patterns.some((p) => lower.includes(p))) {
                seenKeys.add(loc.keyTerm);
                matched.push({
                    ingredientName: ing.name,
                    keyTerm: loc.keyTerm,
                    substitute: loc.substitute,
                    tip: loc.tip,
                });
                break;
            }
        }
    }

    const originLower = recipe.origin.toLowerCase();
    const isLocalContext = Boolean(userCountry && originLower.includes(userCountry.toLowerCase()));

    return {
        substitutions: matched,
        isLocalContext,
    };
}
