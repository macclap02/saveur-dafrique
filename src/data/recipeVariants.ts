import type { RecipeVariant } from '../types';

type Lang = 'fr' | 'en' | 'pt';

interface LocalizedVariantDef {
    name: Record<Lang, string>;
    protein: Record<Lang, string>;
    adaptation: Record<Lang, string>;
    tag?: RecipeVariant['tag'];
}

/**
 * Variantes culinaires des grands plats de base (poulet, poisson, bœuf, porc, crevettes, végétarien...)
 * Permet d'éviter de dupliquer plusieurs fois la même recette tout en guidant l'utilisateur
 * sur les adaptations précises de protéine et de temps de cuisson, et en rendant chaque variante recherchable.
 */
const RECIPE_VARIANTS_DATA: Record<string, LocalizedVariantDef[]> = {
    'cari-poulet': [
        {
            name: { fr: 'Cari Poisson (Espadon, Thon ou Dorade)', en: 'Fish Cari (Swordfish, Tuna or Sea Bream)', pt: 'Cari de Peixe (Espadarte, Atum ou Dourada)' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Remplacez le poulet par 1 kg de poisson ferme en gros cubes. Faites dorer rapidement 2 min par face, préparez la sauce tomate-curcuma puis ajoutez le poisson seulement 10 à 12 min en fin de cuisson pour qu’il ne s’émiette pas.',
                en: 'Swap chicken for 1 kg firm fish cubes. Sear 2 min per side, cook the tomato-turmeric sauce first, then simmer the fish gently for just 10–12 min at the end.',
                pt: 'Substitua o frango por 1 kg de peixe firme em cubos. Sele 2 min de cada lado, apure o molho de tomate e cúrcuma e cozinhe o peixe apenas 10–12 min no final.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Cari Porc ou Boucané', en: 'Pork or Smoked Pork (Boucané) Cari', pt: 'Cari de Porco ou Defumado' },
            protein: { fr: 'Porc', en: 'Pork', pt: 'Porco' },
            adaptation: {
                fr: 'Utilisez 1 kg d’échine de porc (ou de boucané préalablement blanchi 15 min à l’eau pour le dessaler). Prolongez le mijotage de 15 minutes à feu doux pour une viande ultra-fondante.',
                en: 'Use 1 kg pork shoulder (or smoked pork blanched 15 min first to reduce salt). Simmer 15 minutes longer over low heat until melt-in-the-mouth tender.',
                pt: 'Use 1 kg de copa-lombo suína (ou carne defumada escaldada por 15 min antes). Cozinhe mais 15 min em fogo baixo até ficar bem macio.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Cari Crevettes / Camarons', en: 'Shrimp / Prawns Cari', pt: 'Cari de Camarão' },
            protein: { fr: 'Crevettes', en: 'Shrimp', pt: 'Camarão' },
            adaptation: {
                fr: 'Remplacez la volaille par 800 g de grosses crevettes ou gambas décortiquées. Faites réduire entièrement la sauce oignons-tomates-curcuma puis plongez les crevettes seulement 5 à 7 minutes à la fin.',
                en: 'Replace poultry with 800 g large prawns. Fully reduce the onion-tomato-turmeric sauce first, then poach the shrimp for just 5–7 minutes at the end.',
                pt: 'Troque o frango por 800 g de camarões grandes. Reduza bem o molho antes e adicione os camarões apenas nos últimos 5–7 minutos.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Cari Légumes (Chouchou, Aubergine ou Œufs)', en: 'Vegetarian Cari (Chayote, Eggplant or Eggs)', pt: 'Cari Vegetariano (Chuchu, Berinjela ou Ovos)' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez le poulet par 2 chouchous (christophines) et 2 aubergines en cubes ou 8 œufs durs : mijotez 20 min dans la même base ail-gingembre-curcuma-tomate.',
                en: 'Swap chicken for diced chayote and eggplant or 8 hard-boiled eggs, simmering 20 min in the exact same garlic-ginger-turmeric-tomato base.',
                pt: 'Substitua o frango por chuchu e berinjela em cubos ou 8 ovos cozidos, cozinhando 20 min na mesma base de alho, gengibre, cúrcuma e tomate.',
            },
            tag: 'vegetarien',
        },
    ],
    'poulet-yassa': [
        {
            name: { fr: 'Yassa au Poisson (Yassa Jën)', en: 'Fish Yassa (Yassa Jën)', pt: 'Yassa de Peixe (Yassa Jën)' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'La grande variante sénégalaise : utilisez une dorade, du thiof ou du maquereau entier mariné au citron et grillé, puis nappé de la sauce aux oignons confits et moutarde (mijotage réduit à 12–15 min).',
                en: 'The iconic Senegalese alternative: marinate whole sea bream, grouper, or mackerel in lemon, grill it, then nestle into the caramelized onion-mustard sauce for just 12–15 min.',
                pt: 'A grande versão senegalesa: marine dourada ou cavala no limão, grelhe e finalize no molho de cebolas caramelizadas com mostarda por apenas 12–15 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Yassa à la Viande (Bœuf ou Agneau)', en: 'Beef or Lamb Yassa', pt: 'Yassa de Carne (Boi ou Cordeiro)' },
            protein: { fr: 'Bœuf / Agneau', en: 'Beef / Lamb', pt: 'Carne Bovina / Cordeiro' },
            adaptation: {
                fr: 'Marinez 1 kg de paleron de bœuf ou d’épaule d’agneau en cubes toute une nuit. Faites saisir puis mijotez 50 à 60 min avec les oignons pour attendrir la viande.',
                en: 'Marinate 1 kg cubed beef chuck or lamb shoulder overnight. Sear well and simmer 50–60 min with the onions until tender.',
                pt: 'Marine 1 kg de acém ou paleta de cordeiro de um dia para o outro. Doure bem e cozinhe por 50–60 min com as cebolas até amaciar.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Yassa aux Crevettes ou Légumes grillés', en: 'Shrimp or Roasted Veggie Yassa', pt: 'Yassa de Camarão ou Legumes' },
            protein: { fr: 'Crevettes / Végé', en: 'Shrimp / Veggie', pt: 'Camarão / Veggie' },
            adaptation: {
                fr: 'Préparez la sauce aux oignons caramélisés, citron vert et olives séparément, puis ajoutez des gambas sautées (5 min) ou des patates douces et champignons rôtis.',
                en: 'Cook the caramelized onion, lime, and olive sauce first, then fold in sautéed prawns (5 min) or roasted sweet potatoes and mushrooms.',
                pt: 'Prepare primeiro o molho de cebolas, limão e azeitonas e acrescente camarões salteados (5 min) ou batata-doce e cogumelos assados.',
            },
            tag: 'vegetarien',
        },
    ],
    'mafe': [
        {
            name: { fr: 'Mafé au Poulet (Tiga Dèguè Na)', en: 'Chicken Mafé', pt: 'Mafé de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez la viande rouge par 1 kg de cuisses de poulet fermier dorées à la cocotte. Réduisez le temps de mijotage total à 35–40 minutes.',
                en: 'Swap red meat for 1 kg browned chicken thighs and reduce total simmering time to 35–40 minutes.',
                pt: 'Substitua a carne vermelha por 1 kg de coxas de frango douradas e reduza o cozimento para 35–40 minutos.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Mafé au Bœuf ou Agneau', en: 'Beef or Lamb Mafé', pt: 'Mafé de Boi ou Cordeiro' },
            protein: { fr: 'Bœuf / Agneau', en: 'Beef / Lamb', pt: 'Carne / Cordeiro' },
            adaptation: {
                fr: 'La version mandingue classique de fête : utilisez du jarret ou du collier de bœuf/agneau mijoté 1h15 avec la pâte d’arachide et les légumes racines.',
                en: 'The classic Mandinka feast version: slow-simmer beef shank or lamb shoulder for 1h15 with peanut butter and root vegetables.',
                pt: 'A versão tradicional festiva: cozinhe músculo bovino ou cordeiro lentamente por 1h15 com pasta de amendoim e raízes.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Mafé au Poisson fumé', en: 'Smoked Fish Mafé', pt: 'Mafé de Peixe Defumado' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Ajoutez du poisson fumé (maquereau ou capitaine) effiloché à mi-cuisson dans la sauce arachide-tomate : il parfume intensément la sauce en 20 minutes.',
                en: 'Add flaked smoked fish (mackerel or Nile perch) halfway through simmering the peanut-tomato sauce for deep umami in 20 minutes.',
                pt: 'Acrescente peixe defumado em lascas na metade do cozimento do molho de amendoim para um sabor defumado intenso em 20 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Mafé Végétarien (Patate douce & Pois chiches)', en: 'Vegetarian Mafé (Sweet Potato & Chickpeas)', pt: 'Mafé Vegetariano (Batata-doce & Grão-de-bico)' },
            protein: { fr: 'Végétarien / Vegan', en: 'Vegetarian / Vegan', pt: 'Vegetariano / Vegano' },
            adaptation: {
                fr: 'Version 100 % végétale très gourmande : doublez les légumes (patate douce, carotte, chou, manioc) et ajoutez 250 g de pois chiches cuits. Cuisson : 30 min.',
                en: 'Hearty 100% plant-based version: double the vegetables (sweet potato, carrots, cabbage, cassava) and add 250 g cooked chickpeas. Simmer 30 min.',
                pt: 'Versão 100% vegetal: dobre os legumes (batata-doce, cenoura, repolho, mandioca) e adicione 250 g de grão-de-bico cozido. Cozinhe 30 min.',
            },
            tag: 'vegan',
        },
    ],
    'kedjenou': [
        {
            name: { fr: 'Kédjénou de Pintade', en: 'Guinea Fowl Kédjénou', pt: 'Kédjénou de Galinha-d’angola' },
            protein: { fr: 'Pintade', en: 'Guinea Fowl', pt: 'Galinha-d’angola' },
            adaptation: {
                fr: 'Version royale baoulé : la chair plus ferme et parfumée de la pintade demande 15 minutes d’étouffée supplémentaires à feu doux sans jamais ouvrir le canari.',
                en: 'The royal Baoulé version: guinea fowl’s firmer, richer meat needs 15 extra minutes of sealed gentle braising.',
                pt: 'A versão real baoulé: a carne mais firme da galinha-d’angola pede 15 minutos extras de cozimento abafado.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Kédjénou de Lapin', en: 'Rabbit Kédjénou', pt: 'Kédjénou de Coelho' },
            protein: { fr: 'Lapin', en: 'Rabbit', pt: 'Coelho' },
            adaptation: {
                fr: 'Remplacez le poulet par 1 lapin découpé en morceaux : même cuisson à l’étouffée sans eau (45 min), avec un peu plus de gingembre et de feuilles de laurier.',
                en: 'Replace chicken with 1 cut-up rabbit using the exact same waterless sealed braise (45 min) with extra ginger and bay leaf.',
                pt: 'Substitua o frango por 1 coelho em pedaços no mesmo cozimento abafado sem água (45 min), com gengibre extra.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Kédjénou d’Escargots ou Poisson (Mâchoiron)', en: 'Snail or Catfish Kédjénou', pt: 'Kédjénou de Peixe ou Caracol' },
            protein: { fr: 'Poisson / Escargots', en: 'Fish / Snails', pt: 'Peixe' },
            adaptation: {
                fr: 'Très apprécié en Côte d’Ivoire : utilisez des darnes de mâchoiron (poisson-chat) en réduisant la cuisson à 25 min, ou des escargots géants précuits 20 min.',
                en: 'Beloved across Côte d’Ivoire: use catfish steaks and shorten cooking to 25 min, or pre-cooked giant snails for 20 min.',
                pt: 'Muito popular na Costa do Marfim: use postas de peixe firme (reduza o cozimento para 25 min).',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Kédjénou d’Aubergines & Champignons (Végétarien)', en: 'Eggplant & Mushroom Kédjénou (Vegetarian)', pt: 'Kédjénou de Berinjela e Cogumelos (Vegetariano)' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Mijotez à l’étouffée aubergines africaines (gnangnan ou classiques), champignons pleurotes, tomates et gingembre pendant 25 minutes.',
                en: 'Slow-braise African eggplants, oyster mushrooms, tomatoes, and ginger sealed in their own juices for 25 minutes.',
                pt: 'Cozinhe abafado berinjelas, cogumelos, tomates e gengibre no próprio suco por 25 minutos.',
            },
            tag: 'vegan',
        },
    ],
    'poulet-dg': [
        {
            name: { fr: 'Poisson DG (Capitaine ou Bar)', en: 'Fish DG (Nile Perch or Sea Bass)', pt: 'Peixe DG' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Remplacez le poulet par des pavés de bar ou de capitaine frits/grillés, puis incorporez-les délicatement aux plantains dorés et légumes sautés 5 min avant de servir.',
                en: 'Swap chicken for pan-seared sea bass or Nile perch fillets, folding them gently with the golden plantains and sautéed vegetables 5 min before serving.',
                pt: 'Troque o frango por postas de robalo grelhadas e envolva delicadamente nas bananas-da-terra douradas e legumes 5 min antes de servir.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Crevettes / Gambas DG', en: 'Prawn DG', pt: 'Camarão DG' },
            protein: { fr: 'Crevettes', en: 'Prawns', pt: 'Camarão' },
            adaptation: {
                fr: 'Saisissez 700 g de gambas à l’ail et gingembre 3 min à feu vif, puis mélangez avec les rondelles de plantain mûr et la sauce poivrons-carottes.',
                en: 'Flash-sear 700 g prawns with garlic and ginger for 3 min, then toss with fried sweet plantains and pepper-carrot sauce.',
                pt: 'Salteie 700 g de camarões grandes com alho e gengibre por 3 min e misture com as bananas fritas e o molho de legumes.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Bœuf ou Gésiers DG', en: 'Beef or Gizzard DG', pt: 'Carne Bovina ou Moela DG' },
            protein: { fr: 'Bœuf / Gésiers', en: 'Beef / Gizzards', pt: 'Carne / Moela' },
            adaptation: {
                fr: 'Utilisez des lanières de bœuf tendre saisies au wok ou des gésiers de volaille confits (précuits 35 min au bouillon aromatique) avant de les dorer avec les plantains.',
                en: 'Use quick-seared tender beef strips or braised poultry gizzards (pre-simmered 35 min) before tossing with the fried plantains.',
                pt: 'Use tiras de carne macia seladas rapidamente ou moelas pré-cozidas (35 min) antes de finalizar com as bananas-da-terra.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Tofu fumé & Champignons DG (Végétarien)', en: 'Smoked Tofu & Mushroom DG (Vegetarian)', pt: 'Tofu Defumado & Cogumelos DG (Vegetariano)' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez la volaille par 400 g de tofu fumé doré en cubes et 300 g de champignons de Paris ou pleurotes sautés.',
                en: 'Swap poultry for 400 g crisp pan-fried smoked tofu cubes and 300 g sautéed mushrooms.',
                pt: 'Substitua o frango por 400 g de tofu defumado dourado em cubos e 300 g de cogumelos salteados.',
            },
            tag: 'vegan',
        },
    ],
    'moambe-chicken': [
        {
            name: { fr: 'Moambe au Poisson fumé ou Poisson-chat', en: 'Smoked Fish or Catfish Moambe', pt: 'Moambe de Peixe Defumado' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Incorporez du poisson fumé ou du silure (ngolo) dans la sauce noix de palme déjà réduite et laissez mijoter 15 à 20 min à feu doux.',
                en: 'Add smoked fish or catfish into the already-reduced palm nut sauce and gently simmer 15–20 min.',
                pt: 'Adicione peixe defumado ou bagre no molho de dendê já reduzido e cozinhe por 15–20 min em fogo baixo.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Moambe au Bœuf ou Canard', en: 'Beef or Duck Moambe', pt: 'Moambe de Carne ou Pato' },
            protein: { fr: 'Bœuf / Canard', en: 'Beef / Duck', pt: 'Carne / Pato' },
            adaptation: {
                fr: 'Faites pré-mijoter la viande de bœuf ou le canard 30 min avant d’ajouter la pulpe de noix de palme pour obtenir une chair fondante.',
                en: 'Pre-simmer beef or duck for 30 min before adding the palm nut cream so the meat turns fork-tender.',
                pt: 'Pré-cozinhe a carne bovina ou o pato por 30 min antes de juntar o creme de noz de palma.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Moambe aux Légumes & Haricots (Végétarien)', en: 'Vegetarian Moambe with Beans & Squash', pt: 'Moambe Vegetariano' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez la viande par du gombo, de la courge et des haricots blancs ou niébé cuits mijotés 25 min dans la sauce noix de palme.',
                en: 'Swap meat for okra, squash, and cooked black-eyed peas simmered 25 min in the palm nut sauce.',
                pt: 'Substitua a carne por quiabo, abóbora e feijão-fradinho cozido por 25 min no molho de palma.',
            },
            tag: 'vegan',
        },
    ],
    'poulet-nyembwe': [
        {
            name: { fr: 'Nyembwe au Poisson fumé (Silure / Capitaine)', en: 'Smoked Fish Nyembwe', pt: 'Nyembwe de Peixe Defumado' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Très populaire au Gabon : remplacez le poulet fumé par du silure ou capitaine fumé ajouté en milieu de réduction de la sauce odika/noix de palme (20 min).',
                en: 'Very popular in Gabon: use smoked catfish or Nile perch added halfway through reducing the palm nut sauce (20 min).',
                pt: 'Muito popular no Gabão: use peixe defumado adicionado na metade da redução do molho de palma (20 min).',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Nyembwe à la Viande fumée ou Bœuf', en: 'Smoked Beef or Game Nyembwe', pt: 'Nyembwe de Carne Defumada' },
            protein: { fr: 'Bœuf / Viande fumée', en: 'Beef / Smoked Meat', pt: 'Carne' },
            adaptation: {
                fr: 'Faites d’abord attendrir la viande fumée ou le bœuf 40 min dans l’eau aromatisée avant d’incorporer la pulpe de noix de palme.',
                en: 'Tenderize smoked meat or beef for 40 min in seasoned water before adding the palm nut pulp.',
                pt: 'Cozinhe a carne defumada ou bovina por 40 min antes de incorporar o creme de noz de palma.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Nyembwe aux Crabes ou Crevettes', en: 'Crab or Prawn Nyembwe', pt: 'Nyembwe de Caranguejo ou Camarão' },
            protein: { fr: 'Fruits de mer', en: 'Seafood', pt: 'Frutos do Mar' },
            adaptation: {
                fr: 'Ajoutez des crabes nettoyés et/ou grosses crevettes dans les 12 dernières minutes pour une version côtière de Libreville.',
                en: 'Simmer cleaned crabs and/or large prawns during the final 12 minutes for a coastal Libreville twist.',
                pt: 'Adicione caranguejos limpos ou camarões grandes nos últimos 12 minutos para uma versão litorânea.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'muamba-galinha': [
        {
            name: { fr: 'Muamba de Peixe (Poisson frais ou séché)', en: 'Fish Muamba', pt: 'Muamba de Peixe' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Remplacez la poule par du poisson ferme ou de la morue dessalée avec le gombo et la courge : cuisson réduite à 20 min.',
                en: 'Swap chicken for firm fish or desalted cod with okra and pumpkin, reducing simmering to 20 min.',
                pt: 'Troque o frango por peixe firme ou bacalhau dessalgado com quiabo e abóbora, reduzindo o cozimento para 20 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Muamba de Carne (Bœuf ou Porc fumé)', en: 'Beef or Smoked Pork Muamba', pt: 'Muamba de Carne' },
            protein: { fr: 'Viande', en: 'Beef / Pork', pt: 'Carne' },
            adaptation: {
                fr: 'Utilisez du bœuf à braiser en cubes et prolongez la cuisson de 25 min avant d’ajouter le gombo.',
                en: 'Use cubed braising beef and extend simmering by 25 min before adding the okra.',
                pt: 'Use carne bovina em cubos e prolongue o cozimento em 25 min antes de juntar o quiabo.',
            },
            tag: 'viande',
        },
    ],
    'amiwo-poulet': [
        {
            name: { fr: 'Amiwo à la Pintade ou au Canard', en: 'Guinea Fowl or Duck Amiwo', pt: 'Amiwo de Galinha-d’angola ou Pato' },
            protein: { fr: 'Pintade / Canard', en: 'Guinea Fowl / Duck', pt: 'Galinha-d’angola / Pato' },
            adaptation: {
                fr: 'Version festive béninoise : le jus de cuisson riche de la pintade ou du canard donne à la pâte rouge de maïs un arôme exceptionnel.',
                en: 'Festive Beninese version: the rich braising stock of guinea fowl or duck deeply flavors the red cornmeal dough.',
                pt: 'Versão festiva beninense: o caldo rico da ave perfuma intensamente a massa vermelha de milho.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Amiwo au Poisson braisé', en: 'Grilled Fish Amiwo', pt: 'Amiwo com Peixe Assado' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Préparez l’amiwo avec un fumet parfumé à la tomate, crevettes séchées et épices, puis servez avec une dorade ou un tilapia braisé et du piment noir (yébessessi).',
                en: 'Cook the amiwo in tomato, dried shrimp, and spice stock, then serve with charcoal-grilled sea bream or tilapia.',
                pt: 'Cozinhe o amiwo em caldo de tomate com camarão seco e sirva com peixe assado na brasa.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Amiwo au Porc ou Bœuf frit', en: 'Crispy Pork or Beef Amiwo', pt: 'Amiwo com Porco ou Carne Frita' },
            protein: { fr: 'Porc / Bœuf', en: 'Pork / Beef', pt: 'Porco / Boi' },
            adaptation: {
                fr: 'Servez la pâte rouge accompagnée de morceaux de porc ou de bœuf marinés puis frits et nappés de sauce tomate pimentée (moyo).',
                en: 'Serve the red corn dough alongside crispy marinated fried pork or beef and fresh moyo tomato relish.',
                pt: 'Sirva a massa vermelha com cubos de porco ou carne fritos crocantes e molho de tomate apimentado.',
            },
            tag: 'viande',
        },
    ],
    'frango-zambeziana': [
        {
            name: { fr: 'Camarões à Zambeziana (Gambas au coco)', en: 'Zambeziana Prawns', pt: 'Camarões à Zambeziana' },
            protein: { fr: 'Crevettes', en: 'Prawns', pt: 'Camarão' },
            adaptation: {
                fr: 'Remplacez le poulet par de grosses gambas papillon marinées à l’ail, citron vert, piri-piri et lait de coco : 6 à 8 min sur braise ou au gril.',
                en: 'Swap chicken for butterflied jumbo prawns marinated in garlic, lime, piri-piri, and coconut milk: grill 6–8 min.',
                pt: 'Substitua o frango por camarões grandes abertos ao meio marinados no leite de coco e piri-piri: grelhe por 6–8 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Peixe à Zambeziana (Poisson grillé au coco)', en: 'Zambeziana Grilled Fish', pt: 'Peixe à Zambeziana' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Badigeonnez un beau poisson entier incisé (dorade ou vivaneau) de la même marinade coco-piri-piri et grillez 15–20 min en arrosant.',
                en: 'Score a whole snapper or sea bream, brush with the coconut piri-piri marinade, and grill 15–20 min while basting.',
                pt: 'Faça cortes num peixe inteiro, pincele com a marinada de coco e piri-piri e asse na brasa por 15–20 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'frango-com-quiabo': [
        {
            name: { fr: 'Costelinha com Quiabo (Travers de porc)', en: 'Pork Ribs with Okra', pt: 'Costelinha com Quiabo' },
            protein: { fr: 'Porc', en: 'Pork', pt: 'Porco' },
            adaptation: {
                fr: 'Grand classique du Minas Gerais : remplacez le poulet par 1 kg de travers de porc bien dorés et mijotés 45 min avant d’incorporer le gombo saisi.',
                en: 'A Minas Gerais classic: swap chicken for 1 kg browned pork ribs braised 45 min before folding in seared okra.',
                pt: 'Clássico mineiro: troque o frango por 1 kg de costelinha suína bem dourada e cozida por 45 min antes de juntar o quiabo.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Carne de Panela com Quiabo (Bœuf mijoté)', en: 'Braised Beef with Okra', pt: 'Carne de Panela com Quiabo' },
            protein: { fr: 'Bœuf', en: 'Beef', pt: 'Carne Bovina' },
            adaptation: {
                fr: 'Utilisez du paleron de bœuf en cubes mijoté 1h avec ail, oignon et colorau, puis ajoutez le gombo sans glu dans les 10 dernières minutes.',
                en: 'Simmer cubed beef chuck for 1 hour with garlic, onion, and annatto, adding seared okra in the last 10 minutes.',
                pt: 'Cozinhe acém em cubos por 1h com alho, cebola e colorau, juntando o quiabo refogado nos últimos 10 min.',
            },
            tag: 'viande',
        },
    ],
    'jerk-jamaicain': [
        {
            name: { fr: 'Jerk Pork (Porc grillé — version originelle)', en: 'Jerk Pork (Original Maroon Style)', pt: 'Jerk de Porco (Versão Original)' },
            protein: { fr: 'Porc', en: 'Pork', pt: 'Porco' },
            adaptation: {
                fr: 'La recette historique des Marrons de Jamaïque ! Utilisez 1,2 kg d’échine de porc marinée 24h dans la pâte jerk, puis cuite lentement 1h30 à chaleur indirecte.',
                en: 'The original Jamaican Maroon style! Marinate 1.2 kg pork shoulder 24h in jerk paste and slow-smoke/roast 1h30 over indirect heat.',
                pt: 'A receita histórica original! Marine 1,2 kg de copa-lombo por 24h na pasta jerk e asse lentamente por 1h30 em fogo indireto.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Jerk Fish / Snapper (Poisson grillé)', en: 'Jerk Fish / Red Snapper', pt: 'Peixe Jerk Grelhado' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Frottez un vivaneau ou une dorade avec la marinade jerk (30 min suffisent) et faites griller 15 à 18 min en papillote ou sur braise.',
                en: 'Rub red snapper or sea bream with jerk marinade for 30 min and grill 15–18 min in foil or over coals.',
                pt: 'Passe a marinada jerk em peixe inteiro por 30 min e grelhe por 15–18 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Jerk Shrimp (Crevettes) ou Jerk Tofu / Jackfruit', en: 'Jerk Shrimp or Jerk Tofu / Jackfruit', pt: 'Camarão Jerk ou Tofu / Jaca Jerk' },
            protein: { fr: 'Crevettes / Végé', en: 'Shrimp / Veggie', pt: 'Camarão / Veggie' },
            adaptation: {
                fr: 'Saisissez des gambas marinées 20 min à la poêle (4 min) ou rôtissez du tofu ferme / fruit du jacquier effiloché 20 min au four à 200°C.',
                en: 'Sear marinated prawns for 4 min, or roast jerk-glazed firm tofu or pulled jackfruit for 20 min at 200°C.',
                pt: 'Salteie camarões marinados por 4 min ou asse tofu firme / carne de jaca com pasta jerk por 20 min a 200°C.',
            },
            tag: 'vegetarien',
        },
    ],
    'thieboudienne': [
        {
            name: { fr: 'Thiébou Yapp (Riz à la viande de bœuf ou agneau)', en: 'Thiébou Yapp (Beef or Lamb Rice)', pt: 'Thiébou Yapp (Arroz com Carne)' },
            protein: { fr: 'Bœuf / Agneau', en: 'Beef / Lamb', pt: 'Carne / Cordeiro' },
            adaptation: {
                fr: 'Remplacez le poisson par 1 kg de bœuf ou d’agneau doré avec des oignons et mijoté 45 min. Le riz cuit ensuite dans ce bouillon parfumé (souvent en version blanche ou légèrement dorée).',
                en: 'Replace fish with 1 kg seared beef or lamb simmered 45 min; cook the broken rice directly in that rich broth.',
                pt: 'Substitua o peixe por 1 kg de carne bovina ou cordeiro dourado e cozido por 45 min, preparando o arroz nesse caldo.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Thiébou Guinar (Riz au poulet)', en: 'Thiébou Guinar (Senegalese Chicken Rice)', pt: 'Thiébou Guinar (Arroz com Frango)' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Version familiale très appréciée : utilisez 1 poulet découpé, farci ou mariné au rof (persil-ail-piment), doré puis mijoté 30 min avant de cuire le riz dans le bouillon.',
                en: 'Beloved family version: brown chicken pieces seasoned with rof herb paste, simmer 30 min, then cook the rice in the broth.',
                pt: 'Versão familiar muito querida: doure pedaços de frango temperados com alho e salsa, cozinhe 30 min e cozinhe o arroz no caldo.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Thiébou Weex (Version Blanche sans tomate)', en: 'Thiébou Weex (White Style without Tomato)', pt: 'Thiébou Weex (Versão Branca sem Tomate)' },
            protein: { fr: 'Version Blanche', en: 'White Style', pt: 'Versão Branca' },
            adaptation: {
                fr: 'Supprimez le concentré de tomate pour obtenir le célèbre « Thiéb Blanc » au goût subtil de poisson, légumes et tamarin (souvent servi avec du soul / bisap vert).',
                en: 'Omit tomato paste for the celebrated White Thiéboudienne, showcasing pure fish, vegetable, and tamarind flavors.',
                pt: 'Retire o extrato de tomate para fazer o tradicional Thiéb Branco, de sabor delicado de peixe e legumes.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'ndole': [
        {
            name: { fr: 'Ndolé Royal (Bœuf + Crevettes + Poisson fumé)', en: 'Royal Ndolé (Beef + Shrimp + Smoked Fish)', pt: 'Ndolé Real (Carne + Camarão + Peixe Defumado)' },
            protein: { fr: 'Mixte Royal', en: 'Royal Mix', pt: 'Misto Real' },
            adaptation: {
                fr: 'La version de cérémonie camerounaise : combinez jarret de bœuf mijoté, poisson fumé effiloché et gambas sautées à l’ail en garniture finale.',
                en: 'Cameroon’s celebratory version: combine braised beef shank, flaked smoked fish, and garlic-seared prawns on top.',
                pt: 'A versão festiva camaronesa: una carne cozida, peixe defumado e camarões salteados no alho por cima.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Ndolé au Poulet fumé ou Poisson / Morue', en: 'Smoked Chicken or Cod Ndolé', pt: 'Ndolé de Frango Defumado ou Bacalhau' },
            protein: { fr: 'Poulet / Poisson', en: 'Chicken / Fish', pt: 'Frango / Peixe' },
            adaptation: {
                fr: 'Remplacez le bœuf par des morceaux de poulet fumé ou de morue dessalée ajoutés dans les 15 dernières minutes avec la crème d’arachide.',
                en: 'Swap beef for smoked chicken pieces or desalted cod folded into the peanut-leaf sauce for the last 15 minutes.',
                pt: 'Troque a carne por frango defumado ou bacalhau dessalgado nos últimos 15 minutos do cozimento.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Ndolé Végétarien aux Arachides', en: 'Vegetarian Peanut Ndolé', pt: 'Ndolé Vegetariano' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Supprimez viandes et crustacés, utilisez un bouillon de légumes parfumé au gingembre et garnissez d’oignons dorés et d’arachides grillées concassées.',
                en: 'Omit meat and shrimp, simmer in ginger-garlic vegetable broth, and top with crisp fried onions and crushed peanuts.',
                pt: 'Elimine carnes e camarões, use caldo de legumes com gengibre e finalize com cebolas douradas e amendoim torrado.',
            },
            tag: 'vegan',
        },
    ],
    'saka-saka': [
        {
            name: { fr: 'Pondu au Poisson fumé ou Makayabu (Morue)', en: 'Smoked Fish or Salted Cod Pondu', pt: 'Pondu com Peixe Defumado ou Bacalhau' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'La variante la plus emblématique du Congo : ajoutez du maquereau fumé ou de la morue salée (makayabu) dessalée 20 min avant la fin de cuisson.',
                en: 'Congo’s most iconic twist: fold in smoked mackerel or desalted cod (makayabu) 20 min before the end.',
                pt: 'A variação mais famosa do Congo: junte cavala defumada ou bacalhau dessalgado 20 min antes do final.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Saka-Saka à la Viande ou Poulet fumé', en: 'Beef or Smoked Chicken Saka-Saka', pt: 'Saka-Saka com Carne ou Frango Defumado' },
            protein: { fr: 'Viande / Poulet', en: 'Beef / Chicken', pt: 'Carne / Frango' },
            adaptation: {
                fr: 'Ajoutez du bœuf pré-mijoté ou du poulet fumé effiloché dans les feuilles de manioc avec 2 c.à.s de pâte d’arachide pour plus d’onctuosité.',
                en: 'Fold tender braised beef or smoked chicken into the cassava leaves with 2 tbsp peanut butter for extra richness.',
                pt: 'Adicione carne pré-cozida ou frango defumado às folhas de mandioca com 2 colheres de pasta de amendoim.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Pondu Nature / Végétarien (Huile rouge ou Coco)', en: 'Vegetarian Pondu (Palm Oil or Coconut)', pt: 'Pondu Vegetariano (Dendê ou Coco)' },
            protein: { fr: 'Végétarien / Vegan', en: 'Vegetarian / Vegan', pt: 'Vegetariano / Vegano' },
            adaptation: {
                fr: 'Cuisinez simplement les feuilles de manioc avec aubergines, poireaux, oignons, ail, huile de palme rouge (ou lait de coco) et pâte d’arachide.',
                en: 'Cook cassava leaves purely with eggplant, leek, onion, garlic, red palm oil (or coconut milk), and peanut paste.',
                pt: 'Prepare as folhas apenas com berinjela, alho-poró, cebola, alho, azeite de dendê (ou leite de coco) e amendoim.',
            },
            tag: 'vegan',
        },
    ],
    'egusi-soup': [
        {
            name: { fr: 'Egusi au Poulet ou Pintade', en: 'Chicken or Guinea Fowl Egusi', pt: 'Egusi de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez la viande de bœuf/chèvre par 1 kg de poulet fermier doré et mijoté 30 min dans le bouillon avant d’incorporer la pâte de graines de courge (egusi).',
                en: 'Swap beef/goat for 1 kg browned chicken simmered 30 min before adding the melon seed paste.',
                pt: 'Substitua a carne por 1 kg de frango dourado e cozido por 30 min antes de juntar a pasta de sementes egusi.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Egusi au Poisson fumé & Crevettes', en: 'Smoked Fish & Shrimp Egusi', pt: 'Egusi de Peixe Defumado e Camarão' },
            protein: { fr: 'Poisson / Fruits de mer', en: 'Fish / Seafood', pt: 'Peixe / Frutos do Mar' },
            adaptation: {
                fr: 'Version pescétarienne riche en umami : utilisez du poisson fumé (stockfish / maquereau) et des crevettes séchées ou fraîches.',
                en: 'Umami-rich pescatarian version using smoked fish, stockfish, and dried or fresh prawns.',
                pt: 'Versão pescetariana rica em umami com peixe defumado e camarões secos ou frescos.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Egusi Végétarien aux Champignons', en: 'Vegetarian Mushroom Egusi', pt: 'Egusi Vegetariano com Cogumelos' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez les viandes par 350 g de champignons pleurotes sautés et utilisez du soumbala/iru pour retrouver la profondeur aromatique.',
                en: 'Swap meat for 350 g seared oyster mushrooms and season with fermented locust beans (iru/dawadawa) for depth.',
                pt: 'Troque a carne por 350 g de cogumelos salteados e tempere com soumbala/iru para profundidade de sabor.',
            },
            tag: 'vegan',
        },
    ],
    'sauce-gombo': [
        {
            name: { fr: 'Sauce Gombo au Poulet', en: 'Chicken Okra Soup', pt: 'Molho de Quiabo com Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez la viande par des morceaux de poulet fermier ou fumé : réduisez le pré-mijotage à 25 min avant d’incorporer le gombo haché.',
                en: 'Use farm or smoked chicken pieces and shorten the initial simmer to 25 min before adding chopped okra.',
                pt: 'Use frango caipira ou defumado e reduza o cozimento inicial para 25 min antes de juntar o quiabo.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Sauce Gombo au Crabe & Fruits de mer', en: 'Seafood & Crab Okra Soup', pt: 'Molho de Quiabo com Frutos do Mar' },
            protein: { fr: 'Fruits de mer', en: 'Seafood', pt: 'Frutos do Mar' },
            adaptation: {
                fr: 'Ajoutez crabes, crevettes fraîches et poisson fumé dans le bouillon de tomate et huile rouge 10 min avant le gombo (proche du Soupou Kandja côtier).',
                en: 'Simmer crabs, fresh shrimp, and smoked fish in the tomato-palm oil broth 10 min before adding the okra.',
                pt: 'Cozinhe caranguejo, camarões e peixe defumado no caldo 10 min antes de adicionar o quiabo.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Sauce Gombo Végétarienne au Soumbala', en: 'Vegetarian Soumbala Okra Soup', pt: 'Molho de Quiabo Vegetariano' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Cuisinez le gombo avec tomates, oignons, aubergines, huile rouge et 1 c.à.s de soumbala (nététou) pour une sauce 100 % végétale ultra-savoureuse.',
                en: 'Simmer okra with tomatoes, onions, eggplant, red palm oil, and 1 tbsp soumbala (locust bean) for a deeply savory plant-based sauce.',
                pt: 'Cozinhe o quiabo com tomates, cebolas, berinjela, dendê e soumbala para um molho 100% vegetal cheio de sabor.',
            },
            tag: 'vegan',
        },
    ],
    'jollof-rice': [
        {
            name: { fr: 'Jollof au Poulet grillé / braisé', en: 'Jollof Rice with Grilled Chicken', pt: 'Arroz Jollof com Frango Grelhado' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Faites dorer des cuisses de poulet marinées aux épices puis utilisez leur bouillon de cuisson pour mouiller le riz Jollof.',
                en: 'Roast spiced chicken thighs and use the pan drippings and chicken stock to cook the Jollof rice.',
                pt: 'Asse coxas de frango temperadas e use o caldo do frango para cozinhar o arroz Jollof.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Jollof au Bœuf ou Agneau (Riz au Gras)', en: 'Beef or Lamb Jollof Rice', pt: 'Arroz Jollof com Carne Bovina ou Cordeiro' },
            protein: { fr: 'Bœuf / Agneau', en: 'Beef / Lamb', pt: 'Carne / Cordeiro' },
            adaptation: {
                fr: 'Mijotez 800 g de bœuf ou d’agneau dans la base tomate-poivron 45 min avant de retirer la viande et de cuire le riz dans le jus parfumé.',
                en: 'Braise 800 g beef or lamb in the tomato-pepper base for 45 min, then cook the rice in the flavorful stock.',
                pt: 'Cozinhe 800 g de carne na base de tomate e pimentão por 45 min e use esse caldo para o arroz.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Jollof au Poisson braisé ou Crevettes', en: 'Seafood / Grilled Fish Jollof', pt: 'Jollof de Peixe ou Camarão' },
            protein: { fr: 'Poisson / Crevettes', en: 'Fish / Shrimp', pt: 'Peixe / Camarão' },
            adaptation: {
                fr: 'Ajoutez des crevettes sautées dans les 5 dernières minutes de cuisson vapeur du riz, ou servez le Jollof fumé avec un poisson braisé entier.',
                en: 'Fold sautéed prawns in during the final 5 minutes of steaming, or serve alongside whole grilled fish.',
                pt: 'Misture camarões salteados nos últimos 5 min de cozimento ou sirva com peixe inteiro assado.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Jollof Végétarien aux Plantains & Légumes', en: 'Vegan Jollof with Plantains & Veggies', pt: 'Jollof Vegetariano com Banana-da-terra' },
            protein: { fr: 'Végétarien / Vegan', en: 'Vegetarian / Vegan', pt: 'Vegetariano / Vegano' },
            adaptation: {
                fr: 'Mouillez au bouillon de légumes parfumé au thym et laurier, puis garnissez de petits pois, carottes en dés et alloco (plantains dorés).',
                en: 'Cook in thyme-and-bay vegetable stock and fold in green peas, diced carrots, and golden fried plantains.',
                pt: 'Use caldo de legumes com tomilho e louro e finalize com ervilhas, cenoura e banana-da-terra frita.',
            },
            tag: 'vegan',
        },
    ],
    'liboke': [
        {
            name: { fr: 'Liboke de Poisson (Ngolo / Tilapia)', en: 'Fish Liboke (Catfish / Tilapia)', pt: 'Liboke de Peixe' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'La version star de Kinshasa et Brazzaville : enveloppez du poisson-chat ou du tilapia mariné au citron, oignon et piment dans des feuilles de bananier (35 min à la braise ou au four).',
                en: 'Kinshasa & Brazzaville’s signature style: wrap marinated catfish or tilapia in banana leaves and roast 35 min over coals or in the oven.',
                pt: 'A versão mais famosa do Congo: embrulhe tilápia ou bagre marinado em folhas de bananeira e asse por 35 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Liboke de Poulet', en: 'Chicken Liboke', pt: 'Liboke de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez par des hauts de cuisses de poulet incisés et marinés à la pâte de courge (mbika) ou tomates-oignons : comptez 50 min de cuisson en papillote.',
                en: 'Use scored chicken thighs marinated with squash seeds (mbika) or tomato-onion aromatics; bake/grill 50 min in banana leaves.',
                pt: 'Use sobrecoxas de frango marinadas com tomate, cebola e especiarias e asse por 50 min na folha de bananeira.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Liboke de Porc ou Champignons (Végétarien)', en: 'Pork or Mushroom Liboke', pt: 'Liboke de Porco ou Cogumelos' },
            protein: { fr: 'Porc / Végé', en: 'Pork / Veggie', pt: 'Porco / Veggie' },
            adaptation: {
                fr: 'Délicieux avec des cubes d’échine de porc (55 min) ou en version végétarienne aux champignons, aubergines et feuilles de courge (30 min).',
                en: 'Delicious with cubed pork shoulder (55 min) or vegetarian with mushrooms, eggplants, and greens (30 min).',
                pt: 'Delicioso com cubos de porco (55 min) ou na versão vegetariana com cogumelos e berinjela (30 min).',
            },
            tag: 'viande',
        },
    ],
    'pepe-soup': [
        {
            name: { fr: 'Catfish Pepper Soup (Poisson-chat)', en: 'Catfish Pepper Soup', pt: 'Pepper Soup de Peixe' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Grand classique nigérian et camerounais : utilisez des darnes de poisson-chat (ou dorade) rincées au citron et pochez seulement 15 min dans le bouillon aux épices.',
                en: 'Nigerian & Cameroonian classic: rinse catfish steaks with lime and poach gently for just 15 min in the spiced broth.',
                pt: 'Clássico nigeriano e camaronês: cozinhe postas de peixe firme por apenas 15 min no caldo aromático.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Chicken Pepper Soup (Poulet fermier)', en: 'Chicken Pepper Soup', pt: 'Pepper Soup de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez la viande par 1 kg de poulet découpé : 30–35 min de mijotage parfumé au pèbè, quatre-côtés et basilic africain.',
                en: 'Swap in 1 kg cut-up chicken and simmer 30–35 min with ehuru, uyayak, and scent leaf.',
                pt: 'Use 1 kg de frango em pedaços e cozinhe por 30–35 min no caldo de especiarias.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Goat Meat Pepper Soup (Viande de chèvre / cabri)', en: 'Goat Meat Pepper Soup', pt: 'Pepper Soup de Cabrito' },
            protein: { fr: 'Chèvre / Cabri', en: 'Goat Meat', pt: 'Cabrito' },
            adaptation: {
                fr: 'Version festive incontournable : prolongez le mijotage du cabri en morceaux à 55–65 min pour un bouillon corsé et réconfortant.',
                en: 'Celebratory favorite: simmer cut goat meat for 55–65 min for a deeply warming spiced broth.',
                pt: 'Favorito festivo: cozinhe carne de cabrito por 55–65 min para um caldo encorpado e reconfortante.',
            },
            tag: 'viande',
        },
    ],
    'mbongo-tchobi': [
        {
            name: { fr: 'Mbongo au Poisson (Silure, Maquereau ou Bar)', en: 'Fish Mbongo Tchobi', pt: 'Mbongo de Peixe' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'La version la plus traditionnelle du peuple Bassa : plongez les darnes de poisson dans la sauce noire parfumée au hiomi et djansang pendant 15 min.',
                en: 'The classic Bassa style: poach fish steaks in the black spiced mbongo-djansang sauce for 15 min.',
                pt: 'A versão clássica Bassa: cozinhe postas de peixe no molho negro de especiarias por 15 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Mbongo au Poulet', en: 'Chicken Mbongo Tchobi', pt: 'Mbongo de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Faites mariner 1 kg de poulet dans la pâte d’épices noires mbongo 1h, puis mijotez 35 min avec les tomates et le djansang.',
                en: 'Marinate 1 kg chicken in the black mbongo spice paste for 1 hour, then simmer 35 min with tomatoes and djansang.',
                pt: 'Marine 1 kg de frango na pasta de especiarias negras por 1h e cozinhe por 35 min.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Mbongo au Porc ou Bœuf', en: 'Pork or Beef Mbongo Tchobi', pt: 'Mbongo de Porco ou Carne' },
            protein: { fr: 'Porc / Bœuf', en: 'Pork / Beef', pt: 'Porco / Carne' },
            adaptation: {
                fr: 'Pré-cuisez le porc ou le bœuf 30 min avec oignon et gingembre avant de l’enrober dans la sauce noire pour 20 min supplémentaires.',
                en: 'Pre-simmer pork or beef for 30 min before finishing for 20 min in the black mbongo sauce.',
                pt: 'Pré-cozinhe a carne suína ou bovina por 30 min antes de finalizar por 20 min no molho negro.',
            },
            tag: 'viande',
        },
    ],
    'gumbo': [
        {
            name: { fr: 'Seafood Gumbo (Crevettes, Crabe & Huîtres)', en: 'Seafood Gumbo (Shrimp, Crab & Oysters)', pt: 'Gumbo de Frutos do Mar' },
            protein: { fr: 'Fruits de mer', en: 'Seafood', pt: 'Frutos do Mar' },
            adaptation: {
                fr: 'Remplacez poulet et saucisse par un fumet de crustacés, puis ajoutez chair de crabe et grosses crevettes seulement 6 min avant de servir.',
                en: 'Use shellfish stock instead of chicken/sausage, folding in crabmeat and large shrimp just 6 min before serving.',
                pt: 'Use caldo de frutos do mar e adicione caranguejo e camarões apenas 6 min antes de servir.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Chicken & Andouille Gumbo (Poulet & Saucisse fumée)', en: 'Chicken & Andouille Gumbo', pt: 'Gumbo de Frango e Linguiça Defumada' },
            protein: { fr: 'Poulet & Saucisse', en: 'Chicken & Sausage', pt: 'Frango e Linguiça' },
            adaptation: {
                fr: 'La version cajun de terre : concentrez la recette sur les cuisses de poulet effilochées et la saucisse fumée dans un roux chocolat profond.',
                en: 'Classic country Cajun style: focus strictly on shredded chicken thighs and smoked andouille sausage in a dark chocolate roux.',
                pt: 'Versão clássica cajun: foque em sobrecoxas de frango desfiadas e linguiça defumada num roux bem escuro.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Gumbo Z’Herbes (Végétarien aux feuilles vertes)', en: 'Gumbo Z’Herbes (Vegetarian Greens Gumbo)', pt: 'Gumbo Z’Herbes (Vegetariano)' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Tradition créole de La Nouvelle-Orléans : remplacez les viandes par un bouquet de 5 à 7 feuilles vertes (épinards, chou kale, blettes, moutarde) mijotées dans le roux.',
                en: 'Traditional New Orleans Creole dish: replace meats with 5–7 leafy greens (spinach, kale, collards, mustard greens) simmered in the roux.',
                pt: 'Tradição crioula: substitua carnes por uma mistura de 5 a 7 folhas verdes cozidas no roux.',
            },
            tag: 'vegan',
        },
    ],
    'jambalaya': [
        {
            name: { fr: 'Jambalaya Poulet & Saucisse fumée', en: 'Chicken & Smoked Sausage Jambalaya', pt: 'Jambalaya de Frango e Linguiça' },
            protein: { fr: 'Poulet & Saucisse', en: 'Chicken & Sausage', pt: 'Frango e Linguiça' },
            adaptation: {
                fr: 'Supprimez les crevettes et augmentez la part de poulet et saucisse fumée pour une version cajun 100 % terre.',
                en: 'Omit shrimp and increase chicken and smoked sausage for a classic land-style Cajun jambalaya.',
                pt: 'Retire os camarões e aumente a porção de frango e linguiça defumada.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Jambalaya aux Fruits de mer', en: 'Seafood Jambalaya', pt: 'Jambalaya de Frutos do Mar' },
            protein: { fr: 'Fruits de mer', en: 'Seafood', pt: 'Frutos do Mar' },
            adaptation: {
                fr: 'Remplacez les viandes par crevettes, moules et poisson blanc ferme ajoutés dans les 7 dernières minutes de cuisson du riz.',
                en: 'Replace meats with shrimp, mussels, and firm white fish added during the final 7 minutes of rice cooking.',
                pt: 'Substitua as carnes por camarões, mexilhões e peixe firme nos últimos 7 minutos do arroz.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Jambalaya Végétarien aux Haricots rouges', en: 'Vegetarian Red Bean Jambalaya', pt: 'Jambalaya Vegetariano' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez viandes et crevettes par 300 g de haricots rouges cuits, champignons fumés au paprika et bouillon de légumes.',
                en: 'Replace meats with 300 g cooked red beans, smoked-paprika mushrooms, and vegetable stock.',
                pt: 'Troque as carnes por 300 g de feijão vermelho cozido, cogumelos com páprica defumada e caldo de legumes.',
            },
            tag: 'vegan',
        },
    ],
    'moqueca-baiana': [
        {
            name: { fr: 'Moqueca de Camarão (Aux crevettes)', en: 'Shrimp Moqueca (Moqueca de Camarão)', pt: 'Moqueca de Camarão' },
            protein: { fr: 'Crevettes', en: 'Shrimp', pt: 'Camarão' },
            adaptation: {
                fr: 'Remplacez le poisson par 800 g de grosses crevettes marinées au citron vert et réduisez le mijotage à 8–10 minutes.',
                en: 'Swap fish for 800 g lime-marinated jumbo shrimp and shorten simmering to 8–10 minutes.',
                pt: 'Troque o peixe por 800 g de camarões grandes marinados no limão e reduza o cozimento para 8–10 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Moqueca Mista (Poisson + Crevettes)', en: 'Mixed Moqueca (Fish & Shrimp)', pt: 'Moqueca Mista (Peixe e Camarão)' },
            protein: { fr: 'Poisson & Crevettes', en: 'Fish & Shrimp', pt: 'Peixe e Camarão' },
            adaptation: {
                fr: 'Faites mijoter le poisson 10 min dans le lait de coco et l’huile de dendê puis ajoutez 300 g de crevettes pour les 5 dernières minutes.',
                en: 'Simmer fish 10 min in coconut milk and dendê oil, then add 300 g shrimp for the final 5 minutes.',
                pt: 'Cozinhe o peixe por 10 min no leite de coco e dendê e junte 300 g de camarões nos últimos 5 min.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Moqueca de Banana-da-Terra (Plantain — Végétarien)', en: 'Plantain Moqueca (Vegan)', pt: 'Moqueca de Banana-da-Terra (Vegana)' },
            protein: { fr: 'Végétarien / Vegan', en: 'Vegetarian / Vegan', pt: 'Vegetariano / Vegano' },
            adaptation: {
                fr: 'Grand classique bahianais 100 % végétal : remplacez le poisson par 4 bananes plantains fermes en tronçons (et cœurs de palmier), mijotés 15 min dans le coco-dendê.',
                en: 'Beloved vegan Bahian classic: swap fish for 4 firm plantains in thick slices (and hearts of palm), simmered 15 min in coconut milk and dendê.',
                pt: 'Clássico baiano vegano: substitua o peixe por 4 bananas-da-terra em rodelas grossas (e palmito), cozidas por 15 min no leite de coco e dendê.',
            },
            tag: 'vegan',
        },
    ],
    'rougail-morue': [
        {
            name: { fr: 'Rougail Saucisses (Le grand classique réunionnais)', en: 'Rougail Saucisses (Réunion Sausage Stew)', pt: 'Rougail de Linguiça Defumada' },
            protein: { fr: 'Saucisses fumées', en: 'Smoked Sausages', pt: 'Linguiça Defumada' },
            adaptation: {
                fr: 'Remplacez la morue par 800 g de saucisses fumées (de Montbéliard ou créoles) piquées et blanchies 10 min, coupées en tronçons puis revenues avec oignons, tomates, curcuma et thym.',
                en: 'Swap cod for 800 g smoked sausages pricked and blanched 10 min, sliced and simmered with onions, tomatoes, turmeric, and thyme.',
                pt: 'Troque o bacalhau por 800 g de linguiças defumadas escaldadas por 10 min, fatiadas e cozidas no molho de tomate, cúrcuma e tomilho.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Rougail Boucané ou Poulet fumé', en: 'Smoked Pork (Boucané) or Smoked Chicken Rougail', pt: 'Rougail de Porco ou Frango Defumado' },
            protein: { fr: 'Porc / Poulet fumé', en: 'Smoked Pork / Chicken', pt: 'Defumado' },
            adaptation: {
                fr: 'Blanchissez 700 g de boucané (poitrine fumée) 15 min ou utilisez du poulet fumé effiloché, puis faites compoter 20 min dans le rougail tomate-piment.',
                en: 'Blanch 700 g smoked pork belly 15 min (or use shredded smoked chicken), then simmer 20 min in the spiced tomato rougail.',
                pt: 'Escalde 700 g de carne suína defumada (ou use frango defumado) e cozinhe 20 min no molho de tomate apimentado.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Rougail Crevettes / Thon ou Œufs (Végétarien)', en: 'Shrimp / Tuna or Egg Rougail', pt: 'Rougail de Camarão, Atum ou Ovos' },
            protein: { fr: 'Crevettes / Œufs', en: 'Shrimp / Eggs', pt: 'Camarão / Ovos' },
            adaptation: {
                fr: 'Ajoutez 600 g de crevettes (5 min) ou 8 œufs durs coupés en deux dans la sauce tomate-gingembre-curcuma déjà bien compotée.',
                en: 'Fold 600 g shrimp (5 min) or 8 halved hard-boiled eggs into the reduced tomato-ginger-turmeric sauce.',
                pt: 'Junte 600 g de camarões (5 min) ou 8 ovos cozidos cortados ao meio no molho já reduzido.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'suya-chanchanga': [
        {
            name: { fr: 'Chicken Suya (Brochettes de poulet au yaji)', en: 'Chicken Suya', pt: 'Suya de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez le bœuf par 800 g de hauts de cuisses de poulet désossés en lamelles enrobés de poudre d’arachide épicée (yaji) : 12–15 min au gril.',
                en: 'Swap beef for 800 g boneless chicken thigh strips coated in spicy peanut yaji rub; grill 12–15 min.',
                pt: 'Troque a carne por 800 g de sobrecoxas de frango em tiras envolvidas no tempero de amendoim (yaji); grelhe 12–15 min.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Lamb / Mutton Suya (Agneau ou Mouton)', en: 'Lamb / Mutton Suya', pt: 'Suya de Cordeiro' },
            protein: { fr: 'Agneau / Mouton', en: 'Lamb / Mutton', pt: 'Cordeiro' },
            adaptation: {
                fr: 'Utilisez du gigot ou de l’épaule d’agneau tranchée finement : la graisse d’agneau sublime le côté grillé des épices yaji.',
                en: 'Use thinly sliced leg or shoulder of lamb; its richness pairs wonderfully with smoky yaji peanut spices.',
                pt: 'Use pernil ou paleta de cordeiro fatiados finos para realçar as especiarias defumadas.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Tofu ou Champignons Suya (Végétarien)', en: 'Tofu or Mushroom Suya (Vegan)', pt: 'Suya de Tofu ou Cogumelos (Vegano)' },
            protein: { fr: 'Végétarien / Vegan', en: 'Vegetarian / Vegan', pt: 'Vegetariano / Vegano' },
            adaptation: {
                fr: 'Badigeonnez des brochettes de tofu extra-ferme ou de gros champignons d’huile et de poudre yaji, puis faites griller 10 min.',
                en: 'Brush extra-firm tofu or king oyster mushroom skewers with oil and yaji spice, then grill 10 min.',
                pt: 'Pincele espetinhos de tofu firme ou cogumelos com óleo e tempero yaji e grelhe por 10 min.',
            },
            tag: 'vegan',
        },
    ],
    'pastels-poisson': [
        {
            name: { fr: 'Pastels à la Viande (Bœuf ou Poulet)', en: 'Beef or Chicken Pastels', pt: 'Pastéis de Carne ou Frango' },
            protein: { fr: 'Bœuf / Poulet', en: 'Beef / Chicken', pt: 'Carne / Frango' },
            adaptation: {
                fr: 'Remplacez la farce au poisson par 400 g de bœuf haché ou de poulet finement haché revenu avec oignon, ail, persil et épices.',
                en: 'Replace the fish filling with 400 g spiced minced beef or finely chopped chicken sautéed with onion, garlic, and parsley.',
                pt: 'Substitua o recheio de peixe por 400 g de carne moída ou frango desfiado bem temperado.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Pastels aux Crevettes ou Légumes (Végé)', en: 'Shrimp or Veggie Pastels', pt: 'Pastéis de Camarão ou Legumes' },
            protein: { fr: 'Crevettes / Végé', en: 'Shrimp / Veggie', pt: 'Camarão / Veggie' },
            adaptation: {
                fr: 'Garnissez la pâte de crevettes hachées sautées au citron vert ou d’une compotée épicée de lentilles, carottes et oignons.',
                en: 'Fill the dough with lime-seared chopped shrimp or a spiced lentil, carrot, and onion filling.',
                pt: 'Recheie a massa com camarões picados refogados ou com refogado temperado de lentilhas e legumes.',
            },
            tag: 'vegetarien',
        },
    ],
    'accras-morue': [
        {
            name: { fr: 'Accras de Crevettes / Titiri', en: 'Shrimp Fritters (Accras)', pt: 'Bolinhos de Camarão (Accras)' },
            protein: { fr: 'Crevettes', en: 'Shrimp', pt: 'Camarão' },
            adaptation: {
                fr: 'Remplacez la morue par 300 g de crevettes crues décortiquées et hachées finement dans la même pâte aérienne au piment végétarien et cive.',
                en: 'Swap salted cod for 300 g finely chopped raw shrimp folded into the same light chili-and-scallion batter.',
                pt: 'Substitua o bacalhau por 300 g de camarões crus bem picados na mesma massa leve temperada.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Accras de Légumes (Giraumon, Malanga ou Carotte)', en: 'Vegetarian Squash / Taro Accras', pt: 'Bolinhos Vegetarianos de Abóbora ou Inhame' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez le poisson par 350 g de giraumon (potiron), malanga ou carotte finement râpé et bien essoré, avec cive, persil, ail et thym.',
                en: 'Swap fish for 350 g finely grated, squeezed pumpkin, taro, or carrot with scallions, parsley, garlic, and thyme.',
                pt: 'Troque o peixe por 350 g de abóbora, inhame ou cenoura bem ralados e espremidos com cheiro-verde e alho.',
            },
            tag: 'vegetarien',
        },
    ],
    'fufu-light-soup': [
        {
            name: { fr: 'Chicken Light Soup (Poulet)', en: 'Chicken Light Soup', pt: 'Light Soup de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Utilisez 1 kg de poulet fermier mariné au gingembre, ail et oignon et mijotez 35 min dans le bouillon de tomates-aubergines.',
                en: 'Use 1 kg chicken marinated in ginger, garlic, and onion, simmering 35 min in the tomato-garden egg broth.',
                pt: 'Use 1 kg de frango temperado com gengibre e alho e cozinhe 35 min no caldo de tomate.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Goat Meat Light Soup (Chèvre / Cabri)', en: 'Goat Meat Light Soup (Aponkye Nkrakra)', pt: 'Light Soup de Cabrito' },
            protein: { fr: 'Chèvre / Cabri', en: 'Goat Meat', pt: 'Cabrito' },
            adaptation: {
                fr: 'Le favori du dimanche au Ghana (Aponkye Nkrakra) : faites étuver 1 kg de viande de chèvre aux aromates 20 min avant de mouiller et mijoter 50 min.',
                en: 'Ghana’s Sunday favorite (Aponkye Nkrakra): steam-season 1 kg goat meat 20 min before adding broth and simmering 50 min.',
                pt: 'O favorito de domingo em Gana: cozinhe 1 kg de carne de cabrito temperada por 50–60 min no caldo.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Fish Light Soup (Tilapia ou Poisson fumé)', en: 'Fish Light Soup', pt: 'Light Soup de Peixe' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Pochez des tronçons de tilapia frais ou du poisson fumé seulement 15 min dans la soupe de tomates et aubergines africaines déjà réduite.',
                en: 'Poach fresh tilapia steaks or smoked fish for just 15 min in the already-simmered tomato and garden egg soup.',
                pt: 'Cozinhe postas de tilápia fresca ou peixe defumado por 15 min no caldo já apurado.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'ravitoto-poisson-porc-fume': [
        {
            name: { fr: 'Ravitoto sy Henakisoa (Poitrine de porc)', en: 'Pork Ravitoto (Ravitoto sy Henakisoa)', pt: 'Ravitoto com Carne de Porco' },
            protein: { fr: 'Porc', en: 'Pork', pt: 'Porco' },
            adaptation: {
                fr: 'La version des Hauts Plateaux malgaches : utilisez uniquement de la poitrine de porc fraîche et/ou fumée sans lait de coco, mijotée longuement jusqu’à confire.',
                en: 'Madagascar Highlands classic: use fresh/smoked pork belly without coconut milk, slow-simmered until rich and tender.',
                pt: 'Clássico das terras altas de Madagascar: use barriga de porco cozida lentamente sem leite de coco.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Ravitoto au Zébu / Bœuf', en: 'Beef / Zebu Ravitoto', pt: 'Ravitoto com Carne Bovina' },
            protein: { fr: 'Bœuf / Zébu', en: 'Beef', pt: 'Carne Bovina' },
            adaptation: {
                fr: 'Alternative sans porc très répandue : remplacez par 600 g de paleron ou gîte de bœuf doré puis mijoté 1h avec les feuilles pilées.',
                en: 'Popular pork-free version: swap for 600 g browned beef chuck slow-simmered 1 hour with the pounded cassava leaves.',
                pt: 'Alternativa sem porco: use 600 g de carne bovina dourada e cozida por 1h com as folhas piladas.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Ravitoto au Lait de coco & Poisson ou Crevettes', en: 'Coastal Coconut & Seafood Ravitoto', pt: 'Ravitoto com Leite de Coco e Peixe/Camarão' },
            protein: { fr: 'Poisson / Crevettes', en: 'Fish / Shrimp', pt: 'Peixe / Camarão' },
            adaptation: {
                fr: 'Version côtière (Tamatave / Nosy Be) : misez sur le lait de coco épais avec du poisson fumé et des crevettes séchées ou fraîches.',
                en: 'Coastal version (Tamatave / Nosy Be): pair thick coconut milk with smoked fish and dried or fresh shrimp.',
                pt: 'Versão litorânea: combine leite de coco cremoso com peixe defumado e camarões.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'sauce-gouagouassou': [
        {
            name: { fr: 'Gouagouassou au Poulet ou Pintade', en: 'Chicken or Guinea Fowl Gouagouassou', pt: 'Gouagouassou de Frango' },
            protein: { fr: 'Poulet / Pintade', en: 'Chicken / Guinea Fowl', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez la viande par 1 kg de poulet fermier ou pintade : réduisez le mijotage à 35 min avec le duo aubergines et gombo.',
                en: 'Swap meat for 1 kg farm chicken or guinea fowl, simmering 35 min with the eggplant-okra base.',
                pt: 'Use 1 kg de frango caipira e cozinhe por 35 min no molho de berinjela e quiabo.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Gouagouassou au Poisson fumé & Crabe', en: 'Smoked Fish & Crab Gouagouassou', pt: 'Gouagouassou de Peixe Defumado e Caranguejo' },
            protein: { fr: 'Poisson / Crabe', en: 'Fish / Crab', pt: 'Peixe / Caranguejo' },
            adaptation: {
                fr: 'Ajoutez du poisson fumé et des crabes dans la sauce aubergine-gombo pendant les 15 dernières minutes.',
                en: 'Simmer smoked fish and crabs in the eggplant-okra sauce during the last 15 minutes.',
                pt: 'Junte peixe defumado e caranguejo ao molho de berinjela e quiabo nos últimos 15 minutos.',
            },
            tag: 'poisson-fruits-de-mer',
        },
    ],
    'soupou-kandja': [
        {
            name: { fr: 'Soupou Kandja aux Fruits de mer (Crabe, Crevettes, Poisson)', en: 'Seafood Soupou Kandja', pt: 'Soupou Kandja de Frutos do Mar' },
            protein: { fr: 'Fruits de mer', en: 'Seafood', pt: 'Frutos do Mar' },
            adaptation: {
                fr: 'Version côtière sénégalaise : mettez l’accent sur le poisson frais, le poisson séché (guédj), les crabes et les crevettes avec l’huile de palme rouge.',
                en: 'Coastal Senegalese favorite: focus on fresh fish, dried fish (guedj), crab, and shrimp with red palm oil.',
                pt: 'Versão litorânea: destaque peixe fresco, peixe seco, caranguejo e camarões com dendê.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Soupou Kandja à la Viande (Bœuf ou Mouton)', en: 'Beef or Lamb Soupou Kandja', pt: 'Soupou Kandja de Carne' },
            protein: { fr: 'Bœuf / Mouton', en: 'Beef / Lamb', pt: 'Carne' },
            adaptation: {
                fr: 'Mijotez 800 g de bœuf ou de mouton 45 min avant d’ajouter le gombo haché et l’huile rouge.',
                en: 'Simmer 800 g beef or lamb for 45 min before folding in the chopped okra and red palm oil.',
                pt: 'Cozinhe 800 g de carne por 45 min antes de juntar o quiabo e o azeite de dendê.',
            },
            tag: 'viande',
        },
    ],
    'pilau-swahili': [
        {
            name: { fr: 'Chicken Pilau (Pilau au Poulet)', en: 'Swahili Chicken Pilau', pt: 'Pilau Swahili de Frango' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'Remplacez le bœuf par 1 kg de poulet découpé : réduisez la cuisson de la viande dans les épices pilau masala à 15 min avant d’ajouter le riz basmati.',
                en: 'Swap beef for 1 kg cut chicken and brown with pilau masala for 15 min before adding the basmati rice.',
                pt: 'Troque a carne por 1 kg de frango e refogue nas especiarias por 15 min antes de juntar o arroz.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Goat / Lamb Pilau (Chèvre ou Agneau)', en: 'Goat or Lamb Pilau', pt: 'Pilau de Cabrito ou Cordeiro' },
            protein: { fr: 'Agneau / Chèvre', en: 'Lamb / Goat', pt: 'Cordeiro / Cabrito' },
            adaptation: {
                fr: 'Version des grands mariages de Zanzibar et Mombasa : utilisez de l’épaule d’agneau ou de chèvre pré-mijotée 40 min.',
                en: 'Zanzibar & Mombasa wedding classic: use lamb or goat shoulder pre-simmered for 40 min.',
                pt: 'Clássico festivo de Zanzibar: use paleta de cordeiro ou cabrito pré-cozida por 40 min.',
            },
            tag: 'viande',
        },
        {
            name: { fr: 'Vegetable & Chickpea Pilau (Végétarien)', en: 'Vegetable & Chickpea Pilau', pt: 'Pilau Vegetariano de Grão-de-bico' },
            protein: { fr: 'Végétarien', en: 'Vegetarian', pt: 'Vegetariano' },
            adaptation: {
                fr: 'Remplacez la viande par 250 g de pois chiches cuits, pommes de terre en dés et petits pois cuits avec les mêmes épices entières (cardamome, clou de girofle, cannelle).',
                en: 'Replace meat with 250 g cooked chickpeas, diced potatoes, and green peas cooked with the same whole spices.',
                pt: 'Substitua a carne por grão-de-bico cozido, batatas e ervilhas com as mesmas especiarias inteiras.',
            },
            tag: 'vegan',
        },
    ],
    'sancocho': [
        {
            name: { fr: 'Sancocho de Gallina (Au poulet fermier)', en: 'Chicken Sancocho (Sancocho de Gallina)', pt: 'Sancocho de Galinha' },
            protein: { fr: 'Poulet', en: 'Chicken', pt: 'Frango' },
            adaptation: {
                fr: 'La variante colombienne et dominicaine la plus quotidienne : utilisez 1 poule ou 1 poulet fermier mijoté avec manioc, plantain vert, maïs et coriandre.',
                en: 'The beloved everyday version: simmer a farm chicken with cassava, green plantain, corn on the cob, and cilantro.',
                pt: 'A versão mais popular: cozinhe frango caipira com mandioca, banana-da-terra verde, milho e coentro.',
            },
            tag: 'volaille',
        },
        {
            name: { fr: 'Sancocho de Pescado (Au poisson & lait de coco)', en: 'Fish & Coconut Sancocho', pt: 'Sancocho de Peixe com Leite de Coco' },
            protein: { fr: 'Poisson', en: 'Fish', pt: 'Peixe' },
            adaptation: {
                fr: 'Spécialité de la côte caraïbe et du Pacifique : ajoutez 250 ml de lait de coco et des darnes de poisson ferme dans les 12 dernières minutes.',
                en: 'Caribbean & Pacific coast favorite: stir in 250 ml coconut milk and firm fish steaks for the final 12 minutes.',
                pt: 'Especialidade litorânea: adicione 250 ml de leite de coco e postas de peixe nos últimos 12 minutos.',
            },
            tag: 'poisson-fruits-de-mer',
        },
        {
            name: { fr: 'Sancocho de Res (Au bœuf)', en: 'Beef Sancocho', pt: 'Sancocho de Carne Bovina' },
            protein: { fr: 'Bœuf', en: 'Beef', pt: 'Carne Bovina' },
            adaptation: {
                fr: 'Utilisez du plat-de-côtes ou jarret de bœuf mijoté 1h avant d’incorporer les tubercules (igname, manioc, plantain).',
                en: 'Simmer beef short ribs or shank for 1 hour before adding yam, cassava, and green plantain.',
                pt: 'Cozinhe costela ou músculo bovino por 1h antes de juntar inhame, mandioca e banana verde.',
            },
            tag: 'viande',
        },
    ],
};

export function getLocalizedRecipeVariants(recipeId: string, langRaw: string): RecipeVariant[] | undefined {
    const defs = RECIPE_VARIANTS_DATA[recipeId];
    if (!defs || defs.length === 0) return undefined;
    const lang: Lang = langRaw === 'en' || langRaw === 'pt' ? langRaw : 'fr';
    return defs.map((d) => ({
        name: d.name[lang],
        protein: d.protein[lang],
        adaptation: d.adaptation[lang],
        tag: d.tag,
    }));
}
