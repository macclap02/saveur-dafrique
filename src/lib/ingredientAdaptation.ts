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
    excludePatterns?: string[];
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
        patterns: ['akpi', 'djansang', 'njansang', 'njangsa', 'djangsang'],
        fr: {
            keyTerm: 'Graines d’Akpi / Djansang (Njansang)',
            substitute: 'Noix de macadamia, noix de cajou crues ou amandes mondées légèrement torréfiées à sec et finement mixées',
            tip: 'Épice oléagineuse des forêts d’Afrique centrale : ces oléagineux reproduisent son velouté et sa liaison naturelle sans farine.',
        },
        en: {
            keyTerm: 'Akpi / Djansang (Njansang) Seeds',
            substitute: 'Lightly dry-toasted macadamia nuts, raw cashews, or blanched almonds blended very finely',
            tip: 'A rainforest seed from Central Africa: these nuts recreate its nutty aroma and natural velvety thickening.',
        },
        pt: {
            keyTerm: 'Sementes de Akpi / Djansang (Njansang)',
            substitute: 'Castanha-de-caju crua, macadâmia ou amêndoas levemente tostadas e bem trituradas',
            tip: 'Semente das florestas da África Central: essas oleaginosas reproduzem a cremosidade e o sabor amendoado.',
        },
    },
    {
        patterns: ['mbongo', 'bongo'],
        fr: {
            keyTerm: 'Épice noire de Mbongo (forêt d’Afrique centrale)',
            substitute: '1 c.à.c de quatre-épices (piment de la Jamaïque) + 1/2 c.à.c de cumin torréfié + 1/2 c.à.c de cacao pur non sucré grillé à sec + 1 clou de girofle + poivre noir',
            tip: 'Introuvable hors d’Afrique centrale : ce mélange torréfié recrée la robe sombre et les notes boisées-fumées du mbongo.',
        },
        en: {
            keyTerm: 'Mbongo Black Forest Spice (Central Africa)',
            substitute: '1 tsp allspice + 1/2 tsp toasted cumin + 1/2 tsp dry-toasted unsweetened cocoa powder + 1 clove + black pepper',
            tip: 'Rare outside Central Africa: dry-toasting this blend mirrors Mbongo’s dark hue and smoky-woody depth.',
        },
        pt: {
            keyTerm: 'Especiaria Negra Mbongo (floresta da África Central)',
            substitute: '1 col. de chá de pimenta-da-jamaica + 1/2 col. de chá de cominho tostado + 1/2 col. de chá de cacau puro tostado + 1 cravo + pimenta-do-reino',
            tip: 'Rara fora da África Central: essa mistura tostada recria a cor escura e as notas amadeiradas e defumadas.',
        },
    },
    {
        patterns: ['pèbè', 'pebe', 'ehuru', 'fausse muscade', 'calabash nutmeg', 'monodora'],
        fr: {
            keyTerm: 'Pèbè / Ehuru (noix de muscade africaine)',
            substitute: '1/2 c.à.c de noix de muscade fraîchement râpée + 1/2 c.à.c de cumin et poivre noir légèrement torréfiés à sec',
            tip: 'Graine aromatique des forêts d’Afrique centrale, facile à approcher avec de la muscade chaude et une pointe de cumin grillé.',
        },
        en: {
            keyTerm: 'Pèbè / Ehuru (African Calabash Nutmeg)',
            substitute: '1/2 tsp freshly grated nutmeg + 1/2 tsp lightly dry-toasted cumin and black pepper',
            tip: 'A Central African rainforest spice closely approximated by warm nutmeg paired with toasted cumin.',
        },
        pt: {
            keyTerm: 'Pèbè / Ehuru (Noz-moscada africana)',
            substitute: '1/2 col. de chá de noz-moscada ralada na hora + 1/2 col. de chá de cominho e pimenta-do-reino tostados',
            tip: 'Especiaria das florestas da África Central, bem substituída por noz-moscada fresca com cominho tostado.',
        },
    },
    {
        patterns: ['rondelle', 'hiomi', 'arbre à ail', 'arbre a ail', 'garlic tree'],
        fr: {
            keyTerm: 'Rondelle / Hiomi (écorce d’arbre à ail)',
            substitute: '2 gousses d’ail rôties + 1/2 c.à.c d’oignon frit séché + 1 pincée de fenugrec ou poivre fumé',
            tip: 'Écorce forestière camerounaise très puissante : l’ail rôti avec un soupçon de fenugrec rappelle son parfum sauvage.',
        },
        en: {
            keyTerm: 'Rondelle / Hiomi (Country Onion / Garlic Tree Bark)',
            substitute: '2 roasted garlic cloves + 1/2 tsp crispy fried shallots/onion + a pinch of fenugreek or smoked pepper',
            tip: 'A potent Central African forest bark: roasted garlic with a pinch of fenugreek echoes its wild savory punch.',
        },
        pt: {
            keyTerm: 'Rondelle / Hiomi (casca de árvore-do-alho)',
            substitute: '2 dentes de alho assados + 1/2 col. de chá de cebola frita crocante + pitada de feno-grego ou pimenta defumada',
            tip: 'Casca aromática das florestas centrais: alho assado com feno-grego lembra seu aroma intenso.',
        },
    },
    {
        patterns: ['selim', 'sélim', 'uda', 'hwentia', 'souzi', 'kankankan', 'kieng'],
        fr: {
            keyTerm: 'Poivre de Sélim / Uda / Kani (gousses forestières)',
            substitute: '1/2 c.à.c de poivre noir concassé + 1 gousse de cardamome noire (ou 1 clou de girofle + 1 feuille de laurier + 1 pincée de muscade)',
            tip: 'Apporte la même note boisée, fumée et légèrement camphrée dans les bouillons et sauces africaines.',
        },
        en: {
            keyTerm: 'Grains of Selim / Uda / Kani Pods',
            substitute: '1/2 tsp cracked black pepper + 1 black cardamom pod (or 1 clove + 1 bay leaf + a pinch of nutmeg)',
            tip: 'Captures the signature woody, smoky, subtly peppery aroma in African broths and stews.',
        },
        pt: {
            keyTerm: 'Pimenta de Selim / Uda / Kani',
            substitute: '1/2 col. de chá de pimenta-do-reino moída grossa + 1 baga de cardamomo preto (ou 1 cravo + 1 folha de louro + pitada de noz-moscada)',
            tip: 'Traz a mesma nota amadeirada e levemente defumada aos caldos e ensopados.',
        },
    },
    {
        patterns: ['quatre côtés', 'quatre cotes', '4 côtés', '4 cotes', 'esese', 'essese', 'aidan', 'tetrapleura'],
        fr: {
            keyTerm: 'Quatre côtés / Esese (gousse forestière)',
            substitute: '1/2 étoile de badiane (anis étoilé) + 1 petite pincée de cannelle + 1 ruban de zeste d’orange séché',
            tip: 'Reproduit le parfum sucré-boisé typique des bouillons forestiers d’Afrique centrale et du Golfe de Guinée.',
        },
        en: {
            keyTerm: 'Four-Sided Pod / Aidan / Esese (Tetrapleura)',
            substitute: '1/2 star anise + a small pinch of cinnamon + a strip of dried orange peel',
            tip: 'Mirrors the warm, woody, subtly sweet-spiced fragrance of rainforest pepper soups.',
        },
        pt: {
            keyTerm: 'Fava Quatro-Lados / Esese (Aidan)',
            substitute: '1/2 anis-estrelado + pitada de canela + uma tirinha de casca de laranja seca',
            tip: 'Reproduz o perfume amadeirado e levemente adocicado dos caldos da floresta tropical.',
        },
    },
    {
        patterns: ['penja'],
        fr: {
            keyTerm: 'Poivre blanc de Penja (Cameroun)',
            substitute: 'Poivre blanc classique (Muntok) ou poivre noir fraîchement moulu + 1 pincée de graines de coriandre moulues',
            tip: 'Ajoutez-le en fin de cuisson pour préserver ses notes florales et légèrement mentholées.',
        },
        en: {
            keyTerm: 'Penja White Pepper (Cameroon)',
            substitute: 'Standard white pepper (Muntok) or freshly cracked black pepper + a pinch of ground coriander seeds',
            tip: 'Add near the end of cooking to keep its bright, aromatic bite.',
        },
        pt: {
            keyTerm: 'Pimenta Branca de Penja (Camarões)',
            substitute: 'Pimenta-do-reino branca comum ou preta moída na hora + pitada de coentro em pó',
            tip: 'Adicione no final do cozimento para preservar o perfume fresco e marcante.',
        },
    },
    {
        patterns: ['uziza', 'basilic africain', 'african basil', 'essessan', 'cotomili'],
        fr: {
            keyTerm: 'Feuilles d’Uziza / Basilic africain (Essessan)',
            substitute: 'Basilic frais (ou basilic thaï) + quelques feuilles de menthe + 1 pincée de poivre noir concassé',
            tip: 'Le poivre noir relève le basilic pour retrouver la note poivrée-anisette de l’uziza.',
        },
        en: {
            keyTerm: 'Uziza Leaves / African Basil (Essessan)',
            substitute: 'Fresh basil (or Thai basil) + a few mint leaves + a pinch of cracked black pepper',
            tip: 'Cracked black pepper gives regular basil the warm, peppery kick of uziza.',
        },
        pt: {
            keyTerm: 'Folhas de Uziza / Manjericão Africano',
            substitute: 'Manjericão fresco (ou manjericão-roxo/tailandês) + folhas de hortelã + pitada de pimenta-do-reino',
            tip: 'A pimenta-do-reino traz ao manjericão o toque picante característico da uziza.',
        },
    },
    {
        patterns: ['achiote', 'onoto', 'rocou', 'annatto', 'urucum', 'colorau'],
        fr: {
            keyTerm: 'Achiote / Rocou / Colorau (Urucum)',
            substitute: '1 c.à.c de paprika doux + 1 pincée de curcuma infusés 2 min dans l’huile tiède',
            tip: 'Reproduit fidèlement la robe rouge-dorée et le parfum boisé subtil.',
        },
        en: {
            keyTerm: 'Achiote / Annatto / Colorau',
            substitute: '1 tsp sweet paprika + a pinch of turmeric gently warmed in oil for 2 minutes',
            tip: 'Faithfully reproduces the golden-red color and subtle earthy aroma.',
        },
        pt: {
            keyTerm: 'Achiote / Urucum / Colorau',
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
        patterns: ['feuilles de manioc', 'cassava leaves', 'folhas de mandioca', 'saka', 'pondu', 'ravitoto'],
        fr: {
            keyTerm: 'Feuilles de manioc pilées (Ravitoto / Pondu)',
            substitute: 'Épinards frais + feuilles de blettes ou chou vert hachés très finement (ou sachets de ravitoto/feuilles de manioc surgelés en épicerie exotique)',
            tip: 'Hors d’Afrique et de Madagascar, les sachets surgelés déjà pilés se trouvent facilement en boutique afro-asiatique.',
        },
        en: {
            keyTerm: 'Pounded Cassava Leaves (Ravitoto / Pondu)',
            substitute: 'Fresh spinach + finely minced Swiss chard or collards (or frozen pounded cassava leaves from Afro-Asian markets)',
            tip: 'Frozen bags of pre-pounded cassava leaves are widely stocked in specialty grocers.',
        },
        pt: {
            keyTerm: 'Folhas de Mandioca Piladas (Ravitoto / Pondu)',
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
    {
        patterns: ['brèdes', 'bredes', 'brède', 'brede'],
        fr: {
            keyTerm: 'Brèdes (Océan Indien)',
            substitute: 'Épinards frais, cresson de fontaine, feuilles de blettes ou pak choï (chou chinois) émincé',
            tip: 'Ajoutez les feuilles en toute fin de cuisson pour qu’elles restent tendres et vert vif.',
        },
        en: {
            keyTerm: 'Brèdes (Indian Ocean Leafy Greens)',
            substitute: 'Fresh spinach, watercress, Swiss chard, or sliced bok choy',
            tip: 'Stir the greens in at the very end so they stay bright and tender.',
        },
        pt: {
            keyTerm: 'Brèdes (Folhas do Oceano Índico)',
            substitute: 'Espinafre fresco, agrião, acelga ou acelga chinesa (bok choy) fatiada',
            tip: 'Adicione as folhas nos minutos finais para manter o verde vivo e a maciez.',
        },
    },
    {
        patterns: ['feuilles de bananier', 'feuille de bananier', 'bijao', 'banana leaves', 'banana leaf', 'folhas de bananeira', 'folha de bananeira'],
        fr: {
            keyTerm: 'Feuilles de bananier / Bijao',
            substitute: 'Papier sulfurisé doublé d’une feuille de papier aluminium (pour fermer en papillote hermétique)',
            tip: 'Le papier cuisson empêche le contact direct avec l’alu tout en conservant la cuisson douce à l’étouffée.',
        },
        en: {
            keyTerm: 'Banana Leaves / Bijao',
            substitute: 'Parchment paper wrapped inside heavy-duty aluminum foil to seal tightly',
            tip: 'Locks in steam and tenderness cleanly whenever fresh or frozen banana leaves aren’t available.',
        },
        pt: {
            keyTerm: 'Folhas de Bananeira / Bijao',
            substitute: 'Papel-manteiga envolvido por papel-alumínio bem fechado em trouxinha',
            tip: 'Mantém o cozimento úmido no vapor quando não há folhas frescas ou congeladas.',
        },
    },
    {
        patterns: ['couve', 'collard greens'],
        fr: {
            keyTerm: 'Couve Mineira (Chou cavalier brésilien)',
            substitute: 'Chou kale (sans la côte centrale), chou vert tendre émincé très finement ou feuilles de blettes',
            tip: 'Roulez les feuilles en cigare serré avant de trancher très fin (chiffonnade) pour la texture authentique du Minas Gerais.',
        },
        en: {
            keyTerm: 'Couve Mineira (Brazilian Collard Greens)',
            substitute: 'Lacinato/curly kale (stems removed), tender green cabbage sliced paper-thin, or Swiss chard',
            tip: 'Roll the leaves tightly like a cigar and slice ultra-thin for authentic Minas Gerais texture.',
        },
        pt: {
            keyTerm: 'Couve Mineira',
            substitute: 'Couve-manteiga comum, kale (couve-de-folhas) ou acelga verde fatiada bem fininha',
            tip: 'Enrole as folhas bem apertadas e fatie em tiras finíssimas antes de refogar rapidamente.',
        },
    },
    {
        patterns: ['canjiquinha', 'quirera', 'xerém', 'xerem', 'maïs concassé', 'cracked corn'],
        fr: {
            keyTerm: 'Canjiquinha / Quirera (Maïs concassé)',
            substitute: 'Polenta gros grain (semoule de maïs grossière), grits américains ou gros couscous de maïs',
            tip: 'Rincez bien les grains et ajustez l’eau : la polenta grossière cuit un peu plus vite (20-25 min) que la canjiquinha traditionnelle.',
        },
        en: {
            keyTerm: 'Canjiquinha / Quirera (Cracked Hominy Corn)',
            substitute: 'Coarse stone-ground polenta, coarse corn grits, or cracked yellow corn',
            tip: 'Coarse polenta cooks slightly faster (20–25 min) while delivering the same comforting creamy corn stew.',
        },
        pt: {
            keyTerm: 'Canjiquinha / Quirera de Milho',
            substitute: 'Quirera de milho, xerém nordestino ou polenta de moagem bem grossa',
            tip: 'Lave os grãos antes de cozinhar e mexa ao final para soltar o amido cremoso.',
        },
    },
    {
        patterns: ['fubá', 'fuba'],
        fr: {
            keyTerm: 'Fubá de milho (Farine fine de maïs brésilienne)',
            substitute: 'Semoule de maïs très fine (polenta fine) ou farine de maïs jaune tamisée',
            tip: 'Délayez toujours le fubá dans un peu d’eau froide avant de le verser dans le bouillon chaud pour éviter tout grumeau.',
        },
        en: {
            keyTerm: 'Fubá (Fine Brazilian Cornmeal)',
            substitute: 'Very fine yellow cornmeal or instant/fine polenta',
            tip: 'Always whisk into cold water first before pouring into hot broth to guarantee a silky, lump-free soup.',
        },
        pt: {
            keyTerm: 'Fubá de Milho',
            substitute: 'Fubá mimoso, farinha de milho bem fina ou polenta fina',
            tip: 'Dissolva sempre em água fria antes de juntar ao caldo fervente para não empelotar.',
        },
    },
    {
        patterns: ['farinha de mandioca', 'farine de manioc', 'cassava flour', 'farofa'],
        fr: {
            keyTerm: 'Farinha de mandioca (Farine de manioc torréfiée)',
            substitute: 'Gari fin (semoule de manioc d’Afrique de l’Ouest) ou, à défaut, chapelure grossière dorée à la poêle avec un filet d’huile',
            tip: 'Le gari fin ouest-africain est le cousin historique exact de la farinha brésilienne !',
        },
        en: {
            keyTerm: 'Farinha de Mandioca (Toasted Cassava Flour)',
            substitute: 'Fine West African gari (garri) or, in a pinch, coarse toasted breadcrumbs',
            tip: 'West African gari is the direct historical cousin of Brazilian farinha de mandioca.',
        },
        pt: {
            keyTerm: 'Farinha de Mandioca',
            substitute: 'Farinha de mandioca biju/torrada, gari fino africano ou farinha de milho flocada',
            tip: 'O gari fino da África Ocidental é primo direto da farinha de mandioca brasileira.',
        },
    },
    {
        patterns: ['feijão carioca', 'feijao carioca', 'haricots carioca', 'carioca beans'],
        fr: {
            keyTerm: 'Feijão Carioca (Haricots brésiliens)',
            substitute: 'Haricots pinto, haricots cocos rosés ou haricots rouges classiques cuits al dente',
            tip: 'Gardez les grains entiers et fermes (non écrasés) pour réussir un vrai Feijão Tropeiro.',
        },
        en: {
            keyTerm: 'Feijão Carioca (Carioca Beans)',
            substitute: 'Pinto beans, cranberry/borlotti beans, or red kidney beans cooked until just tender',
            tip: 'Keep the beans intact and firm (al dente) rather than soupy for an authentic Tropeiro.',
        },
        pt: {
            keyTerm: 'Feijão Carioca',
            substitute: 'Feijão carioca comum, feijão-roxinho ou feijão pinto cozido al dente',
            tip: 'Não deixe os grãos desmancharem para que o tropeiro fique soltinho.',
        },
    },
    {
        patterns: ['queso costeño', 'queso costeno', 'fromage costeño', 'costeño cheese', 'costeno cheese'],
        fr: {
            keyTerm: 'Queso Costeño (Fromage ferme salé colombien)',
            substitute: 'Feta ferme émiettée, Halloumi coupé en dés ou fromage blanc pressé salé (Paneer / Panela + 1 pincée de sel)',
            tip: 'Évitez les fromages qui fondent trop vite : la feta ferme ou le halloumi gardent cette tenue délicieuse dans le Mote de Queso et l’Enyucado.',
        },
        en: {
            keyTerm: 'Queso Costeño (Salty Colombian Coastal Cheese)',
            substitute: 'Firm feta cheese, cubed halloumi, or salted queso fresco / paneer',
            tip: 'Choose a firm, salty cheese that softens without completely disappearing in the soup or cake.',
        },
        pt: {
            keyTerm: 'Queso Costeño (Queijo salgado colombiano)',
            substitute: 'Queijo coalho firme, queijo minas meia-cura salgado ou queijo feta',
            tip: 'O queijo coalho ou minas curado reproduz com fidelidade o toque salgado e a firmeza.',
        },
    },
    {
        patterns: ['suero costeño', 'suero costeno'],
        fr: {
            keyTerm: 'Suero Costeño (Crème fermentée salée)',
            substitute: 'Crème fraîche épaisse (ou yaourt grec) mélangée à 1 c.à.c de jus de citron vert et 1 pincée de sel fin',
            tip: 'Laissez reposer 10 minutes : l’acidité du citron reproduit exactement la fraîcheur lactée du suero.',
        },
        en: {
            keyTerm: 'Suero Costeño (Tangy Salted Cultured Cream)',
            substitute: 'Sour cream or thick Greek yogurt stirred with 1 tsp lime juice and a pinch of salt',
            tip: 'Gives the exact tangy, creamy finish drizzled over Mote de Queso.',
        },
        pt: {
            keyTerm: 'Suero Costeño (Creme fermentado salgado)',
            substitute: 'Creme de leite azedo (sour cream) ou iogurte grego misturado com limão e sal',
            tip: 'Traz o contraste ácido e cremoso perfeito na finalização do Mote de Queso.',
        },
    },
    {
        patterns: ['malanga', 'taro', 'eddo'],
        fr: {
            keyTerm: 'Malanga / Taro',
            substitute: 'Pommes de terre farineuses (type Bintje ou Agata) ou céleri-rave en gros cubes',
            tip: 'La pomme de terre farineuse se défait légèrement en fin de cuisson pour épaissir le bouillon de l’ajiaco exactement comme la malanga.',
        },
        en: {
            keyTerm: 'Malanga / Taro Root',
            substitute: 'Starchy floury potatoes (Russet/Yukon Gold) or cubed celeriac',
            tip: 'Floury potatoes gently break down to thicken the Cuban Ajiaco broth just like malanga.',
        },
        pt: {
            keyTerm: 'Malanga / Inhame-taro',
            substitute: 'Inhame comum, cará ou batatas farinhentas em cubos grandes',
            tip: 'Solta amido naturalmente para dar corpo e cremosidade ao caldo.',
        },
    },
    {
        patterns: ['boniato'],
        fr: {
            keyTerm: 'Boniato (Patate douce blanche cubaine)',
            substitute: 'Patate douce classique (à chair orange ou blanche) coupée en gros tronçons',
            tip: 'La patate douce classique est un peu plus sucrée : ajoutez un filet de citron vert en fin de cuisson pour équilibrer.',
        },
        en: {
            keyTerm: 'Boniato (Cuban White Sweet Potato)',
            substitute: 'Regular orange or white sweet potato cut into large chunks',
            tip: 'Since orange sweet potato is slightly sweeter, a final squeeze of lime balances the broth beautifully.',
        },
        pt: {
            keyTerm: 'Boniato (Batata-doce branca cubana)',
            substitute: 'Batata-doce branca ou rosada comum em pedaços grandes',
            tip: 'Fácil de encontrar em qualquer feira ou supermercado.',
        },
    },
    {
        patterns: ['tasajo'],
        fr: {
            keyTerm: 'Tasajo (Bœuf séché salé cubain)',
            substitute: 'Paleron ou plat-de-côtes de bœuf frais + 100g de poitrine fumée ou viande séchée des Grisons',
            tip: 'L’association bœuf mijoté + petite touche fumée recrée la profondeur typique du tasajo sans 24h de dessalage.',
        },
        en: {
            keyTerm: 'Tasajo (Cuban Cured Dried Beef)',
            substitute: 'Fresh beef chuck/short ribs + 100g smoked pork belly or dried cured beef',
            tip: 'Combines tender beefy depth with the smoky-salty backbone of traditional tasajo.',
        },
        pt: {
            keyTerm: 'Tasajo (Carne seca cubana)',
            substitute: 'Carne-seca (charque) dessalgada ou acém bovino + um pedaço de bacon defumado',
            tip: 'A carne-seca brasileira é o equivalente perfeito do tasajo cubano.',
        },
    },
    {
        patterns: ['queue de cochon', 'groin', 'boucané', 'boucane', 'torresmo', 'chicharr'],
        fr: {
            keyTerm: 'Salaisons créoles / Porc fumé / Chicharrones',
            substitute: 'Poitrine de porc fumée ou demi-sel, lardons paysans dorés (ou tofu fumé / champignons grillés au paprika fumé pour une option sans porc)',
            tip: 'Faites bien dorer en début de cuisson pour parfumer toute la marmite.',
        },
        en: {
            keyTerm: 'Creole Salted/Smoked Pork / Chicharrones',
            substitute: 'Smoked pork belly, thick-cut bacon, or ham hock (or crispy smoked tofu / mushrooms with smoked paprika for a pork-free version)',
            tip: 'Render and crisp thoroughly at the start to perfume the whole dish.',
        },
        pt: {
            keyTerm: 'Carnes suínas salgadas / Defumadas / Torresmo',
            substitute: 'Bacon em cubos, barriga suína crocante ou costelinha defumada (ou tofu defumado para versão sem porco)',
            tip: 'Doure bem no início do preparo para liberar todo o sabor na panela.',
        },
    },
    {
        patterns: ["bois d'inde", 'bois d’inde', 'piment de la jamaïque', 'piment de la jamaique', 'allspice', 'mixed spice', 'pimenta-da-jamaica'],
        fr: {
            keyTerm: 'Bois d’Inde / Piment de la Jamaïque (Allspice)',
            substitute: 'Mélange quatre-épices (cannelle, muscade, clou de girofle, poivre noir) + 1 feuille de laurier',
            tip: 'Le bois d’Inde rassemble naturellement les arômes de ces quatre épices en une seule baie.',
        },
        en: {
            keyTerm: 'Allspice / Pimento / Bois d’Inde',
            substitute: 'Equal pinch of ground cinnamon, nutmeg, cloves, and black pepper (+ 1 bay leaf for savory dishes)',
            tip: 'Allspice naturally tastes like a warm blend of those four pantry spices.',
        },
        pt: {
            keyTerm: 'Pimenta-da-Jamaica / Bois d’Inde',
            substitute: 'Mistura de canela, noz-moscada, cravo-da-índia e pimenta-do-reino (+ 1 folha de louro em pratos salgados)',
            tip: 'Essa combinação reproduz perfeitamente o perfil aromático da pimenta-da-jamaica.',
        },
    },
    {
        patterns: ['piment végétarien', 'piment vegetarien', 'ají dulce', 'aji dulce', 'seasoning pepper'],
        fr: {
            keyTerm: 'Piment végétarien antillais (Ají dulce)',
            substitute: 'Poivron doux (vert ou jaune) finement ciselé + 1 petite pincée de paprika doux ou poivron corne de bœuf',
            tip: 'Il parfume intensément les plats créoles sans piquer : ne le remplacez jamais par un piment brûlant !',
        },
        en: {
            keyTerm: 'Antillean Seasoning Pepper (Piment Végétarien / Ají Dulce)',
            substitute: 'Finely diced sweet green or yellow bell pepper + a pinch of sweet paprika',
            tip: 'Delivers fruity Caribbean aroma without fiery heat.',
        },
        pt: {
            keyTerm: 'Pimenta-de-Cheiro / Piment Végétarien (Ají Dulce)',
            substitute: 'Pimenta-de-cheiro brasileira (sem ardor) ou pimentão amarelo/verde bem picadinho',
            tip: 'Perfuma intensamente os pratos caribenhos sem arder.',
        },
    },
    {
        patterns: ['cive', 'oignon-pays', 'oignon pays', 'cebolla larga', 'cheiro-verde'],
        fr: {
            keyTerm: 'Cive / Oignon-pays / Cebolla larga / Cheiro-verde',
            substitute: 'Oignons nouveaux (ciboule / cébette) tiges vertes comprises + persil plat ou coriandre fraîche',
            tip: 'Disponible toute l’année dans n’importe quel supermarché ou primeur.',
        },
        en: {
            keyTerm: 'Cive / Scallions / Cebolla Larga / Cheiro-Verde',
            substitute: 'Spring onions (scallions, white and green parts) + fresh flat-leaf parsley or cilantro',
            tip: 'Easy to find year-round in any supermarket produce section.',
        },
        pt: {
            keyTerm: 'Cive / Cebolinha / Cheiro-Verde',
            substitute: 'Cebolinha verde fresca + salsinha ou coentro picado',
            tip: 'Fácil de encontrar em qualquer feira ou supermercado.',
        },
    },
    {
        patterns: ['poleo', 'hierbas de azotea'],
        fr: {
            keyTerm: 'Hierbas de Azotea (Poleo / Orégano du Pacifique)',
            substitute: '2 feuilles de menthe fraîche + 1 branche d’origan frais ou de thym-citron + coriandre',
            tip: 'Le poleo est une cousine aromatique de la menthe : dosez légèrement la menthe pour rester subtil.',
        },
        en: {
            keyTerm: 'Hierbas de Azotea (Poleo / Pacific Herbs)',
            substitute: '2 fresh mint leaves + fresh oregano or lemon thyme + fresh cilantro',
            tip: 'Poleo is a wild cousin of mint—use mint sparingly for a balanced, herbal broth.',
        },
        pt: {
            keyTerm: 'Hierbas de Azotea (Poejo / Ervas do Pacífico)',
            substitute: 'Poejo ou 2 folhas de hortelã fresca + orégano fresco + coentro',
            tip: 'Use a hortelã com moderação para perfumar o caldo sem dominar o peixe.',
        },
    },
    {
        patterns: ['crabe de terre', 'crabes de terre', 'crabe blanc', 'mantou', 'land crab'],
        fr: {
            keyTerm: 'Crabes de terre antillais (Mantou / Crabe blanc)',
            substitute: 'Crabes bleus, étrilles, tourteau découpé en morceaux ou pinces de crabe surgelées',
            tip: 'Cassez légèrement les pinces au dos d’un grand couteau pour que les sucs marins parfument le riz du matoutou.',
        },
        en: {
            keyTerm: 'Antillean Land Crabs (Mantou)',
            substitute: 'Blue crabs, Dungeness/brown crab sections, or frozen crab clusters',
            tip: 'Lightly crack the claws so the sweet crab juices infuse the spiced rice.',
        },
        pt: {
            keyTerm: 'Caranguejo-da-terra (Mantou)',
            substitute: 'Caranguejo-uçá, siri azul inteiro limpo ou patas de caranguejo congeladas',
            tip: 'Quebre levemente as patinhas para que o caldo do arroz absorva todo o sabor.',
        },
    },
    {
        patterns: ['igname', 'ñame'],
        fr: {
            keyTerm: 'Igname (Ñame)',
            substitute: 'Pommes de terre farineuses (Bintje / Agata) ou manioc surgelé',
            tip: 'Les pommes de terre farineuses libèrent un amidon crémeux très proche de l’igname dans les veloutés comme le Mote de Queso.',
        },
        en: {
            keyTerm: 'Tropical Yam (Igname / Ñame)',
            substitute: 'Starchy floury potatoes (Russet/Maris Piper) or frozen cassava',
            tip: 'Floury potatoes release a creamy starch very close to yam in hearty soups like Mote de Queso.',
        },
        pt: {
            keyTerm: 'Inhame (Ñame)',
            substitute: 'Inhame comum, cará ou batatas farinhentas (Asterix)',
            tip: 'Cozinhe até começar a desmanchar para engrossar naturalmente o caldo.',
        },
    },
    {
        patterns: ['manioc', 'yuca', 'mandioca', 'cassava'],
        excludePatterns: ['feuille', 'leaves', 'folha', 'farine', 'farinha', 'flour', 'ravitoto', 'pondu', 'saka', 'tapioca', 'attiéké', 'attieke', 'gari', 'garri'],
        fr: {
            keyTerm: 'Manioc frais (Yuca / Mandioca)',
            substitute: 'Manioc surgelé déjà épluché (rayon exotique ou grands supermarchés), ou pommes de terre à chair ferme en dépannage (pour les ragoûts)',
            tip: 'Le manioc surgelé fait gagner du temps, est disponible presque partout et cuit de manière ultra-fondante.',
        },
        en: {
            keyTerm: 'Fresh Cassava (Yuca / Mandioca)',
            substitute: 'Frozen peeled cassava chunks (widely available in international/Asian/Latin aisles), or waxy potatoes in stews as a fallback',
            tip: 'Frozen cassava saves peeling time and cooks up reliably tender.',
        },
        pt: {
            keyTerm: 'Mandioca fresca (Aipim / Macaxeira)',
            substitute: 'Mandioca congelada já descascada ou batata firme em ensopados',
            tip: 'Retire sempre o fio fibroso central antes ou logo após o cozimento.',
        },
    },
    {
        patterns: ['plantain', 'plátano', 'platano'],
        excludePatterns: ['feuille', 'leaf', 'leaves', 'hoja', 'folha'],
        fr: {
            keyTerm: 'Banane plantain',
            substitute: 'Banane verte à cuire ou, en dépannage pour les ragoûts, pommes de terre fermes (et patate douce peu sucrée si plantain mi-mûr)',
            tip: 'On trouve aujourd’hui la banane plantain dans la plupart des marchés, primeurs et rayons exotiques.',
        },
        en: {
            keyTerm: 'Plantain (Plátano)',
            substitute: 'Green cooking bananas, or waxy potatoes in stews (and lightly sweet potato when semi-ripe plantain is called for)',
            tip: 'Widely available in ethnic markets and many mainstream produce aisles.',
        },
        pt: {
            keyTerm: 'Banana-da-terra (Plantain)',
            substitute: 'Banana-da-terra (verde ou de vez) ou batata-doce pouco doce em ensopados',
            tip: 'Escolha firme para cozidos e com casca pintadinha para purês ou frituras.',
        },
    },
    {
        patterns: ['gombo', 'quiabo', 'okra'],
        fr: {
            keyTerm: 'Gombo / Quiabo (Okra)',
            substitute: 'Gombos surgelés (épiceries afro-asiatiques ou grands supermarchés) ou courgettes tendres / haricots verts en dépannage',
            tip: 'Pour éviter l’effet filant (comme dans le Frango com Quiabo brésilien), saisissez les gombos bien secs à feu vif avec un trait de citron ou vinaigre.',
        },
        en: {
            keyTerm: 'Okra (Gombo / Quiabo)',
            substitute: 'Frozen whole or cut okra (widely stocked in international aisles), or tender zucchini/green beans as a fallback',
            tip: 'Dry thoroughly and sear over high heat with a splash of lime or vinegar to keep it crisp and non-slimy.',
        },
        pt: {
            keyTerm: 'Quiabo (Gombo / Okra)',
            substitute: 'Quiabo fresco, congelado ou abobrinha/vagem em último caso',
            tip: 'Para tirar a baba no Frango com Quiabo, seque bem e refogue em fogo alto com gotas de limão.',
        },
    },
    {
        patterns: ['panela', 'rapadura', 'piloncillo', 'galabé', 'galabe', 'jaggery', 'sukari nguru', 'vesou', 'guarapo'],
        fr: {
            keyTerm: 'Panela / Rapadura / Sucre Galabé (Sucre de canne brut)',
            substitute: 'Sucre complet de canne non raffiné (Rapadura bio ou Muscovado foncé) ou sirop de canne brut (et jus de canne frais en boutique exotique pour le vesou)',
            tip: 'Riche en fer, calcium et magnésium : privilégiez toujours un sucre de canne complet non raffiné plutôt que du sucre blanc.',
        },
        en: {
            keyTerm: 'Panela / Rapadura / Galabé / Jaggery (Whole Cane Sugar)',
            substitute: 'Unrefined organic Rapadura, dark Muscovado sugar, or Asian/East African Jaggery',
            tip: 'Retains natural molasses, iron, calcium, and magnesium stripped out of refined white sugar.',
        },
        pt: {
            keyTerm: 'Panela / Rapadura / Açúcar Galabé (Cana integral)',
            substitute: 'Rapadura brasileira tradicional, açúcar mascavo escuro não refinado ou melado de cana',
            tip: 'Preserva todo o ferro, cálcio, magnésio e antioxidantes naturais da cana.',
        },
    },
    {
        patterns: ['hibiscus', 'hibisco', 'bissap', 'sorrel', 'flor de jamaica', 'karkadé', 'karkade', 'foléré', 'folere', 'zobo', 'sobolo'],
        fr: {
            keyTerm: 'Fleurs d’Hibiscus séchées (Bissap / Sorrel / Foléré / Karkadé)',
            substitute: 'Calices d’hibiscus vendus sous le nom « Bissap » (épicerie africaine), « Karkadé » (épicerie orientale/magasin bio), « Sorrel » (épicerie caribéenne) ou « Flor de Jamaica » (épicerie latino)',
            tip: 'C’est exactement la même fleur (Hibiscus sabdariffa) sous des noms différents selon les rayons !',
        },
        en: {
            keyTerm: 'Dried Hibiscus Calyces (Bissap / Sorrel / Zobo / Karkadé)',
            substitute: 'Sold worldwide as "Bissap" (West African markets), "Sorrel" (Caribbean shops), "Flor de Jamaica" (Latin grocers), or "Hibiscus / Karkadé" (Middle Eastern & organic stores)',
            tip: 'Every one of those names refers to the exact same Hibiscus sabdariffa flower!',
        },
        pt: {
            keyTerm: 'Flores de Hibisco Secas (Bissap / Sorrel / Vinagreira)',
            substitute: 'Encontrado como "Flor de Hibisco" em lojas naturais/mercados, "Vinagreira", "Flor de Jamaica" ou "Karkadé"',
            tip: 'É exatamente a mesma flor (Hibiscus sabdariffa) com nomes diferentes conforme a região!',
        },
    },
    {
        patterns: ['couscous de mil', 'millet couscous', 'cuscuz de milheto', 'thiakry', 'dèguè', 'degue'],
        fr: {
            keyTerm: 'Couscous de mil roulé (Dèguè / Thiakry)',
            substitute: 'Couscous de fonio précuit, semoule fine de blé complet ou semoule fine de maïs cuite à la vapeur',
            tip: 'Hors d’Afrique de l’Ouest, le couscous de mil (aussi appelé thiakry/araw) est courant en épicerie africaine ou magasin bio.',
        },
        en: {
            keyTerm: 'Rolled Millet Couscous (Dèguè / Thiakry)',
            substitute: 'Steamed fonio, fine whole-wheat couscous, or fine steamed corn semolina',
            tip: 'Look for "Thiakry" or "Dèguè millet couscous" in West African markets or organic grocers.',
        },
        pt: {
            keyTerm: 'Cuscuz de Milheto (Dèguè / Thiakry)',
            substitute: 'Cuscuz de fônio, cuscuz marroquino fino ou milharina cozida no vapor',
            tip: 'Deixe sempre esfriar por completo antes de misturar ao leite fermentado ou iogurte.',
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
                sodiumReduction: '-65% de sel vs cube industriel',
            },
            en: {
                baseName: 'Marine Condiment & Akpi Emulsion',
                benefit: 'Replaces shrimp cubes with real dried crayfish, smoked minnows, and roasted akpi seeds.',
                sodiumReduction: '-65% salt vs stock cube',
            },
            pt: {
                baseName: 'Condimento Marinho & Emulsão de Akpi',
                benefit: 'Substitui cubos de camarão por camarões secos reais, peixe defumado e sementes de akpi.',
                sodiumReduction: '-65% de sal vs cubo pronto',
            },
        },
        leafy: {
            fr: {
                baseName: 'Tucupi Preto ou Cube Fumé au Poivre de Selim',
                benefit: 'Profondeur umami 100% végétale issue de la réduction de manioc et d’épices fumées, zéro glutamate E621.',
                sodiumReduction: '-60% de sel vs bouillon classique',
            },
            en: {
                baseName: 'Tucupi Preto or Smoked Selim Pepper Base',
                benefit: '100% plant-based umami depth from reduced cassava juice and smoked spices, zero MSG E621.',
                sodiumReduction: '-60% salt vs stock cube',
            },
            pt: {
                baseName: 'Tucupi Preto ou Caldo Defumado de Selim',
                benefit: 'Profundidade umami 100% vegetal vinda da redução de mandioca e especiarias, zero glutamato E621.',
                sodiumReduction: '-60% de sal vs caldo pronto',
            },
        },
        poultry: {
            fr: {
                baseName: 'Base Naturelle Volaille & Curcuma (Sans Cube)',
                benefit: 'Mélange doré d’herbes, ail rôti, curcuma et poivre blanc sans additifs chimiques.',
                sodiumReduction: '-60% de sel • 0 additif E621',
            },
            en: {
                baseName: 'Natural Poultry & Turmeric Base (Cube-Free)',
                benefit: 'Golden blend of herbs, roasted garlic, turmeric, and white pepper with zero synthetic additives.',
                sodiumReduction: '-60% salt • 0 E621 additives',
            },
            pt: {
                baseName: 'Base Natural de Aves & Cúrcuma (Sem Caldo)',
                benefit: 'Mistura dourada de ervas, alho assado, cúrcuma e pimenta branca sem aditivos químicos.',
                sodiumReduction: '-60% de sal • 0 aditivos E621',
            },
        },
        universal: {
            fr: {
                baseName: "Poudre d'Or : Soumbala (Afintin) & Kuli-Kuli",
                benefit: 'Protéines fermentées de néré, arachide déshuilée et curcuma activé pour un goût corsé authentique.',
                sodiumReduction: '-65% de sel • 100% naturel',
            },
            en: {
                baseName: 'Golden Powder: Soumbala (Afintin) & Kuli-Kuli',
                benefit: 'Fermented locust bean proteins, defatted peanut cake, and activated turmeric for bold natural flavor.',
                sodiumReduction: '-65% salt • 100% natural',
            },
            pt: {
                baseName: 'Pó de Ouro: Soumbala (Afintin) & Kuli-Kuli',
                benefit: 'Proteínas fermentadas de néré, amendoim torrado e cúrcuma ativada para sabor autêntico.',
                sodiumReduction: '-65% de sal • 100% natural',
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
            if (rule.excludePatterns?.some((ex) => lower.includes(ex))) continue;
            if (rule.patterns.some((p) => lower.includes(p))) {
                seenKeys.add(loc.keyTerm);
                matched.push({
                    ingredientName: ing.name,
                    keyTerm: loc.keyTerm,
                    substitute: loc.substitute,
                    tip: loc.tip,
                });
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
