import type { Recipe } from '../types';

export const recipes: Recipe[] = [
    {
        id: 'jollof-rice',
        title: 'Jollof Rice',
        origin: "Sénégambie & Afrique de l'Ouest",
        aliases: ["Riz Wolof","Benachin","Riz au gras"],
        region: 'Afrique',
        image: '/images/jollof.png',
        prepTime: 30,
        cookTime: 50,
        servings: 6,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Riz long grain parfumé ou étuvé", quantity: "4 tasses" },
            { name: "Tomates fraîches bien mûres", quantity: "6" },
            { name: "Poivrons rouges (Tatashe)", quantity: "3" },
            { name: "Oignons rouges", quantity: "3" },
            { name: "Ail frais", quantity: "6 gousses" },
            { name: "Gingembre frais râpé", quantity: "2 c.à.s" },
            { name: "Piments Scotch Bonnet (Atarodo)", quantity: "2" },
            { name: "Concentré de tomate", quantity: "4 c.à.s" },
            { name: "Huile végétale", quantity: "1/2 tasse" },
            { name: "Thym séché", quantity: "1 c.à.s" },
            { name: "Curry doux en poudre", quantity: "1 c.à.s" },
            { name: "Paprika fumé", quantity: "1 c.à.c" },
            { name: "Noix de muscade râpée", quantity: "1/2 c.à.c" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Bouillon de viande ou de volaille corsé", quantity: "750ml" },
            { name: "Sel et poivre noir concassé", quantity: "Au goût" }
        ],
        utensils: [
            "Mixeur",
            "Grande marmite en fonte ou inox à fond épais",
            "Spatule en bois",
            "Papier aluminium"
        ],
        steps: [
            { order: 1, description: "La base aromatique (Obatoro) : Mixer ensemble les tomates fraîches, les poivrons rouges épépinés, 2 oignons, l'ail, le gingembre et les piments Scotch Bonnet avec un filet d'eau jusqu'à texture lisse. Verser cette purée dans une casserole et faire bouillir 15 minutes à feu vif pour réduire l'eau de moitié.", duration: 15 },
            { order: 2, description: "Rissolage de la tomate : Dans la grande marmite, faire chauffer l'huile végétale à feu moyen. Émincer le dernier oignon restant et le faire suer 3 minutes. Ajouter le concentré de tomate et faire frire en remuant sans arrêt pendant 5 à 7 minutes pour éliminer toute acidité : l'huile doit se teinter d'un rouge profond et le concentré doit former de petites graines brillantes.", duration: 8 },
            { order: 3, description: "La sauce mijotée : Verser la purée de tomates et poivrons réduite dans la marmite. Ajouter le thym, le curry, le paprika fumé, la muscade, les feuilles de laurier, le sel et le poivre noir. Laisser mijoter à feu moyen-doux pendant 12 minutes en remuant de temps en temps, jusqu'à ce que des bulles épaisses éclatent et que l'huile remonte en surface.", duration: 12 },
            { order: 4, description: "Lavage et nacrage du riz : Laver soigneusement le riz dans plusieurs eaux tièdes jusqu'à ce que l'eau soit parfaitement limpide (cela élimine l'excès d'amidon et évite que le riz ne devienne pâteux). Bien égoutter. Verser le riz cru dans la sauce mijotée et remuer délicatement à la spatule en bois pendant 2 minutes pour enrober chaque grain de sauce.", duration: 5 },
            { order: 5, description: "Mouillage et cuisson à l'étouffée : Verser le bouillon de viande chaud sur le riz (le niveau de liquide doit affleurer juste à 1 cm au-dessus des grains). Rectifier l'assaisonnement en sel. Couvrir la marmite d'une feuille d'aluminium bien scellée sur les bords, puis poser le couvercle par-dessus pour enfermer hermétiquement la vapeur.", duration: 3 },
            { order: 6, description: "Le fumage et la croûte dorée : Réduire au feu le plus doux possible et laisser cuire à l'étouffée pendant 25 minutes sans JAMAIS ouvrir. Éteindre le feu et laisser reposer 10 minutes sous vapeur. Ouvrir délicatement, aérer le riz à la fourchette pour séparer les grains : le fond de la marmite doit présenter une croûte délicieusement dorée et toastée qui diffuse le parfum fumé typique des fêtes.", duration: 35 }
        ],
        suggestedAccompaniments: [
            "Poulet grillé au four",
            "Alloco (bananes plantains frites)",
            "Salade de crudités au vinaigre",
            "Moyo d'oignons"
        ],
        practicalTips: [
            "Le secret du goût fumé : ne pas avoir peur que le fond caramélise légèrement (le \"party jollof\"). C'est cette légère torréfaction qui donne toute l'âme au plat.",
            "Cuisinez avec un couvercle hermétique ou du papier d'aluminium : le riz Jollof cuit par la force de la vapeur concentrée, pas par un bain d'eau.",
            "Lavez le riz 3 à 4 fois jusqu'à eau limpide pour garantir des grains bien détachés et aériens."
        ],
        intro: "Le parfum envoûtant de la tomate mijotée, la vapeur épicée et le crépitement du riz qui dore au fond de la marmite : voici le roi incontesté des fêtes ouest-africaines.",
        description: "Le Jollof Rice est le plat le plus célèbre d'Afrique de l'Ouest, objet d'une rivalité amicale et passionnée entre le Nigeria, le Ghana et le Sénégal. Son nom rend hommage à l'empire Djolof qui régnait sur le bassin sénégambien au 14e siècle. Il a voyagé jusqu'aux Amériques pour inspirer le Charleston Red Rice et le Jambalaya louisianais.",
        relatedRecipes: ["thieboudienne","arroz-titote"]
    },
    {
        id: 'poulet-yassa',
        title: 'Poulet Yassa',
        origin: 'Sénégal',
        region: 'Afrique',
        image: '/images/yassa.jpg',
        prepTime: 30,
        cookTime: 45,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: "Morceaux de poulet fermier (cuisses et hauts de cuisses)", quantity: "1.2kg" },
            { name: "Gros oignons jaunes ou blancs", quantity: "1.5kg" },
            { name: "Jus de citrons verts frais", quantity: "5 citrons" },
            { name: "Moutarde de Dijon", quantity: "4 c.à.s" },
            { name: "Ail frais", quantity: "8 gousses" },
            { name: "Gingembre frais râpé", quantity: "3cm" },
            { name: "Piment Scotch Bonnet (entier)", quantity: "1" },
            { name: "Persil frais plat", quantity: "1/2 bouquet" },
            { name: "Huile végétale (tournesol ou arachide)", quantity: "1/2 tasse" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Bouillon de volaille (ou eau tiède)", quantity: "200ml" },
            { name: "Grains de poivre noir concassés", quantity: "1 c.à.c" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Mixeur ou mortier",
            "Grande cocotte en fonte",
            "Grille de barbecue ou four (mode grill)"
        ],
        steps: [
            { order: 1, description: "La marinade verte (Le Nokoss) : Piler ou mixer ensemble 4 gousses d'ail, le gingembre frais, la moitié du persil, 1 cuillère à café de sel et le poivre noir concassé avec une goutte d'huile pour obtenir une pâte d'assaisonnement très aromatique.", duration: 5 },
            { order: 2, description: "Entailler et mariner le poulet : Pratiquer de profondes incisions obliques sur les morceaux de poulet pour que les saveurs pénètrent jusqu'à l'os. Frotter le poulet avec la moitié du Nokoss vert, 2 cuillères à soupe de moutarde et le jus de 3 citrons verts. Laisser reposer au frais minimum 2 heures (idéalement toute une nuit).", duration: 120 },
            { order: 3, description: "Préparation du lit d'oignons : Émincer finement les 1.5 kg d'oignons en fines lamelles régulières. Dans un grand saladier, masser les oignons avec le reste de moutarde (2 c.à.s), le jus des 2 derniers citrons, le reste de Nokoss (ail/gingembre/persil restant) et les feuilles de laurier froissées. Incorporer également le jus rendu par la marinade du poulet.", duration: 10 },
            { order: 4, description: "Le braisage du poulet : Faire griller les morceaux de poulet au barbecue sur braises vives, ou sous le grill du four à 220°C pendant 15 minutes, jusqu'à ce que la peau soit bien croustillante, tachetée de brun et parfumée de fumée. Réserver le poulet doré.", duration: 15 },
            { order: 5, description: "Caramélisation lente des oignons : Dans une grande cocotte, faire chauffer l'huile végétale. Verser la montagne d'oignons marinés. Faire cuire à feu moyen-vif en remuant régulièrement pendant 20 minutes : les oignons doivent fondre, suer puis blondir doucement pour devenir translucides, doux et délicieusement confits sans brûler.", duration: 20 },
            { order: 6, description: "Mijotage final et osmose : Déposer les morceaux de poulet braisés sur le lit d'oignons confits. Verser les 200 ml de bouillon de volaille, déposer délicatement le piment Scotch Bonnet entier par-dessus (sans le percer pour diffuser son arôme sans piquant excessif). Couvrir et laisser mijoter à feu doux pendant 20 minutes : la sauce doit réduire pour devenir sirupeuse, brillante et nappante.", duration: 20 }
        ],
        suggestedAccompaniments: [
            "Riz blanc brisé (Riz sénégalais)",
            "Attiéké vapeur",
            "Frites de patates douces",
            "Bananes plantains frites"
        ],
        practicalTips: [
            "Ne trichez pas sur la quantité d'oignons : ils fondent de plus de moitié à la cuisson. Le Yassa est avant tout une sauce aux oignons confits.",
            "Laissez le piment entier au-dessus des oignons : il parfumera divinement la sauce sans brûler le palais.",
            "Le braisage préalable du poulet (au barbecue ou sous grill chaud) est indispensable pour apporter la note fumée signature du terroir casamançais."
        ],
        intro: "Une symphonie d'oignons caramélisés et de citron acidulé, où chaque bouchée raconte la douceur de la Casamance.",
        description: "Plat national informel du Sénégal, le Yassa est originaire de la Casamance. Son nom vient du mot \"yassa\" qui signifie \"cuire\" dans la langue locale. C'est un hommage à la patience et à l'équilibre entre l'acidité du citron et la douceur des oignons.",
        relatedRecipes: ["poulet-dg","kedjenou"]
    },
    {
        id: 'mafe',
        title: 'Mafé',
        origin: "Afrique de l'Ouest (Espace Mandingue)",
        aliases: ["Tiguadèguèna","Domoda","Kansiyé","Sauce Arachide"],
        region: 'Afrique',
        image: '/images/mafe-poulet.webp',
        prepTime: 25,
        cookTime: 55,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Viande de bœuf à braiser (paleron ou gîte) ou jarret d'agneau coupé en cubes", quantity: "800g" },
            { name: "Pâte d'arachide naturelle 100% pure (sans sucre ajouté)", quantity: "200g" },
            { name: "Concentré de tomate", quantity: "2 c.à.s bien pleines" },
            { name: "Tomates fraîches concassées", quantity: "2" },
            { name: "Oignons jaunes", quantity: "2" },
            { name: "Ail frais pilé", quantity: "5 gousses" },
            { name: "Gingembre frais râpé", quantity: "2cm" },
            { name: "Patates douces pelées et coupées en gros quartiers", quantity: "2" },
            { name: "Carottes épluchées et tronçonnées", quantity: "2" },
            { name: "Quartier de chou blanc", quantity: "1/4" },
            { name: "Piments frais entiers", quantity: "2" },
            { name: "Cumin moulu", quantity: "1 c.à.c" },
            { name: "Coriandre moulue", quantity: "1/2 c.à.c" },
            { name: "Feuilles de laurier", quantity: "2" },
            { name: "Huile d'arachide ou de tournesol", quantity: "3 c.à.s" },
            { name: "Eau tiède ou bouillon", quantity: "800ml" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte ou inox",
            "Couteau d'office",
            "Fouet ou bol pour délayer la pâte d'arachide"
        ],
        steps: [
            { order: 1, description: "Saisie et caramélisation de la viande : Dans la marmite, faire chauffer l'huile à feu vif. Déposer les cubes de bœuf assaisonnés de sel et de poivre noir. Les faire dorer sur toutes leurs faces pendant 8 à 10 minutes jusqu'à formation d'une belle croûte dorée au fond de la cocotte.", duration: 10 },
            { order: 2, description: "Sueur des aromates : Hacher les oignons. Baisser à feu moyen, ajouter les oignons, l'ail pilé et le gingembre râpé avec la viande dorée. Faire revenir 4 minutes en grattant les sucs de cuisson.", duration: 4 },
            { order: 3, description: "Rissolage de la tomate et épices : Ajouter le concentré de tomate, les tomates fraîches concassées, le cumin, la coriandre et les feuilles de laurier. Faire frire le mélange pendant 5 minutes à feu moyen en remuant : le concentré doit foncer et perdre toute verdeur acide.", duration: 5 },
            { order: 4, description: "Délayage de la pâte d'arachide : Dans un bol séparé, prélever 2 louches d'eau tiède ou de bouillon chaud et fouetter avec les 200 g de pâte d'arachide jusqu'à consistance fluide et homogène. Cette étape technique essentielle évite la formation de grumeaux compacts dans la marmite.", duration: 4 },
            { order: 5, description: "Mouillage et mijotage de la sauce : Verser la pâte d'arachide délayée dans la marmite, compléter avec le reste d'eau tiède (environ 700 ml). Mélanger intimement. Porter à ébullition douce, couvrir et laisser cuire la viande à feu doux pendant 25 minutes.", duration: 25 },
            { order: 6, description: "Ajout des légumes et \"l'œil de l'huile\" : Incorporer les morceaux de patates douces, les carottes, le chou et déposer les piments entiers sur le dessus sans les percer. Poursuivre la cuisson à feu très doux pendant 20 minutes sans couvrir complètement. Le Mafé est à son apogée quand les légumes sont fondants et qu'une fine pellicule d'huile rouge-ambrée remonte délicatement en surface (le fameux \"œil de l'huile\").", duration: 20 }
        ],
        suggestedAccompaniments: [
            "Riz blanc étuvé",
            "Fonio cuit à la vapeur",
            "Couscous de mil (Thiéré)",
            "Fufu de manioc"
        ],
        practicalTips: [
            "Le signe infaillible de cuisson : observez la surface. Quand les bulles deviennent lourdes et que l'huile d'arachide remonte en cercles dorés, la sauce est cuite à cœur.",
            "Choisissez impérativement une pâte d'arachide 100% pure cacahuètes grillées, sans sucre ni huile de palme hydrogénée ajoutée.",
            "Ne coupez pas les légumes trop petits : ils doivent cuire 20 minutes dans la sauce onctueuse sans se désagréger."
        ],
        intro: "L'onctuosité veloutée de l'arachide mariée à la tendreté de la viande, pour un voyage au cœur du Sahel.",
        description: "Le Mafé est un pilier de la cuisine mandingue. L'anecdote veut que l'on teste sa réussite à \"l'œil de l'huile\" : une fine couche d'huile rouge doit remonter en surface, signe que l'arachide est parfaitement cuite et a libéré tous ses parfums.",
        relatedRecipes: ["ndole","egusi-soup","moambe-chicken"]
    },
    {
        id: 'ndole',
        title: 'Ndolé',
        origin: 'Cameroun',
        region: 'Afrique',
        image: '/images/ndole.png',
        prepTime: 45,
        cookTime: 50,
        servings: 6,
        difficulty: 'Difficile',
        ingredients: [
            { name: "Feuilles de Ndolé blanchies et égouttées", quantity: "500g" },
            { name: "Arachides blanches émondées et crues", quantity: "500g" },
            { name: "Viande de bœuf coupée en morceaux (gîte ou jarret)", quantity: "400g" },
            { name: "Crevettes fraîches entières", quantity: "250g" },
            { name: "Crevettes séchées (écrevisses séchées)", quantity: "50g" },
            { name: "Oignons rouges", quantity: "3" },
            { name: "Ail frais", quantity: "8 gousses" },
            { name: "Gingembre frais râpé", quantity: "3cm" },
            { name: "Piments frais entiers", quantity: "2" },
            { name: "Graines de Sélim (Kankankan/Kieng) concassées", quantity: "1/2 c.à.c" },
            { name: "Basilic africain (Feuilles d'Akpi/Djangsang ou D'essessan)", quantity: "1 bouquet" },
            { name: "Huile végétale raffinée", quantity: "4 c.à.s" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Mixeur puissant",
            "Grande marmite en fonte ou inox",
            "Poêle pour le crépitement final",
            "Passoire fine"
        ],
        steps: [
            { order: 1, description: "Traitement des feuilles de Ndolé : Rincer les feuilles blanchies dans un grand volume d'eau fraîche en les frottant délicatement entre vos paumes pour retirer l'excédent d'amertume, jusqu'à ce que l'eau devienne limpide. Bien presser les feuilles entre vos mains pour en extraire toute l'eau, former des boules denses et les hacher finement sur une planche.", duration: 15 },
            { order: 2, description: "Bouillon et cuisson de la viande : Dans la marmite, mettre les morceaux de bœuf avec 1 oignon émincé, 1 pincée de sel et couvrir avec 600 ml d'eau. Porter à ébullition et laisser mijoter à feu moyen pendant 35 minutes jusqu'à ce que la viande soit bien tendre. Réserver la viande avec son bouillon parfumé.", duration: 35 },
            { order: 3, description: "Le hachis aromatique traditionnel : Dans le mixeur, rassembler 4 gousses d'ail, le gingembre, le bouquet de basilic africain, les crevettes séchées préalablement rincées, les graines de Sélim concassées (débarrassées de leur gousse fibreuse) et un petit filet d'eau. Mixer jusqu'à obtenir une pâte aromatique verte sombre très parfumée.", duration: 5 },
            { order: 4, description: "La crème d'arachide : Faire tremper les arachides émondées 10 minutes dans de l'eau tiède. Les égoutter puis les mixer au robot avec un peu de bouillon de viande tiède jusqu'à obtenir une pâte d'arachide crémeuse et totalement lisse, sans le moindre grain résiduel.", duration: 8 },
            { order: 5, description: "Cuisson de la crème d'arachide et fusion aromatique : Verser la pâte d'arachide lisse et le hachis aromatique d'épices (basilic, Sélim, crevettes séchées) directement dans la marmite avec la viande et son bouillon. Cuire à feu doux en remuant continuellement avec une spatule en bois pendant 15 minutes : l'arachide doit cuire, s'épaissir et perdre sa verdeur crue sans jamais accrocher au fond.", duration: 15 },
            { order: 6, description: "Incorporation du Ndolé : Ajouter les boules de feuilles de Ndolé hachées dans la crème d'arachide bouillonnante. Mélanger intimement pour bien détendre la verdure. Ajouter les 2 piments entiers sur le dessus. Poursuivre la cuisson à feu très doux pendant 15 à 20 minutes en remuant régulièrement : la sauce doit devenir compacte, onctueuse et liée.", duration: 20 },
            { order: 7, description: "Le crépitement final (L'Arrosage de prestige) : Décortiquer les crevettes fraîches en gardant la queue. Émincer finement les 2 oignons restants. Dans une poêle, faire chauffer l'huile à feu vif. Y jeter les oignons et les crevettes fraîches avec une pincée de sel. Dès que les oignons caramélisent et que les crevettes deviennent d'un beau rose nacré (environ 3 minutes), verser immédiatement cette huile frémissante avec les crevettes sur le Ndolé fumant. Servir aussitôt.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Bâtons de manioc (Bobolo ou Miondo)",
            "Bananes plantains mûres bouillies",
            "Riz blanc parfumé"
        ],
        practicalTips: [
            "Ne zappez pas le crépitement final : verser l'huile chaude avec les oignons et les crevettes sur le plat au moment du service est le geste sacré qui réveille tous les arômes.",
            "Les graines de Sélim et le basilic africain doivent être mixés avec les crevettes séchées pour créer la base umami inimitable du terroir Douala.",
            "Remuez constamment la crème d'arachide à la cuillère en bois avant d'ajouter les feuilles : l'arachide crue est fragile et accroche facilement."
        ],
        intro: "Le roi des plats camerounais : une crème d'arachide onctueuse défiant l'amertume des feuilles sacrées.",
        description: "Surnommé le \"caviar camerounais\", le Ndolé est un plat de prestige. Sa préparation est un rite de passage : laver les feuilles jusqu'à obtenir le juste équilibre d'amertume est un savoir-faire qui se transmet de mère en fille comme un secret d'État."
    },
    {
        id: 'thieboudienne',
        title: 'Thieboudienne (Ceebu Jën)',
        origin: 'Sénégal',
        region: 'Afrique',
        image: '/images/thieboudienne.png',
        prepTime: 45,
        cookTime: 60,
        servings: 6,
        difficulty: 'Difficile',
        ingredients: [
            { name: "Riz brisé deux fois (Riz sénégalais)", quantity: "800g" },
            { name: "Beau poisson noble entier (Mérou/Thiof, Dorade ou Carpe rouge) coupé en tronçons", quantity: "1.2kg" },
            { name: "Yët (mollusque fermenté et séché)", quantity: "1 petit morceau (environ 30g)" },
            { name: "Guèdj (poisson séché fermenté)", quantity: "1 morceau (environ 40g)" },
            { name: "Concentré de tomate", quantity: "3 c.à.s" },
            { name: "Tomates fraîches concassées", quantity: "3" },
            { name: "Carottes épluchées coupées en gros tronçons", quantity: "3" },
            { name: "Morceau de chou blanc coupé en quartiers", quantity: "1/2" },
            { name: "Tronçon de manioc épluché", quantity: "1 gros" },
            { name: "Aubergine africaine amère (Diakhatou)", quantity: "2" },
            { name: "Gombos frais entiers", quantity: "4" },
            { name: "Piments frais entiers (Scotch Bonnet)", quantity: "2" },
            { name: "Oignons rouges", quantity: "2" },
            { name: "Ail frais", quantity: "6 gousses" },
            { name: "Persil plat frais", quantity: "1 bouquet" },
            { name: "Piment en poudre ou poivre noir concassé", quantity: "1 c.à.c" },
            { name: "Huile d'arachide", quantity: "1/2 tasse" },
            { name: "Eau tiède", quantity: "1.5L" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite sénégalaise en fonte d'aluminium",
            "Passoire / couscoussier pour précuire le riz à la vapeur",
            "Mortier et pilon"
        ],
        steps: [
            { order: 1, description: "La farce secrète du poisson (Le Roff) : Piler au mortier le persil plat avec 3 gousses d'ail, 1/2 oignon, 1 piment vert épépiné, du sel et du poivre noir concassé. Pratiquer 2 incisions profondes dans chaque tronçon de poisson et y insérer généreusement cette farce parfumée.", duration: 10 },
            { order: 2, description: "Rissolage de base et friture du poisson : Dans la grande marmite, faire chauffer l'huile d'arachide. Faire dorer les tronçons de poisson farcis pendant 3 à 4 minutes par face jusqu'à belle croûte dorée. Retirer délicatement le poisson et réserver. Dans la même huile parfumée, jeter le morceau de Yët rincé et le reste d'oignons émincés : faire revenir jusqu'à coloration rousse.", duration: 10 },
            { order: 3, description: "La sauce tomate rouge concentrée : Ajouter le concentré de tomate et les tomates fraîches concassées. Faire frire le concentré pendant 6 à 8 minutes en remuant pour casser l'acidité jusqu'à ce que l'huile devienne d'un rouge profond. Verser 1.5 litre d'eau tiède, ajouter le morceau de Guèdj bien lavé et porter à franche ébullition.", duration: 10 },
            { order: 4, description: "Cuisson des légumes et infusion marine : Plonger dans le bouillon rouge les gros légumes : quartiers de chou, carottes, tronçons de manioc, aubergines amères (diakhatou) et les piments entiers. Saler au goût. Laisser mijoter à feu moyen pendant 25 minutes. Ajouter les gombos et remettre délicatement les tronçons de poisson dans le bouillon pendant les 10 dernières minutes pour qu'ils finissent de cuire à cœur.", duration: 25 },
            { order: 5, description: "Précuisson vapeur du riz (Le Gnari Chin) : Pendant que les légumes cuisent, laver le riz brisé dans plusieurs eaux. Placer le riz égoutté dans un panier vapeur au-dessus de la marmite (ou au cuiseur vapeur) pendant 10 minutes pour que les grains s'attendrissent avant de plonger dans la sauce.", duration: 10 },
            { order: 6, description: "Retrait et cuisson du riz : À l'aide d'une écumoire, retirer délicatement tous les légumes, le poisson, le yët et le guèdj de la marmite et les disposer soigneusement sur un grand plat de service chaud. Goûter et ajuster le sel du bouillon restant (qui doit être bien rouge et corsé). Verser le riz précuit à la vapeur dans le bouillon : le liquide doit dépasser le riz d'environ 1 cm (en retirer une louche si nécessaire).", duration: 5 },
            { order: 7, description: "L'étouffée et le Xood (Croûte croustillante) : Couvrir hermétiquement et cuire à feu très doux pendant 25 minutes sans remuer. Les grains de riz vont boire toute la sauce rouge jusqu'à devenir fondants et parfumés. Au fond, une délicieuse croûte croustillante dorée (le Xood ou Pouthiou) se forme naturellement. Servir le riz rouge au centre d'un grand plat commun entouré des légumes et couronné du poisson farci.", duration: 25 }
        ],
        suggestedAccompaniments: [
            "Sauce Beugueudj (Sauce feuille d'oseille amère)",
            "Sauce Soul (tamarin acidulé)",
            "Piment frais écrasé"
        ],
        practicalTips: [
            "Le Yët et le Guèdj sont l'âme du Ceebu Jën : ces produits séchés et fermentés apportent la note umami iodée irremplaçable qui distingue la vraie cuisine de Saint-Louis.",
            "Ne sautez pas la précuisson vapeur du riz : le riz brisé gonfle mieux et absorbe le bouillon sans jamais se casser en bouillie.",
            "Retirez une louche de bouillon avant d'y jeter le riz si vous avez peur d'avoir trop de liquide : vous pourrez en rajouter au besoin en cours de cuisson."
        ],
        intro: "L'élégance suprême du riz rouge infusé au poisson et aux légumes : le joyau de la Teranga.",
        description: "La légende raconte que la Thieboudienne fut inventée au 19ème siècle par Penda Mbaye, une cuisinière de Saint-Louis du Sénégal. Face à une pénurie d'orge, elle utilisa du riz, créant sans le savoir le plat le plus emblématique d'Afrique de l'Ouest.",
        relatedRecipes: ["jollof-rice","arroz-titote"]
    },
    {
        id: 'poulet-dg',
        title: 'Poulet DG',
        origin: 'Cameroun',
        region: 'Afrique',
        image: '/images/poulet-dg.webp',
        prepTime: 30,
        cookTime: 40,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Poulet fermier coupé en morceaux réguliers", quantity: "1.2kg" },
            { name: "Bananes plantains bien mûres (peau tachetée de noir mais fermes)", quantity: "4" },
            { name: "Carottes taillées en biseaux ou julienne", quantity: "3" },
            { name: "Haricots verts frais équeutés", quantity: "150g" },
            { name: "Poivron rouge et poivron vert taillés en lamelles", quantity: "2" },
            { name: "Tomates fraîches bien mûres concassées", quantity: "3" },
            { name: "Oignons rouges émincés", quantity: "2" },
            { name: "Gousses d'ail hachées", quantity: "5" },
            { name: "Gingembre frais râpé", quantity: "2 c.à.s" },
            { name: "Poivre blanc de Penja moulu", quantity: "1 c.à.s" },
            { name: "Branches de céleri hachées", quantity: "2" },
            { name: "Huile pour friture et cuisson", quantity: "500ml" },
            { name: "Bouillon de volaille tiède", quantity: "150ml" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Friteuse ou grande poêle à frire",
            "Wok ou grande sauteuse en fonte",
            "Écumoire"
        ],
        steps: [
            { order: 1, description: "Marinade savoureuse du poulet : Dans un plat creux, mélanger la moitié de l'ail haché, la moitié du gingembre, le poivre blanc de Penja, 1 oignon émincé, le céleri haché et 1 cuillère à café de sel. Frotter énergiquement les morceaux de poulet avec cette marinade et laisser reposer 30 minutes.", duration: 30 },
            { order: 2, description: "La friture dorée des plantains : Éplucher les bananes plantains mûres et les découper en rondelles épaisses d'environ 1.5 cm (ou en biseaux). Faire chauffer l'huile de friture à 175°C. Y plonger les rondelles de plantain par petites fournées et les frire 4 à 5 minutes jusqu'à ce qu'elles soient d'un beau caramel doré croustillant à l'extérieur et fondantes à l'intérieur. Égoutter sur papier absorbant et réserver.", duration: 15 },
            { order: 3, description: "La dorure du poulet : Dans la même huile chaude (ou dans une poêle avec 3 cuillères à soupe d'huile), faire dorer les morceaux de poulet égouttés de leur marinade pendant 10 à 12 minutes jusqu'à obtenir une croûte bien croustillante et ambrée. Égoutter et réserver avec les plantains.", duration: 12 },
            { order: 4, description: "La poêlée croquante de légumes : Dans une grande sauteuse ou un wok, chauffer 2 cuillères à soupe d'huile. Faire revenir le reste d'oignons, d'ail et de gingembre pendant 2 minutes. Ajouter les tomates concassées, les carottes en biseaux et les haricots verts. Faire sauter à feu vif pendant 5 minutes pour que les légumes cuisent tout en restant agréablement croquants.", duration: 7 },
            { order: 5, description: "Ajout des poivrons et sauce onctueuse : Ajouter les lamelles de poivrons rouges et verts, verser le reste de marinade du poulet et les 150 ml de bouillon de volaille. Laisser réduire à feu moyen pendant 4 minutes pour obtenir un jus de cuisson riche, parfumé au céleri et au poivre de Penja.", duration: 5 },
            { order: 6, description: "Le mariage royal (Poulet, Légumes, Plantains) : Réintroduire les morceaux de poulet dorés dans la sauteuse de légumes et bien enrober pendant 3 minutes à feu doux. Ajouter délicatement les rondelles de plantains frites au tout dernier moment en soulevant avec une spatule pour qu'elles s'imbibent de la sauce sans se briser. Servir immédiatement bien chaud et coloré.", duration: 4 }
        ],
        suggestedAccompaniments: [
            "Se déguste traditionnellement seul (plat complet)",
            "Riz blanc parfumé",
            "Salade verte croquante"
        ],
        practicalTips: [
            "Ajoutez impérativement les plantains frits à la toute dernière minute : ils doivent rester fermes et croustillants sans se transformer en purée au contact de la sauce.",
            "Le Poivre blanc de Penja est le joyau du terroir camerounais : ses notes boisées et mentholées subliment la douceur naturelle du plantain frit.",
            "Ne faites pas trop cuire les légumes : carottes, haricots verts et poivrons doivent conserver un croquant irrésistible sous la dent."
        ],
        intro: "Le plat des \"Directeurs Généraux\" : un mariage sucré-salé croquant entre plantain frit et poulet braisé.",
        description: "Né dans les années 80 au Cameroun, le Poulet DG doit son nom à son standing : il était autrefois réservé aux \"Directeurs Généraux\" et aux grandes réceptions. C'est le symbole de la réussite sociale, servi dans une explosion de couleurs et de saveurs.",
        relatedRecipes: ["kedjenou","muamba-galinha","poulet-yassa"]
    },
    {
        id: 'garba',
        title: 'Garba',
        origin: 'Côte d\'Ivoire',
        region: 'Afrique',
        image: '/images/garba.webp',
        prepTime: 10,
        cookTime: 15,
        servings: 2,
        difficulty: 'Facile',
        ingredients: [
            { name: "Attiéké de qualité supérieure (semoule de manioc fermentée à gros grains)", quantity: "400g" },
            { name: "Morceaux de thon frais ou thonine (appelé localement \"Magnan\")", quantity: "2 gros pavés (environ 350g)" },
            { name: "Farine de blé (pour enrober le poisson)", quantity: "4 c.à.s" },
            { name: "Piments frais rouges et verts (Piment piment)", quantity: "3" },
            { name: "Oignon rouge ou blanc haché finement", quantity: "1" },
            { name: "Tomate fraîche ferme découpée en petits dés", quantity: "1" },
            { name: "Huile de friture", quantity: "400ml" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Friteuse ou poêle profonde à frire",
            "Assiette creuse traditionnelle"
        ],
        steps: [
            { order: 1, description: "Préparation et réchauffage de l'Attiéké : Égrener délicatement l'Attiéké entre vos doigts pour séparer les grains de manioc. Le passer à la vapeur pendant 3 à 5 minutes (ou quelques secondes au micro-ondes couvert d'un film) pour qu'il soit tiède, aérien et légèrement acidulé. Disposer l'Attiéké en dôme dans une grande assiette creuse.", duration: 5 },
            { order: 2, description: "Assaisonnement et farinage du poisson : Saler généreusement les morceaux de thon frais sur toutes leurs faces. Les rouler dans la farine de blé en tapotant l'excédent : cette fine pellicule de farine garantira une croûte ultra-croustillante tout en gardant la chair du thon juteuse.", duration: 3 },
            { order: 3, description: "La friture brûlante du Magnan : Faire chauffer l'huile de friture à feu vif (environ 180°C). Y plonger les morceaux de thon farinés. Frire pendant 6 à 8 minutes en les retournant à mi-cuisson jusqu'à ce que la croûte soit bien dorée, craquante et rustique. Égoutter le poisson.", duration: 8 },
            { order: 4, description: "Le dressage et l'arrosage authentique : Déposer le morceau de thon frit brûlant au centre de l'Attiéké. Prélever 2 cuillères à soupe de l'huile de friture encore fumante du poisson et arroser directement l'Attiéké : les grains s'imprègnent instantanément de l'arôme iodé et du gras croustillant.", duration: 2 },
            { order: 5, description: "La garniture fraîche et piquante : Parsemer l'assiette avec l'oignon haché croquant, les dés de tomate fraîche et écraser grossièrement les piments frais directement du bout des doigts sur le poisson pour les plus téméraires. Déguster immédiatement à la main selon la tradition abidjanaise.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Jus de Bissap glacé",
            "Jus de Gingembre (Gnamankoudji)",
            "Jus de Tamarin"
        ],
        practicalTips: [
            "Le secret incontournable du Garba : l'arrosage à l'huile de friture brûlante du thon sur l'attiéké. C'est ce geste qui lie la semoule et lui donne son goût incomparable.",
            "Faites fariner le thon avant de le frire pour obtenir cette texture croustillante qui fait la légende des \"garbadromes\" d'Abidjan.",
            "L'attiéké doit être tiède et égrené, jamais compact ni collant."
        ],
        intro: "L'âme de la rue abidjanaise : l'attiéké granuleux réchauffé par l'huile d'un thon frit à la perfection.",
        description: "Inventé par des vendeurs nigériens à Abidjan, le Garba tire son nom de son créateur. C'est l'anti-stress des Ivoiriens : un plat rapide, populaire et imbattable qui a conquis toutes les classes sociales, des étudiants aux cadres."
    },
    {
        id: 'saka-saka',
        title: 'Saka Saka (Pondu)',
        origin: "Bassin du Congo",
        aliases: ["Pondu","Kizaka","Feuilles de manioc"],
        region: 'Afrique',
        image: '/images/saka saka pondu.webp',
        prepTime: 40,
        cookTime: 90,
        servings: 6,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Feuilles de manioc fraîches pilées très finement", quantity: "1kg" },
            { name: "Huile de palme rouge pure", quantity: "200ml" },
            { name: "Poisson fumé (ou poisson salé makayabu dessalé)", quantity: "400g" },
            { name: "Gros oignons rouges", quantity: "2" },
            { name: "Gousses d'ail", quantity: "6" },
            { name: "Poireau (blanc et vert)", quantity: "1" },
            { name: "Ciboulette fraîche ou ciboule africaine", quantity: "1 bouquet" },
            { name: "Piments entiers frais", quantity: "2" },
            { name: "Poudre de crevettes séchées (optionnel)", quantity: "2 c.à.s" },
            { name: "Eau pour la cuisson", quantity: "1.5L" },
            { name: "Sel", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte ou inox à fond épais",
            "Mortier et pilon (ou mixeur)"
        ],
        steps: [
            { order: 1, description: "La première cuisson à découvert : Dans la grande marmite, placer les feuilles de manioc pilées et couvrir d'1 litre d'eau fraîche. Porter à ébullition et faire bouillir à DÉCOUVERT pendant 30 minutes sans couvrir : cette étape est indispensable pour laisser s'évaporer les composés volatils naturellement présents dans la feuille de manioc crue.", duration: 30 },
            { order: 2, description: "Préparation du bouquet aromatique : Hacher finement le poireau, les oignons, l'ail et la ciboulette. Nettoyer et effilocher le poisson fumé en retirant soigneusement les arêtes et la peau.", duration: 10 },
            { order: 3, description: "Association aromatique et deuxième cuisson : Après les 30 minutes, ajouter les aromates hachés (poireau, oignons, ail, ciboulette), le poisson fumé effiloché et la poudre de crevettes séchées dans la marmite de feuilles de manioc. Compléter avec 500 ml d'eau tiède, saler et mélanger intimement.", duration: 10 },
            { order: 4, description: "Le mijotage prolongé : Couvrir à moitié et laisser mijoter à feu moyen-doux pendant 45 minutes : les feuilles de manioc vont s'attendrir, changer de couleur pour prendre une teinte vert olive sombre et s'imprégner des sucs du poisson fumé.", duration: 45 },
            { order: 5, description: "L'incorporation de l'huile de palme rouge : Verser les 200 ml d'huile de palme rouge sur le Pondu. Poser les piments entiers sur le dessus sans les percer. Poursuivre la cuisson à découvert à feu doux pendant 20 à 30 minutes en remuant régulièrement jusqu'à ce que toute l'eau résiduelle soit évaporée et que la préparation forme une purée onctueuse, brillante et liée qui crépite doucement dans son huile.", duration: 25 }
        ],
        suggestedAccompaniments: [
            "Chikwangue (bâton de manioc congolais)",
            "Fufu de manioc et maïs",
            "Riz blanc chaud",
            "Bananes plantains bouillies"
        ],
        practicalTips: [
            "Respectez impérativement la cuisson à découvert au départ : les feuilles de manioc doivent cuire longtemps sans couvercle pour que l'amertume et les substances volatiles se dissipent.",
            "L'huile de palme rouge doit être ajoutée en fin de parcours : elle ne doit pas bouillir excessivement afin de conserver sa couleur éclatante et son parfum fruité naturel.",
            "Le Pondu est encore meilleur réchauffé le lendemain, lorsque les saveurs du poisson fumé ont intimement pénétré la fibre des feuilles de manioc."
        ],
        intro: "La force de la terre congolaise : une purée de feuilles de manioc onctueuse sublimée par l'huile de palme.",
        description: "Le Pondu (ou Saka Saka) est le ciment des familles congolaises. On dit qu'il n'y a pas deux Pondu identiques : chaque province, chaque famille possède sa variante, mais toutes s'accordent sur une chose : plus il cuit, meilleur il est."
    },
    {
        id: 'alloco',
        title: 'Alloco',
        origin: 'Côte d\'Ivoire',
        aliases: ["Dodo","Kelewele","Makemba","Banane plantain frite"],
        region: 'Afrique',
        image: '/images/alloco.webp',
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: "Bananes plantains bien mûres (peau jaune tachetée de noir, fermes au toucher)", quantity: "4 grosses" },
            { name: "Huile de friture (huile de palme rouge raffinée ou huile de tournesol)", quantity: "500ml" },
            { name: "Sel fin", quantity: "1 pincée" },
            { name: "Tomates fraîches bien mûres (pour la sauce Alloco)", quantity: "2" },
            { name: "Oignon rouge", quantity: "1" },
            { name: "Piment frais rouge", quantity: "1" },
            { name: "Pincée de sel et filet d'huile pour la sauce", quantity: "1 c.à.c" }
        ],
        utensils: [
            "Planche à découper",
            "Poêle profonde ou friteuse",
            "Écumoire",
            "Papier absorbant"
        ],
        steps: [
            { order: 1, description: "La sélection et la découpe géométrique : Éplucher les bananes plantains. Les fendre en 4 dans le sens de la longueur, puis les débiter en petits dés réguliers ou en rondelles obliques de taille homogène pour garantir une cuisson parfaitement uniforme.", duration: 5 },
            { order: 2, description: "L'assaisonnement léger : Placer les dés de plantains dans un bol, saupoudrer d'une légère pincée de sel et mélanger à la main juste avant la friture (ne pas saler trop à l'avance pour éviter que le plantain ne rende de l'eau).", duration: 2 },
            { order: 3, description: "La friture dorée : Faire chauffer l'huile à feu moyen-vif (environ 175°C). Pour vérifier la température, plonger un dé de plantain : il doit immédiatement remonter entouré de petites bulles vives. Déposer les dés de plantain dans l'huile sans surcharger la poêle.", duration: 3 },
            { order: 4, description: "La caramélisation : Laisser frire pendant 6 à 8 minutes en les retournant délicatement à l'aide d'une écumoire : les dés doivent prendre une belle robe acajou brillante, croustillante sur les arêtes et fondante à cœur.", duration: 8 },
            { order: 5, description: "Égouttage et préparation du piment d'accompagnement : Retirer avec l'écumoire et égoutter sur une assiette tapissée de papier absorbant. Pour la sauce piment d'accompagnement : écraser au mortier les tomates concassées, l'oignon rouge finement haché et le piment avec un filet d'huile de friture chaude et une pincée de sel. Servir l'Alloco brûlant avec sa sauce.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Poisson braisé ou frit",
            "Poulet grillé",
            "Œufs durs",
            "Sauce piment tomate"
        ],
        practicalTips: [
            "Le choix du plantain est capital : la peau doit être jaune avec de larges taches noires. S'il est trop vert, l'Alloco sera dur et fade ; s'il est complètement noir et mou, il boira trop d'huile.",
            "L'huile doit être abondante et bien chaude : une friture à température idéale saisit instantanément l'extérieur du plantain et empêche le gras de pénétrer au cœur.",
            "Pour une touche authentique abidjanaise, utilisez de l'huile de palme : elle confère une couleur cuivrée magnifique et une saveur toastée unique."
        ],
        intro: "Des pépites d'or sucrées et fondantes, indispensables compagnes de tous les festins ivoiriens.",
        description: "L'Alloco est bien plus qu'un accompagnement : c'est une institution. En Côte d'Ivoire, les \"allocodromes\" sont des lieux de vie où l'odeur du plantain frit se mêle aux rires et aux discussions passionnées. C'est le symbole de la convivialité urbaine.",
        relatedRecipes: ["kakro","garba","attieke-poisson"]
    },
    {
        id: 'egusi-soup',
        title: 'Egusi Soup',
        origin: "Afrique de l'Ouest & Centrale",
        aliases: ["Sauce Pistache","Agushie","Goussi","Nnam Ngond"],
        region: 'Afrique',
        image: '/images/egusi soup.webp',
        prepTime: 25,
        cookTime: 45,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Graines de melon ou courge Egusi moulues très finement", quantity: "2 tasses (environ 250g)" },
            { name: "Huile de palme rouge pure", quantity: "1/2 tasse" },
            { name: "Feuilles d'épinards frais hachées (ou feuilles d'Ugwu / Bitterleaf blanchies)", quantity: "300g" },
            { name: "Viande de bœuf ou de chèvre coupée en cubes", quantity: "400g" },
            { name: "Poisson fumé nettoyé et effiloché", quantity: "200g" },
            { name: "Crevettes séchées (crayfish) moulues", quantity: "3 c.à.s" },
            { name: "Graines de caroube fermentées (Iru / Dawadawa)", quantity: "1 c.à.s" },
            { name: "Oignons rouges", quantity: "2" },
            { name: "Piments Scotch Bonnet (Atarodo)", quantity: "2" },
            { name: "Poivrons rouges doux", quantity: "2" },
            { name: "Ail frais", quantity: "4 gousses" },
            { name: "Bouillon de viande chaud", quantity: "500ml" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Mixeur",
            "Marmite à fond épais",
            "Spatule en bois",
            "Bol de préparation"
        ],
        steps: [
            { order: 1, description: "La cuisson de la viande et du bouillon : Dans la marmite, faire bouillir les cubes de bœuf avec 1/2 oignon émincé, 1 pincée de sel et 600 ml d'eau pendant 35 minutes jusqu'à ce que la viande soit tendre. Filtrer et réserver le bouillon de viande précieux.", duration: 35 },
            { order: 2, description: "La purée aromatique de piments : Mixer ensemble les poivrons rouges, 1 oignon et demi, l'ail et les piments Scotch Bonnet jusqu'à consistance lisse. Réserver.", duration: 5 },
            { order: 3, description: "La pâte d'Egusi en boulettes : Dans un bol, verser les graines d'Egusi moulues. Hacher très finement un demi-oignon et l'incorporer aux graines avec 3 cuillères à soupe d'eau tiède. Malaxer à la main ou à la cuillère pour former une pâte compacte et épaisse qui peut se modeler en petites boulettes.", duration: 5 },
            { order: 4, description: "Friture et torréfaction de l'Egusi : Dans la marmite propre, faire chauffer l'huile de palme rouge à feu moyen. Ajouter l'Iru (dawadawa) pour libérer son arôme umami envoûtant pendant 1 minute. Prélever de petites boulettes de pâte d'Egusi et les déposer dans l'huile chaude. Laisser frire 8 à 10 minutes sans trop remuer pour que des grumeaux savoureux se forment naturellement, puis remuer délicatement pour les dorer.", duration: 10 },
            { order: 5, description: "Mijotage de la sauce : Verser la purée de poivrons et piments mixée sur l'Egusi doré. Ajouter les crevettes séchées moulues (crayfish), les morceaux de viande cuits, le poisson fumé effiloché et le bouillon de viande chaud. Bien mélanger, couvrir et laisser mijoter à feu doux pendant 20 minutes : la sauce doit épaissir et révéler sa belle texture granuleuse caractéristique.", duration: 20 },
            { order: 6, description: "La touche verte finale : Ajouter les feuilles d'épinards frais hachées (ou feuilles d'Ugwu). Mélanger délicatement et laisser cuire à feu très doux pendant seulement 3 à 4 minutes afin que les feuilles s'assouplissent tout en conservant leur éclat vert émeraude et leurs vitamines. Couper le feu et servir chaud.", duration: 4 }
        ],
        suggestedAccompaniments: [
            "Pounded Yam (Igname pilée)",
            "Fufu de manioc",
            "Eba (Garri chaud)",
            "Amala",
            "Riz blanc"
        ],
        practicalTips: [
            "Ne passez pas à côté de l'Iru (caroube fermenté) : c'est l'ingrédient magique qui apporte cette profondeur umami incomparable et reconnaissable entre mille.",
            "Modelez l'Egusi en pâte avec un peu d'oignon avant de le frire dans l'huile de palme : cela crée ces grumeaux moelleux (\"lumps\") si recherchés dans la haute cuisine nigériane.",
            "Ajoutez les feuilles vertes au tout dernier moment pour ne pas les surcuire et préserver leur texture fraîche."
        ],
        intro: "Une texture granuleuse et riche, où les graines de courge dansent dans une sauce onctueuse et épicée.",
        description: "La soupe d'Egusi est le plat de prédilection des fêtes nigérianes. Sa texture unique vient des graines de melon (egusi) séchées et moulues. On dit qu'une Egusi réussie doit avoir de petits \"grumeaux\" savoureux qui capturent parfaitement l'arôme de l'Iru (caroube fermenté).",
        relatedRecipes: ["mafe","kanda"]
    },
    {
        id: 'sauce-gombo',
        title: 'Sauce Gombo (Okra Soup)',
        origin: "Afrique de l'Ouest",
        region: 'Afrique',
        image: '/images/sauce-gombo.webp',
        prepTime: 20,
        cookTime: 35,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: "Gombos frais bien verts et tendres", quantity: "500g" },
            { name: "Huile de palme rouge", quantity: "4 c.à.s" },
            { name: "Viande de bœuf ou queue de bœuf découpée", quantity: "400g" },
            { name: "Poisson fumé (mâchoiron ou silure) nettoyé", quantity: "200g" },
            { name: "Crevettes fraîches ou crabe découpé", quantity: "200g" },
            { name: "Graines de caroube fermentées (Iru / Afiti)", quantity: "2 c.à.s" },
            { name: "Poudre de crevettes séchées", quantity: "2 c.à.s" },
            { name: "Oignons rouges", quantity: "2" },
            { name: "Ail frais pilé", quantity: "4 gousses" },
            { name: "Gingembre frais râpé", quantity: "2cm" },
            { name: "Piments frais entiers (Scotch Bonnet)", quantity: "2" },
            { name: "Tomates fraîches concassées", quantity: "2" },
            { name: "Bicarbonate de soude alimentaire ou potasse kankankan (optionnel, pour l'élasticité)", quantity: "1 petite pincée" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Marmite en inox ou fonte",
            "Couteau d'office ou râpe à gombo"
        ],
        steps: [
            { order: 1, description: "Bouillon de viande parfumé : Dans la marmite, faire bouillir la viande avec 1 oignon émincé, l'ail, le gingembre, 1 cuillère à café de sel et 700 ml d'eau pendant 35 minutes jusqu'à ce que la viande soit fondante.", duration: 35 },
            { order: 2, description: "Découpe technique du gombo : Laver et sécher les gombos. Couper les extrémités. Hacher finement les deux tiers des gombos au couteau (ou les râper) pour libérer leur mucilage gélifiant naturel, et découper le tiers restant en rondelles plus épaisses pour garder de la mâche.", duration: 10 },
            { order: 3, description: "La sauce tomate aromatique : Dans une sauteuse, chauffer l'huile de palme. Faire revenir 1/2 oignon émincé, les tomates concassées, l'Iru/Afiti écrasé et la poudre de crevettes séchées pendant 5 minutes pour développer les arômes.", duration: 5 },
            { order: 4, description: "Cuisson du gombo et élasticité : Verser la sauce tomate aromatique dans la marmite de viande bouillonnante. Ajouter le poisson fumé effiloché et les crabes/crevettes. Ajouter la pincée de bicarbonate (qui fixe la chlorophylle verte et renforce le filant du gombo). Incorporer tous les gombos hachés et en rondelles.", duration: 5 },
            { order: 5, description: "Mijotage à découvert : Laisser cuire à DÉCOUVERT à feu moyen pendant 12 à 15 minutes en remuant régulièrement du bas vers le haut avec une cuillère en bois : la sauce prend une belle texture visqueuse brillante, élastique et intensément savoureuse.", duration: 15 }
        ],
        suggestedAccompaniments: [
            "Pâte de maïs blanche ou jaune",
            "Foutou banane ou igname",
            "Tô / Plakali",
            "Riz blanc chaud"
        ],
        practicalTips: [
            "Cuisez toujours la sauce gombo à DÉCOUVERT : fermer le couvercle détruit l'élasticité et fait perdre sa belle couleur verte au gombo.",
            "Une minuscule pincée de bicarbonate de soude garantit une texture ultra-filante et un vert émeraude spectaculaire.",
            "L'Iru / Afiti est indispensable : son goût de fermentation noble apporte la touche authentique des terroirs côtiers."
        ],
        intro: "L'élasticité gourmande du gombo mariée aux saveurs profondes du poisson fumé et de l'huile de palme.",
        description: "La sauce Gombo est appréciée pour sa texture \"gluante\" (mucilagineuse), signe de fraîcheur et de qualité. C'est l'une des sauces les plus anciennes et les plus répandues sur le continent, chaque région y apportant sa touche, du poisson fumé au crabe frais.",
        relatedRecipes: ["gumbo","callaloo","cou-cou-flying-fish"]
    },
    {
        id: 'kedjenou',
        title: 'Kédjénou de Poulet',
        origin: 'Côte d\'Ivoire',
        region: 'Afrique',
        image: '/images/kedjenou-de-poulet.webp',
        prepTime: 20,
        cookTime: 50,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Poulet fermier ou poulet bicyclette entier découpé en morceaux", quantity: "1.2kg" },
            { name: "Aubergines africaines rondes (amères ou douces)", quantity: "3" },
            { name: "Tomates fraîches fermes découpées en quartiers", quantity: "4" },
            { name: "Gros oignons émincés en lamelles", quantity: "3" },
            { name: "Gousses d'ail entières pelées", quantity: "6" },
            { name: "Gingembre frais coupé en fines lamelles", quantity: "3cm" },
            { name: "Piments frais entiers intacts", quantity: "2" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Branches de thym frais", quantity: "3" },
            { name: "Feuille de bananier propre (ou feuille d'aluminium pour fermer hermétiquement)", quantity: "1" },
            { name: "Sel fin et grains de poivre noir concassés", quantity: "Au goût" }
        ],
        utensils: [
            "Canari en terre cuite traditionnelle (ou cocotte en fonte lourde à couvercle hermétique)",
            "Torchon pour secouer"
        ],
        steps: [
            { order: 1, description: "Assaisonnement à cru du poulet : Dans un grand saladier, assaisonner les morceaux de poulet avec du sel, le poivre noir concassé, la moitié de l'ail et du gingembre râpé. Masser la chair à la main.", duration: 5 },
            { order: 2, description: "L'assemblage à sec (AUCUNE GOUTTE D'EAU, AUCUNE HUILE) : Dans le canari ou la cocotte en fonte, disposer au fond les morceaux de poulet assaisonnés. Recouvrir avec les oignons émincés, les quartiers de tomates fraîches, les aubergines africaines coupées en deux, les gousses d'ail entières et les lamelles de gingembre restantes. Glisser les branches de thym et les feuilles de laurier. Poser les 2 piments entiers au sommet.", duration: 5 },
            { order: 3, description: "Le scellement hermétique : Couvrir l'ouverture du canari avec une feuille de bananier flambée (ou une double épaisseur de papier aluminium), puis rabattre le couvercle lourd par-dessus. La vapeur doit être totalement emprisonnée pour que le poulet et les légumes cuisent dans leur propre jus.", duration: 3 },
            { order: 4, description: "La cuisson magique et le rituel du secouage : Placer le récipient sur feu moyen-doux pendant 10 minutes pour que les sucs commencent à s'extraire. Ensuite, toutes les 8 à 10 minutes, saisir la cocotte avec un torchon épais en maintenant fermement le couvercle, et la secouer vigoureusement par mouvements circulaires : ce geste mélange les ingrédients, empêche le poulet d'accrocher et émulsionne le jus de cuisson avec la pulpe de tomate et d'oignon.", duration: 45 },
            { order: 5, description: "Ouverture et dégustation : Après 45 à 50 minutes de cuisson rythmée par les secousses, retirer du feu. Découvrir avec précaution : un bouillon doré, limpide, immensément parfumé s'est formé comme par enchantement sans le moindre ajout d'eau.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Attiéké ivoirien frais",
            "Riz blanc nature",
            "Foutou banane"
        ],
        practicalTips: [
            "Règle d'or absolue du Kédjénou : N'AJOUTEZ JAMAIS D'EAU NI D'HUILE. Le poulet fermier et la montagne de légumes rendent naturellement un bouillon succulent et abondant.",
            "Secouez régulièrement la cocotte sans JAMAIS l'ouvrir pendant la cuisson pour préserver toute l'humidité aromatique à l'intérieur.",
            "Si vous utilisez une cocotte en fonte classique, assurez-vous que le couvercle est bien hermétique en glissant une feuille d'aluminium entre le bord et le couvercle."
        ],
        intro: "Le secret le mieux gardé de la Côte d'Ivoire : un étouffé de poulet où les arômes restent prisonniers de la vapeur.",
        description: "Le nom \"Kédjénou\" vient du baoulé et signifie \"secouer\". La tradition veut qu'on cuise le poulet dans un canari d'argile hermétiquement fermé, en le secouant vigoureusement pour que la viande ne colle pas. C'est une cuisson à l'étouffée pure, sans ajout d'eau."
    },
    {
        id: 'moambe-chicken',
        title: 'Poulet à la Moambe',
        origin: "RD Congo / Congo-Brazzaville",
        region: 'Afrique',
        image: '/images/poulet-a-la-moambe.webp',
        prepTime: 25,
        cookTime: 55,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: "Poulet fermier coupé en morceaux", quantity: "1.2kg" },
            { name: "Sauce graine pure (pulpe de fruits du palmier à huile) fraîche ou en conserve", quantity: "400g" },
            { name: "Gros oignons rouges hachés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Gingembre frais râpé", quantity: "2cm" },
            { name: "Piments frais entiers", quantity: "2" },
            { name: "Feuilles de laurier", quantity: "2" },
            { name: "Huile végétale pour dorer", quantity: "2 c.à.s" },
            { name: "Eau tiède", quantity: "400ml" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte",
            "Spatule en bois"
        ],
        steps: [
            { order: 1, description: "Marinade et assaisonnement du poulet : Saler et poivrer les morceaux de poulet avec la moitié de l'ail pilé et du gingembre râpé. Laisser reposer 15 minutes.", duration: 15 },
            { order: 2, description: "Dorure du poulet : Dans la marmite, chauffer les 2 cuillères d'huile. Faire dorer les morceaux de poulet sur feu vif pendant 8 à 10 minutes jusqu'à belle coloration ambrée. Retirer la viande.", duration: 10 },
            { order: 3, description: "Sueur des oignons : Dans les sucs de cuisson du poulet, ajouter les oignons hachés, le reste d'ail et de gingembre. Faire suer 3 minutes à feu moyen.", duration: 3 },
            { order: 4, description: "Cuisson de la Moambe : Ajouter la pulpe de noix de palme (moambe) et verser 400 ml d'eau tiède en délayant soigneusement à la spatule en bois. Ajouter les feuilles de laurier et porter à frémissement.", duration: 5 },
            { order: 5, description: "Mijotage lent et réduction : Réintroduire les morceaux de poulet dorés dans la sauce rouge onctueuse. Poser les 2 piments entiers dessus. Couvrir et laisser mijoter à feu doux pendant 35 minutes en remuant de temps en temps. La sauce doit épaissir, napper la cuillère et une belle huile rouge doit se détacher doucement.", duration: 35 }
        ],
        suggestedAccompaniments: [
            "Chikwangue congolaise (bâton de manioc)",
            "Fufu",
            "Riz blanc",
            "Feuilles de manioc (Saka-Saka)"
        ],
        practicalTips: [
            "Remuez régulièrement le fond de la marmite : la pulpe de palme est riche et a tendance à caraméliser au fond si le feu est trop fort.",
            "Accompagnez traditionnellement ce plat d'une portion de Saka-Saka et de bananes plantains bouillies pour un festin congolais complet."
        ],
        intro: "L'onctuosité rougeoyante de la noix de palme enveloppant chaque morceau de poulet pour un réconfort ancestral.",
        description: "Le Poulet à la Moambe est souvent cité comme le plat national du Congo. La \"moambe\" désigne la pulpe de noix de palme, une base riche et onctueuse qui symbolise la générosité de la terre. C'est un plat de fête, de famille et de réconciliation."
    },
    {
        id: 'attieke-poisson',
        title: 'Attiéké-Poisson',
        origin: 'Côte d\'Ivoire',
        region: 'Afrique',
        image: '/images/attieke-poisson-braise.webp',
        prepTime: 20,
        cookTime: 25,
        servings: 2,
        difficulty: 'Facile',
        ingredients: [
            { name: "Attiéké de qualité supérieure", quantity: "500g" },
            { name: "Poissons entiers nettoyés et écaillés (Tilapia, Capitaine ou Dorade)", quantity: "2" },
            { name: "Oignons rouges", quantity: "2" },
            { name: "Tomates fraîches bien fermes", quantity: "2" },
            { name: "Piments frais rouges et verts", quantity: "2" },
            { name: "Gousses d'ail hachées", quantity: "4" },
            { name: "Gingembre frais râpé", quantity: "1 c.à.s" },
            { name: "Jus de citron vert", quantity: "2 citrons" },
            { name: "Huile de friture ou d'assaisonnement", quantity: "300ml" },
            { name: "Vinaigre blanc ou de cidre", quantity: "1 c.à.s" },
            { name: "Sel fin et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Couscoussier ou passoire pour vapeur",
            "Poêle à frire ou grille de barbecue",
            "Bol pour la sauce Moyo"
        ],
        steps: [
            { order: 1, description: "Entaille et marinade du poisson : Pratiquer 3 incisions profondes sur chaque face des poissons. Les frotter généreusement à l'intérieur et à l'extérieur avec le jus d'un citron vert, l'ail haché, le gingembre râpé, 1 cuillère à café de sel et du poivre. Laisser mariner 15 minutes.", duration: 15 },
            { order: 2, description: "Préparation de la sauce Moyo fraîche : Découper 1 oignon et les 2 tomates en très petits dés réguliers. Émincer finement 1 piment. Dans un bol, mélanger ces crudités avec le jus du deuxième citron vert, 1 cuillère à soupe de vinaigre, 2 cuillères à soupe d'huile et une pincée de sel. Réserver au frais.", duration: 8 },
            { order: 3, description: "Friture ou braisage du poisson : Chauffer l'huile de friture à feu vif (ou préparer les braises du barbecue). Déposer les poissons égouttés et les cuire 6 à 8 minutes par face jusqu'à ce que la peau soit croustillante et bien dorée, et la chair cuite à l'arête.", duration: 15 },
            { order: 4, description: "Réchauffage de l'Attiéké : Égrener l'Attiéké à la main pour le décompacter. Le chauffer à la vapeur dans un couscoussier pendant 5 minutes pour qu'il devienne tiède, moelleux et gonflé.", duration: 5 },
            { order: 5, description: "Dressage harmonieux : Dresser l'Attiéké en dôme sur le plat de service, déposer le poisson croustillant à côté et napper généreusement de sauce Moyo fraîche aux oignons et tomates croquants.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Alloco (bananes plantains frites)",
            "Sauce piment noir Shito ou pâte de piment",
            "Jus de gingembre"
        ],
        practicalTips: [
            "L'équilibre parfait réside dans le contraste : le poisson doit être brûlant et croustillant, l'attiéké moelleux et chaud, et la sauce Moyo bien fraîche et acidulée."
        ],
        intro: "Le craquant d'un poisson frit à la perfection contre la douceur d'un attiéké vapeur, relevés par une sauce moyo éclatante.",
        description: "Le duo Attiéké-Poisson est l'équilibre parfait de la cuisine ivoirienne. L'attiéké, une semoule de manioc fermentée, apporte une légère acidité qui vient rompre le gras du poisson frit. C'est le repas de midi par excellence à Abidjan."
    },
    {
        id: 'fufu-light-soup',
        title: "Fufu & Light Soup",
        origin: "Ghana",
        region: "Afrique",
        image: "/images/fufu light soup.webp",
        prepTime: 35,
        cookTime: 50,
        servings: 4,
        difficulty: "Difficile",
        ingredients: [
            { name: "Manioc frais épluché", quantity: "500g" },
            { name: "Bananes plantains vertes épluchées", quantity: "500g" },
            { name: "Viande de chèvre (ou bœuf/poulet)", quantity: "600g" },
            { name: "Tomates fraîches bien mûres", quantity: "4" },
            { name: "Aubergines africaines de jardin (Garden eggs)", quantity: "4" },
            { name: "Gros oignons", quantity: "3" },
            { name: "Piments Scotch Bonnet frais", quantity: "3" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Gingembre frais râpé", quantity: "3cm" },
            { name: "Concentré de tomate", quantity: "1 c.à.s" },
            { name: "Eau pour le bouillon", quantity: "1.2L" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Grand mortier et pilon en bois (ou robot à fufu)",
            "Grande marmite",
            "Passoire fine ou tamis"
        ],
        steps: [
            { order: 1, description: "Assaisonnement de la viande : Dans la marmite, déposer les morceaux de chèvre avec la moitié de l'ail, du gingembre, 1 oignon émincé et 1 cuillère à café de sel. Faire suer à feu moyen pendant 10 minutes pour que la viande rende son jus parfumé.", duration: 10 },
            { order: 2, description: "La cuisson des légumes de la Light Soup : Ajouter les tomates entières, 2 oignons entiers pelés, les aubergines africaines et les piments entiers dans la marmite avec la viande. Couvrir avec 1.2 litre d'eau tiède. Porter à ébullition et cuire 20 minutes jusqu'à ce que les légumes soient très tendres.", duration: 20 },
            { order: 3, description: "Le filtrage de la soupe légère (Light Soup) : Retirer les tomates, oignons, aubergines et piments cuits avec une écumoire. Les mixer finement au robot puis les passer au tamis directement au-dessus de la marmite pour ne garder qu'un bouillon rouge velouté sans pépins ni peaux. Ajouter la cuillère de concentré de tomate et laisser mijoter à feu doux 20 minutes : la soupe doit être légère, limpide et parfumée.", duration: 20 },
            { order: 4, description: "Cuisson des tubercules pour le Fufu : Dans une casserole séparée, faire bouillir les morceaux de manioc et de plantain vert dans de l'eau salée pendant 20 minutes jusqu'à ce qu'une fourchette s'y enfonce sans résistance. Égoutter chaud.", duration: 20 },
            { order: 5, description: "Le rituel du pilage du Fufu : Piler d'abord le manioc chaud au mortier avec des mouvements vigoureux et rythmés jusqu'à disparition complète des morceaux. Incorporer le plantain vert chaud et continuer de piler en arrosant d'un filet d'eau tiède pour former une pâte élastique, soyeuse et sans aucun grumeau. Façonner des boules lisses.", duration: 15 },
            { order: 6, description: "Le dressage traditionnel : Déposer une boule de Fufu luisante au centre d'un bol profond et verser la Light Soup brûlante tout autour avec les morceaux de viande de chèvre. Déguster traditionnellement à la main en avalant la bouchée sans la mâcher.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Se déguste seul comme plat royal",
            "Jus de gingembre maison"
        ],
        practicalTips: [
            "Passez impérativement la purée de légumes au tamis : c'est ce qui donne à la \"Light Soup\" sa texture fluide et aérienne si réconfortante.",
            "Le manioc et le plantain doivent être pilés immédiatement à la sortie de l'eau de cuisson encore très chauds, sinon ils durcissent et font des grumeaux."
        ],
        intro: "Une boule de fufu lisse et élastique nichée dans un océan de soupe légère et épicée : le cœur battant de la cuisine ghanéenne.",
        description: "Bouillir les légumes et mixer pour la soupe.",
        relatedRecipes: ['mofongo', 'sancocho']
    },
        {
        id: 'efo-riro',
        title: "Efo Riro",
        origin: "Nigeria",
        region: "Afrique",
        image: "/images/efo riro.webp",
        prepTime: 20,
        cookTime: 35,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Feuilles d'épinards frais (ou Shoko / Tete / Feuilles de blette)", quantity: "600g" },
            { name: "Huile de palme rouge pure", quantity: "1/3 tasse" },
            { name: "Graines de caroube fermentées (Iru / Dawadawa)", quantity: "2 c.à.s" },
            { name: "Viandes mixtes cuites (bœuf, tripes shaki, queue de bœuf)", quantity: "400g" },
            { name: "Poisson fumé nettoyé et effiloché", quantity: "150g" },
            { name: "Poudre de crevettes séchées (crayfish)", quantity: "3 c.à.s" },
            { name: "Poivrons rouges doux (Tatashe)", quantity: "3" },
            { name: "Piments Scotch Bonnet (Atarodo)", quantity: "2" },
            { name: "Oignons rouges", quantity: "2" },
            { name: "Gousses d'ail hachées", quantity: "4" },
            { name: "Bouillon de viande réduit", quantity: "150ml" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Mixeur à impulsions",
            "Grande marmite",
            "Passoire"
        ],
        steps: [
            { order: 1, description: "Le blanchiment express des épinards : Laver soigneusement les épinards. Les plonger 1 minute dans de l'eau bouillante, puis les égoutter immédiatement et les rincer à l'eau glacée pour stopper la cuisson. Bien presser les feuilles pour retirer un maximum d'eau résiduelle et les hacher grossièrement.", duration: 5 },
            { order: 2, description: "La pâte de poivrons concassée : Mixer grossièrement les poivrons rouges, 1 oignon et les piments Scotch Bonnet par courtes impulsions pour obtenir un hachis granuleux (ne pas en faire une purée lisse liquide). Égoutter dans une passoire pour retirer l'excédent d'eau.", duration: 5 },
            { order: 3, description: "La friture aromatique à l'Iru : Dans la marmite, chauffer l'huile de palme rouge à feu moyen. Ajouter le deuxième oignon émincé et les 2 cuillères d'Iru. Faire frire pendant 2 minutes : un parfum intense de terroir yoruba doit se dégager.", duration: 3 },
            { order: 4, description: "La réduction de la sauce : Verser le hachis de poivrons et l'ail haché dans l'huile de palme. Faire frire à feu moyen-vif en remuant pendant 12 minutes jusqu'à ce que la sauce réduise, fonce et que l'huile de palme commence à remonter en surface.", duration: 12 },
            { order: 5, description: "Les viandes et saveurs marines (Obstacles) : Ajouter les viandes cuites assorties, le poisson fumé effiloché, la poudre de crevettes séchées et les 150 ml de bouillon de viande. Saler au goût. Laisser mijoter 8 minutes pour que les viandes s'imprègnent de la sauce aux poivrons.", duration: 8 },
            { order: 6, description: "La fusion verte : Incorporer les épinards blanchis et bien essorés dans la marmite. Mélanger intimement pour bien enrober les feuilles. Poursuivre la cuisson à feu doux pendant seulement 3 minutes sans couvrir : les épinards restent bien verts et la sauce est épaisse et non aqueuse. Servir chaud.", duration: 3 }
        ],
        suggestedAccompaniments: [
            "Amala (farine d'igname noire)",
            "Pounded Yam",
            "Eba (Garri)",
            "Riz blanc"
        ],
        practicalTips: [
            "Pressez absolument toute l'eau des épinards après les avoir blanchis : le secret d'un Efo Riro parfait est une sauce riche et épaisse, jamais noyée dans l'eau des légumes.",
            "Ne mixez pas les poivrons en purée liquide : laissez-les concassés avec de la texture pour garder le style yoruba authentique."
        ],
        intro: "Une explosion de textures où les épinards fondants rencontrent le parfum fumé des poissons séchés et la chaleur du piment rouge.",
        description: "L'Efo Riro est le ragoût de légumes le plus vénéré du peuple Yoruba du sud-ouest du Nigeria. Son nom signifie littéralement « légumes remués » en langue yoruba. Selon la tradition, ce plat ne se prépare pas comme une simple sauce mais comme une offrande royale, où les feuilles d'amarante ou d'épinards locaux (Shoko ou Tete) sont mariées à l'Iru (graines de néré fermentées / soumbala), au poisson séché fumé, aux écrevisses pilées et à l'huile de palme rouge pure. Dans les cosmogonies yorubas, ce mélange d'ingrédients de la terre, des fleuves et des forêts symbolise l'harmonie avec les orishas. C'est l'un des ragoûts fondateurs qui ont traversé l'Atlantique lors de la traite négrière pour donner naissance au Caruru à Bahia au Brésil et au Callaloo dans les Caraïbes, témoignant de la persistance indomptable de la mémoire culinaire africaine.",
    },
        {
        id: 'pepe-soup',
        title: "Pepe Soup",
        origin: "Afrique de l'Ouest",
        region: "Afrique",
        image: "/images/pepe soup.webp",
        prepTime: 15,
        cookTime: 40,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Poisson-chat frais en darnes épaisses (ou viande de chèvre coupée en petits morceaux)", quantity: "800g" },
            { name: "Mélange d'épices Pepe Soup (graines d'Ehuru torréfiées, graines de Sélim/Uda, baies d'Uziza)", quantity: "2 c.à.s" },
            { name: "Piments Scotch Bonnet hachés très finement", quantity: "2" },
            { name: "Gros oignon rouge finement émincé", quantity: "1" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Gingembre frais râpé", quantity: "2 c.à.s" },
            { name: "Feuilles d'Uziza fraîches ou feuilles de basilic africain ciselées", quantity: "1 petite poignée" },
            { name: "Poudre de crevettes séchées (crayfish)", quantity: "1 c.à.s" },
            { name: "Eau pour le bouillon", quantity: "1.2L" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Marmite",
            "Mortier pour moudre les graines d'Ehuru et Uda"
        ],
        steps: [
            { order: 1, description: "Nettoyage et raffermissement du poisson : Laver délicatement les darnes de poisson-chat avec de l'eau tiède citronnée ou un filet de vinaigre pour retirer le film glissant de surface. Égoutter.", duration: 5 },
            { order: 2, description: "Préparation du bouillon aromatique corsé : Dans la marmite, verser 1.2 litre d'eau. Ajouter l'oignon finement émincé, l'ail pilé, le gingembre frais râpé, les piments Scotch Bonnet hachés, les 2 cuillères d'épices Pepe Soup moulues et les crevettes séchées. Saler au goût.", duration: 5 },
            { order: 3, description: "L'infusion bouillonante des épices forestières : Porter le bouillon à ébullition et laisser bouillir à feu moyen pendant 15 minutes afin que les principes actifs des graines d'Ehuru et d'Uda diffusent toutes leurs vertus chauffantes et leurs arômes poivrés.", duration: 15 },
            { order: 4, description: "Cuisson délicate du poisson : Baisser à feu doux. Déposer doucement les darnes de poisson-chat dans le bouillon frémissant. Cuire sans remuer brutalement pendant 12 à 15 minutes pour que la chair du poisson devienne fondante sans se briser.", duration: 15 },
            { order: 5, description: "La touche finale revigorante : Parsemer avec les feuilles d'Uziza ou de basilic africain ciselées. Laisser frémir 2 minutes supplémentaires. Couper le feu et servir le bouillon fumant dans des bols profonds.", duration: 3 }
        ],
        suggestedAccompaniments: [
            "Se savoure traditionnellement seul dans un bol fumant",
            "Bananes plantains mûres bouillies",
            "Igname bouillie"
        ],
        practicalTips: [
            "Si vous utilisez de la viande de chèvre au lieu du poisson, faites-la cuire 40 minutes dans le bouillon aromatique avant d'ajouter les herbes pour qu'elle soit bien tendre.",
            "Les graines d'Ehuru (fausse muscade) et d'Uda (graines de Sélim) sont le cœur médicinal de la Pepe Soup : elles apportent cette chaleur bienfaisante qui dégage les voies respiratoires."
        ],
        intro: "Une infusion brûlante et herbacée d'épices médicinales rares, véritable remède de grand-mère qui réchauffe le corps et l'âme.",
        description: "La Pepe Soup (ou Pepper Soup) est la reine des bouillons réconfortants d'Afrique de l'Ouest et du Golfe de Guinée, partagée du Nigeria au Ghana, en passant par le Cameroun et la Côte d'Ivoire. Bien plus qu'un simple repas, c'est une décoction médicinale millénaire préparée pour requinquer les femmes venant d'accoucher, soigner les coups de froid ou célébrer les retrouvailles nocturnes dans les maquis populaires. Son secret réside dans son mélange d'épices ancestrales torréfiées : l'Uda (poivre de Selim), l'Ehuru (fausse muscade africaine), l'Uziza (poivre noir d'Afrique de l'Ouest) et le piment rouge brûlant. Ce bouillon limpide mais foudroyant d'arômes a inspiré les soupes pimentées des marins et esclaves de la Caraïbe, rappelant que chaque gorgée est un rituel de guérison hérité des forêts tropicales.",
    },
        {
        id: 'kanda',
        title: "Kanda (Boulettes)",
        origin: "RCA",
        region: "Afrique",
        image: "/images/kanda.webp",
        prepTime: 35,
        cookTime: 35,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Graines de courge (pistache africaine) décortiquées et moulues très finement", quantity: "2 tasses (250g)" },
            { name: "Viande de bœuf hachée fraîche (ou chair de poisson blanc hachée)", quantity: "400g" },
            { name: "Oignons rouges finement hachés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Gingembre frais râpé", quantity: "1 c.à.s" },
            { name: "Piment frais haché", quantity: "1" },
            { name: "Tomates fraîches concassées", quantity: "4" },
            { name: "Concentré de tomate", quantity: "2 c.à.s" },
            { name: "Huile végétale", quantity: "3 c.à.s" },
            { name: "Feuilles de laurier", quantity: "2" },
            { name: "Eau tiède ou bouillon", quantity: "500ml" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grand bol pour mélanger les boulettes",
            "Grande sauteuse ou marmite"
        ],
        steps: [
            { order: 1, description: "La farce des boulettes Kanda : Dans un grand saladier, combiner la poudre fine de graines de courge avec la viande de bœuf hachée, la moitié des oignons hachés, l'ail pilé, le gingembre râpé, 1 cuillère à café de sel et une pincée de poivre. Malaxer fermement avec les mains pour obtenir une pâte homogène et dense.", duration: 10 },
            { order: 2, description: "Le façonnage des boulettes : Prélever des portions de pâte et rouler entre vos paumes pour former des boulettes régulières de la taille d'une balle de golf. Bien compacter chaque boulette pour qu'elle garde sa tenue à la cuisson.", duration: 10 },
            { order: 3, description: "La sauce tomate rissolée : Dans la sauteuse, chauffer l'huile végétale. Faire dorer le reste d'oignons pendant 3 minutes. Ajouter le concentré de tomate et faire frire 3 minutes pour casser l'acidité, puis ajouter les tomates fraîches concassées, le piment haché et les feuilles de laurier. Cuire 5 minutes.", duration: 8 },
            { order: 4, description: "Le mouillage : Verser les 500 ml d'eau tiède dans la sauce tomate. Saler légèrement et porter à frémissement doux.", duration: 3 },
            { order: 5, description: "Le pochage délicat des boulettes : Déposer délicatement les boulettes de Kanda crues une à une dans la sauce tomate frémissante sans les superposer. Couvrir la cocotte et laisser mijoter à feu doux pendant 25 minutes sans remuer avec une cuillère (secouer doucement la sauteuse par les poignées) pour ne pas casser les boulettes : elles vont cuire à cœur, gonfler et s'imbiber de sauce tomate.", duration: 25 }
        ],
        suggestedAccompaniments: [
            "Boules de manioc ou Fufu",
            "Riz blanc chaud",
            "Bananes plantains bouillies"
        ],
        practicalTips: [
            "Ne remuez jamais les boulettes avec une spatule métallique pendant les 15 premières minutes de cuisson : secouez simplement la marmite pour faire rouler les boulettes dans la sauce."
        ],
        intro: "Des boulettes fondantes de viande et de graines de courge torréfiées, bercées dans une sauce tomate parfumée de Centrafrique.",
        description: "Le Kanda (ou Kanda ti Nyma) est le plat de fête et de convivialité par excellence de la République Centrafricaine et du bassin de l'Oubangui. Son secret réside dans l'utilisation généreuse des graines de courge séchées et moulues (Egusi / Pistache africaine), qui remplacent la farine pour lier et attendrir la viande hachée de bœuf. Roulées à la main avec de l'ail pilé, du piment et des herbes locales, ces boulettes mijotent doucement dans une sauce tomate veloutée à l'huile rouge. C'est le repas dominical qui rassemble les grandes familles à Bangui, célébrant la richesse des récoltes vivrières des savanes centrafricaines.",
    },
        {
        id: 'liboke',
        title: "Liboke",
        origin: "RD Congo / Congo-Brazzaville",
        region: "Afrique",
        image: "/images/Liboke.webp",
        prepTime: 25,
        cookTime: 40,
        servings: 2,
        difficulty: "Moyen",
        ingredients: [
            { name: "Beaux morceaux de poisson frais d'eau douce (Capitaine, Tilapia ou Silure)", quantity: "600g" },
            { name: "Tomates fraîches bien mûres épépinées et concassées", quantity: "2" },
            { name: "Oignons rouges émincés finement", quantity: "2" },
            { name: "Ciboulette fraîche ou ciboule africaine hachée", quantity: "1 bouquet" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Gingembre frais râpé", quantity: "1 c.à.s" },
            { name: "Jus de citron vert frais", quantity: "1 citron" },
            { name: "Piment Scotch Bonnet entier ou émincé", quantity: "1" },
            { name: "Huile végétale raffinée", quantity: "2 c.à.s" },
            { name: "Feuilles de bananier nettoyées et assouplies au feu", quantity: "4 grandes feuilles" },
            { name: "Ficelle de cuisine ou lanières de tige de bananier", quantity: "Pour fermer" },
            { name: "Sel fin et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Feuilles de bananier",
            "Barbecue sur braises douces ou four traditionnel à 200°C",
            "Plat à rôtir"
        ],
        steps: [
            { order: 1, description: "Préparation et assouplissement des feuilles de bananier : Passer rapidement les feuilles de bananier au-dessus de la flamme vive du gaz ou sur une plaque chaude pendant quelques secondes : la chaleur assouplit instantanément la fibre végétale et empêche les feuilles de se déchirer lors du pliage.", duration: 5 },
            { order: 2, description: "La marinade végétale forestière : Dans un saladier, mélanger les tomates concassées, les oignons émincés, la ciboulette hachée, l'ail, le gingembre, le jus de citron, l'huile, le sel et le poivre.", duration: 5 },
            { order: 3, description: "L'enrobage du poisson : Assaisonner les morceaux de poisson avec du sel et les mélanger délicatement à la marinade pour que chaque darne soit richement enveloppée d'aromates.", duration: 5 },
            { order: 4, description: "Le pliage hermétique du Liboke : Superposer 2 feuilles de bananier en croix pour doubler le fond. Déposer au centre les morceaux de poisson avec toute leur marinade et glisser le piment. Replier les feuilles vers le haut pour former une bourse hermétique, puis ficeler fermement avec la ficelle de cuisson pour emprisonner toute la vapeur et les sucs.", duration: 10 },
            { order: 5, description: "La cuisson fumée à l'étouffée : Placer la papillote sur les braises d'un barbecue (ou dans un plat au four à 200°C) pendant 35 à 40 minutes en retournant le paquet à mi-cuisson. Les feuilles de bananier extérieures vont brunir et toaster en diffusant leur parfum végétal unique.", duration: 40 },
            { order: 6, description: "Ouverture théâtrale : Couper la ficelle et ouvrir le Liboke à table devant les convives : un nuage de vapeur parfumée s'échappe révélant un poisson ultra-fondant confit dans son propre jus.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Chikwangue (pain de manioc)",
            "Bananes plantains bouillies ou frites"
        ],
        practicalTips: [
            "Passez impérativement les feuilles de bananier sur la flamme avant de plier : c'est le secret pour qu'elles deviennent souples comme du tissu sans se fendre."
        ],
        intro: "La quintessence du fleuve Congo : des poissons d'eau douce cuits à l'étouffée dans la vapeur bienfaisante des feuilles de marantacée.",
        description: "Le Liboke (ou Liboké) est une technique de cuisson ancestrale des peuples riverains du majestueux fleuve Congo et de ses affluents (notamment les Bangala et les Bobangi). Le mot désigne la papillote végétale confectionnée à partir des larges feuilles cireuses de Marantacée (Megaphrynium macrostachyum), résistantes aux braises vives. Le poisson frais d'eau douce (capitaine, silure ou tilapia) y est enfermé hermétiquement avec des tomates fraîches, des oignons doux, de l'ail, du gingembre et un piment habanero entier. Posé directement sur la cendre chaude ou la grille du feu de bois, le poisson cuit dans ses propres sucs sans aucune goutte d'huile ajoutée, imprégné du parfum herbacé et légèrement vanillé que la feuille chauffée libère. C'est l'un des modes de cuisson les plus sains, écologiques et purs au monde.",
    },
        {
        id: 'gumbo',
        title: "Gumbo",
        origin: "Louisiane, États-Unis",
        region: "Amérique du Nord",
        image: "/images/gumbo.avif",
        prepTime: 30,
        cookTime: 75,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Gombos frais coupés en rondelles", quantity: "400g" },
            { name: "Cuisses de poulet désossées et coupées en morceaux", quantity: "500g" },
            { name: "Saucisse fumée Andouille cajun (ou saucisse fumée artisanale) en rondelles", quantity: "250g" },
            { name: "Crevettes crues décortiquées (optionnel)", quantity: "250g" },
            { name: "Farine de blé (pour le roux brun)", quantity: "1/2 tasse (70g)" },
            { name: "Huile végétale neutre", quantity: "1/2 tasse (120ml)" },
            { name: "La Sainte Trinité : Gros oignon jaune haché", quantity: "1" },
            { name: "La Sainte Trinité : Branches de céleri hachées", quantity: "2" },
            { name: "La Sainte Trinité : Poivron vert haché en dés", quantity: "1" },
            { name: "Gousses d'ail hachées", quantity: "5" },
            { name: "Bouillon de volaille chaud", quantity: "1.5L" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Thym séché", quantity: "1 c.à.s" },
            { name: "Assaisonnement cajun (paprika, ail, origan, piment de Cayenne)", quantity: "1 c.à.s" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Grande cocotte en fonte émaillée à fond épais",
            "Fouet en métal",
            "Cuillère en bois"
        ],
        steps: [
            { order: 1, description: "Saisie des viandes : Dans la cocotte, faire dorer les rondelles d'andouille fumée et les morceaux de poulet pendant 6 minutes. Retirer les viandes et réserver en laissant les sucs parfumés.", duration: 8 },
            { order: 2, description: "La masterclass du roux brun (Dark Roux) : Verser l'huile et la farine dans la cocotte à feu moyen-doux. Fouetter CONTINUELLEMENT sans s'arrêter pendant 18 à 22 minutes : la farine va passer du blond au caramel, puis prendre une couleur chocolat noir profond et dégager une odeur toastée de noisette. Ne quittez pas la cocotte des yeux.", duration: 20 },
            { order: 3, description: "L'arrêt du roux par la Sainte Trinité : Dès que le roux atteint la couleur chocolat noir, jeter immédiatement l'oignon, le céleri et le poivron vert hachés avec l'ail. Le crépitement des légumes arrête la cuisson du roux et l'empêche de brûler. Faire suer 5 minutes en remuant.", duration: 5 },
            { order: 4, description: "Le mouillage au bouillon : Verser progressivement le bouillon de volaille chaud en fouettant vigoureusement pour lier le roux sans former de grumeaux. Ajouter le thym, les feuilles de laurier et les épices cajun.", duration: 5 },
            { order: 5, description: "Mijotage lent : Réintroduire l'andouille et le poulet dorés. Laisser mijoter à feu doux pendant 30 minutes en écumant si nécessaire.", duration: 30 },
            { order: 6, description: "Ajout du gombo et des crevettes : Ajouter les rondelles de gombo frais (qui vont épaissir naturellement le gumbo) et les crevettes décortiquées. Poursuivre la cuisson à feu doux pendant 15 minutes. Servir dans des bols creux sur une boule de riz blanc créole.", duration: 15 }
        ],
        suggestedAccompaniments: [
            "Riz blanc créole à grains longs",
            "Pain de maïs chaud (Cornbread)",
            "Sauce pimentée louisianaise"
        ],
        practicalTips: [
            "Le secret absolu du Gumbo réside dans la patience du roux : il doit être couleur chocolat noir pour apporter cette note torréfiée inimitable. S'il brûle (points noirs), jetez-le et recommencez.",
            "Le gombo apporte le liant naturel du plat tout en rendant hommage à ses origines africaines (\"ki ngombo\")."
        ],
        intro: "Une soupe sombre et profonde, née de la patience infinie d\\'un roux chocolaté et du chant des gombos.",
        description: "Préparer un roux brun : faire cuire farine et huile à feu moyen en remuant constamment jusqu\\'à couleur chocolat.",
        relatedRecipes: ['sauce-gombo', 'callaloo', 'cou-cou-flying-fish']
    },

    // ────────────────────────────────────────────────
    //  JAMBALAYA (Louisiane)
    // ────────────────────────────────────────────────
    {
        id: "jambalaya",
        title: "Jambalaya",
        origin: "Louisiane, États-Unis",
        region: "Amérique du Nord",
        image: "/images/jambalaya.webp",
        prepTime: 20,
        cookTime: 45,
        servings: 6,
        difficulty: "Moyen",
        tags: ["viande", "volaille", "poisson-fruits-de-mer"],
        ingredients: [
            { name: "Riz à grains longs", quantity: "400g" },
            { name: "Poulet (cuisses désossées en morceaux)", quantity: "400g" },
            { name: "Saucisse Andouille fumée", quantity: "250g" },
            { name: "Crevettes décortiquées", quantity: "200g" },
            { name: "Tomates concassées", quantity: "400g (1 boîte)" },
            { name: "Poivron vert", quantity: "1" },
            { name: "Poivron rouge", quantity: "1" },
            { name: "Céleri (branches émincées)", quantity: "3" },
            { name: "Oignons", quantity: "2" },
            { name: "Ail haché", quantity: "4 gousses" },
            { name: "Bouillon de volaille", quantity: "800ml" },
            { name: "Épices Cajun / Créole", quantity: "2 c.à.s" },
            { name: "Thym frais", quantity: "2 branches" },
            { name: "Feuilles de laurier", quantity: "2" },
            { name: "Huile végétale", quantity: "3 c.à.s" },
            { name: "Sauce Worcestershire", quantity: "1 c.à.s" },
            { name: "Sauce piquante (Tabasco)", quantity: "à goût" },
            { name: "Sel et poivre noir", quantity: "à goût" },
            { name: "Oignons verts (ciboulette)", quantity: "pour garnir" }
        ],
        utensils: [
            "Grande cocotte ou faitout en fonte (5L)",
            "Planche à découper",
            "Couteau chef",
            "Cuillère en bois",
            "Mesurette"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation de la Sainte Trinité Cajun : Émincer finement les oignons, le céleri et les poivrons. Hacher l'ail. Couper le poulet en cubes de 3 cm, la saucisse andouille en rondelles biseautées.",
                duration: 15
            },
            {
                order: 2,
                description: "Coloration des viandes : Faire chauffer l'huile à feu vif dans la cocotte. Saisir le poulet assaisonné d'épices cajun jusqu'à coloration dorée (5 min). Réserver. Faire revenir les rondelles de saucisse jusqu'à légère caramélisation. Réserver avec le poulet.",
                duration: 10
            },
            {
                order: 3,
                description: "Construction du fond aromatique : Dans les sucs de cuisson, faire suer la sainte trinité (oignon, poivron, céleri) à feu moyen pendant 8 minutes. Ajouter l'ail, cuire 1 minute. Incorporer les tomates concassées, la sauce Worcestershire et les feuilles de laurier. Mijoter 5 minutes.",
                duration: 15
            },
            {
                order: 4,
                description: "Incorporation du riz : Verser le riz non rincé dans la cocotte, enrober de la base aromatique pendant 2 minutes. Remettre les viandes réservées. Verser le bouillon bouillant, ajuster le sel et les épices cajun. Porter à ébullition.",
                duration: 5
            },
            {
                order: 5,
                description: "Cuisson à couvert : Réduire à feu doux, couvrir hermétiquement et cuire 20 minutes sans soulever le couvercle. Le riz doit absorber tout le bouillon.",
                duration: 20
            },
            {
                order: 6,
                description: "Finition aux crevettes : Découvrir, enfouir les crevettes dans le riz chaud, couvrir et laisser cuire 5 minutes hors du feu. Les crevettes cuisent à la chaleur résiduelle. Corriger l'assaisonnement, retirer les feuilles de laurier.",
                duration: 5
            },
            {
                order: 7,
                description: "Dressage festif : Servir directement dans la cocotte ou dans un grand plat. Garnir généreusement d'oignons verts émincés, de quelques gouttes de sauce piquante et de branches de thym.",
                duration: 3
            }
        ],
        suggestedAccompaniments: [
            "Cornbread (pain de maïs)",
            "Salade de chou créole (Coleslaw)",
            "Okra frit",
            "Bière blonde Cajun"
        ],
        practicalTips: [
            "Ne jamais rincer le riz avant la cuisson : l'amidon de surface est essentiel pour que les grains absorbent tous les arômes du fond.",
            "L'andouille fumée louisianaise est l'âme du plat. À défaut, utiliser une saucisse fumée de bonne qualité (Morteau, Montbéliard).",
            "Le vrai Jambalaya se prépare à la cocotte en fonte pour une chaleur homogène. Éviter les cocottes trop fines qui brûlent le fond.",
            "Pour un Jambalaya Créole plus rouge, doubler la quantité de tomates. Pour la version Cajun plus sèche, se passer des tomates."
        ],
        intro: "Dans la marmite louisianaise, l'Afrique rencontre l'Espagne — le Jambalaya est le Jollof Rice du Mississippi.",
        description: "Le Jambalaya est l'enfant métis de La Nouvelle-Orléans, ville où les cultures se sont heurtées, mélangées et sublimées comme nulle part ailleurs dans les Amériques. Son ancêtre le plus direct est le thiéboudienne — ou plus généralement le riz jollof — préparé par les peuples Wolof, Sérère et Mandé du Sénégal et de Gambie. La connexion linguistique est saisissante : le mot « jambalaya » contiendrait « djam » ou « jama » en wolof, signifiant « rassemblement » ou « fête », et « ya » rappelant des terminaisons de langues d'Afrique occidentale. Les esclaves sénégalais-wolof débarqués à La Nouvelle-Orléans au XVIIIe siècle étaient reconnus pour leur maîtrise de la culture du riz — une expertise qui fit la fortune de leurs maîtres louisianais. Dans les cuisines des grandes maisons créoles, ils recréèrent leur riz jollof en utilisant les ingrédients locaux : écrevisses, andouille cajun, crevettes du golfe, poivrons. Les Espagnols qui gouvernèrent brièvement la Louisiane y ajoutèrent leurs influences paella. Le résultat fut un plat qui porta toutes ces histoires à ébullition dans une seule marmite. Aujourd'hui, qu'il soit « Cajun » (sans tomate) ou « Créole » (avec tomate), le Jambalaya reste le plat de la rencontre — la preuve que la cuisine louisianaise est, dans ses racines les plus profondes, une cuisine africaine.",
        relatedRecipes: ["gumbo", "callaloo", "coucou-flying-fish", "hoppin-john"]
    },

{
        id: 'feijoada',
        title: "Feijoada",
        origin: "Brésil",
        region: "Amérique du Sud",
        image: "/images/feijoada.png",
        prepTime: 20,
        cookTime: 120,
        servings: 8,
        difficulty: "Moyen",
        ingredients: [
            { name: "Haricots noirs secs (Feijão preto)", quantity: "500g" },
            { name: "Viande de bœuf séchée (Carne-seca ou viande salée dessalée)", quantity: "300g" },
            { name: "Travers de porc (côtes) coupés en morceaux", quantity: "400g" },
            { name: "Saucisse fumée calabresa ou chorizo à cuire en rondelles", quantity: "250g" },
            { name: "Poitrine de porc fumée (bacon) taillée en lardons", quantity: "150g" },
            { name: "Oignons émincés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "6" },
            { name: "Feuilles de laurier", quantity: "4" },
            { name: "Orange entière bien lavée non traitée", quantity: "1" },
            { name: "Eau fraîche", quantity: "2L" },
            { name: "Farofa (farine de manioc grillée au beurre) pour le service", quantity: "200g" },
            { name: "Chou vert frisé émincé en lanières fines", quantity: "1 botte" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte",
            "Grande poêle pour la farofa et le chou"
        ],
        steps: [
            { order: 1, description: "Trempage et dessalage préalable : Faire tremper les haricots noirs dans l'eau froide pendant 8 heures. Dans un récipient séparé, faire dessaler la viande séchée dans de l'eau fraîche au réfrigérateur en changeant l'eau 3 fois.", duration: 480 },
            { order: 2, description: "Lancement de la cuisson des haricots : Égoutter et rincer les haricots. Les placer dans la grande marmite avec 2 litres d'eau fraîche, les feuilles de laurier et 1 orange entière coupée en deux (l'orange absorbe les graisses excédentaires et apporte une fraîcheur subtile). Porter à ébullition.", duration: 15 },
            { order: 3, description: "Ajout des viandes à longue cuisson : Ajouter les morceaux de bœuf séché dessalé et les travers de porc dans la marmite de haricots. Laisser mijoter à feu moyen-doux pendant 1 heure en écumant la surface.", duration: 60 },
            { order: 4, description: "Rissolage des saucisses et aromates (O Tempero) : Dans une poêle, faire dorer les lardons de poitrine fumée et les rondelles de saucisse calabresa. Ajouter les oignons émincés et l'ail pilé : faire revenir 4 minutes jusqu'à belle dorure aromatique.", duration: 8 },
            { order: 5, description: "Liaison de la Feijoada : Verser les saucisses, lardons, oignons et ail dorés dans la marmite de haricots. Prélever 2 louches de haricots cuits avec un peu de bouillon, les écraser en purée à la fourchette dans une assiette et les reverser dans la marmite : cette astuce traditionnelle lie la sauce pour la rendre veloutée et sombre.", duration: 5 },
            { order: 6, description: "Mijotage final et accompagnements : Laisser mijoter encore 30 minutes jusqu'à ce que toutes les viandes soient ultra-fondantes. Servir avec du riz blanc, des tranches d'orange fraîche, du chou vert sauté à l'ail et la Farofa croustillante.", duration: 30 }
        ],
        suggestedAccompaniments: [
            "Riz blanc brésilien",
            "Farofa de manioc au beurre",
            "Chou sauté à l'ail (Couve à mineira)",
            "Quartiers d'orange fraîche"
        ],
        practicalTips: [
            "Écrasez une louche de haricots noirs cuits en purée et réincorporez-la à la cocotte : c'est le secret pour obtenir ce bouillon crémeux et dense si caractéristique.",
            "L'orange fraîche servie à côté coupe le gras des viandes et aide remarquablement à la digestion."
        ],
        intro: "Haricots noirs et bas morceaux — la Feijoada est née dans les senzalas du Brésil et conquit les tables de tout un peuple.",
        description: "La Feijoada brésilienne porte en elle l'une des histoires les plus douloureuses et les plus sublimées de l'Atlantique noir. Née dans les senzalas — ces baraquements surpeuplés où les esclaves étaient parqués sur les fazendas du Brésil colonial — elle est le récit de la créativité née de la privation absolue. Les maîtres des plantations gardaient pour eux les belles pièces de bœuf et de porc ; aux esclaves revenaient les bas morceaux que personne ne voulait : pieds de porc, oreilles, museaux, queues, os à moelle. Les esclaves africains — majoritairement d'origine Bantu, Yoruba, Fon et Angolaise — connaissaient l'art de faire de la nécessité une vertu. Ils mijotèrent ces abats pendant des heures avec les haricots noirs qu'ils cultivaient dans leurs jardins de case, héritage direct des haricots niébé et doliques d'Afrique. La lente cuisson à l'étouffée, parfumée aux épices et aux feuilles de laurier, transforma ces ingrédients de misère en un plat d'une profondeur gustative extraordinaire. Aujourd'hui, la Feijoada est le plat national du Brésil, servi le mercredi et le samedi dans tout le pays, des favelas aux restaurants gastronomiques de São Paulo. Mais ses origines restent gravées dans chaque haricot noir : c'est le plat que les esclaves ont légué en héritage à une nation entière, un festin arraché à l'oppression.",
        relatedRecipes: ['cachupa-rico', 'hoppin-john']
    },
        {
        id: 'accras-morue',
        title: "Accras de Morue",
        origin: "Martinique / Guadeloupe",
        region: "Caraïbes et Antilles",
        image: "/images/accra de morue.avif",
        prepTime: 25,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Morue salée séchée", quantity: "300g" },
            { name: "Farine de blé", quantity: "250g" },
            { name: "Levure chimique", quantity: "1 sachet (11g)" },
            { name: "Cives antillaises ou oignons nouveaux hachés très finement", quantity: "4 tiges" },
            { name: "Persil plat frais haché", quantity: "1/2 bouquet" },
            { name: "Gousses d'ail râpées", quantity: "3" },
            { name: "Piment antillais (Habanero / Bonda Man Jacques) finement haché", quantity: "1/2" },
            { name: "Jus de citron vert", quantity: "1 citron" },
            { name: "Eau très froide ou glacée", quantity: "180ml" },
            { name: "Huile de friture", quantity: "1L" },
            { name: "Poivre noir moulu", quantity: "1/2 c.à.c" }
        ],
        utensils: [
            "Friteuse ou casserole profonde",
            "Grand bol",
            "Fouet ou fourchette",
            "Deux cuillères à café"
        ],
        steps: [
            { order: 1, description: "Dessalage et effilochage de la morue : Dessaler la morue dans de l'eau froide pendant 12 heures en changeant l'eau 3 fois. La pocher 10 minutes dans une casserole d'eau frémissante. Égoutter, retirer soigneusement la peau et toutes les arêtes, puis effilocher très finement la chair entre vos doigts.", duration: 20 },
            { order: 2, description: "La pâte aérée aux aromates : Dans un grand bol, verser la farine et la levure chimique. Ajouter les cives hachées, le persil plat, l'ail râpé, le piment haché et le poivre noir. Incorporer la morue effilochée et le jus de citron vert.", duration: 5 },
            { order: 3, description: "Le choc thermique à l'eau glacée : Verser l'eau très froide progressivement tout en battant énergiquement à la fourchette pour incorporer de l'air : la pâte doit être homogène, épaisse, collante et souple. Laisser reposer 15 minutes au frais.", duration: 15 },
            { order: 4, description: "La friture dorée : Faire chauffer l'huile à 180°C. À l'aide de deux cuillères à café, prélever de petites portions de pâte et les faire glisser délicatement dans l'huile chaude. Ne pas surcharger le bain.", duration: 3 },
            { order: 5, description: "La cuisson gonflée : Les accras gonflent instantanément et se retournent souvent tout seuls. Frire 3 à 4 minutes jusqu'à ce qu'ils soient bien dorés, croustillants à l'extérieur et moelleux comme un nuage à l'intérieur. Égoutter sur papier absorbant et servir immédiatement brûlant avec une sauce chien.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Sauce Chien antillaise (cives, ail, piment, huile et eau chaude)",
            "Ti-punch ou cocktail de fruits"
        ],
        practicalTips: [
            "Utilisez de l'eau glacée pour lier la pâte : le contraste avec l'huile brûlante à 180°C crée une croûte ultra-croustillante qui n'absorbe pas l'huile.",
            "Ne salez pas la pâte avant d'avoir goûté la morue effilochée, celle-ci apporte déjà le sel nécessaire."
        ],
        intro: "Le samedi matin aux Antilles sent le frisson de l'huile chaude et le parfum de la morue salée — l'accra, beignet de survie devenu roi des marchés créoles.",
        description: "L'accra de morue est né dans la douleur et la nécessité. Pendant trois siècles d'économie de plantation, la morue salée d'Atlantique Nord — importée à bas coût depuis Terre-Neuve et l'Islande — constituait la ration protéinée imposée aux esclaves des îles sucrières. Dure, salée à l'excès, peu appétissante, cette morue de survie était pourtant la seule source de protéine animale accessible aux captifs des habitations guadeloupéennes, martiniquaises et haïtiennes. Avec le génie créateur propre aux peuples contraints, les femmes esclaves dessalèrent la morue à grande eau, l'effilochèrent en filaments fins, et l'intégrèrent à une pâte de farine de manioc ou de blé relevée de piment antillais et d'oignon-pays. Plongés dans l'huile bouillante, ces beignets minuscules se transformèrent en chef-d'œuvre de la friture créole. L'émancipation de 1848 libéra les corps ; les accras, eux, conquirent les marchés. Chaque samedi matin à Pointe-à-Pitre, Fort-de-France ou Port-au-Prince, les marchandes d'accras dressaient leur étal fumant, et tout un peuple venait y chercher, dans la chaleur de ces petites boules dorées, le plaisir simple d'une nourriture enfin choisie. Aujourd'hui, l'accra est l'ambassadeur festif et généreux de la cuisine antillaise — servi à l'apéritif, partagé entre amis, célébrant le fait d'être vivant et libre.",
        relatedRecipes: ['ata', 'acaraje']
    },
        {
        id: 'acaraje',
        title: "Acarajé",
        origin: "Bahia, Brésil",
        region: "Amérique du Sud",
        image: "/images/acaraje_new.png",
        prepTime: 40,
        cookTime: 20,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Haricots à œil noir (Black-eyed peas) secs", quantity: "500g" },
            { name: "Oignon rouge râpé en purée fine", quantity: "1 gros" },
            { name: "Gousses d'ail pilées", quantity: "2" },
            { name: "Sel fin", quantity: "1 c.à.c rase" },
            { name: "Huile de palme rouge (Dendê) pure pour la friture", quantity: "1L" },
            { name: "Garniture Vatapá (crème d'arachide, coco, crevettes et dendê)", quantity: "200g" },
            { name: "Garniture Caruru (ragoût de gombo)", quantity: "200g" },
            { name: "Crevettes séchées entières dessalées", quantity: "150g" },
            { name: "Sauce Vinagrete (tomates, oignons, coriandre et vinaigre)", quantity: "150g" },
            { name: "Sauce au piment malagueta", quantity: "Au goût" }
        ],
        utensils: [
            "Robot mixeur puissant",
            "Grande cuillère en bois lourde",
            "Friteuse ou poêle profonde"
        ],
        steps: [
            { order: 1, description: "Le concassage et l'épluchage des haricots : Mixer brièvement les haricots secs par à-coups au robot pour fendre les grains sans les réduire en farine. Les plonger dans un grand volume d'eau : les peaux noires se détachent et flottent en surface. Rincer plusieurs fois en versant l'eau pour évacuer toutes les peaux jusqu'à obtenir des haricots immaculés.", duration: 20 },
            { order: 2, description: "Le trempage : Laisser tremper les haricots émondés dans de l'eau fraîche pendant 4 heures. Bien égoutter.", duration: 240 },
            { order: 3, description: "Le broyage en pâte dense : Mixer les haricots égouttés avec la purée d'oignon rouge, l'ail pilé et le sel, avec le strict minimum d'eau possible : la pâte obtenue doit être dense, fine et très blanche.", duration: 10 },
            { order: 4, description: "Le battage sacré (Aeração) : Dans un grand saladier en faïence ou en bois, battre énergiquement la pâte à la cuillère en bois pendant 10 à 12 minutes sans interruption : cette étape incorpore de minuscules bulles d'air. La pâte double de volume, blanchit et devient mousseuse et légère comme une chantilly végétale.", duration: 12 },
            { order: 5, description: "La friture dorée dans l'huile de Dendê : Chauffer l'huile de palme (dendê) à 180°C. Prélever de grosses quenelles de pâte entre deux cuillères à soupe huilées et les glisser délicatement dans l'huile rouge frémissante. Frire 4 à 5 minutes par face jusqu'à obtenir une croûte croustillante d'un rouge cuivré magnifique.", duration: 10 },
            { order: 6, description: "Le garnissage bahianais : Égoutter sur papier absorbant. Fendre les beignets chauds en deux dans l'épaisseur comme un petit pain, et garnir généreusement avec du Vatapá crémeux, du Caruru de gombo, des crevettes séchées sautées et une cuillère de Vinagrete fraîche.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Sauce piment Malagueta",
            "Bière fraîche bien glacée"
        ],
        practicalTips: [
            "Le secret absolu de l'Acarajé : battre vigoureusement la pâte pendant 10 minutes à la cuillère en bois pour emprisonner l'air. Sans ce geste des Baianas, le beignet sera dense et lourd au lieu d'être aérien et croustillant.",
            "La friture doit obligatoirement se faire dans l'huile de palme rouge (dendê) pour obtenir la couleur rougeoyante et la saveur fumée caractéristique de Salvador de Bahia."
        ],
        intro: "Frit dans l'huile de dendê rouge comme la terre du Bénin, l'Acarajé est une prière en forme de beignet.",
        description: "L'Acarajé est l'un des témoignages les plus vibrants de la survivance culturelle africaine au Brésil. Ce beignet de haricots niébé (feijão-fradinho) fermentés et frits dans l'huile de palme (dendê) est le jumeau brésilien de l'Akara du Bénin et du Nigéria. Son nom vient du yoruba : « acará » (boule de feu) et « jé » (manger) — littéralement « manger la boule de feu ». Les esclaves Yoruba déportés à Bahia au Brésil apportèrent avec eux non seulement la recette, mais tout un système de signification religieuse. Dans le Candomblé, la religion afro-brésilienne née de la résistance des esclaves Nagô/Yoruba, l'Acarajé est l'offrande sacrée d'Iansã (Oyá), déesse des vents et des tempêtes, et de Xangô, dieu de la foudre. Pendant des siècles, les prêtresses du Candomblé — les baianas de acarajé — vendaient ces beignets sur les marchés de Salvador de Bahia pour financer les terreiros (temples). Vêtues de blanc, chargées de turbans et de bijoux rituels, elles étaient à la fois commerçantes, prêtresses et gardiennes de la mémoire africaine. L'UNESCO a inscrit en 2004 « l'Office des baianas de acarajé » au Patrimoine Immatériel de l'Humanité. Chaque beignet frit dans l'huile de dendê rouge est une communion avec Oyá et un refus de l'oubli.",
        relatedRecipes: ['ata', 'accras-morue']
    },
        {
        id: 'ata',
        title: "Ata (Beignets de Haricots)",
        origin: "Bénin / Togo",
        region: "Afrique",
        image: "/images/ata.webp",
        prepTime: 30,
        cookTime: 20,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Haricots à œil noir (Black-eyed peas / Niébé)", quantity: "400g" },
            { name: "Oignons rouges hachés très finement", quantity: "2" },
            { name: "Piments frais rouges pilés", quantity: "2" },
            { name: "Gousses d'ail pilées (optionnel)", quantity: "2" },
            { name: "Sel fin", quantity: "1 c.à.c" },
            { name: "Huile végétale pour friture", quantity: "800ml" }
        ],
        utensils: [
            "Mixeur ou mortier traditionnel",
            "Friteuse ou poêle profonde",
            "Cuillère en bois"
        ],
        steps: [
            { order: 1, description: "Plongez les haricots niébé dans un grand saladier d'eau froide et laissez-les s'imbiber pendant 20 à 30 minutes — ce premier bain ramollit la fine peau qui les enveloppe. Vient alors le geste ancestral de l'émondage : frottez vigoureusement les haricots entre vos paumes, comme si vous les berciez, puis changez l'eau. Les peaux translucides remonteront à la surface, que vous éliminerez en inclinant le récipient. Répétez ce cycle — trempage, frottage, rinçage — jusqu'à ce que les haricots apparaissent nus, d'un blanc ivoire pur. C'est ce patient dépouillement, transmis de mère en fille depuis des générations yoruba, qui donnera à la pâte sa légèreté aérienne et sa couleur claire caractéristique.", duration: 20 },
            { order: 2, description: "Broyage : Mixer les haricots égouttés avec un demi-verre d'eau, l'ail et la moitié des oignons jusqu'à obtenir une pâte lisse et crémeuse.", duration: 8 },
            { order: 3, description: "L'aération de la pâte : Battre vigoureusement la pâte à la cuillère en bois pendant 8 minutes : le mélange doit mousser et s'éclaircir.", duration: 8 },
            { order: 4, description: "Assaisonnement : Incorporer le reste d'oignons hachés, le piment écrasé et le sel juste avant la friture.", duration: 2 },
            { order: 5, description: "Friture croustillante : Chauffer l'huile à 175°C. Déposer des cuillerées de pâte dans l'huile et frire 4 à 5 minutes en les retournant jusqu'à belle dorure craquante. Servir chaud avec une sauce tomate pimentée ou une bouillie d'Akassa.", duration: 10 }
        ],
        suggestedAccompaniments: [
            "Bouillie de maïs fermenté (Akassa ou Koko)",
            "Sauce tomate pimentée (Moyo)",
            "Pain croustillant"
        ],
        practicalTips: [
            "Battez la pâte à la cuillère avant de frire pour rendre l'Atà léger et croustillant."
        ],
        intro: "Aux aurores des marchés de Cotonou, l'odeur des beignets de niébé frits dans l'huile de palme annonce le jour — un rite aussi vieux que la civilisation yoruba elle-même.",
        description: "Bien avant que les caravelles européennes ne sillonnent l'Atlantique, les femmes yoruba du Golfe de Bénin préparaient déjà l'Àtà : des beignets de haricots niébé (Vigna unguiculata) soigneusement émondés, broyés en pâte crémeuse, et frits dans l'huile de palme bouillonnante. Ce beignet sacré n'était pas seulement nourriture — il était offrande. Dans le culte de Candomblé et de l'Ifá, l'Akara est dédié à Iansã, orisha des tempêtes et des âmes errantes. Les marchands d'esclaves embarquèrent les hommes, mais ne purent embarquer leurs mémoires culinaires. Traversant l'Atlantique dans la soute des navires négriers, les Yoruba déportés au Brésil recréèrent leur beignet sacré à Bahia : l'Acarajé naquit, frit dans l'huile de dendê rouge, garni de vatapá et de caruru. Dans les marchés colorés de Porto-Novo, Abomey-Calavi ou Cotonou, les vendeuses d'Àtà s'installent dès l'aube, leur grande bassine d'huile crépitante posée sur un trépied de fortune. Chaque beignet doré est une madeleine de Proust africaine, un pont entre deux continents, un hymne à la résilience de tout un peuple. Aujourd'hui, qu'on l'appelle Àtà au Bénin, Akara au Nigéria, ou Acarajé à Bahia, ce beignet de haricots demeure l'un des témoins les plus éloquents de la diaspora africaine.",
        relatedRecipes: ['acaraje', 'accras-morue']
    },
        {
        id: 'muamba-galinha',
        title: "Muamba de Galinha",
        origin: "Angola",
        region: "Afrique",
        image: "/images/muamba de galinha.webp",
        prepTime: 25,
        cookTime: 50,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Poulet fermier coupé en morceaux", quantity: "1.2kg" },
            { name: "Pulpe de noix de palme (Moamba) pure", quantity: "350g" },
            { name: "Gombos frais entiers équeutés", quantity: "200g" },
            { name: "Courge butternut ou potiron pelé et coupé en gros cubes", quantity: "300g" },
            { name: "Oignons émincés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Piments Gindungo (petits piments angolais) entiers", quantity: "2" },
            { name: "Huile de palme ou huile neutre", quantity: "2 c.à.s" },
            { name: "Eau tiède", quantity: "500ml" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte",
            "Spatule en bois"
        ],
        steps: [
            { order: 1, description: "Marinade du poulet : Frotter les morceaux de poulet avec l'ail pilé, 1 cuillère à café de sel et du poivre noir. Laisser mariner 15 minutes.", duration: 15 },
            { order: 2, description: "Saisie dorée : Dans la marmite, chauffer l'huile et dorer les morceaux de poulet sur feu vif pendant 8 minutes. Retirer la viande.", duration: 8 },
            { order: 3, description: "Sueur des oignons et sauce Moamba : Dans les sucs de cuisson, faire suer les oignons pendant 3 minutes. Ajouter la pulpe de noix de palme (moamba) et délayer avec 500 ml d'eau tiède.", duration: 5 },
            { order: 4, description: "Mijotage de la viande : Remettre le poulet doré dans la sauce. Couvrir et laisser mijoter 20 minutes à feu moyen-doux.", duration: 20 },
            { order: 5, description: "Ajout de la courge et des gombos : Ajouter les cubes de courge butternut, les gombos frais entiers et les piments Gindungo entiers. Poursuivre la cuisson à feu doux pendant 20 minutes jusqu'à ce que la courge soit fondante et la sauce richement liée.", duration: 20 }
        ],
        suggestedAccompaniments: [
            "Funge de manioc ou de maïs (polenta angolaise)",
            "Riz blanc nature"
        ],
        practicalTips: [
            "Ne coupez pas les gombos : laissez-les entiers pour qu'ils cuisent doucement dans la sauce sans libérer trop de mucilage."
        ],
        intro: "L'onctuosité veloutée de la pulpe de palme rouge et la douceur des gombos : l'hymne national de la gastronomie angolaise.",
        description: "La Muamba de Galinha (ou Moamba de Galinha) est le plat emblématique de l'Angola, hérité des traditions culinaires séculaires des peuples Kimbundu et Bakongo. La « muamba » désigne à la fois la sauce et la pâte onctueuse extraite de la chair charnue des noix du palmier à huile (Elaeis guineensis). Cuisiné dans les marmites en argile avec du poulet fermier, de l'ail, du piment ginguba et de généreuses poignées de gombos frais qui lui confèrent une texture soyeuse, ce ragoût d'un rouge flamboyant raconte l'histoire du royaume du Kongo et des routes commerciales d'Afrique australe. Lorsque les captifs angolais furent déportés vers le Brésil, ils emportèrent le souvenir de cette pâte de palme pour créer la Moqueca et les plats au dendê de Salvador de Bahia.",
        relatedRecipes: ['moambe-chicken', 'poulet-dg']
    },

        {
        id: 'moros-cristianos',
        title: "Moros y Cristianos",
        origin: "Cuba",
        region: "Caraïbes et Antilles",
        image: "/images/Moros-y-Cristianos.webp",
        prepTime: 15,
        cookTime: 40,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Riz blanc long grain", quantity: "2 tasses (400g)" },
            { name: "Haricots noirs cuits avec leur bouillon sombre", quantity: "2 tasses de haricots + 2.5 tasses de bouillon" },
            { name: "Poitrine de porc fumée ou bacon taillé en petits dés", quantity: "100g" },
            { name: "Poivron vert émincé en petits dés", quantity: "1" },
            { name: "Oignon rouge ou jaune haché", quantity: "1" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Cumin moulu", quantity: "1 c.à.c" },
            { name: "Origan séché", quantity: "1/2 c.à.c" },
            { name: "Feuille de laurier", quantity: "1" },
            { name: "Huile d'olive vierge", quantity: "3 c.à.s" },
            { name: "Vinaigre de vin blanc", quantity: "1 c.à.s" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Marmite en fonte ou sauteuse à couvercle hermétique",
            "Spatule en bois"
        ],
        steps: [
            { order: 1, description: "Le Sofrito cubain : Dans la marmite, faire dorer les dés de lard fumé dans l'huile d'olive pendant 4 minutes. Ajouter l'oignon haché, le poivron vert et l'ail pilé. Faire suer 4 minutes jusqu'à ce que les légumes soient translucides et très parfumés.", duration: 8 },
            { order: 2, description: "Torréfaction des épices et nacrage du riz : Ajouter le cumin moulu, l'origan séché, la feuille de laurier et le vinaigre de vin. Verser le riz cru lavé et égoutté. Faire revenir pendant 2 minutes en remuant pour que le riz s'imprègne des graisses parfumées.", duration: 2 },
            { order: 3, description: "Mouillage au bouillon noir : Verser les 2.5 tasses de bouillon noir des haricots et incorporer les haricots noirs cuits. Saler et poivrer au goût. Porter à franche ébullition pendant 3 minutes.", duration: 5 },
            { order: 4, description: "Cuisson à l'étouffée : Baisser au feu le plus doux possible, couvrir hermétiquement et cuire 20 minutes sans ouvrir. Éteindre le feu et laisser reposer 5 minutes sous vapeur.", duration: 25 },
            { order: 5, description: "Égrenage final : Découvrir et aérer le riz délicatement à la fourchette : les grains de riz sont teintés d'un beau violet-noir foncé, séparés et imprégnés du fumé du sofrito.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Tostones (plantains verts écrasés et frits)",
            "Yuca con mojo d'ail",
            "Porc rôti à la créole"
        ],
        practicalTips: [
            "Utilisez obligatoirement le bouillon noir de cuisson des haricots pour mouiller le riz : c'est lui qui confère au plat sa couleur sombre emblématique."
        ],
        intro: "Dans chaque foyer cubain, la casserole fumante de Moros y Cristianos raconte, en noir et blanc, l'histoire entremêlée de deux mondes.",
        description: "Le nom évoque la Reconquista espagnole — les Maures (Moros) et les Chrétiens (Cristianos) réunis dans un même plat — mais les racines véritables de ce pilier de la cuisine cubaine traversent l'Atlantique et remontent aux savanes ouest-africaines. Bien avant que les colonisateurs espagnols ne baptisent cette préparation de leur imaginaire medieval, les esclaves yoruba et mandé déportés à Cuba au XVIIe et XVIIIe siècle cuisaient déjà le riz aux haricots : l'Atassi béninois (riz aux niébé cuits dans des feuilles), le Waakye ghanéen (riz aux haricots rouges coloré aux feuilles de sorgho), ou simplement le riz aux haricots noirs préparé dans les senzalas et jardins de case. Ces hommes et ces femmes arrachés à leur terre apportèrent dans leurs mémoires cette technique ancestrale d'association céréale-légumineuse — un accord nutritif parfait qui nourrissait le corps et l'âme. Les cuisinières africaines des grandes habitations sucrières de la région de Matanzas et de Santiago de Cuba perpétuèrent cette tradition, l'adaptant aux haricots noirs (frijoles negros) de Cuba et aux aromates de la Caraïbe. Aujourd'hui, les Moros y Cristianos sont le plat national cubain par excellence, servi à toutes les tables, insaisissable témoignage de ce que l'Afrique a semé dans le Nouveau Monde.",
    },
        {
        id: 'arroz-titote',
        title: "Arroz de Titoté",
        origin: "Carthagène, Colombie",
        region: "Amérique du Sud",
        image: "/images/arroz de titote.webp",
        prepTime: 15,
        cookTime: 45,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Lait de coco frais entier bien riche en matière grasse", quantity: "500ml" },
            { name: "Riz blanc long grain", quantity: "2 tasses (400g)" },
            { name: "Panela râpée (sucre de canne brut brun) ou cassonade", quantity: "2 c.à.s" },
            { name: "Raisins secs noirs ou blonds", quantity: "1/2 tasse" },
            { name: "Eau tiède", quantity: "2.5 tasses" },
            { name: "Sel fin", quantity: "1 c.à.c rase" }
        ],
        utensils: [
            "Chaudron ou casserole à fond épais en fonte d'aluminium",
            "Spatule en bois"
        ],
        steps: [
            { order: 1, description: "La réduction magique du lait de coco : Verser le lait de coco frais dans le chaudron à feu moyen-vif. Laisser bouillir en remuant de temps en temps. L'eau du lait va s'évaporer, laissant l'huile de coco se séparer des solides lactés.", duration: 15 },
            { order: 2, description: "La création du Titoté caramélisé : Continuer la cuisson de l'huile de coco en remuant constamment à feu moyen. Les solides de coco vont frire dans leur propre huile, brunir et se transformer en petites pépites croustillantes couleur noisette foncée : c'est le fameux \"Titoté\" afro-colombien.", duration: 10 },
            { order: 3, description: "Caramélisation et nacrage : Ajouter la panela râpée (ou cassonade) dans le titoté et remuer 1 minute pour caraméliser. Verser le riz blanc cru et faire revenir 2 minutes pour napper chaque grain de cette huile de coco ambrée.", duration: 3 },
            { order: 4, description: "Mouillage et raisins : Verser l'eau tiède, ajouter les raisins secs et le sel. Porter à ébullition et laisser le niveau de liquide réduire jusqu'à affleurer la surface du riz.", duration: 5 },
            { order: 5, description: "L'étouffée douce : Couvrir hermétiquement, baisser au feu minimum et laisser cuire 20 minutes jusqu'à absorption complète. Aérer à la fourchette : le riz est brillant, ambré, avec un équilibre sucré-salé envoûtant.", duration: 20 }
        ],
        suggestedAccompaniments: [
            "Poisson frit entier croustillant",
            "Patacones (plantains verts frits)",
            "Salade d'avocat"
        ],
        practicalTips: [
            "Surveillez attentivement le lait de coco quand il commence à frire : le passage de doré à brûlé se fait en quelques secondes. Les grains de titoté doivent être ambrés et non noirs."
        ],
        intro: "Sur la côte Pacifique de Colombie, le riz au lait de coco chante la mémoire des ancêtres africains de Buenaventura — doux, profond, irrésistible.",
        description: "Le Arroz con Titoté — riz cuit dans le lait de coco dense extrait à la cuillère de noix fraîchement râpées — est l'âme culinaire de la côte Pacifique colombienne, territoire de résistance et de mémoire des communautés afro-colombiennes. Buenaventura, Tumaco, Guapi : ces villes du Pacifique colombien sont parmi les plus afro-descendantes d'Amérique du Sud, peuplées par les descendants des captifs africains débarqués par les conquistadors espagnols aux XVIe et XVIIe siècles pour travailler dans les mines d'or et les plantations de cacao. Ces communautés, qui cultivèrent la résistance au quotidien — y compris par la fuite dans les communautés de palenques et de cimarrones —, transmirent de génération en génération leur maîtrise du lait de coco, reflet direct des cuisines d'Afrique centrale et de l'Ouest. Le « titoté » désigne le fond caramélisé et parfumé obtenu après la réduction prolongée du lait de coco — une technique de cuisson patiente qui transforme le riz ordinaire en une préparation inoubliable, à la fois suave et légèrement dorée. Ce riz n'est pas un accompagnement banal : c'est un acte de mémoire, une déclaration d'identité afro-pacifique, préparé aux fêtes de San Pacho à Quibdó ou à la Semana de la Afrocolombianidad, vibrant et fier.",
    },
        {
        id: 'griot-haitien',
        title: "Griot Haïtien",
        origin: "Haïti",
        region: "Caraïbes et Antilles",
        image: "/images/griot haitien.webp",
        prepTime: 40,
        cookTime: 45,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Épaule de porc découpée en gros cubes de 4cm", quantity: "1.2kg" },
            { name: "Jus d'orange amère fraîche (ou mélange jus d'orange douce + jus de citron vert)", quantity: "200ml" },
            { name: "Épis haïtien (pâte aromatique : cives, ail, persil, poivron, thym, piment)", quantity: "4 c.à.s" },
            { name: "Piment Scotch Bonnet (Piman Bouk)", quantity: "1 entier" },
            { name: "Clous de girofle moulus", quantity: "1/4 c.à.c" },
            { name: "Huile pour friture", quantity: "500ml" },
            { name: "Sel fin et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Friteuse ou grande poêle en fonte",
            "Grande casserole",
            "Écumoire"
        ],
        steps: [
            { order: 1, description: "Nettoyage rituel de la viande : Frictionner énergiquement les morceaux de porc avec du gros sel et les moitiés de citrons verts coupés, puis rincer à l'eau bouillante et égoutter.", duration: 10 },
            { order: 2, description: "La marinade créole au Piman Bouk : Dans un saladier, mélanger les cubes de porc avec l'Épis haïtien, le jus d'orange amère, les clous de girofle, le sel et le poivre. Laisser mariner au moins 2 heures (idéalement toute la nuit).", duration: 120 },
            { order: 3, description: "Précuisson fondante à l'étouffée : Placer la viande avec toute sa marinade dans une casserole. Couvrir et cuire à feu moyen-doux pendant 30 minutes : le porc va cuire dans ses propres sucs jusqu'à devenir parfaitement tendre.", duration: 30 },
            { order: 4, description: "Égouttage : Retirer les morceaux de porc tendres du bouillon et les égoutter soigneusement sur une grille (conserver le jus pour la sauce ti-malice).", duration: 5 },
            { order: 5, description: "La friture croustillante et caramélisée : Faire chauffer l'huile à 180°C. Y plonger les cubes de porc par petites fournées et frire 5 à 6 minutes jusqu'à ce que l'extérieur soit profondément doré, croustillant et caramélisé tout en restant juteux à cœur.", duration: 8 }
        ],
        suggestedAccompaniments: [
            "Bannann Peze (bananes plantains pesées et frites)",
            "Pikliz haïtien (salade piquante de chou mariné au piment et vinaigre)",
            "Diri Kole (riz collé aux pois)"
        ],
        practicalTips: [
            "Le secret du Griot réside dans la double cuisson : la précuisson dans le jus d'orange amère attendrit la viande, et la friture vive scelle la caramélisation croustillante extérieure."
        ],
        intro: "Mariné dans l'orange amère et la résistance, le Griot est le cri de liberté d'Haïti sur un plat.",
        description: "Le Griot haïtien est indissociable de l'histoire de la seule révolution d'esclaves victorieuse de l'histoire mondiale. Né dans les mornes et les forêts de Saint-Domingue, ce plat de porc mariné au jus d'orange amère, au piment scotch bonnet et aux épices fut d'abord la nourriture des marrons — ces esclaves fugitifs qui s'échappaient dans les montagnes pour vivre libres. L'orange amère (bigarade) poussait à l'état sauvage dans les hauteurs de l'île et servait à la fois de conservateur naturel et de marinade. Le porc, lui, était l'animal des jours de fête clandestine : abattu en secret lors des cérémonies Vaudou dans les bois, loin des regards des planteurs. La nuit du Bois Caïman, en août 1791, qui marqua le début de la révolution haïtienne, aurait été accompagnée d'un tel festin de porc rituel. Frit ou rôti à la perfection — croustillant à l'extérieur, fondant à l'intérieur — le Griot est aujourd'hui servi avec du riz aux pois rouges (du riz national) et des bananes pesées frites. Son nom lui-même évoque les griots d'Afrique de l'Ouest, ces gardiens de la mémoire collective. Manger du Griot en Haïti, c'est communier avec deux siècles de liberté conquise, une bouchée à la fois.",
    },
        {
        id: 'doubles',
        title: "Doubles",
        origin: "Trinité-et-Tobago",
        region: "Caraïbes et Antilles",
        image: "/images/Doubles trinidad.png",
        prepTime: 40,
        cookTime: 30,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Pois chiches secs trempés toute la nuit (ou en boîte de qualité)", quantity: "400g" },
            { name: "Pour les Baras : Farine de blé", quantity: "300g" },
            { name: "Pour les Baras : Levure boulangère sèche", quantity: "1 c.à.c" },
            { name: "Pour les Baras : Curcuma en poudre (Safran trinidadien)", quantity: "1 c.à.c" },
            { name: "Pour les Baras : Cumin moulu (Geera)", quantity: "1/2 c.à.c" },
            { name: "Poudre de curry antillais / trinidadien", quantity: "2 c.à.s" },
            { name: "Coriandre longue (Chadon Beni / Culantro) ou coriandre fraîche", quantity: "1 bouquet" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Oignon émincé", quantity: "1" },
            { name: "Huile pour friture", quantity: "500ml" },
            { name: "Chutney de mangue douce ou verte", quantity: "4 c.à.s" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Friteuse ou poêle profonde",
            "Rouleau ou mains huilées pour étaler les Baras",
            "Casserole pour le channa"
        ],
        steps: [
            { order: 1, description: "Préparation de la pâte à Bara : Mélanger la farine, la levure, le curcuma, le cumin, 1/2 cuillère à café de sel et de l'eau tiède pour former une pâte très souple et collante. Couvrir et laisser lever 1 heure.", duration: 60 },
            { order: 2, description: "Cuisson du Curry Channa : Dans une casserole avec 1 cuillère d'huile, faire revenir l'oignon, l'ail, la poudre de curry et le Chadon Beni haché pendant 2 minutes. Ajouter les pois chiches et 400 ml d'eau. Laisser mijoter à feu doux 25 minutes jusqu'à ce que les pois chiches soient très tendres et la sauce onctueuse. Écraser légèrement quelques pois pour épaissir la sauce.", duration: 25 },
            { order: 3, description: "Façonnage et friture ultra-rapide des Baras : Huiler vos mains. Prélever de petites boules de pâte levée et les étirer très finement en disques plats de 10 cm. Les plonger dans l'huile à 180°C : le Bara gonfle en 5 secondes ! Retourner et frire 5 secondes supplémentaires. Égoutter chaud dans du papier.", duration: 10 },
            { order: 4, description: "L'assemblage des Doubles : Placer deux Baras chauds côte à côte sur du papier ciré. Déposer 2 généreuses cuillères de Curry Channa au centre, napper de chutney de mangue et d'une pointe de piment. Replier les Baras par-dessus et déguster brûlant avec les doigts.", duration: 3 }
        ],
        suggestedAccompaniments: [
            "Chutney de tamarin",
            "Concombre râpé pimenté (Kuchela)"
        ],
        practicalTips: [
            "Les Baras doivent frire seulement quelques secondes de chaque côté dans une huile bien chaude : ils doivent rester ultra-moelleux et dorés, jamais durs ni croustillants."
        ],
        intro: "Deux bara, un nuage de channa — les Doubles de Trinidad sont le matin même de Port of Spain.",
        description: "Les Doubles sont la street food la plus emblématique de Trinidad-et-Tobago, et leur histoire est le récit d'un syncrétisme culturel unique dans les Caraïbes. Inventés dans les années 1930 à Princes Town par un vendeur d'origine indo-trinidadienne, Emamool Deen, ils portent l'empreinte profonde de la communauté indo-caribéenne arrivée à Trinidad après l'abolition de l'esclavage dans le cadre du système d'engagisme (1838-1917). Les bara — ces petits pains plats frits dans l'huile — sont une adaptation des poori de l'Inde du Nord, préparés avec de la farine et du curcuma (turmeric). Le channa — pois chiches épicés — est issu de la cuisine indienne du chhole. Mais Trinidad n'est jamais une histoire simple : les condiments qui accompagnent les Doubles portent l'âme créole et africaine de l'île. La sauce tamarind sucrée, la pepper sauce au piment habanero (scotch bonnet), le chutn'y de mangue verte — toutes ces saveurs croisent dans une seule bouchée l'Inde, l'Afrique et les Caraïbes. Les Doubles se mangent debout, à l'aube, enveloppés dans du papier journal, par les ouvriers, les écoliers, les noctambules. Ils sont le plat de la démocratie trinidadienne — également accessibles à tous, également aimés par tous. Dans leur diversité d'ingrédients se lisent les cicatrices et les beautés d'une nation née de l'oppression et du mélange.",
    },
        {
        id: 'pom-surinam',
        title: "Pom",
        origin: "Suriname",
        region: "Amérique du Sud",
        image: "/images/pom creole.webp",
        prepTime: 35,
        cookTime: 70,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Pomtayer râpé (racine de taro/xanthosoma) fraîche ou surgelée", quantity: "800g" },
            { name: "Morceaux de poulet assaisonnés", quantity: "800g" },
            { name: "Jus d'orange fraîche pressée", quantity: "200ml" },
            { name: "Jus de citron vert", quantity: "1 citron" },
            { name: "Oignons émincés", quantity: "2" },
            { name: "Tomates fraîches concassées", quantity: "2" },
            { name: "Beurre salé fondu", quantity: "80g" },
            { name: "Sucre de canne", quantity: "1 c.à.s" },
            { name: "Noix de muscade râpée", quantity: "1/2 c.à.c" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grand plat à gratin beurré",
            "Sauteuse pour le poulet"
        ],
        steps: [
            { order: 1, description: "Saisie du poulet : Dans une sauteuse avec du beurre, faire dorer les morceaux de poulet avec les oignons et les tomates concassées pendant 10 minutes. Saler, poivrer et laisser tiédir.", duration: 10 },
            { order: 2, description: "Préparation de la crème de Pomtayer : Dans un grand bol, mélanger le pomtayer râpé avec le jus d'orange, le jus de citron vert, le sucre de canne, le beurre fondu et la muscade. La consistance doit être crémeuse et onctueuse.", duration: 8 },
            { order: 3, description: "Le montage en couches : Beurrer le plat à gratin. Étaler la moitié de la crème de pomtayer au fond. Disposer les morceaux de poulet et leur jus au milieu, puis recouvrir avec le reste de pomtayer en lissant la surface.", duration: 5 },
            { order: 4, description: "La cuisson dorée au four : Enfourner à 180°C pendant 60 minutes : le dessus doit former une croûte caramel dorée magnifique et l'intérieur être fondant. Laisser reposer 10 minutes avant de découper en carrés.", duration: 60 }
        ],
        suggestedAccompaniments: [
            "Riz blanc créole",
            "Pain au beurre"
        ],
        practicalTips: [
            "Le jus d'orange et le citron vert apportent l'acidité fruitée indispensable qui neutralise l'astringence naturelle de la racine de taro."
        ],
        intro: "Racine de pomtajer, citron et poulet — le Pom est la mémoire africaine du Suriname dans un plat de fête.",
        description: "Le Pom est le plat de fête par excellence du Suriname, servi lors des mariages, des naissances et des célébrations religieuses des communautés créoles (Afro-Surinamaises) et juives séfarades du pays. Son histoire est un microcosme de la complexité surinamaise, pays où se croisèrent Hollandais, esclaves africains, travailleurs engagés indiens et javanais, et communautés juives fuyant la persécution en Europe. Le Pomtajer — ou tayer, une racine similaire au taro (Xanthosoma sagittifolium) — fut introduit au Suriname par les esclaves africains qui reconnaissaient dans cette plante américaine les qualités des ignames et taros de leur Afrique natale. Râpée finement, mélangée au jus de citron vert pour éviter l'oxydation et adoucie, cette racine forme la base d'un gratin onctueux dans lequel on enfouit du poulet ou du poisson mijoté en sauce. La technique du gratin, elle, vient des influences néerlandaises et juives séfarades. Les Juifs séfarades de Suriname — descendants des réfugiés chassés du Brésil puis d'Europe — adoptèrent le Pom et en firent leur plat de shabbat, substituant le poulet aux ingrédients traditionnels pour respecter les lois de cacherout. Cette rencontre extraordinaire entre la cuisine africaine et la cuisine judéo-sépharade a donné naissance à un plat unique au monde. Le Pom n'appartient à personne et appartient à tout le Suriname.",
    },
        {
        id: 'encocado-pescado',
        title: "Encocado de Pescado",
        origin: "Esmeraldas, Équateur",
        region: "Amérique du Sud",
        image: "/images/encocado de pescado.webp",
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Pavés de poisson blanc ferme (Mérou, Cabillaud ou Corvina)", quantity: "700g" },
            { name: "Lait de coco frais", quantity: "400ml" },
            { name: "Huile d'Achiote (huile infusée aux graines de roucou rouge)", quantity: "3 c.à.s" },
            { name: "Poivron vert et poivron rouge coupés en petits dés", quantity: "2" },
            { name: "Oignon rouge émincé", quantity: "1" },
            { name: "Gousses d'ail hachées", quantity: "4" },
            { name: "Coriandre fraîche (Culantro / Cilantro) hachée", quantity: "1/2 bouquet" },
            { name: "Jus de citron vert", quantity: "1 citron" },
            { name: "Cumin moulu", quantity: "1/2 c.à.c" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grande sauteuse en fonte ou inox"
        ],
        steps: [
            { order: 1, description: "Marinade du poisson : Arroser les pavés de poisson de jus de citron vert, sel, poivre et la moitié de l'ail. Laisser reposer 10 minutes.", duration: 10 },
            { order: 2, description: "Le Refrito à l'achiote : Dans la sauteuse, chauffer l'huile d'achiote rougeoyante. Faire suer l'oignon, les poivrons, le reste d'ail et le cumin pendant 5 minutes.", duration: 5 },
            { order: 3, description: "L'infusion de coco : Verser le lait de coco dans le refrito et porter à ébullition douce pendant 5 minutes pour que la sauce réduise et prenne une belle teinte orangée.", duration: 5 },
            { order: 4, description: "Pochage délicat du poisson : Déposer les pavés de poisson dans la sauce de coco bouillonnante. Cuire à feu moyen-doux pendant 8 à 10 minutes en arrosant le poisson sans le retourner pour ne pas briser la chair.", duration: 10 },
            { order: 5, description: "Finition parfumée : Parsemer généreusement de coriandre fraîche ciselée. Servir chaud avec du riz au coco et des patacones.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Arroz con coco",
            "Patacones (plantains verts écrasés et frits)"
        ],
        practicalTips: [
            "L'huile d'Achiote (roucou) est essentielle pour donner à l'Encocado cette couleur soleil éclatante et sa note terreuse subtile."
        ],
        intro: "Sur la côte Esmeraldas, chaque casserole d'Encocado chante l'Afrique dans la langue du Pacifique — poisson nacré enveloppé de lait de coco et de curcuma doré.",
        description: "L'Encocado de Pescado — poisson mijoté dans une sauce onctueuse de lait de coco, tomates, coriandre, piment et curcuma — est le plat emblématique de la côte Esmeraldas, au nord-ouest de l'Équateur, région à forte majorité afro-équatorienne. Son histoire est indissociable de la présence africaine sur cette côte du Pacifique. En 1553, un navire négrier espagnol s'échoua au large des côtes d'Esmeraldas. Les captifs africains à son bord — originaires d'Afrique centrale et de l'Ouest — se libérèrent et s'enfuirent dans la forêt tropicale côtière, où ils fondèrent des communautés libres, les palenques. Ces pionniers de la liberté — véritables premiers Noirs libres d'Amérique du Sud — recréèrent sur ces terres équatoriales une culture profondément africaine, intégrant les ressources locales : poissons du Pacifique, lait de noix de coco, piment ají, racines tropicales. L'encocado est né de cette synthèse : la maîtrise africaine du lait de coco (héritée des cuisines de l'Afrique subsaharienne côtière) appliquée aux richesses halieutiques de l'Équateur. Préparé au feu de bois dans de grandes marmites en terre cuite, l'encocado reste aujourd'hui le symbole vivant de l'identité afro-équatorienne d'Esmeraldas, inscrit dans le patrimoine immatériel de l'Équateur.",
    },
        {
        id: 'mofongo',
        title: "Mofongo",
        origin: "Porto Rico",
        region: "Caraïbes et Antilles",
        image: "/images/mofongo puerto rico.webp",
        prepTime: 20,
        cookTime: 20,
        servings: 2,
        difficulty: "Moyen",
        ingredients: [
            { name: "Bananes plantains bien vertes (totalement fermes et non sucrées)", quantity: "3" },
            { name: "Chicharrón de porc croustillant (grattons de porc)", quantity: "100g" },
            { name: "Gousses d'ail fraîches", quantity: "4" },
            { name: "Huile d'olive vierge", quantity: "3 c.à.s" },
            { name: "Bouillon de volaille chaud", quantity: "100ml" },
            { name: "Huile pour friture", quantity: "500ml" },
            { name: "Sel fin", quantity: "Au goût" }
        ],
        utensils: [
            "Pilón (Mortier en bois traditionnel portoricain)",
            "Poêle à frire"
        ],
        steps: [
            { order: 1, description: "Découpe et friture à point des plantains verts : Éplucher les plantains verts et les tailler en rondelles épaisses de 2 cm. Faire chauffer l'huile à 160°C (feu moyen). Frire les rondelles pendant 8 minutes : elles doivent être cuites à cœur sans brunir ni durcir à l'extérieur. Égoutter chaud.", duration: 10 },
            { order: 2, description: "L'ail pilé au mortier : Dans le Pilón, écraser les gousses d'ail avec le sel et l'huile d'olive jusqu'à consistance d'une pâte crémeuse.", duration: 3 },
            { order: 3, description: "Le pilage par étapes (Le secret de texture) : Ajouter quelques rondelles de plantains chaudes dans le mortier et piler avec énergie. Incorporer une poignée de chicharrón croustillant et arroser d'une cuillère de bouillon chaud. Répéter l'opération par portions jusqu'à obtenir une masse compacte, malléable et parsemée d'éclats croustillants de porc.", duration: 8 },
            { order: 4, description: "Le moulage et service : Huiler légèrement le Pilón ou un petit bol et tasser le Mofongo dedans pour former un dôme sculptural. Renverser sur une assiette et servir avec une louchée de bouillon chaud ou des crevettes à l'ail.", duration: 2 }
        ],
        suggestedAccompaniments: [
            "Bouillon de volaille corsé servi en tasse à côté",
            "Crevettes sautées à l'ail (Camarones al Ajillo)"
        ],
        practicalTips: [
            "Ne faites pas dorer excessivement les plantains verts : ils doivent rester blonds pour être faciles à piler au mortier sans devenir secs."
        ],
        intro: "Plantain pilé au pilon, l'écho d'un continent — le Mofongo est le fufu de Porto Rico, sculpté par les mains Yoruba.",
        description: "Le Mofongo est l'une des preuves les plus éloquentes de la résilience culturelle africaine dans les Amériques. Son nom même vient du yoruba : « mofongo » serait une déformation de « mofongó », une exclamation, ou dériverait de langues bantoues désignant la manière de piler et mélanger. Les esclaves Yoruba déportés aux Antilles espagnoles — Porto Rico, Cuba, République Dominicaine — portaient dans leurs mains la mémoire du fufu, cette pâte d'igname ou de plantain pilée que l'on préparait en Afrique depuis la nuit des temps. Dans les Caraïbes, ils remplacèrent l'igname africain par le plantain vert, plus abondant sur les plantations. Le pilage dans le mortier — le pilón — devint un acte quasi sacré, transmis de génération en génération. Les esclaves ajoutèrent de l'ail et des chicharrones (couenne de porc frite) pour étoffer la saveur d'une ration autrement terne. Ce geste de créativité face à la privation transforma un simple accompagnement africain en un plat identitaire portoricain. Aujourd'hui, le Mofongo se décline en mille variantes — farci de crevettes, de poulet, de viande en sauce — mais le pilon reste le même, et le geste reste africain. Dans chaque pilée de plantain résonne le mortier de Yorubaland.",
        relatedRecipes: ['fufu', 'sancocho']
    },
        {
        id: 'sancocho',
        title: "Sancocho",
        origin: "République Dominicaine / Colombie",
        region: "Caraïbes et Antilles",
        image: "/images/sancocho.webp",
        prepTime: 30,
        cookTime: 75,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Viandes mixtes coupées en morceaux (bœuf à braiser, poulet, travers de porc)", quantity: "1.2kg" },
            { name: "Manioc épluché et coupé en tronçons", quantity: "350g" },
            { name: "Igname (Yam) épluché et taillé en morceaux", quantity: "350g" },
            { name: "Bananes plantains vertes tronçonnées", quantity: "2" },
            { name: "Épis de maïs frais coupés en rondelles épaisses", quantity: "2" },
            { name: "Oignon haché", quantity: "1" },
            { name: "Poivron vert haché", quantity: "1" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Coriandre fraîche (Cilantro) hachée", quantity: "1 bouquet" },
            { name: "Origan séché", quantity: "1 c.à.c" },
            { name: "Eau fraîche", quantity: "2L" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite familiale en inox ou fonte"
        ],
        steps: [
            { order: 1, description: "Marinade et saisie des viandes : Assaisonner les viandes avec l'ail, l'oignon, le poivron vert, l'origan, du sel et du poivre. Faire dorer les viandes dans la marmite avec un filet d'huile pendant 10 minutes.", duration: 10 },
            { order: 2, description: "Mouillage et cuisson lente : Verser les 2 litres d'eau, porter à ébullition et laisser mijoter à feu moyen pendant 30 minutes jusqu'à ce que les viandes s'attendrissent.", duration: 30 },
            { order: 3, description: "Ajout des vivres et maïs : Ajouter les rondelles de maïs, les tronçons de plantain vert, de manioc et d'igname. Laisser mijoter 25 minutes : les tubercules vont cuire et relarguer leur amidon qui épaissit naturellement le bouillon.", duration: 25 },
            { order: 4, description: "Finition aromatique : Écraser quelques morceaux d'igname contre la paroi de la marmite pour donner une onctuosité soyeuse à la soupe. Parsemer d'un bouquet généreux de coriandre fraîche et servir très chaud dans de grands bols.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Riz blanc",
            "Tranches d'avocat mûr",
            "Quartiers de citron vert"
        ],
        practicalTips: [
            "Écrasez un ou deux morceaux de tubercules cuits dans le bouillon en fin de cuisson pour donner au Sancocho sa consistance liée et généreuse."
        ],
        intro: "Dans le grand chaudron du sancocho se retrouvent tous les peuples des Caraïbes — un pot commun né des rations de plantation, devenu hymne à la convivialité.",
        description: "Le sancocho — cette soupe-repas consistante aux tubercules, viandes et légumes qui parfume les cuisines de Cuba à la Colombie, de Porto Rico à la République Dominicaine — est la mémoire liquide de la plantation caribéenne. Son nom vient peut-être de l'espagnol sancochar (cuire à moitié), mais ses racines plongent bien plus profondément dans l'histoire des captifs africains. Sur les grandes habitations sucrières des Caraïbes espagnoles, les rations distribuées aux esclaves consistaient en tubercules grossiers — igname, manioc, patate douce, malanga — accompagnés de maigres morceaux de viande de bas-morceaux, de poisson séché ou de salé. Les cuisinières africaines, héritières d'une longue tradition de soupes et de ragoûts (l'egusi yoruba, le mafé mandé, le palm-nut soup akan), réunirent ces ingrédients disparates dans un grand pot posé sur le feu, ajoutèrent du maïs vert, du plantain, des herbes sauvages cueillies aux abords du camp. Ce pot collectif — partagé entre tous, préparé par les femmes, nourricier et réconfortant — devint le ciment social des communautés d'esclaves. Après l'Abolition, le sancocho traversa les classes et les îles, s'enrichit de nouvelles viandes et épices, et s'imposa comme le plat du dimanche, de la fête familiale, du rassemblement. Il reste à ce jour le plat le plus partagé et le plus aimé des Caraïbes hispanophones.",
        relatedRecipes: ['fufu', 'mofongo']
    },
        {
        id: 'anticuchos',
        title: "Anticuchos de Corazón",
        origin: "Pérou",
        region: "Amérique du Sud",
        image: "/images/anticuchos-de-corazon.jpg",
        prepTime: 30,
        cookTime: 10,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Cœur de bœuf paré et dégraissé, taillé en lamelles régulières", quantity: "800g" },
            { name: "Pâte de piment péruvien Ají Panca rouge", quantity: "1/2 tasse" },
            { name: "Vinaigre de vin rouge", quantity: "1/3 tasse" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Cumin moulu", quantity: "1 c.à.s" },
            { name: "Origan séché froissé", quantity: "1 c.à.s" },
            { name: "Huile végétale pour la marinade et le badigeonnage", quantity: "4 c.à.s" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Piques à brochettes en bambou trempées dans l'eau",
            "Grill barbecue à charbon très chaud",
            "Pinceau fabriqué avec des feuilles de maïs ou pinceau de cuisine"
        ],
        steps: [
            { order: 1, description: "Parage minutieux : Retirer avec un couteau bien aiguisé toute la graisse blanche et les membranes fermes du cœur de bœuf. Tailler la chair rouge en lamelles d'environ 3 cm sur 1 cm d'épaisseur.", duration: 15 },
            { order: 2, description: "La marinade péruvienne à l'Ají Panca : Dans un bol, fouetter la pâte d'Ají Panca avec le vinaigre de vin rouge, l'ail pilé, le cumin, l'origan, 2 cuillères d'huile, 1 cuillère à café de sel et du poivre. Enrober le cœur de bœuf et laisser mariner au réfrigérateur minimum 4 heures (idéalement une nuit).", duration: 240 },
            { order: 3, description: "L'enfilage : Enfiler 3 à 4 lamelles de cœur de bœuf sur chaque pique en bois en les pliant en accordéon.", duration: 10 },
            { order: 4, description: "Cuisson ultra-vive au feu de bois : Placer les brochettes sur la grille brûlante du barbecue. Cuire 2 à 3 minutes par face en badigeonnant continuellement avec le reste de marinade à l'aide du pinceau : la viande doit être saisie vivement, croustillante en surface et rosée et juteuse à cœur.", duration: 6 }
        ],
        suggestedAccompaniments: [
            "Pommes de terre bouillies dorées au grill (Papas doradas)",
            "Rondelles de maïs géant (Choclo)",
            "Sauce crémeuse au piment Ají"
        ],
        practicalTips: [
            "Le cœur de bœuf est une viande très maigre : ne la surcuisez jamais. Une cuisson courte et brûlante de 2 à 3 minutes par face suffit pour garder une tendreté exceptionnelle."
        ],
        intro: "Dans les ruelles nocturnes de Lima, la braise des anticuchos illumine les visages — chaque brochette de cœur raconte une histoire de résilience née dans les chaînes.",
        description: "L'anticucho de corazón — brochette de cœur de bœuf marinée au piment ají panca, à l'ail et au cumin, grillée sur charbon de bois — est l'un des plats les plus emblématiques du Pérou. Mais son histoire commence dans l'humiliation et la dépossession. Dès le XVIe siècle, les maîtres espagnols de Lima réservaient pour eux-mêmes les meilleurs morceaux des bœufs abattus. Les abats — cœur, foie, rognons, tripes — étaient abandonnés aux esclaves africains déportés sur les côtes péruviennes, considérés comme impropres à la table des conquistadors. C'est alors que les femmes africaines des callejones de Lima, avec leur génie culinaire millénaire, transformèrent le rebut en délice. Elles marines le cœur dans des piments locaux et des épices, apprirent à le travailler sur des brochettes d'os ou de canne à sucre, et le firent griller sur des braseros rudimentaires. L'anticucho quitta les cours des maisons d'esclaves pour envahir les rues de Lima : les anticucheras — ces vendeuses nocturnes, souvent afro-descendantes — devinrent des figures incontournables du Lima colonial puis républicain. Aujourd'hui encore, les meilleures anticucheras exercent dans le quartier de Barrios Altos, cœur historique de la présence africaine à Lima. Chaque brochette grillée est un acte de mémoire et de fierté.",
        relatedRecipes: ['suya-chanchanga']
    },
    {
        id: 'base-naturel-viande',
        title: 'CUBE Naturel : Bœuf & Mouton',
        origin: 'Héritage Traditionnel',
        region: 'Afrique',
        image: '/images/cube_boeuf.png',
        prepTime: 20,
        cookTime: 180,
        servings: 24,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Carcasses et os de bœuf/mouton (Récupérés gratuitement au marché)', quantity: '2kg' },
            { name: 'Abats (cœur, rognons)', quantity: '500g' },
            { name: 'Chutes de viande grasses', quantity: '300g' },
            { name: 'Curcuma Bio (pour la couleur et santé)', quantity: '4 c.à.s' },
            { name: 'Poivre noir moulu (Acteur du curcuma)', quantity: '1 c.à.s' },
            { name: 'Oignons brûlés', quantity: '3' },
            { name: 'Ail et clous de girofle', quantity: '10 gousses' }
        ],
        steps: [
            { order: 1, description: 'Torréfaction : Préchauffer le four à 200°C. Disposer les os et carcasses sur une plaque et rôtir jusqu\'à ce qu\'ils soient bien bruns (30-40 min). C\'est la clé du goût "Maggi".', duration: 45 },
            { order: 2, description: 'Nettoyage des abats : Blanchir le cœur et les rognons 5 min dans l\'eau bouillante vinaigrée, puis les découper en petits dés.', duration: 15 },
            { order: 3, description: 'Démarrage à froid : Mettre les os rôtis et abats dans une grande marmite. Couvrir d\'eau froide (environ 5 litres).', duration: 10 },
            { order: 4, description: 'Aromatisation : Ajouter les oignons brûlés (couper en deux et noircir la face à la poêle sèche), l\'ail, les clous de girofle, le curcuma et le poivre noir.', duration: 10 },
            { order: 5, description: 'Mijotage lent : Porter à frémissement (pas d\'ébullition forte) et laisser cuire 3 à 4 heures en écumant régulièrement la mousse en surface.', duration: 240 },
            { order: 6, description: 'Filtrage : Passer le liquide au chinois ou à travers un linge propre pour ne garder que le bouillon pur.', duration: 15 },
            { order: 7, description: 'Réduction : Remettre le bouillon clair sur le feu et laisser réduire à découvert jusqu\'à ce qu\'il n\'en reste qu\'environ 500ml de liquide sirupeux.', duration: 90 },
            { order: 8, description: 'Moulage : Verser dans des bacs à glaçons et placer au congélateur ou procéder au séchage (voir conseils).', duration: 10 }
        ],
        utensils: ['Grande marmite', 'Passoire fine', 'Bacs à glaçons'],
        practicalTips: [
            'Le secret est la cuisson lente qui extrait le collagène des os.',
            'DÉSHYDRATATION : Pour des cubes secs ou de la poudre, étalez le liquide réduit sur du papier cuisson et enfournez à 60°C pendant 5-6h. MÉTHODE SOLAIRE : Étalez sur un plateau large et peu profond, recouvrez d\'un tissu fin blanc et exposez en plein soleil 2 à 3 jours jusqu\'à ce que ce soit parfaitement sec.',
            'Récupérez les os que les bouchers jettent en fin de marché pour un coût quasi nul.',
            'L\'association Curcuma + Poivre Noir booste l\'absorption de la curcumine de 2000%.'
        ],
        intro: 'L\'essence même de la profondeur : un bouillon doré et riche, socle invisible de tous vos chefs-d\'œuvre culinaires.',
        description: 'Un cube riche en fer et minéraux. Le curcuma lui donne la couleur "cube d\'or" du commerce, sans les produits chimiques. L\'activation par le poivre noir en fait un allié santé puissant.'
    },
    {
        id: 'base-naturel-poulet',
        title: 'CUBE Naturel : Poulet & Curcuma',
        origin: 'Héritage Traditionnel',
        region: 'Afrique',
        image: '/images/cube_poulet.png',
        prepTime: 15,
        cookTime: 120,
        servings: 24,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Carcasses, pattes et têtes de poulet (Incontournables du marché)', quantity: '2kg' },
            { name: 'Gésiers et foie de volaille', quantity: '400g' },
            { name: 'Curcuma frais râpé (pour l\'éclat jaune)', quantity: '4 c.à.s' },
            { name: 'Poivre noir fraîchement moulu', quantity: '1 c.à.s' },
            { name: 'Gingembre frais', quantity: '5cm' },
            { name: 'Céleri et oignon vert', quantity: '1 bouquet' }
        ],
        steps: [
            { order: 1, description: 'Nettoyage : Laver soigneusement les pattes (retirer les griffes), les têtes et les carcasses.', duration: 15 },
            { order: 2, description: 'Blanchiment : Plonger les abats (gésiers, foies) 5 min dans l\'eau bouillante, puis les rincer à l\'eau froide.', duration: 10 },
            { order: 3, description: 'Cuisson initiale : Mettre toutes les parties du poulet dans une marmite, couvrir d\'eau froide et porter à ébullition. Écumer soigneusement.', duration: 20 },
            { order: 4, description: 'Infusion de santé : Ajouter le curcuma frais râpé (attention aux taches !), le gingembre, le poivre noir et le bouquet d\'aromates.', duration: 10 },
            { order: 5, description: 'Extraction du collagène : Mijoter à feu très doux pendant 2 bonnes heures. Les pattes doivent devenir translucides.', duration: 120 },
            { order: 6, description: 'Clarification : Filtrer le bouillon à travers une passoire fine ou un tamis.', duration: 10 },
            { order: 7, description: 'Concentration : Réduire le bouillon à feu moyen jusqu\'à obtenir un "jus" épais et collant qui nappe la cuillère.', duration: 60 },
            { order: 8, description: 'Conservation : Répartir dans des bacs à glaçons et congeler. Chaque cube est une bombe d\'immunité.', duration: 10 }
        ],
        utensils: ['Marmite', 'Bacs à glaçons'],
        practicalTips: [
            'Le curcuma apporte une couleur dorée identique aux cubes industriels.',
            'DÉSHYDRATATION : Mixer le concentré et le sécher au four à basse température (ou au soleil sous un voile protecteur) pour obtenir une poudre à saupoudrer directement.',
            'Les pattes de poulet sont riches en gélatine, ce qui donne une texture parfaite au cube.',
            'Le poivre noir active les propriétés anti-inflammatoires du curcuma.'
        ],
        intro: 'Une caresse dorée pour vos plats : la douceur du poulet exaltée par l\'éclat solaire du curcuma.',
        description: 'Un cube cicatrisant et immunitaire. La couleur jaune vive rappelle les meilleurs bouillons, mais avec la force naturelle du curcuma activé.'
    },
    {
        id: 'base-naturel-fume',
        title: 'CUBE Naturel : Goût Fumé',
        origin: 'Héritage Traditionnel',
        region: 'Afrique',
        image: '/images/cube_boeuf.png',
        prepTime: 10,
        cookTime: 90,
        servings: 24,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Peaux de bœuf fumées (Kanda/Pondu - récupérables au marché)', quantity: '500g' },
            { name: 'Carcasses de viande séchée/fumée', quantity: '1kg' },
            { name: 'Curcuma en poudre', quantity: '2 c.à.s' },
            { name: 'Poivre noir de Selim (Souzi)', quantity: '4 gousses' },
            { name: 'Oignons rouges brûlés', quantity: '2' }
        ],
        steps: [
            { order: 1, description: 'Préparation : Brosser les peaux de bœuf fumées sous l\'eau chaude pour enlever les impuretés de la fumaison de marché.', duration: 15 },
            { order: 2, description: 'Torréfaction des os : Faire dorer les carcasses séchées à sec dans la marmite pendant 10 min pour réveiller les arômes.', duration: 10 },
            { order: 3, description: 'Mouillage : Couvrir d\'eau froide (3-4 litres) et porter à frémissement.', duration: 5 },
            { order: 4, description: 'Signature fumée : Ajouter les oignons rouges brûlés, le poivre de Selim (écrasé) et le curcuma.', duration: 10 },
            { order: 5, description: 'Cuisson longue : Mijoter à feu très doux jusqu\'à ce que les peaux soient très tendres (environ 1h30).', duration: 90 },
            { order: 6, description: 'Filtrage intensif : Retirer les gros morceaux et filtrer le liquide.', duration: 10 },
            { order: 7, description: 'Réduction ambrée : Réduire jusqu\'à consistance de caramel sombre. C\'est l\'essence même du feu de bois.', duration: 40 },
            { order: 8, description: 'Finition : Verser dans de petits contenants. À utiliser comme cube pour les plats de "feuilles".', duration: 5 }
        ],
        utensils: ['Mixeur', 'Marmite'],
        practicalTips: [
            'Idéal pour les sauces feuilles (épinards, manioc).',
            'DÉSHYDRATATION : Étaler finement la pâte et sécher au four (ou au soleil dans une bassine couverte d\'un tissu) pour obtenir des "grains de fumée" à saupoudrer.',
            'Les bouchers ont souvent des chutes fumées moins chères en fin de journée.'
        ],
        intro: 'Le mystère du feu dans votre cuisine : un cube intense et boisé qui donne du caractère à chaque sauce.',
        description: 'Le goût ancestral du feu de bois. Le curcuma ajoute la profondeur visuelle attendue d\'un bouillon de qualité.'
    },
    {
        id: 'base-naturel-mer',
        title: 'Cube Naturel : Crevette & Poisson',
        origin: 'Héritage Traditionnel',
        region: 'Afrique',
        image: '/images/cube_poulet.png',
        prepTime: 20,
        cookTime: 60,
        servings: 24,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Têtes, arrêtes et carapaces (Récupérées chez le poissonnier)', quantity: '1.5kg' },
            { name: 'Curcuma et Poivre de la Jamaïque (Allspice)', quantity: '2 c.à.s' },
            { name: 'Écrevisses séchées et Piment sec', quantity: '1/2 tasse' },
            { name: 'Thym, Ail, Oignon vert', quantity: '1 bouquet garni' },
            { name: 'Clous de girofle (Touche Diaspora)', quantity: '3' }
        ],
        steps: [
            { order: 1, description: 'Torréfaction à sec : Dans un grand faitout, faire sauter les têtes et carapaces de crevettes jusqu\'à ce qu\'elles deviennent rouge vif et dégagent une odeur de grillé.', duration: 10 },
            { order: 2, description: 'Extraction Umami : Ajouter les écrevisses séchées et le piment sec. Remuer 2 min.', duration: 5 },
            { order: 3, description: 'Aromatisation Diaspora : Ajouter le curcuma, le poivre de la Jamaïque, les clous de girofle et le bouquet garni.', duration: 5 },
            { order: 4, description: 'Mouillage rapide : Couvrir d\'eau (juste assez pour immerger les têtes). Les bouillons de mer cuisent plus vite.', duration: 5 },
            { order: 5, description: 'Mijotage : Laisser bouillir doucement pendant 45 min.', duration: 45 },
            { order: 6, description: 'Pressage : Utiliser un pilon pour écraser les têtes dans le jus afin d\'en extraire tout le "corail" et la saveur.', duration: 10 },
            { order: 7, description: 'Filtrage double : Passer d\'abord à la passoire, puis au chinois fin.', duration: 10 },
            { order: 8, description: 'Réduction finale : Réduire de moitié jusqu\'à obtenir un nectar marin puissant et ambré.', duration: 30 }
        ],
        utensils: ['Pilon', 'Marmite', 'Passoire fine'],
        practicalTips: [
            'Les déchets de poisson sont les plus riches en goût : demandez-les à votre poissonnier.',
            'DÉSHYDRATATION : Ce bouillon se transforme en une poudre de mer exceptionnelle une fois séché au four ou au soleil (méthode du plateau + voile blanc) et mixé.',
            'Le curcuma donne cette couleur "fretin" authentique sans colorants.'
        ],
        intro: 'Le chant de l\'océan concentré : un nectar marin d\'une finesse rare, voyageant entre les côtes africaines et la diaspora.',
        description: 'L\'âme de l\'océan et de la diaspora. Un cube d\'exception qui unifie les cuisines de l\'Atlantique noir grâce à son mélange d\'épices (allspice, girofle).'
    },

    {
        id: 'base-naturel-tucupi-preto',
        title: 'Tucupi Preto Ouest-Africain (Mélasse de Manioc)',
        origin: 'Afrique de l\'Ouest / Diaspora Amazonienne',
        region: 'Afrique',
        image: '/images/tucupi-preto-africain.webp',
        prepTime: 20,
        cookTime: 240,
        servings: 30,
        difficulty: 'Facile',
        tags: ['vegetarien', 'vegan'],
        ingredients: [
            { name: "Jus de pressage de manioc frais (issu de la fabrication de gari ou d'attiéké)", quantity: "5 litres" },
            { name: "Gousses d'ail écrasées", quantity: "6" },
            { name: "Branches de basilic africain (Tchayo / Akilba) ou chicorée", quantity: "1 bouquet" },
            { name: "Piments végétariens doux ou piments habanero entiers (non percés)", quantity: "2" },
            { name: "Sel marin pur", quantity: "1 c.à.s" }
        ],
        utensils: [
            "Grande marmite ou faitout en inox",
            "Récipient transparent pour décantation (pour séparer l'amidon)",
            "Chinois ou étamine fine",
            "Bouteilles en verre hermétiques"
        ],
        steps: [
            {
                order: 1,
                description: "Décantation & Récupération de l'amidon : Verser le jus de pressage de manioc frais dans un grand récipient transparent. Laisser reposer 2 à 3 heures sans remuer. L'amidon blanc pur (tapioca) se dépose complètement au fond. Transvaser délicatement le liquide jaune surnageant (le jus clair) dans le faitout. Récupérer l'amidon du fond pour le faire sécher en fécule (zéro gâchis !).",
                duration: 180
            },
            {
                order: 2,
                description: "Première ébullition détoxifiante : Porter le liquide jaune à ébullition vive pendant 30 minutes sans couvrir. Les composés cyanogéniques volatils s'évaporent totalement sous l'action de la chaleur, rendant le jus 100% propre et sain à la consommation.",
                duration: 30
            },
            {
                order: 3,
                description: "Aromatisation : Ajouter l'ail écrasé, le bouquet de basilic africain, le sel et les piments doux entiers.",
                duration: 5
            },
            {
                order: 4,
                description: "Grande réduction lente (L'Or Noir) : Baisser le feu au minimum et laisser réduire à découvert pendant 3 à 4 heures, en remuant de temps en temps. Le volume va diminuer de plus de 85%.",
                duration: 210
            },
            {
                order: 5,
                description: "Caramélisation et concentration umami : Lorsque le liquide prend une couleur acajou foncé presque noire, qu'il nappe le dos d'une cuillère comme une mélasse ou une sauce soja épaisse, retirer du feu et filtrer.",
                duration: 15
            },
            {
                order: 6,
                description: "Mise en bouteille : Verser encore chaud dans de petites bouteilles en verre stériles. Ce nectar umami se conserve 6 à 12 mois à température ambiante.",
                duration: 10
            }
        ],
        suggestedAccompaniments: [
            "1 cuillère à café dans les sauces feuilles (Saka-Saka, Ndolé)",
            "Marinade pour viandes grillées et poissons braisés",
            "Fonds de sauces légumes et féculents (Placali, Fufu, Attiéké)"
        ],
        practicalTips: [
            "L'ÉCONOMIE CIRCULAIRE PARFAITE : Au lieu de rejeter l'eau de pressage du manioc qui pollue les abords des ateliers de gari et d'attiéké, cette recette transforme un résidu gratuit en condiment gastronomique de très haute valeur.",
            "UTILISATION : Très concentré ! 1 cuillère à café suffit pour parfumer et saler un plat familial de 6 personnes.",
            "Sécurité absolue : L'ébullition prolongée détruit intégralement l'acide cyanhydrique naturel du manioc. Le Tucupi Preto est consommé depuis des millénaires en toute sécurité."
        ],
        intro: "L'or noir du manioc : la transformation magique de l'eau de pressage du gari et de l'attiéké en un élixir umami sirupeux qui surpasse n'importe quel arôme liquide industriel.",
        description: "Né de la rencontre entre le savoir-faire amazonien et la culture ouest-africaine du manioc, le Tucupi Preto valorise le jus de décantation traditionnellement jeté lors de la fabrication du gari ou de l'attiéké. En réduisant pendant des heures, les sucres complexes et les acides aminés caramélisent pour créer une bombe d'umami 100% végétale."
    },
    {
        id: 'base-naturel-soumbala-or',
        title: 'Poudre d\'Or Ancestrale : Soumbala & Kuli-Kuli',
        origin: 'Afrique de l\'Ouest (Mali, Burkina Faso, Guinée)',
        region: 'Afrique',
        image: '/images/poudre-or-ancestrale.webp',
        prepTime: 15,
        cookTime: 15,
        servings: 50,
        difficulty: 'Facile',
        tags: ['vegetarien', 'vegan'],
        ingredients: [
            { name: "Soumbala (néré fermenté séché)", quantity: "150g" },
            { name: "Kuli-Kuli (tourteau d'arachide torréfié dégraissé)", quantity: "150g" },
            { name: "Curcuma pur en poudre (éclat doré & bienfaits)", quantity: "3 c.à.s" },
            { name: "Ail en poudre & oignon séché moulu", quantity: "3 c.à.s de chaque" },
            { name: "Graines de coriandre torréfiées", quantity: "1 c.à.s" },
            { name: "Poivre de Penja ou poivre noir moulu (activateur de curcumine)", quantity: "1 c.à.s" },
            { name: "Sel marin pur non raffiné", quantity: "2 c.à.s" }
        ],
        utensils: [
            "Poêle en fonte ou poêle sèche",
            "Mixeur à épices ou moulin à café",
            "Bocal hermétique en verre"
        ],
        steps: [
            {
                order: 1,
                description: "Torréfaction des aromates : Dans une poêle sèche à feu doux, faire torréfier les graines de soumbala sec et les graines de coriandre pendant 3 minutes jusqu'à ce que les arômes grillés s'exhalent sans noircir.",
                duration: 5
            },
            {
                order: 2,
                description: "Concassage du Kuli-kuli : Émietter les galettes ou bâtonnets de Kuli-kuli dans un mortier ou un robot.",
                duration: 5
            },
            {
                order: 3,
                description: "Broyage fin : Réunir dans le mixeur le soumbala torréfié, le Kuli-kuli, l'ail, l'oignon, le curcuma, le poivre noir et le sel marin.",
                duration: 5
            },
            {
                order: 4,
                description: "Mixage d'or : Mixer par impulsions jusqu'à obtenir une poudre fine dorée et homogène.",
                duration: 5
            },
            {
                order: 5,
                description: "Conservation : Conserver dans un bocal hermétique à l'abri de l'humidité. Se conserve 6 mois à température ambiante.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Saupoudrage direct en fin de cuisson dans tous les plats",
            "Assaisonnement pour riz, haricots, soupes et ragoûts",
            "Substitut 1 pour 1 à n'importe quel cube chimique émietté"
        ],
        practicalTips: [
            "LE DUO SANTÉ CURCUMA + POIVRE NOIR : La pipérine du poivre noir décuple l'assimilation de la curcumine de 2000%, transformant votre condiment quotidien en bouclier anti-inflammatoire.",
            "UMAMI NATUREL PUISSANT : Le soumbala apporte la note viandée et fromagée que les industriels imitent avec du glutamate de synthèse."
        ],
        intro: "Le cube d'or réinventé à partir de nos racines : néré fermenté, arachides pressées et curcuma pour remplacer définitivement les cubes industriels sur votre table.",
        description: "Cette poudre d'or combine trois trésors sahéliens : le soumbala (royaume de l'umami végétal), le kuli-kuli (pour la rondeur toastée) et le curcuma activé par le poivre noir. Elle s'utilise exactement comme un bouillon cube classique, sans aucun produit de synthèse ni conservateur."
    },
    {
        id: 'base-naturel-marin-akpi',
        title: 'Condiment Marin & Émulsion d\'Akpi',
        origin: "Golfe de Guinée",
        region: 'Afrique',
        image: '/images/condiment-marin-akpi.webp',
        prepTime: 20,
        cookTime: 25,
        servings: 30,
        difficulty: 'Facile',
        tags: ['poisson-fruits-de-mer'],
        ingredients: [
            { name: "Écrevisses ou crevettes séchées entières", quantity: "200g" },
            { name: "Graines d'Akpi (Djansang / Njangsa)", quantity: "100g" },
            { name: "Petit poisson séché ou fumé (fretin / keta schoolboys)", quantity: "100g" },
            { name: "Gousses d'ail et rondelle (arbre à ail) râpée", quantity: "4 gousses + 1 rondelle" },
            { name: "Grains de poivre de Selim (Kini / Hwentia)", quantity: "3 grains (sans graines intérieures)" },
            { name: "Fleur de sel marin", quantity: "1.5 c.à.s" }
        ],
        utensils: [
            "Poêle pour torréfaction",
            "Mixeur puissant",
            "Tamis fin"
        ],
        steps: [
            {
                order: 1,
                description: "Torréfaction de l'Akpi : Faire dorer les graines d'akpi à sec dans une poêle chaude pendant 4 minutes en remuant constamment. Elles doivent devenir friables et dégager un arôme de noisette grillée.",
                duration: 5
            },
            {
                order: 2,
                description: "Séchage & Croustillant des crustacés : Passer les crevettes et poissons séchés 5 minutes dans la poêle chaude pour chasser toute humidité résiduelle.",
                duration: 5
            },
            {
                order: 3,
                description: "Concassage des épices boisées : Ouvrir les grains de poivre de Selim, retirer les graines amères intérieures et ne garder que la cosse aromatique. Râper la rondelle.",
                duration: 5
            },
            {
                order: 4,
                description: "Broyage fin : Mixer ensemble l'akpi torréfié, les crevettes, le poisson, l'ail séché, le poivre de Selim et la fleur de sel jusqu'à consistance sablonneuse très fine.",
                duration: 10
            },
            {
                order: 5,
                description: "Tamisage : Passer la poudre au tamis fin pour éliminer les éclats d'arêtes trop dures.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Idéal pour les sauces gombo, kédjénou, thiéboudienne et soupes de poissons",
            "Riz gras au poisson et sauces graine"
        ],
        practicalTips: [
            "L'EFFET LIANT MAGIQUE DE L'AKPI : L'akpi ne donne pas seulement du goût, ses huiles nobles émulsionnent et épaississent naturellement les sauces, donnant ce velouté irrésistible que l'on croyait réservé aux graisses saturées industrielles.",
            "LA SYNERGIE UMAMI : Les ribonucléotides des crustacés multiplient l'umami des légumes par 8."
        ],
        intro: "La quintessence de l'Atlantique noir : crevettes sauvages séchées et graines d'Akpi torréfiées pour des sauces au fumet marin incomparable.",
        description: "En Afrique centrale et de l'Ouest, l'Akpi (Djansang) est la graine reine des sauces onctueuses. Mariée aux crevettes de rivière et poissons fumés, elle crée un condiment marin complet qui relègue les cubes arôme crevette au rang d'antiquités chimiques."
    },

        {
        id: 'cachupa-rico',
        title: "Cachupa Rico",
        origin: "Cap-Vert",
        region: "Afrique",
        image: "/images/cachupa.webp",
        prepTime: 30,
        cookTime: 120,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Maïs blanc ou jaune concassé (Samp / Milho de cachupa)", quantity: "400g" },
            { name: "Haricots secs assortis (haricots rouges et haricots pedra)", quantity: "200g" },
            { name: "Viande de porc (travers ou poitrine) et bœuf coupés en morceaux", quantity: "500g" },
            { name: "Saucisse Linguiça ou Chouriço fumé en rondelles", quantity: "200g" },
            { name: "Manioc et patate douce coupés en cubes", quantity: "300g" },
            { name: "Chou vert tronçonné", quantity: "1/4" },
            { name: "Oignons émincés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Huile d'olive", quantity: "3 c.à.s" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte à fond épais"
        ],
        steps: [
            { order: 1, description: "Trempage : Faire tremper le maïs concassé et les haricots dans l'eau froide pendant 8 heures.", duration: 480 },
            { order: 2, description: "Lancement du maïs et haricots : Égoutter, placer dans la grande marmite avec 2 litres d'eau fraîche et les feuilles de laurier. Cuire à feu moyen pendant 45 minutes.", duration: 45 },
            { order: 3, description: "Ajout des viandes et saucisses : Faire revenir les viandes, la saucisse linguiça, les oignons et l'ail dans une poêle avec l'huile d'olive pendant 8 minutes. Verser dans la marmite de maïs. Laisser mijoter 45 minutes.", duration: 45 },
            { order: 4, description: "Légumes et liaison : Ajouter le manioc, la patate douce et le chou. Poursuivre la cuisson 25 minutes jusqu'à ce que les féculents soient fondants et que le bouillon forme une soupe consistante et réconfortante.", duration: 25 }
        ],
        suggestedAccompaniments: [
            "Pain traditionnel",
            "Œuf au plat posé sur la Cachupa réchauffée le lendemain (Cachupa Refogada)"
        ],
        practicalTips: [
            "La Cachupa est encore meilleure le lendemain : faites-la revenir à la poêle avec un peu d'oignon et servez avec un œuf au plat pour le célèbre petit-déjeuner capverdien."
        ],
        intro: "Maïs, haricots, racines et mémoire — la Cachupa est le récit complet du Cap-Vert dans une marmite.",
        description: "La Cachupa est l'âme du Cap-Vert — ces dix îles volcaniques surgies de l'Atlantique au croisement des routes maritimes africaines, européennes et américaines. Née de la nécessité sur un archipel aride aux ressources limitées, elle est aussi le reflet fidèle d'une société métissée depuis sa fondation au XVe siècle. Les Portugais arrivèrent sur des îles inhabitées et en firent une plaque tournante du commerce triangulaire, déportant des Africains de Sénégambie, de Guinée-Bissau et de la Côte d'Ivoire. Ces esclaves apportèrent le savoir-faire du maïs pilé, des haricots mijotés et des légumes-racines — une base commune à toute la cuisine d'Afrique de l'Ouest. Les Portugais ajoutèrent les saucisses (chouriço, linguiça), les lardons et les morceaux de porc — leur propre vocabulaire culinaire. La Cachupa Rico (riche) se distingue de la Cachupa Pobre (pauvre, sans viande) par l'abondance de ses protéines animales, marqueur de prospérité dans une société historiquement précaire. Mijotée lentement dans de grandes marmites, parfumée au laurier et aux épices, la Cachupa se mange en famille sur plusieurs jours — réchauffée, elle n'en est que meilleure. Les Capverdiens de la diaspora, dispersés entre Lisbonne, Rotterdam, Boston et Dakar, la cuisinent comme un acte de retour aux sources. Elle est à la fois archive et ancre.",
        relatedRecipes: ['feijoada', 'hoppin-john']
    },
        {
        id: 'coucou-flying-fish',
        title: "Cou-cou & Flying Fish",
        origin: "Barbade",
        region: "Caraïbes et Antilles",
        image: "/images/cou cou  flying fish.webp",
        prepTime: 25,
        cookTime: 35,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
            { name: "Filets de poisson volant frais (ou dorade/aiglefin)", quantity: "600g" },
            { name: "Semoule de maïs fine (Cornmeal)", quantity: "250g" },
            { name: "Gombos frais coupés en fines rondelles", quantity: "150g" },
            { name: "Beurre salé", quantity: "50g" },
            { name: "Tomates concassées", quantity: "3" },
            { name: "Oignon haché", quantity: "1" },
            { name: "Poivron doux haché", quantity: "1" },
            { name: "Assaisonnement bajan (cives, ail, thym, piment, girofle)", quantity: "2 c.à.s" },
            { name: "Eau pour le cou-cou", quantity: "700ml" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Bâton à Cou-Cou (spatule en bois longue)",
            "Casserole pour le poisson",
            "Marmite pour la polenta"
        ],
        steps: [
            { order: 1, description: "Marinade du poisson : Rouler les filets de poisson volant avec l'assaisonnement bajan et laisser reposer 15 minutes.", duration: 15 },
            { order: 2, description: "Le court-bouillon créole : Dans une casserole, faire revenir l'oignon, le poivron et les tomates dans un peu de beurre. Ajouter 200 ml d'eau, déposer les rouleaux de poisson délicatement et pocher à feu doux pendant 12 minutes.", duration: 15 },
            { order: 3, description: "Cuisson des gombos pour le Cou-Cou : Dans une autre marmite, faire bouillir 500 ml d'eau avec les rondelles de gombo et une pincée de sel pendant 8 minutes jusqu'à texture sirupeuse. Retirer une tasse de liquide de gombo.", duration: 8 },
            { order: 4, description: "Le battage du Cou-Cou : Verser la semoule de maïs en pluie dans la marmite de gombos bouillante en tournant vigoureusement avec le bâton de bois pour éviter les grumeaux. Cuire à feu doux en tournant continuellement pendant 12 minutes en ajoutant du liquide de gombo réservé et le beurre pour obtenir une pâte jaune soyeuse et ferme.", duration: 12 },
            { order: 5, description: "Dressage : Former un dôme de Cou-Cou au centre de l'assiette avec un creux au sommet, y déposer les rouleaux de poisson volant et napper généreusement de sauce tomate créole.", duration: 3 }
        ],
        suggestedAccompaniments: [
            "Se déguste comme plat national complet"
        ],
        practicalTips: [
            "Tournez le Cou-Cou sans interruption à l'aide d'une solide spatule en bois : la semoule doit devenir lisse et se détacher parfaitement des parois de la casserole."
        ],
        intro: "Le Cou-Cou est l'âme de la Barbade — cornmeal et gombo tissés ensemble comme les mains qui l'ont créé.",
        description: "Le Cou-Cou est bien plus qu'un plat national : c'est la mémoire vivante des Africains déportés à la Barbade, l'île qui accueillit le premier port négrier des Antilles britanniques. Ses ancêtres sont les fufu d'Afrique de l'Ouest — ces pâtes de céréales pilées que les Ashanti, les Fon et les Yoruba préparaient au mortier depuis des millénaires. Sur les plantations de canne à sucre de la Barbade, les esclaves réinventèrent leur geste ancestral avec ce qu'ils trouvaient : la farine de maïs (cornmeal) apportée par les colons, et le gombo (okra), plante africaine qui traversa l'Atlantique dans les mains mêmes des captifs. L'okra, en fondant dans la polenta, lui donne ce liant soyeux si caractéristique — une technique purement africaine appliquée à des ingrédients du Nouveau Monde. Le poisson volant (flying fish), lui, était péché dans les eaux turquoise de la mer des Caraïbes par les hommes contraints de nourrir les plantations. Abondant et peu coûteux, il devint la protéine du peuple. Ensemble, le Cou-Cou et le flying fish forgèrent l'identité barbadienne, inscrite aujourd'hui dans la Constitution du pays comme plat national. Chaque bouchée est un acte de résistance douce : la transformation de la contrainte en beauté, de la ration en festin.",
        relatedRecipes: ['sauce-gombo', 'gumbo', 'callaloo']
    },
        {
        id: 'hoppin-john',
        title: "Hoppin' John",
        origin: "Sud des États-Unis (Gullah Geechee)",
        region: "Amérique du Nord",
        image: "/images/hoppin john.webp",
        prepTime: 15,
        cookTime: 50,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
            { name: "Haricots à œil noir (Black-eyed peas / Niébé) secs trempés", quantity: "350g" },
            { name: "Riz blanc long grain étuvé", quantity: "2 tasses (400g)" },
            { name: "Jarret de porc fumé (Ham hock) ou lardons fumés épais", quantity: "300g" },
            { name: "Gros oignon jaune haché", quantity: "1" },
            { name: "Branches de céleri émincées", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Piment de Cayenne ou piment rouge frais", quantity: "1/2 c.à.c" },
            { name: "Feuilles de laurier", quantity: "2" },
            { name: "Thym séché", quantity: "1 c.à.c" },
            { name: "Bouillon de volaille ou eau", quantity: "1L" },
            { name: "Sel et poivre noir", quantity: "Au goût" }
        ],
        utensils: [
            "Grande marmite en fonte"
        ],
        steps: [
            { order: 1, description: "Cuisson du jarret fumé et des haricots : Dans la marmite, faire suer l'oignon, le céleri et l'ail avec le jarret fumé pendant 5 minutes. Ajouter les haricots égouttés, le laurier, le thym, le piment de Cayenne et couvrir avec 1 litre de bouillon. Cuire à feu moyen-doux pendant 35 minutes jusqu'à ce que les haricots soient tendres mais encore entiers.", duration: 40 },
            { order: 2, description: "Effilochage de la viande : Retirer le jarret de porc, retirer les os et effilocher la viande fumée en petits morceaux. La remettre dans la marmite.", duration: 5 },
            { order: 3, description: "Cuisson conjointe du riz : Ajouter le riz cru lavé dans la marmite (le niveau de bouillon doit dépasser le riz de 1 cm ; en retirer ou ajouter un peu si nécessaire). Couvrir hermétiquement et laisser cuire à feu très doux pendant 20 minutes sans remuer.", duration: 20 },
            { order: 4, description: "Service : Éteindre le feu, laisser reposer 5 minutes et aérer à la fourchette : le riz a absorbé le parfum du porc fumé et des haricots.", duration: 5 }
        ],
        suggestedAccompaniments: [
            "Chou cavalier braisé (Collard greens)",
            "Pain de maïs chaud"
        ],
        practicalTips: [
            "Plat porte-bonheur emblématique du Nouvel An chez les Afro-Américains (Gullah Geechee) : les haricots symbolisent les pièces de monnaie et le chou les billets de banque."
        ],
        intro: "Dans chaque grain de black-eyed pea se cache un grain de Sénégal — le Hoppin' John est la mémoire douce du peuple Gullah.",
        description: "Le Hoppin' John est l'un des ponts les plus directs qui enjambent l'Atlantique entre l'Afrique de l'Ouest et les États-Unis. Ce plat de riz aux black-eyed peas (niébé, ou cowpeas) de Caroline du Sud est l'héritier direct du thiébou niébé sénégalais et du waakye ghanéen — ces plats de riz aux haricots que les peuples Wolof, Mandé et Akan cuisinaient quotidiennement en Afrique occidentale. Lorsque les négriers sillonnaient la côte de Sénégambie, ils embarquaient souvent des sacs de riz et de niébé comme vivres de bord — préservant involontairement les graines d'une future cuisine de résistance. Les esclaves débarqués dans les Sea Islands de Caroline du Sud — majoritairement d'origine sénégalaise et gambienne — portaient en eux ce savoir culinaire. Isolés des grands centres urbains, les peuples Gullah préservèrent leur langue, leur culture et leurs recettes avec une pureté exceptionnelle. Le Hoppin' John devint leur plat de cohésion : mangé le 1er janvier pour porter chance, préparé avec du riz long-grain et des niébé mijotés avec des herbes et des épices. Aujourd'hui, les communautés Gullah de Caroline du Sud revendiquent fièrement cette filiation africaine, refusant que l'histoire de leur cuisine soit effacée. Le Hoppin' John est leur lettre d'amour à leurs ancêtres.",
        relatedRecipes: ['feijoada', 'cachupa-rico']
    },
        {
        id: 'callaloo',
        title: "Callaloo",
        origin: "Trinité-et-Tobago",
        region: "Caraïbes et Antilles",
        image: "/images/callaloo soup.avif",
        prepTime: 20,
        cookTime: 35,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Feuilles de dachine / amarante / taro (ou épinards frais)", quantity: "500g" },
            { name: "Gombos frais coupés en rondelles", quantity: "150g" },
            { name: "Lait de coco frais", quantity: "400ml" },
            { name: "Chair de crabe fraîche ou crabe bleu entier nettoyé", quantity: "200g" },
            { name: "Morceau de viande salée ou queue de porc dessalée (optionnel)", quantity: "100g" },
            { name: "Oignon émincé", quantity: "1" },
            { name: "Gousses d'ail pilées", quantity: "4" },
            { name: "Piment Scotch Bonnet entier (intact)", quantity: "1" },
            { name: "Ciboulette fraîche ou cives hachées", quantity: "1 bouquet" },
            { name: "Thym frais", quantity: "3 branches" },
            { name: "Sel et poivre", quantity: "Au goût" }
        ],
        utensils: [
            "Grande casserole",
            "Swizzle stick traditionnel (ou mixeur plongeant)"
        ],
        steps: [
            { order: 1, description: "Assemblage des ingrédients : Dans la casserole, déposer les feuilles de dachine grossièrement hachées, les rondelles de gombo, l'oignon, l'ail, les cives, le thym, la viande salée et la chair de crabe. Verser le lait de coco.", duration: 5 },
            { order: 2, description: "Mijotage au lait de coco : Poser le piment entier délicatement par-dessus sans le percer. Porter à ébullition, puis couvrir et laisser mijoter à feu doux pendant 25 minutes : les feuilles et les gombos doivent devenir complètement fondants.", duration: 25 },
            { order: 3, description: "L'émulsion traditionnelle (Swizzling) : Retirer le piment entier avec précaution. À l'aide d'un batteur en bois swizzle stick (ou quelques brèves pulsations de mixeur plongeant), émulsionner la préparation jusqu'à obtenir un velouté vert épais, lisse et mousseux.", duration: 4 },
            { order: 4, description: "Service : Servir bien chaud comme soupe ou comme accompagnement d'un riz créole.", duration: 1 }
        ],
        suggestedAccompaniments: [
            "Riz blanc",
            "Riz aux petits pois (Rice and peas)",
            "Macaroni pie trinidadienne"
        ],
        practicalTips: [
            "Ne percez jamais le piment Scotch Bonnet pendant la cuisson : il doit seulement parfumer délicatement le lait de coco sans brûler le velouté."
        ],
        intro: "Verte comme la forêt tropicale, crémeuse comme la promesse d'un lendemain — la soupe Callaloo nourrit l'âme de Trinidad.",
        description: "Le Callaloo de Trinidad est né dans les jardins de case — ces minuscules parcelles que les maîtres esclavagistes accordaient parfois aux esclaves pour cultiver leur propre nourriture, aux marges des grandes plantations. C'est là que les femmes africaines, principalement d'origine Igbo, Yoruba et Fon, plantèrent les taro (dasheen) dont les larges feuilles vertes constituent la base du plat. La plante de taro, originaire d'Afrique subsaharienne et d'Asie du Sud-Est, était déjà connue des captifs : elle ressemblait aux légumes-feuilles de leur Afrique natale, les brédes et feuilles de manioc. Le gombo (okra), autre voyageur africain, apporta son pouvoir liant. Le lait de coco, héritage des échanges entre Afrique et Asie, enveloppa tout d'une douceur crémeuse. Les crabes de mangrove, pêchés dans les estuaires de Port d'Espagne, devinrent la protéine festive du plat. Au fil des générations, le Callaloo s'enrichit des apports indo-trinidadiens — curcuma, feuilles de cari — qui rejoignirent l'île après l'abolition de l'esclavage avec l'engagisme. Ce syncrétisme culinaire profond fait du Callaloo le symbole de Trinidad elle-même : une nation née de la douleur et de la rencontre, où chaque culture a laissé une saveur dans le chaudron commun.",
        relatedRecipes: ['sauce-gombo', 'gumbo', 'coucou-flying-fish']
    },
    {
        id: 'amiwo-poulet',
        title: 'Amiwo / Djinkouné',
        origin: 'Bénin / Togo',
        region: 'Afrique',
        image: '/images/amiwo djinkoume.webp', // Placeholder for now
        prepTime: 30,
        cookTime: 45,
        servings: 4,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Farine de maïs', quantity: '500g' },
            { name: 'Poulet morceaux', quantity: '1kg' },
            { name: 'Tomate concentrée', quantity: '2 c.à.s' },
            { name: 'Tomates fraîches', quantity: '4' },
            { name: 'Oignons', quantity: '3' },
            { name: 'Ail', quantity: '4 gousses' },
            { name: 'Crevettes séchées (pilées)', quantity: '2 c.à.s' },
            { name: 'Piment', quantity: 'au goût' },
            { name: 'Cube Naturel : Poulet', quantity: '1' },
            { name: 'Huile', quantity: '1/2 tasse' }
        ],
        utensils: ['Marmite', 'Spatule en bois (pour tourner la pâte)'],
        steps: [
            { order: 1, description: 'Assaisonner et frire le poulet. Réserver.', duration: 20 },
            { order: 2, description: 'Dans la même huile, faire revenir oignons, tomates, ail et crevettes séchées.', duration: 10 },
            { order: 3, description: 'Ajouter de l\'eau, la tomate concentrée et le cube. Laisser bouillir pour obtenir un bouillon corsé.', duration: 15 },
            { order: 4, description: 'Prélever une partie de ce jus (pour la sauce d\'accompagnement) et laisser le reste dans la marmite.', duration: 2 },
            { order: 5, description: 'Verser la farine de maïs en pluie dans le bouillon bouillant tout en remuant vigoureusement pour éviter les grumeaux.', duration: 15 },
            { order: 6, description: 'Cuire à feu doux en tournant jusqu\'à ce que la pâte (Amiwo) soit ferme et se détache des parois.', duration: 10 }
        ],
        suggestedAccompaniments: ['Jus de cuisson (Moyo)', 'Piment noir (Shito)'],
        practicalTips: [
            'Le secret est de bien assaisonner l\'eau de cuisson : l\'Amiwo doit avoir du goût même sans sauce.',
            'Les crevettes séchées donnent le goût "terre-mer" caractéristique.',
            'À la différence du pâte blanche, l\'Amiwo ne doit pas être fermenté (ou très peu).'
        ],
        intro: "Une pâte de maïs rouge et aérienne, cuite amoureusement dans le bouillon concentré d'un poulet fermier rissolé.",
        description: "Appelé Amiwo au sud du Bénin ou Djinkouné au Togo, ce chef-d'œuvre de la cuisine Fon et Mina est le roi incontesté des banquets, des mariages et des repas de prestige. Contrairement aux pâtes blanches de maïs ordinaires cuites à l'eau simple, l'Amiwo est cuit directement dans une sauce tomate intensément parfumée, enrichie du jus de cuisson d'un poulet fermier doré, de crevettes séchées pilées, d'oignons doux et de piments parfumés. La semoule de maïs blanc y est battue énergiquement au feu de bois jusqu'à ce qu'elle devienne d'un rouge corail uniforme, souple et brillante. Servi avec le poulet braisé croustillant et un condiment d'oignons frais (Moyo), c'est l'incarnation de l'hospitalité bienveillante du Golfe de Guinée.",
        relatedRecipes: ['fufu-light-soup', 'funge']
    },
    {
        id: 'ablo',
        title: 'Ablo',
        origin: 'Togo / Bénin',
        region: 'Afrique',
        image: '/images/ablo.webp', // Placeholder
        prepTime: 40,
        cookTime: 20,
        servings: 6,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Farine de riz', quantity: '300g' },
            { name: 'Fécule de maïs (Maïzena)', quantity: '100g' },
            { name: 'Levure boulangère', quantity: '1 sachet' },
            { name: 'Sucre', quantity: '100g' },
            { name: 'Sel', quantity: '1 pincée' },
            { name: 'Eau tiède', quantity: '500ml' }
        ],
        utensils: ['Couscoussier (Vapeur)', 'Petits moules ou Feuilles'],
        steps: [
            { order: 1, description: 'Bouillie : Mélanger la fécule de maïs avec un peu d\'eau et cuire pour obtenir une bouillie légère. Laisser tiédir.', duration: 15 },
            { order: 2, description: 'Mélange : Dans un cul de poule, mélanger la farine de riz, la levure, le sucre et la bouillie tiède.', duration: 10 },
            { order: 3, description: 'Fermentation : Couvrir et laisser reposer 3h à 5h (la pâte doit buller et doubler).', duration: 180 },
            { order: 4, description: 'Cuisson : Verser dans des petits moules huilés et cuire à la vapeur 15-20 min.', duration: 20 },
            { order: 5, description: 'Servir avec une sauce tomate pimentée (Moyo) et du poisson frit.', duration: 0 }
        ],
        suggestedAccompaniments: ['Sauce Moyo', 'Sardines frites', 'Piment vert écrasé'],
        practicalTips: [
            'La fermentation est la clé : sans elle, l\'Ablo sera lourd et colles.',
            'L\'étape de la "bouillie" initiale aide à donner du moelleux.',
            'Traditionnellement cuit dans des feuilles de bananier, ce qui parfume le riz.'
        ],
        intro: 'Le pain vapeur de l\'Afrique de l\'Ouest : de petits gâteaux de riz blancs, moelleux, légèrement sucrés et piquants.',
        description: 'L\'Ablo est une friandise salée-sucrée incontournable au Togo et au Bénin. Ce sont de petits gâteaux de riz fermentés cuits à la vapeur, offrant une texture spongieuse et aérée unique. Ils se dégustent traditionnellement avec une sauce tomate très relevée pour créer un contraste de saveurs.'
    }
,
    {
        id: 'matapa',
        title: 'Matapa',
        origin: 'Mozambique',
        region: 'Afrique',
        image: '/images/matapa.webp',
        prepTime: 30,
        cookTime: 60,
        servings: 6,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Feuilles de manioc pilées', quantity: '500g' },
            { name: 'Lait de coco', quantity: '400ml' },
            { name: 'Cacahuètes non salées (pilées)', quantity: '200g' },
            { name: 'Ail', quantity: '4 gousses' },
            { name: 'Crevettes ou chair de crabe (optionnel)', quantity: '250g' },
            { name: 'Sel', quantity: 'Au goût' }
        ],
        utensils: ['Marmite', 'Mortier et Pilon (ou Mixeur)'],
        steps: [
            { order: 1, description: 'Faites bouillir les feuilles de manioc pilées dans un peu d\'eau avec de l\'ail haché pendant environ 30 minutes jusqu\'à ce qu\'elles soient tendres.', duration: 30 },
            { order: 2, description: 'Ajoutez le lait de coco et laissez mijoter à feu doux pendant 15 minutes.', duration: 15 },
            { order: 3, description: 'Incorporez les cacahuètes pilées en remuant doucement pour lier la sauce.', duration: 5 },
            { order: 4, description: 'Ajoutez les crevettes ou le crabe, salez, et laissez cuire encore 10 minutes.', duration: 10 },
            { order: 5, description: 'Servez chaud, traditionnellement accompagné de Xima (pâte de maïs) ou de riz blanc.' }
        ],
        intro: 'Un trésor culinaire du Mozambique, alliant la douceur de la noix de coco et de l\'arachide aux feuilles de manioc.',
        description: 'Le Matapa est le plat signature du Mozambique. Cette préparation riche et onctueuse célèbre l\'abondance des cocotiers de l\'océan Indien et l\'héritage des saveurs locales. Sans viande rouge, il est à la fois sain, nourrissant et incroyablement savoureux.'
    },
    {
        id: 'frango-zambeziana',
        title: 'Frango à Zambeziana',
        origin: 'Mozambique',
        region: 'Afrique',
        image: '/images/frango a zambeziana.webp',
        prepTime: 20,
        cookTime: 45,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Poulet entier (coupé en crapaudine ou morceaux)', quantity: '1' },
            { name: 'Lait de coco', quantity: '200ml' },
            { name: 'Piment Piri-Piri', quantity: 'Au goût' },
            { name: 'Ail', quantity: '5 gousses' },
            { name: 'Jus de citron', quantity: '2 citrons' },
            { name: 'Sel et poivre', quantity: 'Au goût' }
        ],
        utensils: ['Barbecue (ou Four)', 'Pinceau de cuisine', 'Bol de mixage'],
        steps: [
            { order: 1, description: 'Préparez la marinade en mixant l\'ail, le jus de citron, le piment piri-piri, le sel et le poivre.' },
            { order: 2, description: 'Enduisez le poulet de cette marinade et laissez reposer au moins 2 heures (idéalement toute la nuit).', duration: 120 },
            { order: 3, description: 'Préparez un barbecue ou chauffez votre four à 200°C. Commencez la cuisson du poulet.', duration: 15 },
            { order: 4, description: 'Pendant la cuisson, badigeonnez généreusement et régulièrement le poulet avec le lait de coco à l\'aide d\'un pinceau.', duration: 30 },
            { order: 5, description: 'Le poulet est prêt lorsqu\'il est bien doré et que le lait de coco a formé une délicieuse croûte caramélisée.' }
        ],
        intro: 'Le fameux poulet grillé mozambicain, dont le secret réside dans un badigeonnage régulier au lait de coco.',
        description: 'Venu de la province de Zambézie, ce plat est une masterclass de cuisson au barbecue. Contrairement aux autres poulets piri-piri, le Frango à Zambeziana tire sa douceur et sa croûte spectaculaire du lait de coco qui caramélise doucement sur les braises. Une harmonie parfaite entre piquant et douceur.'
    },

        {
        id: "pilau-swahili",
        title: "Pilau Swahili",
        origin: "Tanzanie / Kenya (Zanzibar)",
        region: "Afrique",
        image: "/images/pilau swahili.jpg",
        prepTime: 25,
        cookTime: 45,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Riz Basmati ou grain long",
                            "quantity": "500g"
                  },
                  {
                            "name": "Viande de bœuf ou de chèvre en cubes",
                            "quantity": "700g"
                  },
                  {
                            "name": "Oignons rouges émincés",
                            "quantity": "3 gros"
                  },
                  {
                            "name": "Pommes de terre coupées en deux",
                            "quantity": "4 moyennes"
                  },
                  {
                            "name": "Ail râpé",
                            "quantity": "5 gousses"
                  },
                  {
                            "name": "Gingembre frais râpé",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Mélange Pilau Masala moulu (cumin, cannelle, cardamome, girofle, poivre)",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Clous de girofle entiers",
                            "quantity": "6 pièces"
                  },
                  {
                            "name": "Bâton de cannelle",
                            "quantity": "1 pièce"
                  },
                  {
                            "name": "Graines de cardamome verte entrouvertes",
                            "quantity": "6 pièces"
                  },
                  {
                            "name": "Graines de cumin entier",
                            "quantity": "1 c.à.c"
                  },
                  {
                            "name": "Huile végétale ou Ghee (beurre clarifié)",
                            "quantity": "4 c.à.s"
                  },
                  {
                            "name": "Bouillon chaud de cuisson de la viande",
                            "quantity": "900ml"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Grande cocotte ou marmite à fond épais",
                  "Passoire fine",
                  "Cuillère en bois",
                  "Fourchette pour égrener",
                  "Feuille d'aluminium"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Précuire la viande : Déposer la viande dans une marmite avec la moitié de l'ail et du gingembre, 1 cuillère à café de sel et 1 litre d'eau. Laisser frémir à couvert 30 minutes jusqu'à tendreté. Filtrer et réserver précieusement le bouillon chaud.",
                            "duration": 30
                  },
                  {
                            "order": 2,
                            "description": "Laver le riz : Rincer le riz basmati à l'eau froide plusieurs fois jusqu'à ce que l'eau soit parfaitement claire. Laisser égoutter dans une passoire.",
                            "duration": 10
                  },
                  {
                            "order": 3,
                            "description": "Caramélisation des oignons (étape clé) : Dans une grande cocotte, chauffer l'huile ou le ghee à feu moyen. Faire revenir patiemment les oignons émincés pendant 12 à 15 minutes jusqu'à obtenir une couleur brun foncé intense sans les brûler (c'est le secret de la couleur ambrée du Pilau).",
                            "duration": 15
                  },
                  {
                            "order": 4,
                            "description": "Torréfaction des épices : Ajouter les épices entières (clous de girofle, cannelle, cardamome, cumin) et le reste d'ail et gingembre. Remuer 2 minutes pour libérer les arômes.",
                            "duration": 2
                  },
                  {
                            "order": 5,
                            "description": "Saisir viande et pommes de terre : Ajouter la viande précuite, les moitiés de pommes de terre et la poudre de Pilau Masala. Faire revenir 5 minutes en remuant pour imprégner les sucs.",
                            "duration": 5
                  },
                  {
                            "order": 6,
                            "description": "Nacrer le riz : Verser le riz égoutté dans la cocotte. Mélanger délicatement pendant 2 minutes pour enrober chaque grain de matière grasse parfumée.",
                            "duration": 2
                  },
                  {
                            "order": 7,
                            "description": "Mouillage : Verser les 900ml de bouillon de viande chaud réservé. Saler au goût. Porter à vive ébullition jusqu'à ce que le liquide arrive au niveau du riz et que des cratères de vapeur se forment.",
                            "duration": 8
                  },
                  {
                            "order": 8,
                            "description": "Cuisson étouffée : Placer une feuille d'aluminium sous le couvercle pour fermer hermétiquement. Réduire le feu au minimum et laisser cuire à l'étouffée pendant 20 minutes sans ouvrir.",
                            "duration": 20
                  },
                  {
                            "order": 9,
                            "description": "Finition : Laisser reposer 10 minutes feu éteint, puis égrener délicatement le riz à la fourchette.",
                            "duration": 10
                  }
        ],
        suggestedAccompaniments: [
                  "Kachumbari (salade fraîche de tomates, oignons rouges, piment et coriandre au citron vert)",
                  "Bananes douces fraîches"
        ],
        practicalTips: [
                  "Le brunissement poussé des oignons est le secret technique n°1 : s'ils sont juste blonds, le Pilau sera pâle et manquera de caractère.",
                  "Rincer le riz jusqu'à ce que l'eau soit limpide garantit que les grains ne colleront pas.",
                  "Ne retirez jamais le couvercle pendant la phase d'étouffée pour que la vapeur résiduelle cuise les pommes de terre à cœur."
        ],
        intro: "L'âme de Zanzibar dans une cocotte : un riz ambré aux grains détachés, parfumé aux clous de girofle, à la cardamome et au cumin torréfié.",
        description: "Le Pilau Swahili est le symbole par excellence de la culture swahilie, née des noces millénaires entre les peuples bantous de la côte est-africaine et les marchands de l'océan Indien. Présent à tous les mariages et grandes réceptions à Zanzibar, Mombasa ou Dar es Salaam, il se distingue par la caramélisation profonde de ses oignons et la cuisson conjointe du riz et de la viande dans un bouillon unique épicé."
    },

    {
        id: "misir-wot",
        title: "Misir Wot",
        origin: "Éthiopie / Érythrée",
        region: "Afrique",
        image: "/images/misir wot.jpg",
        prepTime: 15,
        cookTime: 45,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Lentilles corail (Misir)",
                            "quantity": "300g"
                  },
                  {
                            "name": "Oignons rouges hachés très finement",
                            "quantity": "3 gros"
                  },
                  {
                            "name": "Ail écrasé",
                            "quantity": "4 gousses"
                  },
                  {
                            "name": "Gingembre frais râpé",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Mélange d'épices Berbéré éthiopien",
                            "quantity": "2 à 3 c.à.s"
                  },
                  {
                            "name": "Concentré de tomate",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Huile végétale ou Niter Kibbeh (beurre épicé clarifié)",
                            "quantity": "4 c.à.s"
                  },
                  {
                            "name": "Eau tiède ou bouillon de légumes",
                            "quantity": "600ml"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Casserole à fond épais ou marmite",
                  "Passoire fine",
                  "Cuillère en bois",
                  "Presse-ail"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Cuisson des oignons à sec (technique ancestrale) : Dans une cocotte sans aucune matière grasse, déposer les oignons rouges très finement hachés. Faire suer à feu doux en remuant continuellement 10 à 12 minutes jusqu'à ce qu'ils fondent en compotée dorée.",
                            "duration": 12
                  },
                  {
                            "order": 2,
                            "description": "Ajout de matière grasse : Verser l'huile végétale (ou Niter Kibbeh), l'ail écrasé et le gingembre frais. Faire revenir 2 minutes pour libérer les sucs aromatiques.",
                            "duration": 2
                  },
                  {
                            "order": 3,
                            "description": "Torréfaction du Berbéré : Ajouter le Berbéré et le concentré de tomate. Faire revenir doucement 3 minutes en remuant (ajouter une cuillère d'eau tiède si le mélange accroche).",
                            "duration": 3
                  },
                  {
                            "order": 4,
                            "description": "Rinçage des lentilles : Rincer soigneusement les lentilles corail sous l'eau froide dans une passoire fine et les égoutter.",
                            "duration": 3
                  },
                  {
                            "order": 5,
                            "description": "Nacrage : Verser les lentilles dans la cocotte et bien les mélanger à la base rubis d'oignons et de Berbéré pendant 2 minutes.",
                            "duration": 2
                  },
                  {
                            "order": 6,
                            "description": "Mijotage : Mouiller avec les 600ml d'eau tiède ou bouillon. Saler. Porter à petite ébullition, couvrir à moitié et laisser mijoter à feu doux pendant 25 à 30 minutes en remuant de temps en temps, jusqu'à ce que les lentilles soient tendres et forment un velouté onctueux.",
                            "duration": 28
                  },
                  {
                            "order": 7,
                            "description": "Finition : Rectifier le sel. La consistance doit être riche et crémeuse. Servir chaud.",
                            "duration": 2
                  }
        ],
        suggestedAccompaniments: [
                  "Injera (galette de teff fermenté)",
                  "Gomen (feuilles de chou éthiopiennes sautées)",
                  "Salade de tomates et piments frais"
        ],
        practicalTips: [
                  "La cuisson initiale des oignons sans huile est la technique reine de la cuisine éthiopienne : elle apporte un velouté incomparable sans aucune amertume.",
                  "C'est un plat emblématique de jeûne (Tsom) dans la tradition orthodoxe éthiopienne, 100% végétalien lorsqu'il est cuit à l'huile végétale.",
                  "Les saveurs se bonifient encore après une nuit de repos au frais."
        ],
        intro: "Un velouté de lentilles corail rubis, vibrant d'épices Berbéré, de gingembre et d'oignons fondus : le cœur battant des banquets végétariens d'Abyssinie.",
        description: "Plat roi des hauts plateaux éthiopiens et érythréens, le Misir Wot incarne la riche tradition culinaire des carêmes coptes (plus de 180 jours par an). Dégusté traditionnellement avec les doigts à l'aide de lambeaux d'Injera, la galette de teff fermentée millénaire, il offre une richesse aromatique incomparable grâce au Berbéré, mélange savant de piments, fenugrec, coriandre et cardamome Korarima."
    },

    {
        id: "sukuma-wiki",
        title: "Sukuma Wiki",
        origin: "Afrique de l'Est",
        region: "Afrique",
        image: "/images/sukuma wiki.jpg",
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Feuilles de chou vert frisé ou chou cavalier (collard greens)",
                            "quantity": "500g"
                  },
                  {
                            "name": "Oignon rouge émincé",
                            "quantity": "1 gros"
                  },
                  {
                            "name": "Tomates fraîches concassées",
                            "quantity": "2 moyennes"
                  },
                  {
                            "name": "Gousses d'ail râpées",
                            "quantity": "2 gousses"
                  },
                  {
                            "name": "Piment vert frais émincé",
                            "quantity": "1 piment"
                  },
                  {
                            "name": "Huile végétale",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Graines de coriandre moulues",
                            "quantity": "1/2 c.à.c"
                  },
                  {
                            "name": "Jus de citron vert frais",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Sel et poivre noir moulu",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Grande sauteuse ou poêle profonde",
                  "Planche à découper et grand couteau éminceur",
                  "Spatule"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Chiffonnade fine : Laver les feuilles de chou, retirer les côtes centrales dures. Superposer les feuilles, les rouler fermement en boudin et les émincer en très fines lanières.",
                            "duration": 15
                  },
                  {
                            "order": 2,
                            "description": "Faire suer : Dans une sauteuse, chauffer l'huile à feu moyen. Ajouter l'oignon émincé et cuire 4 minutes jusqu'à ce qu'il soit doré et translucide.",
                            "duration": 4
                  },
                  {
                            "order": 3,
                            "description": "Ajouter ail et piment : Incorporer l'ail râpé et le piment vert. Remuer 1 minute.",
                            "duration": 1
                  },
                  {
                            "order": 4,
                            "description": "Compotée de tomates : Ajouter les tomates concassées, la coriandre moulue, le sel et le poivre. Laisser compoter 5 minutes jusqu'à formation d'une sauce onctueuse.",
                            "duration": 5
                  },
                  {
                            "order": 5,
                            "description": "Sauter le chou : Ajouter les lanières de chou dans la sauteuse. Mélanger vigoureusement pour bien les enrober. Cuire 5 à 7 minutes à feu vif : les feuilles doivent s'assouplir tout en conservant leur belle couleur verte et un croquant frais.",
                            "duration": 6
                  },
                  {
                            "order": 6,
                            "description": "Touche finale : Arroser du jus de citron vert frais hors du feu, remuer et servir sans attendre.",
                            "duration": 1
                  }
        ],
        suggestedAccompaniments: [
                  "Ugali (pâte de maïs blanc ferme)",
                  "Nyama Choma (viande grillée)",
                  "Kachumbari"
        ],
        practicalTips: [
                  "Ne surcuisez pas les feuilles : elles doivent garder leur chlorophylle vive et leur texture agréable.",
                  "L'éminçage en lanières très fines est la signature des grands cuisiniers kenyans.",
                  "Le filet de citron vert en fin de cuisson réveille les saveurs et favorise l'assimilation du fer végétal."
        ],
        intro: "Le plat quotidien le plus emblématique de la vallée du Rift : du chou vert ciselé à la perfection, sauté aux tomates fraîches, oignons doux et jus de citron vert.",
        description: "En swahili, \"Sukuma Wiki\" signifie littéralement \"pousser la semaine\" : c'est le plat vert et économique qui permettait aux familles ouvrières de tenir jusqu'au jour de paie. Aujourd'hui hissé au rang de monument culinaire au Kenya et en Afrique de l'Est, il accompagne obligatoirement l'Ugali de maïs blanc lors des déjeuners quotidiens et des repas de famille."
    },

    {
        id: "mbongo-tchobi",
        title: "Mbongo Tchobi",
        origin: "Cameroun (Peuple Bassa)",
        region: "Afrique",
        image: "/images/mbongo tchobi.jpg",
        prepTime: 30,
        cookTime: 40,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Poisson frais en darnes épaisses (mâchoiron, bar ou silure)",
                            "quantity": "1 kg"
                  },
                  {
                            "name": "Poudre noire de Mbongo (écorces et fruits de Mbongo brûlés)",
                            "quantity": "3 c.à.s"
                  },
                  {
                            "name": "Graines de Njansang",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Graines de Pèbè (fausse muscade)",
                            "quantity": "2 graines torréfiées"
                  },
                  {
                            "name": "Tomates fraîches mûres",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Oignon moyen",
                            "quantity": "1 pièce"
                  },
                  {
                            "name": "Gousses d'ail",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Gingembre frais",
                            "quantity": "1 tronçon de 2cm"
                  },
                  {
                            "name": "Poivre blanc de Penja moulu",
                            "quantity": "1 c.à.c"
                  },
                  {
                            "name": "Huile végétale",
                            "quantity": "4 c.à.s"
                  },
                  {
                            "name": "Piment habanero entier frais",
                            "quantity": "1 pièce"
                  },
                  {
                            "name": "Eau tiède",
                            "quantity": "500ml"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Marmite ou sauteuse",
                  "Mortier ou mixeur",
                  "Cuillère en bois",
                  "Bol de dilution"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Nettoyer le poisson : Laver soigneusement les darnes de poisson au jus de citron et sel. Éponger et assaisonner d'une pincée de sel et poivre de Penja. Réserver.",
                            "duration": 10
                  },
                  {
                            "order": 2,
                            "description": "Pâte aromatique : Mixer finement les tomates, l'oignon, l'ail, le gingembre, le njansang et le pèbè avec un demi-verre d'eau pour obtenir une purée homogène.",
                            "duration": 5
                  },
                  {
                            "order": 3,
                            "description": "Cuisson de la purée : Chauffer l'huile dans une sauteuse. Verser la purée d'aromates et laisser réduire 10 minutes à feu moyen jusqu'à évaporation de l'eau.",
                            "duration": 10
                  },
                  {
                            "order": 4,
                            "description": "Incorporation du Mbongo : Diluer la poudre de Mbongo dans 100ml d'eau tiède pour éviter les grumeaux. Verser ce liquide noir d'ébène dans la cocotte. Remuer délicatement.",
                            "duration": 3
                  },
                  {
                            "order": 5,
                            "description": "Mouillage et frémissement : Ajouter les 400ml d'eau restants, le poivre blanc de Penja, le piment entier non percé et le sel. Laisser frémir 10 minutes.",
                            "duration": 10
                  },
                  {
                            "order": 6,
                            "description": "Mijotage du poisson : Déposer délicatement les darnes de poisson dans la sauce noire. Napper à la cuillère. Couvrir et laisser mijoter 15 minutes à feu doux (ne pas remuer à la cuillère pour ne pas briser la chair, secouer simplement la marmite).",
                            "duration": 15
                  },
                  {
                            "order": 7,
                            "description": "La sauce doit napper généreusement le dos d'une cuillère. Retirer le piment et servir bien chaud.",
                            "duration": 2
                  }
        ],
        suggestedAccompaniments: [
                  "Bananes plantains mûres bouillies",
                  "Bobolo ou Miondo (bâtons de manioc fermenté)",
                  "Macabo ou taro vapeur"
        ],
        practicalTips: [
                  "Ne remuez jamais le poisson à la spatule : secouez doucement la cocotte par les anses.",
                  "Le pèbè et le njansang sont indispensables pour équilibrer la note boisée et fumée du Mbongo avec du velouté.",
                  "Le plat est encore plus savoureux réchauffé après quelques heures de repos."
        ],
        intro: "Une sauce d'un noir d'ébène fascinant, aux arômes boisés et sauvages d'écorces brûlées et de poivre blanc de Penja : le joyau des forêts camerounaises.",
        description: "Plat totémique du peuple Bassa du Cameroun littoral et forestier, le Mbongo Tchobi est une rareté gastronomique. Sa couleur noire spectaculaire provient de la poudre issue des fruits et écorces du Mbongo (Scorodophloeus zenkeri / Aframomum citratum), torréfiés à la flamme. Autrefois réservé aux grands dignitaires pour ses propriétés digestives et toniques, il symbolise le respect profond de la pharmacopée forestière bantoue."
    },

    {
        id: "koki",
        title: "Koki",
        origin: "Cameroun (Grassfields)",
        region: "Afrique",
        image: "/images/koki.jpg",
        prepTime: 50,
        cookTime: 90,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Graines de niébé blanc (haricots à œil noir)",
                            "quantity": "500g"
                  },
                  {
                            "name": "Huile de palme rouge brute non raffinée",
                            "quantity": "200ml"
                  },
                  {
                            "name": "Eau tiède",
                            "quantity": "450ml"
                  },
                  {
                            "name": "Piments habanero entiers",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Sel fin",
                            "quantity": "1 c.à.s bombée"
                  },
                  {
                            "name": "Feuilles de bananier ramollies à la flamme (ou papier cuisson doublé)",
                            "quantity": "Pour les papillotes"
                  },
                  {
                            "name": "Ficelle de cuisine ou raphia",
                            "quantity": "Pour fermer"
                  }
        ],
        utensils: [
                  "Grand mortier ou blender puissant",
                  "Grand cul de poule",
                  "Spatule en bois",
                  "Grande marmite avec panier vapeur",
                  "Feuilles de bananier"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Trempage et décorticage : Tremper les niébés dans l'eau froide 4 à 6 heures. Frotter énergiquement entre les paumes pour détacher les peaux. Évacuer les peaux par flottaison jusqu'à obtenir des graines blanches impeccables.",
                            "duration": 30
                  },
                  {
                            "order": 2,
                            "description": "Broyage fin : Égoutter les haricots. Les broyer au mortier ou au mixeur avec un peu d'eau tiède jusqu'à obtenir une pâte lisse et dense.",
                            "duration": 10
                  },
                  {
                            "order": 3,
                            "description": "Battage de la pâte (secret d'aération) : Dans un grand saladier, battre la pâte vigoureusement à la spatule en bois pendant 10 minutes dans un seul sens pour y incorporer de l'air. La pâte doit blanchir et s'alléger.",
                            "duration": 10
                  },
                  {
                            "order": 4,
                            "description": "Émulsion à l'huile rouge : Tiédir légèrement l'huile de palme pour la fluidifier (sans la surchauffer). Verser en filet continu sur la pâte tout en battant. La pâte prend une magnifique teinte jaune soleil dorée. Incorporer l'eau tiède restante et le sel.",
                            "duration": 5
                  },
                  {
                            "order": 5,
                            "description": "Emballage en papillotes : Découper les feuilles de bananier assouplies à la flamme. Placer 2 couches croisées dans un bol. Verser 2 à 3 louches de préparation, insérer un piment entier au milieu, refermer hermétiquement et ficeler avec le raphia.",
                            "duration": 15
                  },
                  {
                            "order": 6,
                            "description": "Cuisson vapeur lente : Déposer les paquets dans une marmite à vapeur avec de l'eau bouillante au fond. Couvrir hermétiquement et cuire à feu moyen pendant 1h30 en surveillant le niveau d'eau.",
                            "duration": 90
                  },
                  {
                            "order": 7,
                            "description": "Laisser tiédir 10 minutes avant de déballer. La texture doit être ferme sous le doigt mais soyeuse et fondante au palais.",
                            "duration": 10
                  }
        ],
        suggestedAccompaniments: [
                  "Bananes plantains mûres vapeur",
                  "Taro bouilli",
                  "Bâton de manioc"
        ],
        practicalTips: [
                  "Battre énergiquement la pâte est indispensable pour donner au Koki sa légèreté mousseuse.",
                  "L'huile de palme doit être tiédie très doucement pour conserver tous ses caroténoïdes naturels et sa couleur or éclatante.",
                  "Le piment glissé au cœur parfume délicatement la pâte sans la rendre piquante."
        ],
        intro: "Un gâteau solaire à base de niébé battu et d'huile de palme rouge cuit à la vapeur dans des feuilles de bananier : la texture soyeuse la plus addictive des hautes terres du Cameroun.",
        description: "Le Koki est le joyau culinaire des peuples Bamiléké et Grassfields de l'Ouest du Cameroun. Véritable prouesse technique consistant à émulsionner la purée de niébé à l'huile de palme brute avant une longue cuisson à la vapeur étouffée, il est traditionnellement confectionné pour les grands rassemblements coutumiers et les banquets d'honneur."
    },

    {
        id: "poulet-nyembwe",
        title: "Poulet Nyembwe",
        origin: "Gabon",
        region: "Afrique",
        image: "/images/poulet-a-la-moambe.webp",
        prepTime: 25,
        cookTime: 50,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Poulet fermier découpé en morceaux",
                            "quantity": "1,2 kg"
                  },
                  {
                            "name": "Pâte ou pulpe concentrée de noix de palme (Nyembwe)",
                            "quantity": "400g"
                  },
                  {
                            "name": "Oignons émincés",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Gousses d'ail pilées",
                            "quantity": "4 pièces"
                  },
                  {
                            "name": "Piment habanero entier frais",
                            "quantity": "1 pièce"
                  },
                  {
                            "name": "Eau tiède",
                            "quantity": "400ml"
                  },
                  {
                            "name": "Feuilles de laurier",
                            "quantity": "2 feuilles"
                  },
                  {
                            "name": "Sel et poivre noir moulu",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Marmite en fonte",
                  "Four ou gril pour fumer/braiser le poulet",
                  "Cuillère en bois"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Braiser le poulet : Assaisonner les morceaux de poulet avec du sel, du poivre et la moitié de l'ail. Faire dorer et fumer au barbecue ou au four à 220°C pendant 20 minutes jusqu'à belle coloration dorée.",
                            "duration": 20
                  },
                  {
                            "order": 2,
                            "description": "Base aromatique : Dans une marmite en fonte, déposer le poulet braisé, les oignons émincés, le reste d'ail et les feuilles de laurier. Faire suer 3 minutes.",
                            "duration": 3
                  },
                  {
                            "order": 3,
                            "description": "Délayer la sauce : Diluer la purée de Nyembwe dans les 400ml d'eau tiède. Verser cette sauce onctueuse rouge-orangée sur le poulet.",
                            "duration": 2
                  },
                  {
                            "order": 4,
                            "description": "Mijotage lent : Porter à ébullition en remuant. Déposer le piment entier délicatement à la surface sans le percer. Baisser le feu et laisser mijoter à découvert pendant 25 à 30 minutes.",
                            "duration": 30
                  },
                  {
                            "order": 5,
                            "description": "Liaison finale : La sauce doit épaissir et napper la cuillère, avec une fine pellicule d'huile rouge brillante remontant en surface. Retirer le piment et rectifier le sel.",
                            "duration": 5
                  }
        ],
        suggestedAccompaniments: [
                  "Manioc vapeur ou bâtons de Bobolo",
                  "Bananes plantains pilées ou bouillies",
                  "Riz blanc"
        ],
        practicalTips: [
                  "Précuire le poulet au gril ou au four avant de le plonger dans la sauce apporte la note fumée indispensable à l'authenticité gabonaise.",
                  "Laissez réduire à découvert pour que l'excédent d'eau s'évapore et que la sauce devienne veloutée."
        ],
        intro: "Le ragoût réconfortant du Gabon : un poulet fermier braisé au feu de bois, nappé d'une sauce soyeuse et riche extraite de la pulpe rouge des noix de palme.",
        description: "Plat national par excellence de la République Gabonaise, le Nyembwe tire son nom du mot myènè signifiant huile ou pulpe de noix de palme (Elaeis guineensis). Ce plat rassemble toutes les provinces du pays autour de la table dominicale, célébrant la générosité des terroirs forestiers d'Afrique Centrale."
    },

    {
        id: "waakye",
        title: "Waakye",
        origin: "Ghana",
        region: "Afrique",
        image: "/images/waakye.jpg",
        prepTime: 20,
        cookTime: 50,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Haricots niébé (black-eyed peas)",
                            "quantity": "300g"
                  },
                  {
                            "name": "Riz blanc à grain long ou parfumé",
                            "quantity": "400g"
                  },
                  {
                            "name": "Tiges séchées de sorgho rouge (Waakye leaves)",
                            "quantity": "4 à 5 tiges"
                  },
                  {
                            "name": "Eau",
                            "quantity": "1,5 L"
                  },
                  {
                            "name": "Bicarbonate de soude alimentaire (ou potasse)",
                            "quantity": "1/4 c.à.c"
                  },
                  {
                            "name": "Sel",
                            "quantity": "1 c.à.s"
                  }
        ],
        utensils: [
                  "Grande marmite",
                  "Pince de cuisine",
                  "Fourchette pour égrener",
                  "Passoire"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Infusion rouge au sorgho : Rincer les tiges de sorgho sous l'eau. Dans une grande marmite, porter 1,5 L d'eau à ébullition avec les tiges et la pointe de bicarbonate. Laisser frémir 10 minutes : l'eau prend une magnifique teinte pourpre bordeaux foncée.",
                            "duration": 10
                  },
                  {
                            "order": 2,
                            "description": "Cuisson des haricots : Rincer les haricots niébé et les plonger dans l'eau pourpre bouillante avec les tiges de sorgho. Cuire à feu moyen 25 à 30 minutes jusqu'à ce qu'ils soient tendres sous la dent.",
                            "duration": 30
                  },
                  {
                            "order": 3,
                            "description": "Retirer les tiges : À l'aide d'une pince, retirer les tiges de sorgho qui ont libéré toute leur couleur et leurs principes actifs.",
                            "duration": 2
                  },
                  {
                            "order": 4,
                            "description": "Ajout du riz : Rincer le riz blanc à l'eau claire. L'ajouter dans la marmite avec les haricots et le bouillon pourpre. Saler. Le niveau d'eau doit dépasser le riz de 1,5 cm environ.",
                            "duration": 3
                  },
                  {
                            "order": 5,
                            "description": "Cuisson étouffée : Porter à ébullition vive jusqu'à ce que l'eau soit absorbée en surface (environ 5 minutes). Réduire le feu au minimum absolu, couvrir hermétiquement et cuire à l'étouffée 20 minutes.",
                            "duration": 20
                  },
                  {
                            "order": 6,
                            "description": "Égrener : Le riz et les haricots ont pris une couleur pourpre uniforme. Égrener à la fourchette et servir bien chaud.",
                            "duration": 5
                  }
        ],
        suggestedAccompaniments: [
                  "Shito (sauce piment noir ghanéenne au poisson fumé)",
                  "Waakye Stew (sauce tomate et viande braisée)",
                  "Spaghetti ghanéens (Talia)",
                  "Gari (semoule de manioc)",
                  "Œufs durs et avocat"
        ],
        practicalTips: [
                  "Les tiges de sorgho rouge séché (Waakye leaves) sont un trésor médicinal ancestral, exceptionnellement riches en polyphénols antioxydants.",
                  "Si vous ne trouvez pas de tiges de sorgho, une infusion corsée de fleurs de bissap (hibiscus) avec une pincée de bicarbonate offre une belle alternative naturelle."
        ],
        intro: "Le roi des petits-déjeuners de rue ghanéens : un riz et des haricots infusés dans des tiges de sorgho rouge médicinal qui lui confèrent sa couleur pourpre sacrée.",
        description: "Originaire des peuples du nord du Ghana et du Sahel, le Waakye (prononcé \"Waatché\") est devenu l'aliment fédérateur de tout le Ghana. Vendu dès l'aube aux carrefours d'Accra dans de larges feuilles de bananier avec un assortiment copieux de Shito noir piquant, de spaghettis épicés et d'œufs durs, il illustre l'utilisation millénaire du sorgho rouge comme colorant alimentaire et bienfait pour la santé."
    },

    {
        id: "couscous-fonio-royal",
        title: "Couscous de Fonio Royal",
        origin: "Afrique de l'Ouest (Empire Mandingue)",
        region: "Afrique",
        image: "/images/Couscous de Fonio Royal.jpg",
        prepTime: 30,
        cookTime: 50,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Fonio lavé et précuit",
                            "quantity": "500g"
                  },
                  {
                            "name": "Viande d'agneau ou de mouton en morceaux",
                            "quantity": "800g"
                  },
                  {
                            "name": "Carottes épluchées coupées en tronçons",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Navets ou patate douce coupés en cubes",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Morceau de courge ou potiron",
                            "quantity": "200g"
                  },
                  {
                            "name": "Chou blanc en quartiers",
                            "quantity": "1/4 de chou"
                  },
                  {
                            "name": "Gombos frais entiers",
                            "quantity": "6 pièces"
                  },
                  {
                            "name": "Oignons émincés",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Gousses d'ail hachées",
                            "quantity": "4 pièces"
                  },
                  {
                            "name": "Concentré de tomate",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Soumbala moulu (néré fermenté)",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Piment frais entier",
                            "quantity": "1 pièce"
                  },
                  {
                            "name": "Huile d'arachide ou végétale",
                            "quantity": "4 c.à.s"
                  },
                  {
                            "name": "Beurre ou beurre de karité pour le fonio",
                            "quantity": "30g"
                  },
                  {
                            "name": "Eau tiède",
                            "quantity": "1,2 L"
                  },
                  {
                            "name": "Sel et poivre",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Couscoussier complet",
                  "Tissu étamine fine ou gaze pour retenir le fonio",
                  "Grand plat pour égrener",
                  "Fourchette"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Rissoler la viande : Dans la marmite du couscoussier, chauffer l'huile d'arachide. Faire dorer les morceaux d'agneau sur toutes leurs faces pendant 8 minutes. Ajouter oignons et ail, cuire 4 minutes.",
                            "duration": 12
                  },
                  {
                            "order": 2,
                            "description": "Sauce au Soumbala : Ajouter le concentré de tomate et le soumbala. Remuer 2 minutes pour libérer les sucs. Verser les 1,2 L d'eau, saler et poivrer.",
                            "duration": 5
                  },
                  {
                            "order": 3,
                            "description": "Légumes fermes : Plonger les carottes, les navets, le chou et le piment entier dans le bouillon. Porter à ébullition.",
                            "duration": 5
                  },
                  {
                            "order": 4,
                            "description": "Première vapeur du fonio : Humidifier légèrement le fonio avec 100ml d'eau tiède salée en l'égrenant entre les doigts. Tapisser le panier vapeur d'une étamine fine (pour que les minuscules graines ne s'échappent pas). Verser le fonio et cuire à la vapeur 15 minutes sur le bouillon.",
                            "duration": 15
                  },
                  {
                            "order": 5,
                            "description": "Aérer le fonio : Verser le fonio dans un plat creux. L'arroser de 150ml d'eau tiède et incorporer le beurre (ou beurre de karité) à la fourchette pour détacher chaque graine.",
                            "duration": 5
                  },
                  {
                            "order": 6,
                            "description": "Légumes tendres : Ajouter les morceaux de courge et les gombos frais entiers dans la sauce au fond de la marmite.",
                            "duration": 3
                  },
                  {
                            "order": 7,
                            "description": "Deuxième vapeur : Remettre le fonio dans le panier vapeur pour une seconde cuisson de 15 minutes jusqu'à texture légère et fondante.",
                            "duration": 15
                  },
                  {
                            "order": 8,
                            "description": "Dressage : Disposer le fonio en dôme, entourer des morceaux d'agneau et des légumes colorés, et servir le bouillon au soumbala à part en saucière.",
                            "duration": 5
                  }
        ],
        suggestedAccompaniments: [
                  "Bouillon corsé au soumbala",
                  "Piment écrasé au jus de citron"
        ],
        practicalTips: [
                  "Le fonio est la plus petite céréale du monde : utilisez impérativement une étamine propre ou un linge fin dans le couscoussier.",
                  "Naturellement sans gluten, à indice glycémique très bas et gorgé d'acides aminés soufrés, le fonio est un trésor nutritionnel ancestral de premier ordre."
        ],
        intro: "Un couscous aérien et délicat préparé avec la plus ancienne céréale sacrée d'Afrique, nappé d'un riche bouillon d'agneau saharien, de courge et de soumbala.",
        description: "Pour le peuple Dogon du Mali, le Fonio (Digitaria exilis) est la graine originelle, la semence divine par laquelle le créateur Amma engendra l'univers. Cultivée depuis plus de cinq millénaires dans les sols arides du Sahel, cette céréale d'une richesse nutritive exceptionnelle a nourri les souverains des empires du Mali et Songhaï."
    },

    {
        id: "soupou-kandja",
        title: "Soupou Kandja",
        origin: "Sénégal",
        region: "Afrique",
        image: "/images/soupou_kandia_ou_saucegombo.jpg",
        prepTime: 30,
        cookTime: 60,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Gombos frais hachés très finement",
                            "quantity": "500g"
                  },
                  {
                            "name": "Viande de bœuf en cubes",
                            "quantity": "500g"
                  },
                  {
                            "name": "Huile de palme rouge brute",
                            "quantity": "150ml"
                  },
                  {
                            "name": "Poisson fumé séché nettoyé et désarêté",
                            "quantity": "150g"
                  },
                  {
                            "name": "Yët (mollusque fermenté séché)",
                            "quantity": "1 petit morceau lavé"
                  },
                  {
                            "name": "Guèdj (poisson séché fermenté)",
                            "quantity": "1 petit morceau lavé"
                  },
                  {
                            "name": "Crevettes fraîches décortiquées ou crabes",
                            "quantity": "200g"
                  },
                  {
                            "name": "Crevettes séchées moulues",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Oignons émincés",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Gousses d'ail",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Piments habanero entiers",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Eau",
                            "quantity": "1 L"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Grande marmite",
                  "Planche à découper et couteau pour émincer le gombo",
                  "Mortier ou pilon",
                  "Louche"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Bouillon terre-mer : Dans une marmite, déposer les cubes de bœuf, le yët et le guèdj rincés à l'eau tiède. Couvrir avec 1 litre d'eau, saler modérément et cuire 30 minutes jusqu'à début de tendreté de la viande.",
                            "duration": 30
                  },
                  {
                            "order": 2,
                            "description": "Nokoss aromatique : Au mortier ou au mixeur, écraser un oignon, l'ail et les crevettes séchées moulues pour former une pâte dense.",
                            "duration": 5
                  },
                  {
                            "order": 3,
                            "description": "Ajout poissons et nokoss : Ajouter le poisson fumé désarêté, les crevettes fraîches et la pâte nokoss dans le bouillon. Laisser frémir 10 minutes.",
                            "duration": 10
                  },
                  {
                            "order": 4,
                            "description": "Incorporation du gombo : Verser les 500g de gombos frais hachés très finement. Remuer avec une cuillère en bois en formant des huit pour libérer la texture soyeuse du gombo. Cuire à découvert 15 minutes en remuant régulièrement.",
                            "duration": 15
                  },
                  {
                            "order": 5,
                            "description": "Liaison à l'huile rouge : Verser l'huile de palme rouge sur le ragoût. Poser les piments entiers sur le dessus sans les percer. Laisser mijoter doucement 20 minutes.",
                            "duration": 20
                  },
                  {
                            "order": 6,
                            "description": "La sauce devient dorée, brillante et veloutée. Servir chaud sur du riz blanc.",
                            "duration": 5
                  }
        ],
        suggestedAccompaniments: [
                  "Riz blanc sénégalais brisé (Céeb bu weex)",
                  "Piment écrasé au sel"
        ],
        practicalTips: [
                  "Hacher le gombo le plus finement possible : c'est le secret de la texture soyeuse et fondante de la sauce.",
                  "Le yët et le guèdj apportent la cinquième saveur umami indispensable à la cuisine sénégalaise : dessalez-les à l'eau tiède avant cuisson.",
                  "Le mucilage naturel du gombo protège l'estomac et régule le transit en douceur."
        ],
        intro: "Une merveille de la côte atlantique : du bœuf fondant, du poisson fumé et des fruits de mer mijotés dans une crème de gombos dorée à l'huile de palme.",
        description: "Le Soupou Kandja (qui signifie littéralement \"soupe de gombo\" en wolof) est l'un des fleurons du patrimoine gastronomique sénégalais. Alliance magistrale de la terre et de l'océan, il magnifie le gombo et l'huile de palme rouge en les unissant aux notes intenses du poisson fumé, du yët et des crevettes de l'Atlantique."
    },

    {
        id: "moi-moi",
        title: "Moi-Moi",
        origin: "Nigeria",
        region: "Afrique",
        image: "/images/moi moi.jpg",
        prepTime: 45,
        cookTime: 50,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Haricots niébé (black-eyed peas)",
                            "quantity": "400g"
                  },
                  {
                            "name": "Poivrons rouges doux (Tatashey)",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Piments habanero (Ata Rodo)",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Oignons rouges",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Écrevisses séchées moulues (Crayfish)",
                            "quantity": "3 c.à.s"
                  },
                  {
                            "name": "Œufs durs coupés en deux",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Filets de maquereau fumé émietté",
                            "quantity": "150g"
                  },
                  {
                            "name": "Huile végétale ou huile de palme rouge",
                            "quantity": "100ml"
                  },
                  {
                            "name": "Bouillon tiède ou eau",
                            "quantity": "300ml"
                  },
                  {
                            "name": "Sel fin",
                            "quantity": "1 c.à.c"
                  },
                  {
                            "name": "Feuilles d'Ewe Eran (ou ramequins huilés)",
                            "quantity": "Pour les moules"
                  }
        ],
        utensils: [
                  "Blender haute puissance",
                  "Fouet à main",
                  "Marmite à vapeur",
                  "Ramequins ou feuilles d'emballage"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Décorticage des niébés : Tremper les haricots 20 minutes dans l'eau tiède. Les frotter énergiquement entre les paumes pour détacher les peaux et les évacuer par flottaison.",
                            "duration": 20
                  },
                  {
                            "order": 2,
                            "description": "Mixage soyeux : Dans un blender puissant, déposer les haricots mondés, les poivrons rouges épépinés, les piments, les oignons et les 300ml de bouillon tiède. Mixer longuement jusqu'à texture ultra-lisse et crémeuse.",
                            "duration": 5
                  },
                  {
                            "order": 3,
                            "description": "Aérer la pâte : Verser la pâte dans un bol, ajouter l'huile végétale, les écrevisses séchées moulues et le sel. Battre au fouet 5 minutes pour incorporer un maximum d'air.",
                            "duration": 5
                  },
                  {
                            "order": 4,
                            "description": "Garniture : Verser une louche de pâte dans des feuilles pliées en cornet ou des ramequins huilés. Déposer au cœur un demi-œuf dur et du maquereau fumé. Refermer.",
                            "duration": 15
                  },
                  {
                            "order": 5,
                            "description": "Cuisson vapeur : Cuire à la vapeur dans une marmite fermée pendant 45 à 50 minutes.",
                            "duration": 50
                  },
                  {
                            "order": 6,
                            "description": "Laisser tiédir 10 minutes avant de démouler. La consistance doit être ferme, soyeuse et fondante.",
                            "duration": 10
                  }
        ],
        suggestedAccompaniments: [
                  "Jollof Rice",
                  "Ogi / Pap (bouillie de maïs fermenté)",
                  "Dodo (plantains frits)"
        ],
        practicalTips: [
                  "Le mixage ultra-fin est la clé absolue : aucun grain ne doit subsister sous la langue.",
                  "Les poivrons Tatashey donnent la teinte corail spectaculaire sans excès de piquant.",
                  "Cuit à la vapeur, sans gluten et très riche en protéines végétales pures."
        ],
        intro: "Un flan salé vapeur à la teinte corail, divinement aérien et parfumé aux poivrons rouges doux, écrevisses fumées et œufs durs.",
        description: "Plat de prestige de la culture yoruba au Nigéria, le Moi-Moi est incontournable lors des grands banquets de fête (Owambe). Ce flan de légumineuses sans gluten transforme le modeste niébé en une mousseline délicate, hautement nutritive et parfumée aux épices douces."
    },

    {
        id: "sauce-gouagouassou",
        title: "Sauce Gouagouassou",
        origin: "Côte d'Ivoire (Peuple Baoulé)",
        region: "Afrique",
        image: "/images/sauce gouagouassou.jpg",
        prepTime: 30,
        cookTime: 50,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Aubergines sauvages amères fraîches (Gnan-gnan)",
                            "quantity": "200g"
                  },
                  {
                            "name": "Viande de bœuf fumée ou queue de bœuf",
                            "quantity": "400g"
                  },
                  {
                            "name": "Poisson d'eau douce fumé (mâchoiron)",
                            "quantity": "200g"
                  },
                  {
                            "name": "Pâte d'arachide pure (ou graines d'Akpi pilées)",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Tomates fraîches",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Oignons",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Piments frais entiers",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Poudre de crevettes séchées",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Eau",
                            "quantity": "1 L"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Marmite",
                  "Mortier et pilon en bois",
                  "Petite casserole",
                  "Écumoire"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Dessalage viande : Porter la viande fumée à ébullition dans une casserole d'eau pendant 20 minutes pour l'attendrir. Égoutter.",
                            "duration": 20
                  },
                  {
                            "order": 2,
                            "description": "Cuisson légumes entiers : Dans une grande marmite, déposer la viande fumée, les tomates entières, un oignon épluché et les piments. Mouiller avec 1 litre d'eau, saler et cuire 15 minutes.",
                            "duration": 15
                  },
                  {
                            "order": 3,
                            "description": "Cuisson du Gnan-gnan : Laver les baies amères de Gnan-gnan, les faire bouillir 10 minutes dans une petite casserole d'eau puis les piler au mortier.",
                            "duration": 10
                  },
                  {
                            "order": 4,
                            "description": "Purée d'aromates : Retirer tomates, oignon et piments de la marmite. Les piler au mortier avec le 2e oignon cru et la poudre de crevettes séchées. Remettre cette pâte dans la marmite.",
                            "duration": 5
                  },
                  {
                            "order": 5,
                            "description": "Liaison : Délayer la pâte d'arachide et la purée de Gnan-gnan pilé avec une louche de bouillon chaud. Verser dans la marmite en remuant.",
                            "duration": 3
                  },
                  {
                            "order": 6,
                            "description": "Mijotage poisson fumé : Ajouter les morceaux de poisson fumé nettoyés. Laisser mijoter 20 minutes à feu doux jusqu'à liaison onctueuse.",
                            "duration": 20
                  },
                  {
                            "order": 7,
                            "description": "Rectifier le sel et servir fumant avec un bon foutou banane.",
                            "duration": 2
                  }
        ],
        suggestedAccompaniments: [
                  "Foutou Banane pilé au mortier",
                  "Foutou Igname",
                  "Riz blanc"
        ],
        practicalTips: [
                  "Le Gnan-gnan (Solanum torvum) est une petite baie amère sauvage célèbre dans la pharmacopée traditionnelle pour purifier le sang, stimuler le foie et réguler la glycémie.",
                  "L'onctuosité de la pâte d'arachide et les notes de viande fumée équilibrent parfaitement l'amertume des baies."
        ],
        intro: "L'alliance sacrée du peuple Baoulé : un ragoût de viandes fumées sublimé par la noblesse amère des baies sauvages de Gnan-gnan et la douceur de l'arachide.",
        description: "Le Gouagouassou est le plat cérémoniel d'excellence des Baoulé du centre de la Côte d'Ivoire, traditionnellement préparé pour honorer les patriarches et notables. Il illustre l'usage savant des saveurs amères indigènes, recherchées pour leurs vertus fortifiantes et digestives, associées au geste ancestral du Foutou Banane pilonné en cadence."
    },

    {
        id: "placali-sauce-kpala",
        title: "Placali & Sauce Kpala (Adémé)",
        origin: "Golfe de Guinée",
        region: "Afrique",
        image: "/images/plakali ademe.jpg",
        prepTime: 30,
        cookTime: 40,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Pâte de manioc fermentée crue (amidon de manioc pour Placali)",
                            "quantity": "500g"
                  },
                  {
                            "name": "Poudre de gombo sec (Kpala) ou feuilles fraîches d'Adémé ciselées",
                            "quantity": "4 c.à.s de poudre ou 300g de feuilles"
                  },
                  {
                            "name": "Bicarbonate de soude ou sel de potasse (Kanwa)",
                            "quantity": "1/2 c.à.c"
                  },
                  {
                            "name": "Poisson fumé et peau de bœuf kanda nettoyée",
                            "quantity": "250g"
                  },
                  {
                            "name": "Crabes de terre nettoyés ou crevettes séchées pilées",
                            "quantity": "2 crabes ou 2 c.à.s de poudre"
                  },
                  {
                            "name": "Piments frais écrasés",
                            "quantity": "Au goût"
                  },
                  {
                            "name": "Bouillon ou eau tiède",
                            "quantity": "1,1 L (500ml pour sauce + 600ml pour placali)"
                  },
                  {
                            "name": "Sel",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Casserole à fond épais pour le placali",
                  "Spatule en bois plate solide (spatule à placali)",
                  "Fouet pour la sauce",
                  "Tamis fin"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Sauce Kpala / Adémé : Dans une casserole, verser 500ml d'eau. Ajouter le poisson fumé, la peau de bœuf, les crabes et les crevettes séchées. Cuire 15 minutes à ébullition.",
                            "duration": 15
                  },
                  {
                            "order": 2,
                            "description": "Liaison gluante : Délayer la poudre de Kpala (ou les feuilles d'Adémé hachées fin) avec la pincée de potasse dans un bol d'eau tiède. Verser dans le bouillon en fouettant vivement. Cuire 10 minutes à feu doux jusqu'à consistance veloutée et filante.",
                            "duration": 10
                  },
                  {
                            "order": 3,
                            "description": "Délayer le manioc : Dans une seconde casserole, délayer la pâte de manioc fermentée dans 600ml d'eau froide jusqu'à dissolution complète.",
                            "duration": 5
                  },
                  {
                            "order": 4,
                            "description": "Prise de la pâte : Poser sur feu moyen et remuer continuellement à la spatule en bois dès le réchauffement. Le liquide passe du blanc opaque au translucide.",
                            "duration": 5
                  },
                  {
                            "order": 5,
                            "description": "Tournage énergique : Battre vigoureusement la pâte contre les parois de la casserole pendant 10 minutes à feu doux. La pâte devient très souple, élastique, brillante et se décolle parfaitement.",
                            "duration": 10
                  },
                  {
                            "order": 6,
                            "description": "Dressage : Dresser une boule de Placali tiède dans l'assiette et napper généreusement de la sauce gluante au poisson fumé et crabes.",
                            "duration": 3
                  }
        ],
        suggestedAccompaniments: [
                  "Sauce tomate pimentée (Moyo ou Piment noir)",
                  "Poisson frit"
        ],
        practicalTips: [
                  "La fermentation du manioc confère au Placali sa subtile acidité et ses qualités probiotiques bienfaisantes.",
                  "Au Bénin et au Togo, cette sauce est préparée avec les feuilles fraîches d'Adémé (Corète potagère / Molokhia), tandis qu'en Côte d'Ivoire on utilise le gombo sec pulvérisé (Kpala / Kopé) : la technique et le résultat gluant sont identiques."
        ],
        intro: "La rencontre sensuelle entre une pâte de manioc fermentée translucide et ultra-élastique et une sauce gluante ancestrale aux crabes et poissons fumés.",
        description: "Plat populaire par excellence du littoral ivoirien, togolais et béninois, le Placali séduit par son contraste de textures. La pâte de manioc fermenté, travaillée à la force du poignet, s'avale sans mâcher enrobée de la sauce gluante (Kpala en Côte d'Ivoire, Adémé au Togo et Bénin). C'est une immersion vivante dans la cuisine de rue matinale d'Abidjan, de Lomé et de Cotonou."
    },

    {
        id: "chakalaka-pap",
        title: "Chakalaka & Pap",
        origin: "Afrique du Sud",
        region: "Afrique",
        image: "/images/chakalaka-pap.jpg",
        prepTime: 20,
        cookTime: 30,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Carottes râpées gros",
                            "quantity": "3 moyennes"
                  },
                  {
                            "name": "Poivrons en petits dés (rouge, vert, jaune)",
                            "quantity": "3 pièces"
                  },
                  {
                            "name": "Haricots blancs à la tomate (baked beans)",
                            "quantity": "1 boîte de 400g"
                  },
                  {
                            "name": "Oignon rouge émincé",
                            "quantity": "1 gros"
                  },
                  {
                            "name": "Gousses d'ail râpées",
                            "quantity": "3 gousses"
                  },
                  {
                            "name": "Gingembre frais râpé",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Piments frais émincés",
                            "quantity": "2 piments"
                  },
                  {
                            "name": "Poudre de curry doux ou fort",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Huile végétale",
                            "quantity": "3 c.à.s"
                  },
                  {
                            "name": "Farine de maïs blanc pour le Pap",
                            "quantity": "400g"
                  },
                  {
                            "name": "Eau pour le Pap",
                            "quantity": "1 L"
                  },
                  {
                            "name": "Beurre pour le Pap",
                            "quantity": "30g"
                  },
                  {
                            "name": "Sel et poivre",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Grande sauteuse ou poêle profonde",
                  "Râpe à légumes",
                  "Casserole pour le pap",
                  "Cuillère en bois solide"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Aromates du Chakalaka : Chauffer l'huile dans une sauteuse. Faire suer l'oignon, l'ail, le gingembre et le piment pendant 4 minutes.",
                            "duration": 4
                  },
                  {
                            "order": 2,
                            "description": "Torréfier le curry : Ajouter la poudre de curry et remuer 1 minute pour épanouir les épices.",
                            "duration": 1
                  },
                  {
                            "order": 3,
                            "description": "Sauter les légumes : Ajouter les dés de poivrons et les carottes râpées. Faire sauter à feu vif 8 minutes : ils doivent rester délicatement croquants.",
                            "duration": 8
                  },
                  {
                            "order": 4,
                            "description": "Haricots : Incorporer les baked beans en boîte, saler, poivrer et laisser mijoter 5 minutes à feu doux. Laisser tiédir.",
                            "duration": 5
                  },
                  {
                            "order": 5,
                            "description": "Cuisson du Pap : Dans une casserole, porter 1L d'eau salée à ébullition. Verser la farine de maïs en pluie en fouettant.",
                            "duration": 3
                  },
                  {
                            "order": 6,
                            "description": "Tourner le Pap : Dès épaississement, réduire au feu doux et battre à la cuillère en bois 20 minutes à couvert jusqu'à pâte ferme. Incorporer le beurre.",
                            "duration": 20
                  },
                  {
                            "order": 7,
                            "description": "Servir une portion de Pap chaud surmontée d'une généreuse louche de Chakalaka épicé.",
                            "duration": 2
                  }
        ],
        suggestedAccompaniments: [
                  "Boerewors (saucisse fermière grillée)",
                  "Côtelettes d'agneau braisées au barbecue"
        ],
        practicalTips: [
                  "Le Chakalaka se prépare idéalement quelques heures à l'avance : les saveurs de curry infusent les carottes.",
                  "Râper les carottes avec une grille moyenne pour conserver une belle mâche."
        ],
        intro: "Un relish vibrant et pimenté aux carottes râpées, poivrons croquants et haricots fondants au curry, posé sur une pâte de maïs blanc fondante : l'âme du Braai sud-africain.",
        description: "Né dans les cantines des mineurs d'or des townships de Soweto et Johannesburg au siècle dernier, le Chakalaka est le symbole culinaire de l'Afrique du Sud démocratique et multiculturelle. Créé en improvisant avec les conserves et légumes disponibles combinés aux épices de curry apportées par les travailleurs indiens du Natal, il est aujourd'hui indissociable du barbecue national (le Braai)."
    },

    {
        id: "seswaa",
        title: "Seswaa",
        origin: "Botswana",
        region: "Afrique",
        image: "/images/seswaa.webp",
        prepTime: 15,
        cookTime: 180,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Bœuf avec os (jarret, queue de bœuf, paleron)",
                            "quantity": "1,5 kg"
                  },
                  {
                            "name": "Eau (pour couvrir)",
                            "quantity": "1,5 L"
                  },
                  {
                            "name": "Gros sel marin",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Grains de poivre noir entier",
                            "quantity": "1 c.à.c"
                  }
        ],
        utensils: [
                  "Cocotte en fonte lourde ou chaudron",
                  "Solide cuillère en bois ou pilon pour écraser la viande",
                  "Écumoire"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Mise en marmite : Dans une cocotte en fonte lourde, déposer les morceaux de bœuf avec os, le gros sel marin et les grains de poivre. Couvrir d'eau.",
                            "duration": 10
                  },
                  {
                            "order": 2,
                            "description": "Mijotage lent : Porter à ébullition et écumer la surface. Couvrir hermétiquement et baisser le feu au minimum. Laisser mijoter 3 heures jusqu'à ce que la viande se détache spontanément des os.",
                            "duration": 180
                  },
                  {
                            "order": 3,
                            "description": "Désosser : Retirer les os dénudés qui glissent tout seuls hors de la chair.",
                            "duration": 5
                  },
                  {
                            "order": 4,
                            "description": "Pilonnage à chaud : À même la marmite encore tiède, écraser et effilocher vigoureusement la viande avec une grande cuillère en bois solide. La chair se défait en fils tendres imbibés de jus concentré.",
                            "duration": 10
                  },
                  {
                            "order": 5,
                            "description": "Ajuster en sel et servir bien chaud.",
                            "duration": 2
                  }
        ],
        suggestedAccompaniments: [
                  "Bogobe (porridge de sorgho)",
                  "Pap de maïs",
                  "Feuilles de morogo sautées"
        ],
        practicalTips: [
                  "Règle d'or du Seswaa authentique : aucun oignon, aucune tomate, aucune épice superflue. Seuls l'os, l'eau, le sel et le temps font la magie de ce plat.",
                  "La gélatine naturelle des os et des cartilages donne tout son fondant à l'effiloché."
        ],
        intro: "Trois heures de mijotage dans un chaudron en fonte avec pour seuls compagnons l'eau et le sel marin, puis battu au pilon : la quintessence de la viande selon le peuple Tswana.",
        description: "Plat national par excellence du Botswana, le Seswaa est au cœur des grands rituels de vie : mariages traditionnels, cérémonies d'initiation, investitures de chefs et fêtes nationales. Préparé traditionnellement par les hommes dans de grands chaudrons en fonte à trois pieds sur feu de braises, il prouve que la simplicité absolue et le respect du temps créent les plus grands chefs-d'œuvre gustatifs."
    },

    {
        id: "bobotie-cap",
        title: "Bobotie du Cap",
        origin: "Afrique du Sud (Cape Malay)",
        region: "Afrique",
        image: "/images/bobotie du cap.webp",
        prepTime: 25,
        cookTime: 45,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
                  {
                            "name": "Bœuf haché (ou mélange bœuf/agneau)",
                            "quantity": "800g"
                  },
                  {
                            "name": "Oignons émincés",
                            "quantity": "2 gros"
                  },
                  {
                            "name": "Tranches de pain blanc sans croûte",
                            "quantity": "2 tranches"
                  },
                  {
                            "name": "Lait entier",
                            "quantity": "250ml"
                  },
                  {
                            "name": "Œufs",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Poudre de curry Cape Malay ou de Madras",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Curcuma moulu",
                            "quantity": "1 c.à.c"
                  },
                  {
                            "name": "Confiture d'abricot ou chutney de mangue",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Raisins secs dorés",
                            "quantity": "50g"
                  },
                  {
                            "name": "Amandes effilées",
                            "quantity": "30g"
                  },
                  {
                            "name": "Feuilles de laurier fraîches ou de citronnier",
                            "quantity": "5 feuilles"
                  },
                  {
                            "name": "Vinaigre de cidre ou jus de citron",
                            "quantity": "1 c.à.s"
                  },
                  {
                            "name": "Beurre doux",
                            "quantity": "30g"
                  },
                  {
                            "name": "Sel et poivre",
                            "quantity": "Au goût"
                  }
        ],
        utensils: [
                  "Plat à gratin beurré",
                  "Grande sauteuse",
                  "Fouet à main",
                  "Four"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Imbiber le pain : Verser le lait sur les tranches de pain dans une assiette creuse. Laisser tremper 5 minutes, essorer le pain entre les mains et réserver le lait pour l'appareil supérieur.",
                            "duration": 5
                  },
                  {
                            "order": 2,
                            "description": "Suer les oignons : Faire fondre le beurre dans une sauteuse, ajouter les oignons émincés et cuire 6 minutes jusqu'à tendreté.",
                            "duration": 6
                  },
                  {
                            "order": 3,
                            "description": "Épices : Ajouter le curry, le curcuma, le sel et le poivre. Remuer 1 minute pour torréfier.",
                            "duration": 1
                  },
                  {
                            "order": 4,
                            "description": "Cuisson viande : Ajouter le bœuf haché en l'émiettant. Cuire 8 minutes. Incorporer le pain essoré, la confiture d'abricot, le vinaigre et les raisins secs. Cuire 5 minutes.",
                            "duration": 10
                  },
                  {
                            "order": 5,
                            "description": "Montage : Préchauffer le four à 180°C. Tasser la viande dans le plat à gratin beurré.",
                            "duration": 5
                  },
                  {
                            "order": 6,
                            "description": "Crème de couverture : Battre les œufs avec le lait réservé, sel et poivre. Verser sur la viande. Piquer les feuilles de laurier dans la crème et parsemer d'amandes effilées.",
                            "duration": 5
                  },
                  {
                            "order": 7,
                            "description": "Cuisson four : Cuire 35 à 40 minutes à 180°C jusqu'à ce que la crème soit prise et dorée. Laisser tiédir 10 minutes avant de servir.",
                            "duration": 40
                  }
        ],
        suggestedAccompaniments: [
                  "Geelrys (riz jaune au curcuma et raisins secs)",
                  "Chutney de mangue",
                  "Salade fraîche"
        ],
        practicalTips: [
                  "Le contraste entre la viande savoureuse, les raisins doux, le chutney acidulé et le flan soyeux aux œufs est la signature du Bobotie.",
                  "Les feuilles de citronnier ou de laurier piquées à la surface diffusent leur parfum délicat dans la crème."
        ],
        intro: "Un hachis de bœuf parfumé au curry doux, curcuma et fruits secs, doré sous une crème aux œufs fondante parsemée de feuilles de laurier : le plat national métissé du Cap.",
        description: "Le Bobotie est le plat le plus emblématique de la culture Cape Malay d'Afrique du Sud, issue des esclaves et exilés javanais, malais et malgaches arrivés au Cap au XVIIe siècle. Ce gratin sucré-salé épicé incarne le métissage unique de la péninsule du Cap, où les épices indonésiennes rencontrent les traditions pastorales africaines."
    },

    {
        id: "ful-medames",
        title: "Ful Medames",
        origin: "Égypte / Soudan (Vallée du Nil)",
        region: "Afrique",
        image: "/images/Ful-medames.jpeg",
        prepTime: 20,
        cookTime: 120,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
                  {
                            "name": "Fèves sèches entières (petites fèves d'Égypte / Ful)",
                            "quantity": "400g"
                  },
                  {
                            "name": "Lentilles corail (pour épaissir)",
                            "quantity": "2 c.à.s"
                  },
                  {
                            "name": "Gousses d'ail écrasées",
                            "quantity": "3 gousses"
                  },
                  {
                            "name": "Huile d'olive extra-vierge ou huile de lin (Zayt Harr)",
                            "quantity": "4 c.à.s"
                  },
                  {
                            "name": "Cumin moulu frais",
                            "quantity": "2 c.à.c"
                  },
                  {
                            "name": "Jus de citrons frais",
                            "quantity": "2 citrons"
                  },
                  {
                            "name": "Tomates fraîches concassées",
                            "quantity": "2 pièces"
                  },
                  {
                            "name": "Persil plat frais ciselé",
                            "quantity": "1/2 botte"
                  },
                  {
                            "name": "Sel fin",
                            "quantity": "1 c.à.c"
                  }
        ],
        utensils: [
                  "Casserole profonde à fond épais ou mijoteuse",
                  "Presse-purée ou fourchette",
                  "Presse-citron"
        ],
        steps: [
                  {
                            "order": 1,
                            "description": "Trempage : Faire tremper les fèves sèches dans l'eau froide au moins 12 heures (une nuit). Égoutter et rincer.",
                            "duration": 10
                  },
                  {
                            "order": 2,
                            "description": "Cuisson douce : Déposer les fèves réhydratées et les 2 cuillères de lentilles corail dans une casserole profonde. Couvrir d'eau froide (5 cm au-dessus des fèves). Porter à ébullition, puis baisser au minimum absolu, couvrir hermétiquement et cuire 2 à 3 heures jusqu'à fondant complet.",
                            "duration": 120
                  },
                  {
                            "order": 3,
                            "description": "Écraser partiellement : À l'aide d'un presse-purée, écraser la moitié des fèves pour lier le bouillon en velouté, en gardant l'autre moitié entière.",
                            "duration": 5
                  },
                  {
                            "order": 4,
                            "description": "Assaisonnement : Incorporer le cumin moulu, l'ail écrasé, le sel et le jus de citron frais. Bien mélanger.",
                            "duration": 3
                  },
                  {
                            "order": 5,
                            "description": "Dressage : Verser dans des bols chauds, garnir de dés de tomates fraîches, de persil ciselé et arroser généreusement d'huile d'olive vierge.",
                            "duration": 5
                  }
        ],
        suggestedAccompaniments: [
                  "Pain pita baladi égyptien chaud",
                  "Œufs durs ou frits",
                  "Pickles saumurés (Torshi)"
        ],
        practicalTips: [
                  "Ne salez jamais les fèves en début de cuisson : le sel durcit la peau des légumineuses.",
                  "Le cumin est essentiel tant pour le goût que pour favoriser une digestion optimale."
        ],
        intro: "Mijoté depuis l'époque des Pharaons dans les ruelles du Caire : un bol fumant de fèves fondantes au cumin, citron pressé et filet d'huile d'olive vierge.",
        description: "Le Ful Medames est sans doute le plus vieux plat cuisiné encore consommé quotidiennement au monde : des traces de fèves ainsi apprêtées ont été découvertes dans les tombes de la XIIe dynastie des Pharaons. Devenu le petit-déjeuner national rassembleur du Caire à Khartoum, il apporte fibres, protéines végétales pures et énergie durable."
    },

        {
        id: "couscous-berbere-7-legumes",
        title: "Couscous Berbère aux 7 Légumes",
        origin: "Maghreb / Sahara (Patrimoine Amazigh)",
        region: "Afrique",
        image: "/images/couscous-aux-sept-legumes.jpg",
        prepTime: 40,
        cookTime: 70,
        servings: 6,
        difficulty: "Moyen",
        tags: ["viande"],
        ingredients: [
            { name: "Grains de couscous moyen de blé dur", quantity: "500g" },
            { name: "Épaule ou gigot d'agneau en morceaux", quantity: "800g" },
            { name: "Pois chiches trempés la veille", quantity: "150g" },
            { name: "Carottes", quantity: "3" },
            { name: "Courgettes", quantity: "3" },
            { name: "Navets blancs", quantity: "2" },
            { name: "Courge rouge / potiron", quantity: "300g" },
            { name: "Chou blanc", quantity: "1/4 de tête" },
            { name: "Tomates mûres concassées", quantity: "3" },
            { name: "Oignons émincés", quantity: "2" },
            { name: "Huile d'olive et Smen (beurre clarifié)", quantity: "3 c.à.s" },
            { name: "Épices (Ras el Hanout, gingembre, curcuma, safran)", quantity: "2 c.à.s" },
            { name: "Coriandre et persil frais", quantity: "1 bouquet ficelé" },
            { name: "Sel et poivre noir", quantity: "à goût" }
        ],
        utensils: [
            "Couscoussier traditionnel (marmite et passoire vapeur)",
            "Gsaa (grand plat large en bois ou terre cuite)",
            "Écumoire",
            "Louche"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation du bouillon : Dans la marmite du couscoussier, faire dorer l'agneau avec huile d'olive, oignons et épices. Ajouter les tomates concassées, les pois chiches et le bouquet d'herbes. Couvrir de 2 litres d'eau bouillante et porter à ébullition.",
                duration: 20
            },
            {
                order: 2,
                description: "Premier passage vapeur de la semoule : Dans la Gsaa, humecter la semoule d'un peu d'eau salée et d'un filet d'huile. Rouler les grains entre les paumes pour aérer. Déposer dans le haut du couscoussier et cuire à la vapeur 20 minutes.",
                duration: 20
            },
            {
                order: 3,
                description: "Aération de la semoule : Reverser la semoule dans la Gsaa, arroser d'eau froide salée, détacher délicatement les grains à l'écumoire ou aux doigts. Laisser reposer 10 minutes pour absorber l'humidité.",
                duration: 10
            },
            {
                order: 4,
                description: "Ajout des légumes fermes : Ajouter au bouillon de viande les carottes, les navets et le chou blanc. Mijoter 20 minutes à feu moyen.",
                duration: 20
            },
            {
                order: 5,
                description: "Deuxième passage vapeur : Remettre la semoule dans le haut du couscoussier pour 20 minutes de cuisson vapeur supplémentaire.",
                duration: 20
            },
            {
                order: 6,
                description: "Ajout des légumes tendres : Incorporer les courgettes et les tranches de potiron dans le bouillon.",
                duration: 10
            },
            {
                order: 7,
                description: "Troisième passage vapeur et finition : Dernière aération avec un peu d'eau et une noisette de Smen ou beurre frais, puis 10 minutes de vapeur finale.",
                duration: 10
            },
            {
                order: 8,
                description: "Dressage dans la Gsaa : Verser la semoule cuite dans le plat, incorporer le Smen ou beurre. Déposer la viande au centre, disposer les 7 légumes en rayons tout autour, parsemer de pois chiches et arroser d'une louche de bouillon.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Bouillon épicé en saucière",
            "Harissa délayée",
            "Lait fermenté (Lben)"
        ],
        practicalTips: [
            "Le secret de la semoule amazighe réside dans le travail des mains : rouler délicatement les grains entre les paumes pour obtenir une texture vaporeuse.",
            "Les 7 légumes symbolisent l'abondance, la fertilité de la terre et la baraka dans la tradition ancestrale berbère."
        ],
        intro: "Inscrit au patrimoine immatériel de l'UNESCO : une semoule cuite à la vapeur trois fois, gorgée d'un bouillon safrané aux sept légumes du soleil et agneau fondant.",
        description: "Le couscous est l'invention culinaire majeure des peuples Berbères (Amazighs) d'Afrique du Nord, attestée archéologiquement depuis l'Antiquité numide. Ce plat universel de partage, préparé dans une grande Gsaa commune, symbolise la \"Baraka\" (la bénédiction) et le rassemblement de la famille autour de la terre nourricière."
    },


    // ────────────────────────────────────────────────
    //  GRILLADES & BARBECUES DU MONDE AFRICAIN
    // ────────────────────────────────────────────────

    {
        id: "churrasco-bresilien",
        title: "Churrasco Brésilien",
        origin: "Brésil",
        region: "Amérique du Sud",
        image: "/images/churrasco-bresilien.webp",
        prepTime: 30,
        cookTime: 40,
        servings: 6,
        difficulty: "Moyen",
        tags: ["viande", "grillades"],
        ingredients: [
            { name: "Picanha (aiguillette baronne de bœuf)", quantity: "1,2 kg" },
            { name: "Linguiça calabresa (saucisse fumée)", quantity: "400g" },
            { name: "Côtes d'agneau", quantity: "600g" },
            { name: "Sel de mer grossier", quantity: "3 c.à.s" },
            { name: "Ail", quantity: "4 gousses" },
            { name: "Vin blanc sec", quantity: "100ml" },
            { name: "Huile d'olive", quantity: "4 c.à.s" },
            { name: "Chimichurri frais", quantity: "pour servir" },
            { name: "Vinaigrette de tomate (Vinagrete)", quantity: "pour servir" }
        ],
        utensils: [
            "Brochettes métalliques larges (espeto)",
            "Barbecue à charbon de bois (churrasqueira)",
            "Pince longue",
            "Couteau à viande tranchant",
            "Planche de découpe"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation de la Picanha : Laisser la viande à température ambiante 30 minutes. Inciser la couche de gras en croisillons sans entailler la chair. Plier en U la picanha, gras vers l'extérieur, et enfiler sur la brochette large. Saler généreusement de sel grossier sur toutes les faces.",
                duration: 10
            },
            {
                order: 2,
                description: "Allumage du feu : Préparer un feu de braises vives avec charbon de bois de qualité. Attendre que les braises soient blanches et sans flamme vive (30–40 min après allumage). Le Churrasco se cuit sur braises, jamais sur flammes directes.",
                duration: 35
            },
            {
                order: 3,
                description: "Grillade de la Picanha : Placer les brochettes à 20 cm des braises. Cuire 15 minutes côté gras, le gras doit fondre et s'enflammer légèrement pour aromatiser. Retourner, cuire 10 minutes côté chair pour saignant, 15 minutes pour à point.",
                duration: 25
            },
            {
                order: 4,
                description: "Découpe à la table : Dans la tradition Churrascaria, trancher finement les extrémités cuites, les déposer dans les assiettes, puis remettre la brochette sur le feu pour la suite. Répéter jusqu'à consommer toute la pièce.",
                duration: 5
            },
            {
                order: 5,
                description: "Cuisson de la linguiça et des côtes : Griller la saucisse entière 20 minutes en la tournant régulièrement. Les côtes d'agneau, marinées huile-ail-vin blanc, cuisent 8 minutes par face.",
                duration: 25
            },
            {
                order: 6,
                description: "Service Rodízio : Dresser les viandes sur une grande planche de bois. Servir avec le chimichurri, la vinagrete fraîche (tomates-oignons-poivrons), le pain de manioc (farofa) et le riz brésilien.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Farofa (chapelure de manioc torréfiée)",
            "Riz blanc brésilien",
            "Feijão tropeiro (haricots à la farine)",
            "Pão de queijo (pain au fromage)",
            "Caïpirinha"
        ],
        practicalTips: [
            "La Picanha est la pièce reine du Churrasco. Son identité tient à son épaisse couche de gras : ne jamais la supprimer avant cuisson, elle est source d'arôme et de jutosité.",
            "L'unique assaisonnement traditionnel est le sel grossier. Éviter les marinades complexes qui masquent la qualité de la viande.",
            "La température des braises doit être constante et vive. Un ventail (abano) permet de raviver les braises sans ajouter de charbon."
        ],
        intro: "Au Brésil, le feu est une philosophie. La Picanha trônant sur sa brochette, le sel grossier pour unique parure, révèle la noblesse absolue d'une viande d'exception.",
        description: "Le Churrasco est l'art du feu brésilien, héritage direct des gauchos des Pampas qui, au XVIIIe siècle, faisaient rôtir de grandes pièces de bœuf sur des brochettes en bois. Cette tradition, profondément influencée par les esclaves africains qui maîtrisaient la cuisson des viandes sur braises, s'est codifiée en un rituel social — la Churrasqueira — qui rassemble famille et amis tout au long du dimanche. Le Churrasco est indissociable de l'identité nationale brésilienne.",
        relatedRecipes: ["feijoada", "anticuchos", "jerk-jamaicain"]
    },

    {
        id: "braai-sud-africain",
        title: "Braai Sud-Africain",
        origin: "Afrique du Sud",
        region: "Afrique",
        image: "/images/braai-sud-africain.webp",
        prepTime: 30,
        cookTime: 45,
        servings: 6,
        difficulty: "Facile",
        tags: ["viande", "grillades"],
        ingredients: [
            { name: "Boerewors (saucisse fermière épicée)", quantity: "800g" },
            { name: "Côtes de mouton", quantity: "1 kg" },
            { name: "Poulet (morceaux)", quantity: "800g" },
            { name: "Épices Braai (coriandre moulue, clou de girofle, noix de muscade)", quantity: "3 c.à.s" },
            { name: "Vinaigre de cidre", quantity: "2 c.à.s" },
            { name: "Huile de tournesol", quantity: "3 c.à.s" },
            { name: "Oignons", quantity: "2" },
            { name: "Ail", quantity: "4 gousses" },
            { name: "Sel et poivre", quantity: "à goût" },
            { name: "Bois de feu (rooikrans, buchu, mopane)", quantity: "pour braises" }
        ],
        utensils: [
            "Grille de Braai en fonte",
            "Braaistand (support de grillade)",
            "Pince longue",
            "Pinceau de basting"
        ],
        steps: [
            {
                order: 1,
                description: "Marinade des viandes (idéalement la veille) : Préparer une marinade simple avec huile, vinaigre, ail écrasé, épices braai. Badigeonner les côtes de mouton et le poulet. Laisser mariner 2 heures minimum, ou toute la nuit au réfrigérateur.",
                duration: 15
            },
            {
                order: 2,
                description: "Allumage du feu avec bois : Le Braai traditionnel se fait obligatoirement au bois, jamais au gaz. Allumer le feu 45–60 minutes à l'avance. Les Sud-Africains utilisent des essences locales (Rooikrans, Mopane) pour parfumer la viande. Attendre des braises stables et rouges.",
                duration: 45
            },
            {
                order: 3,
                description: "Grillade du Boerewors en spirale : Placer la saucisse enroulée entière sur la grille, côté épais du premier. Cuire 8 minutes par face sans la piquer — le jus doit rester enfermé. Le Boerewors se sert rosé à cœur.",
                duration: 20
            },
            {
                order: 4,
                description: "Côtes de mouton et poulet : Griller les côtes 12–15 minutes par face en les badigeonnant régulièrement de marinade. Le poulet 15 min par face, à zone de chaleur indirecte pour éviter de brûler la peau avant la cuisson à cœur.",
                duration: 30
            },
            {
                order: 5,
                description: "Le Braai est un événement social — les invités se rassemblent autour du feu avec une bière locale (Castle Lager, Windhoek). Servir les viandes au fur et à mesure, directement depuis la grille.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Pap & Chakalaka (maïs et relish épicée)",
            "Braaibroodjies (sandwichs grillés tomate-fromage)",
            "Salade de pommes de terre à la mayonnaise",
            "Koeksisters (beignets tressés)",
            "Bière Castle Lager"
        ],
        practicalTips: [
            "La règle d'or du Braai : jamais de gaz, toujours le bois. Les Sud-Africains considèrent le gaz comme une insulte à la tradition.",
            "Le Boerewors ne doit JAMAIS être piqué avant ou pendant la cuisson. Sa farce épicée traditionnelle (30% de gras minimum) le rend juteux naturellement.",
            "L'essence du bois de feu influence le goût — le Mopane donne un arôme doux et fruité, le Rooikrans un arôme plus puissant."
        ],
        intro: "En Afrique du Sud, le Braai n'est pas qu'un repas — c'est un acte de fraternité national. Le bois crépite, la bière coule, et les frontières sociales disparaissent autour des braises.",
        description: "Le Braai (de l'afrikaans 'braaivleis', viande grillée) est la pratique culinaire la plus emblématique d'Afrique du Sud, transcendant les barrières culturelles, linguistiques et raciales dans un pays à l'histoire complexe. Cette tradition de cuisson sur bois remonte aux premières communautés San, Khoikhoi et aux colons voortrekkers du XVIIe siècle, qui maîtrisaient l'art de rôtir les viandes du veldt sur des braises de bois indigène. Le 24 septembre, Jour du Patrimoine national, est officieusement appelé 'Braai Day' — une invitation à tous les Sud-Africains à faire un feu ensemble.",
        relatedRecipes: ["chakalaka-pap", "seswaa", "bobotie-cap", "suya-chanchanga"]
    },

    {
        id: "jerk-jamaicain",
        title: "Jerk Jamaïcain",
        origin: "Jamaïque",
        region: "Caraïbes et Antilles",
        image: "/images/jerk-jamaicain.jpg",
        prepTime: 30,
        cookTime: 60,
        servings: 4,
        difficulty: "Moyen",
        tags: ["volaille", "grillades"],
        ingredients: [
            { name: "Poulet entier découpé (ou pilons)", quantity: "1,5 kg" },
            { name: "Piments Scotch Bonnet (habanero)", quantity: "3–5 (selon tolérance)" },
            { name: "Oignons verts (tiges et bulbes)", quantity: "6" },
            { name: "Ail", quantity: "5 gousses" },
            { name: "Gingembre frais", quantity: "4 cm" },
            { name: "Allspice (poivre de la Jamaïque / piment doux)", quantity: "2 c.à.s" },
            { name: "Thym frais", quantity: "4 branches" },
            { name: "Cannelle", quantity: "1/2 c.à.c" },
            { name: "Noix de muscade", quantity: "1/4 c.à.c" },
            { name: "Sauce soja", quantity: "3 c.à.s" },
            { name: "Jus de citron vert", quantity: "2 c.à.s" },
            { name: "Huile de tournesol", quantity: "2 c.à.s" },
            { name: "Cassonade brune", quantity: "1 c.à.s" },
            { name: "Sel", quantity: "1 c.à.c" }
        ],
        utensils: [
            "Blender ou mixeur",
            "Sac zip ou plat creux pour marinade",
            "Barbecue à charbon avec couvercle (ou four)",
            "Pince longue",
            "Thermomètre de cuisson"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation du Jerk Marinade : Mixer les piments Scotch Bonnet (avec les graines pour le feu), oignons verts, ail, gingembre, allspice, thym, cannelle, muscade, sauce soja, jus de citron vert, huile et cassonade. Obtenir une pâte lisse et très parfumée. Attention : les Scotch Bonnet sont parmi les piments les plus forts au monde — porter des gants pour les manipuler.",
                duration: 10
            },
            {
                order: 2,
                description: "Marinage du poulet : Inciser profondément chaque morceau de poulet avec la pointe d'un couteau. Enduire généreusement de marinade Jerk en pénétrant les incisions. Couvrir hermétiquement et laisser mariner au minimum 4 heures — idéalement 24 heures au réfrigérateur.",
                duration: 15
            },
            {
                order: 3,
                description: "Préparation du feu au bois de Piment (Pimento Wood) : La tradition jamaïcaine utilise les branches et feuilles du Pimento (allspice tree) pour fumer la viande. À défaut, ajouter des copeaux de bois de cerisier ou de pommier sur les braises pour l'arôme fumé caractéristique.",
                duration: 30
            },
            {
                order: 4,
                description: "Cuisson lente au Jerk Pan : Placer le poulet côté peau vers le bas sur la grille à chaleur indirecte. Couvrir avec le couvercle ou une feuille aluminium. Cuire 40 minutes à chaleur indirecte (180°C), puis 15–20 minutes à chaleur directe pour caraméliser la peau.",
                duration: 60
            },
            {
                order: 5,
                description: "Découpe et service : La température interne du poulet doit atteindre 74°C. Hacher chaque morceau en portions à la machette (tradition jamaïcaine). Servir immédiatement avec rice & peas et les accompagnements traditionnels.",
                duration: 5
            }
        ],
        suggestedAccompaniments: [
            "Rice & Peas (riz aux haricots rouges et lait de coco)",
            "Festival (beignets sucrés frits)",
            "Bammy (galette de manioc grillée)",
            "Salade de chou caraïbéenne",
            "Punch planteur jamaïcain"
        ],
        practicalTips: [
            "L'Allspice (piment doux ou poivre de la Jamaïque) est l'ingrédient irremplaçable du Jerk. Ce sont les baies séchées du Pimenta dioica, arbre endémique jamaïcain, qui renferment à la fois cannelle, girofle et muscade.",
            "Plus la marinade est longue, plus les saveurs pénètrent en profondeur. 24 heures est le standard des Jerk stands de Kingston.",
            "Si vous n'avez pas de barbecue, le Jerk peut se préparer au four : 45 min à 200°C, puis 15 min en mode gril. Le fumé sera moins présent mais les saveurs resteront intenses."
        ],
        intro: "Né dans les montagnes jamaïcaines où les Marrons fuyaient l'esclavage, le Jerk porte en lui la résistance, la liberté et les épices les plus ardentes des Caraïbes.",
        description: "Le Jerk est l'héritage direct des Marrons jamaïcains — les esclaves africains évadés qui, dès le XVIIe siècle, se réfugièrent dans les Blue Mountains inaccessibles. Pour conserver la viande sans réfrigération et masquer les odeurs de cuisson, ils développèrent cette technique unique de marinade ultra-épicée à l'Allspice et piments Scotch Bonnet, combinée à une cuisson lente dans des fosses couvertes de Pimento Wood. Le Jerk incarne la résilience africaine et la créativité culinaire née de la nécessité et de la résistance.",
        relatedRecipes: ["griot-haitien", "coucou-flying-fish", "callaloo", "churrasco-bresilien"]
    },

    {
        id: "barbecue-carolines",
        title: "Barbecue des Carolines",
        origin: "Carolines du Nord et du Sud, États-Unis",
        region: "Amérique du Nord",
        image: "/images/barbecue-des-carolines.webp",
        prepTime: 45,
        cookTime: 480,
        servings: 8,
        difficulty: "Difficile",
        tags: ["viande", "grillades"],
        ingredients: [
            { name: "Épaule de porc (Boston Butt, os inclus)", quantity: "3–4 kg" },
            { name: "Sel de mer grossier", quantity: "3 c.à.s" },
            { name: "Sucre brun (cassonade)", quantity: "2 c.à.s" },
            { name: "Paprika fumé", quantity: "2 c.à.s" },
            { name: "Poivre noir grossièrement moulu", quantity: "1 c.à.s" },
            { name: "Ail en poudre", quantity: "1 c.à.s" },
            { name: "Piment de Cayenne", quantity: "1/2 c.à.c" },
            { name: "Moutarde jaune (pour badigeonner)", quantity: "3 c.à.s" },
            { name: "Vinaigre de cidre (Mop sauce / Eastern Carolina style)", quantity: "200ml" },
            { name: "Piment broyé (Mop)", quantity: "1 c.à.c" },
            { name: "Sel (Mop)", quantity: "1 c.à.c" },
            { name: "Eau chaude (Mop)", quantity: "200ml" },
            { name: "Copeaux de bois de hickory (noyer américain)", quantity: "500g (trempés 1h)" }
        ],
        utensils: [
            "Smoker (fumoir) ou barbecue à couvercle adapté",
            "Thermomètre de cuisson à sonde",
            "Pinceau de basting",
            "Gants de protection thermique",
            "Griffes à effilocher (Bear Claws)"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation du Dry Rub : Mélanger sel, cassonade, paprika fumé, poivre, ail en poudre et cayenne. Badigeonner l'épaule de porc de moutarde jaune (elle sert de 'colle'). Enduire généreusement de Dry Rub sur toutes les faces. Emballer et réfrigérer 12 heures minimum (overnight).",
                duration: 20
            },
            {
                order: 2,
                description: "Mise en température : Sortir la viande 1 heure avant cuisson. Préparer le fumoir à 110–120°C (cuisson basse et lente). Ajouter les copeaux de hickory trempés sur les braises pour créer la fumée caractéristique.",
                duration: 30
            },
            {
                order: 3,
                description: "Cuisson Low & Slow (7–8 heures) : Placer l'épaule côté gras vers le haut. Maintenir 110–120°C en permanence. Préparer la Mop Sauce (vinaigre + eau + piment + sel) et badigeonner la viande toutes les 90 minutes pour conserver l'humidité et développer l'écorce (bark) caractéristique.",
                duration: 480
            },
            {
                order: 4,
                description: "Le Stall : entre 65°C et 75°C internes, la température stagne 1–2 heures (phénomène d'évaporation). C'est normal — ne pas augmenter le feu. Pour accélérer, emballer la viande dans du papier boucher (Butcher Paper) à partir de 65°C.",
                duration: 30
            },
            {
                order: 5,
                description: "Température finale : La cuisson est terminée quand la sonde interne atteint 95–98°C et qu'elle s'enfonce sans résistance (comme du beurre). Retirer du feu, envelopper dans du papier boucher et laisser reposer 45–60 minutes dans une glacière.",
                duration: 60
            },
            {
                order: 6,
                description: "Effilochage (Pulling) : À la main ou avec les Bear Claws, effilocher la viande en longs fils. Retirer l'os et les portions de gras indésirables. Mélanger l'effiloché avec quelques cuillerées de sauce vinaigrée. Servir immédiatement.",
                duration: 15
            }
        ],
        suggestedAccompaniments: [
            "Coleslaw (salade de chou crémeuse)",
            "Cornbread (pain de maïs)",
            "Macaroni and Cheese",
            "Pickles de cornichons",
            "Sauce BBQ Eastern Carolina ou Western Carolina"
        ],
        practicalTips: [
            "Le Carolina BBQ est une philosophie de patience : Low & Slow (bas et lent) est la règle absolue. Toute précipitation produit une viande sèche et dure.",
            "L'Eastern Carolina Sauce (vinaigre pur + piment + sel) sans tomate est l'originale. La Western Carolina ajoute de la moutarde et un peu de tomate. Les deux styles ont leurs partisans fanatiques — ne pas mélanger les genres dans un repas !",
            "Le hickory (noyer américain) est l'essence de bois traditionnelle. Le fruitier (pommier, cerisier) donne un arôme plus doux, le chêne un arôme neutre et polyvalent.",
            "La moutarde comme colle pour le rub est une astuce de pitmaster : elle disparaît totalement à la cuisson mais aide à former une belle écorce (bark) croustillante."
        ],
        intro: "L'acte de foi du pitmaster : une épaule de porc abandonnée 8 heures à la lente caresse d'une fumée de hickory — naît alors le Pulled Pork, monument de la cuisine du Sud américain.",
        description: "Le Barbecue des Carolines est probablement la forme la plus ancienne de barbecue américain, directement héritée des techniques de cuisson africaines et amérindiennes. Les esclaves africains réduits en servitude dans les plantations de tabac des Carolines ont perpétué leurs traditions de cuisson dans des fosses, devenant les maîtres incontestés de l'art du feu dans les plantations. Leurs 'Pit Barbecue' du dimanche sont devenus le fondement du Barbecue américain tel qu'il est connu aujourd'hui. La Caroline du Nord et celle du Sud se disputent encore la paternité de la meilleure sauce — vinaigre pur vs moutarde-tomate.",
        relatedRecipes: ["jambalaya", "hoppin-john", "griot-haitien", "jerk-jamaicain"]
    },

    {
        id: "suya-chanchanga",
        title: "Suya & Chanchanga",
        origin: "Afrique de l'Ouest & Centrale",
        aliases: ["Kyinkyinga","Tsire","Brochettes Suya"],
        region: "Afrique",
        image: "/images/suya-chanchanga.webp",
        prepTime: 30,
        cookTime: 20,
        servings: 4,
        difficulty: "Moyen",
        tags: ["viande", "grillades"],
        ingredients: [
            { name: "Bœuf (faux-filet ou bavette), tranché très fin", quantity: "600g" },
            { name: "Arachides grillées réduites en poudre (Kuli-kuli)", quantity: "100g" },
            { name: "Assaisonnement 100% naturel (soumbala de néré moulu & sel marin pur)", quantity: "1 c.à.s" },
            { name: "Gingembre en poudre", quantity: "1 c.à.c" },
            { name: "Piment de Cayenne", quantity: "1 c.à.c" },
            { name: "Paprika doux", quantity: "1 c.à.c" },
            { name: "Ail en poudre", quantity: "1 c.à.c" },
            { name: "Oignon séché en poudre", quantity: "1 c.à.c" },
            { name: "Poivre cubèbe ou poivre de Penja", quantity: "1/2 c.à.c" },
            { name: "Huile d'arachide pure", quantity: "2 c.à.s" },
            { name: "Oignon rouge émincé", quantity: "1 (pour servir)" },
            { name: "Tomates fraîches en quartiers", quantity: "2 (pour servir)" },
            { name: "Piment frais (pour servir)", quantity: "à goût" }
        ],
        utensils: [
            "Brochettes en bois (trempées 30 min)",
            "Barbecue à charbon ou plancha très chaude",
            "Pince longue",
            "Pinceau à badigeonner"
        ],
        steps: [
            {
                order: 1,
                description: "Préparation du Yaji authentique et 100% naturel : Mixer les arachides grillées en poudre fine (Kuli-kuli). Mélanger avec le gingembre, le piment de Cayenne, le paprika doux, l'ail et l'oignon en poudre, le poivre cubèbe, le sel marin pur et le soumbala (néré fermenté traditionnel). Ce mélange ancestral confère une note umami profonde et puissante, sans aucun cube de bouillon industriel ni additif chimique.",
                duration: 10
            },
            {
                order: 2,
                description: "Tranchage et préparation de la viande : Trancher le bœuf en lamelles très fines (2 à 3 mm) perpendiculairement aux fibres. Huiler légèrement chaque lamelle au pinceau. Enrober généreusement de poudre Yaji naturelle sur les deux faces en pressant avec la paume pour faire adhérer les épices. Enfiler sur les brochettes en accordéon serré.",
                duration: 15
            },
            {
                order: 3,
                description: "Grillade sur charbon ardent : Les braises doivent être très chaudes et rougeoyantes (190–200°C). Griller les brochettes 3–4 minutes par face, en badigeonnant d'un filet d'huile d'arachide à mi-cuisson. La viande doit développer une croûte d'épices croustillante et légèrement toastée.",
                duration: 10
            },
            {
                order: 4,
                description: "La technique Chanchanga : Dans la variante camerounaise, retirer les brochettes des braises alors qu'elles sont encore juteuses, les rouler dans un supplément de Yaji frais, puis les replacer 1 minute sur les braises vives. Ce double enrobage crée une croûte d'épices encore plus intense et savoureuse.",
                duration: 10
            },
            {
                order: 5,
                description: "Service de rue traditionnel : Servir immédiatement dans du papier kraft avec des rondelles d'oignons rouges piquants, des quartiers de tomates fraîches et une coupelle de Yaji naturel supplémentaire à saupoudrer.",
                duration: 3
            }
        ],
        suggestedAccompaniments: [
            "Pain de manioc ou pain traditionnel",
            "Épis de maïs grillé aux braises",
            "Jus d'hibiscus (Bissap) ou jus de gingembre frais",
            "Oignons rouges crus et piment frais"
        ],
        practicalTips: [
            "Initiative Santé 100% Naturel : Bannissez les cubes de bouillon industriels (Maggi, Jumbo) bourrés de glutamate monosodique et de sel raffiné. L'association traditionnelle du Kuli-kuli (arachide) et du soumbala (néré fermenté) crée un umami naturel prodigieux tout en préservant le système cardiovasculaire.",
            "Le Kuli-kuli (poudre d'arachide dégraissée et torréfiée) est irremplaçable : il absorbe les sucs de cuisson et forme la croûte croustillante emblématique du Suya.",
            "La viande doit être tranchée ultra-fine (2 à 3 mm) pour saisir en quelques minutes sur le feu sans sécher.",
            "La Chanchanga camerounaise pousse l'intensité à son paroxysme grâce au double trempage dans les épices."
        ],
        intro: "Le soir tombe sur Lagos et Douala, la fumée s'élève des barbecues de rue, les arômes d'arachide et de piment enveloppent la nuit — la Suya n'est pas un plat, c'est un rendez-vous.",
        description: "La Suya est la brochette sacrée de l'Afrique de l'Ouest, née chez les peuples Haoussa et Fula du nord du Nigéria avant de conquérir tout le continent. Le Yaji, son mélange d'épices à base de Kuli-kuli (arachides grillées en poudre), est un secret jalousement gardé par chaque mallam (maître grilleur) — certaines recettes familiales se transmettent sur plusieurs générations. La Chanchanga est la déclinaison camerounaise de cette tradition, avec un enrobage d'épices redoublé qui lui confère un caractère plus intense. Ces brochettes sont aujourd'hui un marqueur identitaire fort de la jeunesse africaine urbaine.",
        relatedRecipes: ["braai-sud-africain", "anticuchos", "jerk-jamaicain", "churrasco-bresilien"]
    },

    // ────────────────────────────────────────────────
    //  DESSERTS
    // ────────────────────────────────────────────────
    {
        id: 'puff-puff',
        title: 'Puff-Puff',
        origin: "Afrique de l'Ouest & Centrale",
        aliases: ["Bofrot","Gbofloto","Mikate","Botokoin","Kala"],
        region: 'Afrique',
        image: '/images/puff-puff.jpg',
        prepTime: 15,
        cookTime: 20,
        servings: 6,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Farine de blé', quantity: '3 tasses (375g)' },
            { name: 'Levure boulangère sèche', quantity: '2 c.à.c (1 sachet)' },
            { name: 'Sucre', quantity: '1/2 tasse' },
            { name: 'Eau tiède', quantity: '1½ à 2 tasses' },
            { name: 'Sel', quantity: '1/2 c.à.c' },
            { name: 'Noix de muscade moulue', quantity: '1/2 c.à.c' },
            { name: 'Huile végétale', quantity: 'Pour la friture' }
        ],
        utensils: ['Grand bol', 'Marmite ou casserole profonde', 'Cuillère à soupe', 'Papier absorbant'],
        steps: [
            { order: 1, description: 'Dans un grand bol, mélanger la farine, le sucre, le sel et la noix de muscade. Créer un puits au centre.', duration: 3 },
            { order: 2, description: 'Délayer la levure dans l\'eau tiède pendant 5 minutes jusqu\'à ce qu\'elle mousse. Verser dans le puits.', duration: 5 },
            { order: 3, description: 'Mélanger vigoureusement jusqu\'à obtenir une pâte lisse et épaisse sans grumeaux. Couvrir d\'un linge propre.', duration: 5 },
            { order: 4, description: 'Laisser lever la pâte dans un endroit chaud pendant 1h à 1h30, jusqu\'à ce qu\'elle ait doublé de volume.', duration: 90 },
            { order: 5, description: 'Chauffer l\'huile à feu moyen (175°C). Tester avec une goutte de pâte : elle doit remonter immédiatement en surface.', duration: 5 },
            { order: 6, description: 'Former des boules de pâte en pressant entre le pouce et l\'index et les faire tomber délicatement dans l\'huile.', duration: 3 },
            { order: 7, description: 'Frire en retournant régulièrement pendant 3-4 minutes jusqu\'à coloration dorée uniforme.', duration: 15 },
            { order: 8, description: 'Égoutter sur du papier absorbant. Servir chauds, nature ou roulés dans du sucre glace.' }
        ],
        practicalTips: [
            'La levée est le secret : une pâte bien fermentée donnera des puff-puff légers et creux à l\'intérieur.',
            'L\'huile doit être à bonne température : trop froide = puff-puff gras ; trop chaude = brûlés dehors et crus dedans.',
            'La pâte doit être épaisse mais coulante. Ajouter de l\'eau si nécessaire.',
            'Variante : ajouter 1 c.à.s de pâte d\'arachide dans la pâte pour une version plus gourmande.'
        ],
        intro: 'Des boules d\'or croustillantes dehors, aériennes et moelleuses dedans — le beignet africain qui rassemble toutes les générations.',
        description: 'Le Puff-Puff est LE dessert et encas de rue universel de l\'Afrique subsaharienne. Du Nigeria au Cameroun, en passant par la Côte d\'Ivoire (Bofloto) et le Congo (Mikate), ces beignets de pâte levée font partie de chaque fête, chaque dimanche en famille, chaque buffet de mariage.',
        relatedRecipes: ['kakro', 'chin-chin']
    },
    {
        id: 'chin-chin',
        title: 'Chin-Chin',
        origin: "Nigeria",
        region: 'Afrique',
        image: '/images/Chin-Chin Atchomon.png',
        prepTime: 30,
        cookTime: 25,
        servings: 8,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Farine de blé', quantity: '4 tasses (500g)' },
            { name: 'Beurre ou margarine fondu', quantity: '100g' },
            { name: 'Sucre', quantity: '1/2 tasse' },
            { name: 'Œufs', quantity: '2' },
            { name: 'Lait (ou eau)', quantity: '1/2 tasse' },
            { name: 'Noix de muscade moulue', quantity: '1/2 c.à.c' },
            { name: 'Levure chimique', quantity: '1/2 c.à.c' },
            { name: 'Sel', quantity: '1/4 c.à.c' },
            { name: 'Huile végétale', quantity: 'Pour la friture' }
        ],
        utensils: ['Grand bol', 'Rouleau à pâtisserie', 'Couteau ou roulette à pâte', 'Marmite pour friture'],
        steps: [
            { order: 1, description: 'Mélanger farine, sucre, sel, muscade et levure. Ajouter le beurre fondu et sabler avec les doigts.', duration: 5 },
            { order: 2, description: 'Battre les œufs avec le lait. Verser progressivement et pétrir jusqu\'à obtenir une pâte ferme non collante.', duration: 10 },
            { order: 3, description: 'Sur un plan fariné, étaler la pâte en rectangle d\'environ 5mm d\'épaisseur.', duration: 5 },
            { order: 4, description: 'Couper en petits bâtonnets ou carrés d\'environ 1cm, ou rouler en petites cordes puis couper.', duration: 15 },
            { order: 5, description: 'Chauffer l\'huile à feu moyen (170°C). Frire en petites quantités en remuant pour une coloration homogène.', duration: 5 },
            { order: 6, description: 'Frire 5-8 minutes jusqu\'à ce qu\'ils soient bien dorés et croustillants. Égoutter sur papier absorbant.', duration: 8 },
            { order: 7, description: 'Laisser refroidir complètement avant de conserver dans une boîte hermétique (se garde 2-3 semaines).' }
        ],
        practicalTips: [
            'La pâte doit être ferme comme une pâte à tarte : si elle est trop molle, le chin-chin ne sera pas croustillant.',
            'Frire à feu moyen-doux : trop fort et l\'extérieur brûle avant que l\'intérieur soit cuit.',
            'Variantes : ajouter de la noix de coco râpée, des graines de sésame ou du chocolat en poudre.',
            'Pour un chin-chin plus tendre, remplacer une partie de la farine par de la fécule de maïs.'
        ],
        suggestedAccompaniments: ['Jus de gingembre', 'Jus d\'hibiscus (Bissap)'],
        intro: 'Ce petit biscuit frit croustillant est le compagnon indétrônable de toutes les fêtes nigérianes — on en mange une poignée, puis encore une...',
        description: 'Le Chin-Chin est bien plus qu\'un simple biscuit : c\'est un rite de passage culinaire au Nigéria et dans toute l\'Afrique de l\'Ouest. Préparé en grande quantité pour Noël, l\'Aïd ou les mariages, il se partage dans des grands bocaux colorés.',
        relatedRecipes: ['puff-puff']
    },
    {
        id: 'mandazi',
        title: 'Mandazi',
        origin: 'Kenya / Tanzanie',
        region: 'Afrique',
        image: '/images/mandazi.webp',
        prepTime: 20,
        cookTime: 20,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Farine de blé', quantity: '3 tasses (375g)' },
            { name: 'Lait de coco', quantity: '1 tasse' },
            { name: 'Sucre', quantity: '4 c.à.s' },
            { name: 'Levure chimique', quantity: '1 c.à.s' },
            { name: 'Cardamome moulue', quantity: '1 c.à.c' },
            { name: 'Noix de muscade', quantity: '1/4 c.à.c' },
            { name: 'Sel', quantity: '1/4 c.à.c' },
            { name: 'Huile végétale', quantity: 'Pour la friture et 1 c.à.s dans la pâte' }
        ],
        utensils: ['Grand bol', 'Rouleau à pâtisserie', 'Emporte-pièce ou verre', 'Marmite ou poêle profonde'],
        steps: [
            { order: 1, description: 'Mélanger la farine, le sucre, le sel, la levure, la cardamome et la muscade dans un grand bol.', duration: 3 },
            { order: 2, description: 'Ajouter le lait de coco et 1 c.à.s d\'huile. Pétrir jusqu\'à obtenir une pâte souple et non collante.', duration: 8 },
            { order: 3, description: 'Couvrir et laisser reposer 30 minutes à température ambiante.', duration: 30 },
            { order: 4, description: 'Étaler la pâte sur 1cm d\'épaisseur. Couper en triangles, carrés ou cercles.', duration: 10 },
            { order: 5, description: 'Chauffer l\'huile à 175°C. Frire les mandazi par petites fournées, 2-3 minutes par côté, jusqu\'à ce qu\'ils soient bien gonflés et dorés.', duration: 20 },
            { order: 6, description: 'Égoutter sur du papier absorbant. Servir chauds avec du thé chai ou du lait concentré sucré.' }
        ],
        practicalTips: [
            'La cardamome est l\'épice signature des Mandazi : ne pas l\'omettre.',
            'Le lait de coco peut être remplacé par du lait normal, mais le résultat sera moins parfumé.',
            'Variante Mahamri (plus traditionnel) : utiliser de la levure boulangère pour une texture encore plus aérée.'
        ],
        suggestedAccompaniments: ['Thé Chai', 'Miel', 'Lait concentré sucré'],
        intro: 'Le beignet de l\'Afrique de l\'Est, parfumé à la cardamome et au lait de coco — un classique des petits-déjeuners swahilis au bord de l\'océan Indien.',
        description: 'Les Mandazi sont le beignet roi de la côte swahilie, du Kenya à la Tanzanie en passant par Zanzibar. Leur parfum unique à la cardamome trahit des siècles d\'échanges commerciaux avec le monde arabe et indien.',
        relatedRecipes: ['puff-puff', 'thiakry']
    },
    {
        id: 'kakro',
        title: 'Kakro (Beignets de Plantain)',
        origin: 'Côte d\'Ivoire / Ghana',
        region: 'Afrique',
        image: '/images/kakro-P.jpg',
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Bananes plantains très mûres (peau noire)', quantity: '3 grandes' },
            { name: 'Farine de blé', quantity: '4 à 6 c.à.s' },
            { name: 'Sucre (optionnel)', quantity: '2 c.à.s' },
            { name: 'Gingembre frais râpé', quantity: '1 c.à.c' },
            { name: 'Sel', quantity: '1 pincée' },
            { name: 'Huile végétale', quantity: 'Pour la friture' }
        ],
        utensils: ['Fourchette ou mixeur', 'Bol', 'Poêle ou marmite', 'Cuillère à soupe'],
        steps: [
            { order: 1, description: 'Éplucher les plantains mûrs et les écraser à la fourchette jusqu\'à obtenir une purée lisse.', duration: 5 },
            { order: 2, description: 'Ajouter la farine, le gingembre, le sel et le sucre. Mélanger jusqu\'à obtenir une pâte épaisse et collante.', duration: 3 },
            { order: 3, description: 'Chauffer l\'huile dans une poêle à feu moyen (environ 3-4cm de profondeur).', duration: 3 },
            { order: 4, description: 'Déposer des cuillerées de pâte dans l\'huile chaude. Aplatir légèrement. Frire 2-3 minutes de chaque côté.', duration: 10 },
            { order: 5, description: 'Les beignets doivent être bien dorés et caramélisés. Égoutter et servir chauds.' }
        ],
        practicalTips: [
            'Le secret absolu : les plantains DOIVENT avoir la peau noire. Un plantain jaune donnera un résultat fade.',
            'Plus vous ajoutez de farine, plus les beignets seront fermes. Moins de farine = plus moelleux.',
            'Variante : ajouter de la noix de coco râpée dans la pâte pour une version plus riche.'
        ],
        intro: 'La magie d\'un plantain trop mûr transformé en or : les Kakro sont la preuve que les meilleurs desserts naissent de la simplicité.',
        description: 'Le Kakro est le beignet de plantain ivoirien par excellence. Née de la tradition de ne rien gâcher, cette recette transforme les plantains à la peau noire en petites douceurs caramélisées irrésistibles.',
        relatedRecipes: ['puff-puff', 'alloco']
    },
    {
        id: 'cocada',
        title: 'Cocada (Bonbon Noix de Coco)',
        origin: 'Brésil (héritage Afro)',
        region: 'Amérique du Sud',
        image: '/images/Cocada.jpg',
        prepTime: 5,
        cookTime: 20,
        servings: 8,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Noix de coco râpée', quantity: '300g' },
            { name: 'Sucre', quantity: '200g' },
            { name: 'Eau', quantity: '100ml' },
            { name: 'Sel', quantity: '1 pincée' },
            { name: 'Lait concentré sucré (optionnel pour version crémeuse)', quantity: '100ml' }
        ],
        utensils: ['Casserole à fond épais', 'Cuillère en bois', 'Papier sulfurisé ou assiette huilée'],
        steps: [
            { order: 1, description: 'Dans une casserole à fond épais, mélanger le sucre et l\'eau. Porter à ébullition sans remuer jusqu\'à obtenir un sirop ambré.', duration: 8 },
            { order: 2, description: 'Ajouter la noix de coco râpée et le sel. Mélanger constamment à feu moyen.', duration: 2 },
            { order: 3, description: 'Cuire en mélangeant pendant 10-12 minutes. La masse va épaissir et se détacher des parois.', duration: 12 },
            { order: 4, description: 'Retirer du feu quand la cocada est sèche. Pour version crémeuse : ajouter le lait concentré et cuire 3 min de plus.', duration: 3 },
            { order: 5, description: 'Déposer des cuillerées sur papier sulfurisé. Laisser refroidir et durcir.' }
        ],
        practicalTips: [
            'Ne pas quitter la casserole des yeux : le sucre peut brûler très rapidement en fin de cuisson.',
            'Version brune (authentique) : laisser le caramel prendre couleur avant d\'ajouter la coco.',
            'Se conserve une semaine dans une boîte hermétique à température ambiante.'
        ],
        intro: 'Trois ingrédients, vingt minutes, une confiserie qui sent la plage, le sucre brun et l\'Afrique.',
        description: 'La Cocada est directement issue de la tradition culinaire africaine transportée au Brésil lors de la traite. Ce bonbon à la noix de coco, préparé par les femmes africaines dans les cuisines des plantations, est devenu l\'une des confiseries les plus aimées du pays.',
        relatedRecipes: ['tablet-kokoye', 'tembleque']
    },
    {
        id: 'thiakry',
        title: 'Dèguè / Thiakry (Mil & Lait Caillé)',
        origin: "Afrique de l'Ouest (Côte d'Ivoire, Sénégal, Mali, Burkina Faso, Bénin)",
        aliases: [
            "Dèguè (Côte d'Ivoire / Mali / Burkina / Bénin)",
            "Thiakry (Sénégal)",
            "Chakery (Gambie)",
            "Fura da Nono (Nigeria / Niger)",
            "Dégué",
            "Lakh"
        ],
        region: 'Afrique',
        image: '/images/dèguè.jpg',
        prepTime: 15,
        cookTime: 20,
        servings: 6,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Couscous de mil roulé (grains moyens ou fins — ou semoule de maïs / blé complet en équivalent)', quantity: '300g' },
            { name: 'Lait caillé fermier ou yaourt nature brassé bien onctueux', quantity: '700ml' },
            { name: 'Lait concentré sucré (ou miel / sucre de canne brut Panela)', quantity: '180ml' },
            { name: 'Sucre de canne brut (Panela / cassonade) ou sucre vanillé', quantity: '3 c.à.s' },
            { name: 'Extrait ou gousse de vanille Bourbon', quantity: '1 c.à.c' },
            { name: 'Noix de muscade fraîchement râpée', quantity: '1/2 c.à.c' },
            { name: 'Fleur d\'oranger (optionnel traditionnel) et feuilles de menthe fraîche', quantity: '1 c.à.c + quelques feuilles' },
            { name: 'Raisins secs et noix de coco râpée (pour la version dessert Thiakry à la cuillère)', quantity: '50g (facultatif)' },
            { name: 'Eau tiède légèrement salée (pour hydrater le mil)', quantity: '250ml' }
        ],
        utensils: ['Couscoussier ou panier vapeur doublé d\'un linge fin', 'Grand saladier', 'Fouet et verres ou bols'],
        steps: [
            {
                order: 1,
                stepNumber: 1,
                title: 'Hydrater et égrener le couscous de mil',
                description: 'Verser le couscous de mil dans un saladier, arroser progressivement avec l\'eau tiède légèrement salée puis laisser gonfler 10 minutes avant d\'égrener délicatement entre les paumes.',
                instruction: 'Verser le couscous de mil dans un saladier, arroser progressivement avec l\'eau tiède légèrement salée puis laisser gonfler 10 minutes avant d\'égrener délicatement entre les paumes.',
                duration: 10,
                durationMinutes: 10,
                tip: 'Ne noyez jamais le mil : les grains doivent rester souples et bien séparés avant la vapeur.'
            },
            {
                order: 2,
                stepNumber: 2,
                title: 'Cuire les grains de mil à la vapeur',
                description: 'Déposer le mil dans le haut d\'un couscoussier (ou un panier vapeur chemisé d\'étamine) et cuire 15 à 20 minutes jusqu\'à ce que les grains soient tendres et moelleux à cœur.',
                instruction: 'Déposer le mil dans le haut d\'un couscoussier (ou un panier vapeur chemisé d\'étamine) et cuire 15 à 20 minutes jusqu\'à ce que les grains soient tendres et moelleux à cœur.',
                duration: 18,
                durationMinutes: 18,
                tip: 'Une noisette de beurre fondu incorporée au mil chaud empêche les grains de s\'agglomérer.'
            },
            {
                order: 3,
                stepNumber: 3,
                title: 'Refroidir complètement le mil',
                description: 'Étaler le couscous de mil cuit dans un grand plat et le laisser revenir totalement à température ambiante (environ 15 minutes).',
                instruction: 'Étaler le couscous de mil cuit dans un grand plat et le laisser revenir totalement à température ambiante (environ 15 minutes).',
                duration: 15,
                durationMinutes: 15,
                tip: 'Étape cruciale : du mil encore chaud ferait trancher et tourner le lait caillé.'
            },
            {
                order: 4,
                stepNumber: 4,
                title: 'Préparer la crème de lait caillé parfumée',
                description: 'Dans un grand bol, fouetter vivement le lait caillé (ou yaourt brassé) avec le lait concentré sucré, le sucre de canne brut, la vanille, la muscade râpée et la fleur d\'oranger.',
                instruction: 'Dans un grand bol, fouetter vivement le lait caillé (ou yaourt brassé) avec le lait concentré sucré, le sucre de canne brut, la vanille, la muscade râpée et la fleur d\'oranger.',
                duration: 4,
                durationMinutes: 4,
                tip: 'Pour une version Dèguè à boire en verre comme à Abidjan ou Bamako, détendez la base avec 100 ml de lait frais ou de lait fermenté liquide.'
            },
            {
                order: 5,
                stepNumber: 5,
                title: 'Assembler et glacer longuement',
                description: 'Incorporer le couscous de mil refroidi (et, pour la version Thiakry sénégalaise, les raisins secs et la noix de coco) en mélangeant doucement. Placer au réfrigérateur au moins 1 heure et servir très frais décoré de menthe.',
                instruction: 'Incorporer le couscous de mil refroidi (et, pour la version Thiakry sénégalaise, les raisins secs et la noix de coco) en mélangeant doucement. Placer au réfrigérateur au moins 1 heure et servir très frais décoré de menthe.',
                duration: 60,
                durationMinutes: 60,
                tip: 'Encore meilleur préparé la veille : les grains de mil s\'imprègnent des arômes de vanille et de muscade.'
            }
        ],
        practicalTips: [
            'Même recette, deux textures phares : plus fluide en grand verre ou en bouteille pour le « Dèguè » de Côte d\'Ivoire, Mali, Burkina Faso et Bénin ; plus riche et garni de raisins secs, coco ou fruits frais pour le « Thiakry » sénégalais et le « Chakery » gambien.',
            'Hors d\'Afrique de l\'Ouest, le couscous de mil se trouve en épicerie africaine ou magasin bio ; en dépannage, le couscous de fonio ou une semoule de blé/maïs fine reproduit la texture perlée.',
            'Pour une version 100 % végétale, remplacez le lait caillé par du yaourt de coco ou de soja fermenté sucré au sucre de canne brut (Panela).'
        ],
        intro: 'Dèguè d\'Abidjan et Bamako ou Thiakry de Dakar : le grand élixir lacté aux perles de mil cuites à la vapeur, parfumé à la vanille et à la noix de muscade.',
        description: 'Appelé « Dèguè » en Côte d\'Ivoire, au Mali, au Burkina Faso, en Guinée et au Bénin, « Thiakry » au Sénégal, « Chakery » en Gambie et cousin direct du « Fura da Nono » des Peuls et Haoussas du Nigeria et du Niger, ce mets-boisson millénaire raconte l\'alliance historique du Sahel entre les agriculteurs du mil et les éleveurs peuls maîtres du lait caillé. Servi glacé en verre dans les rues chaudes de Bamako ou d\'Abidjan aux côtés du Bissap et du Gnamakoudji, ou présenté en coupe généreuse lors des grandes fêtes familiales et de la rupture du jeûne, le Dèguè / Thiakry est un monument vivant d\'unité ouest-africaine.',
        tags: ['sucre', 'vegetarien'],
        relatedRecipes: ['bissap-sorrel', 'gnamakoudji', 'akpan']
    },
    {
        id: 'malva-pudding',
        title: 'Malva Pudding',
        origin: 'Afrique du Sud',
        region: 'Afrique',
        image: '/images/malva-pudding.jpg',
        prepTime: 15,
        cookTime: 40,
        servings: 8,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Farine de blé', quantity: '1 tasse (125g)' },
            { name: 'Sucre', quantity: '1 tasse (200g)' },
            { name: 'Œufs', quantity: '2' },
            { name: 'Lait', quantity: '1 tasse' },
            { name: 'Beurre fondu', quantity: '2 c.à.s' },
            { name: 'Vinaigre blanc', quantity: '1 c.à.s' },
            { name: 'Bicarbonate de soude', quantity: '1 c.à.c' },
            { name: 'Confiture d\'abricot (ou de papaye)', quantity: '2 c.à.s' },
            { name: 'Sel', quantity: '1 pincée' },
            { name: 'Levure chimique', quantity: '1 c.à.c' },
            { name: 'Sauce - crème liquide', quantity: '250ml' },
            { name: 'Sauce - beurre', quantity: '50g' },
            { name: 'Sauce - sucre brun', quantity: '100g' },
            { name: 'Sauce - eau', quantity: '50ml' }
        ],
        utensils: ['Moule carré (23cm)', 'Batteur électrique ou fouet', 'Petite casserole pour la sauce'],
        steps: [
            { order: 1, description: 'Préchauffer le four à 180°C. Beurrer un moule carré.', duration: 5 },
            { order: 2, description: 'Battre les œufs et le sucre jusqu\'à ce que le mélange soit pâle et mousseux. Ajouter le beurre fondu et la confiture.', duration: 5 },
            { order: 3, description: 'Dissoudre le bicarbonate dans le lait. Incorporer alternativement farine+levure et lait. Finir par le vinaigre.', duration: 5 },
            { order: 4, description: 'Verser dans le moule et enfourner 35-40 minutes. Bien doré et ferme au toucher.', duration: 40 },
            { order: 5, description: 'Sauce : mélanger crème, beurre, sucre brun et eau dans une casserole. Chauffer jusqu\'à dissolution complète.', duration: 10 },
            { order: 6, description: 'Dès la sortie du four, piquer le pudding partout et verser la sauce chaude dessus. Laisser absorber 10 min avant de servir.' }
        ],
        practicalTips: [
            'Le vinaigre réagit avec le bicarbonate pour donner au pudding sa texture éponge : ne pas l\'omettre.',
            'La sauce doit être versée sur le pudding CHAUD et encore dans le moule pour une absorption maximale.',
            'À défaut de confiture d\'abricot, n\'importe quelle confiture dorée (papaye, mangue) fonctionne.'
        ],
        suggestedAccompaniments: ['Glace vanille', 'Crème fraîche'],
        intro: 'Le dessert chaud qui fait fondre les cœurs : un gâteau éponge gorgé d\'une sauce au beurre caramélisée, né dans les cuisines du Cap.',
        description: 'Le Malva Pudding est le dessert national officieux de l\'Afrique du Sud. Né des cuisines Cape Malay, au carrefour des traditions hollandaises, malaises et africaines, ce pudding chaud est servi à chaque braai et chaque réunion de famille.',
        relatedRecipes: ['koeksisters']
    },
    {
        id: 'tablet-kokoye',
        title: 'Tablet Kokoye (Tablette Coco)',
        origin: 'Haïti',
        region: 'Caraïbes et Antilles',
        image: '/images/haiti-recette-de-la-tablet-kokoye.webp',
        prepTime: 10,
        cookTime: 25,
        servings: 10,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Noix de coco fraîche râpée', quantity: '300g' },
            { name: 'Sucre de canne brun', quantity: '250g' },
            { name: 'Eau', quantity: '100ml' },
            { name: 'Gingembre frais râpé', quantity: '1 c.à.s' },
            { name: 'Cannelle moulue', quantity: '1/2 c.à.c' },
            { name: 'Zeste de citron vert (optionnel)', quantity: '1/2 c.à.c' },
            { name: 'Sel', quantity: '1 pincée' }
        ],
        utensils: ['Casserole à fond épais', 'Cuillère en bois', 'Papier sulfurisé ou marbre huilé'],
        steps: [
            { order: 1, description: 'Verser le sucre et l\'eau dans la casserole. Porter à ébullition sans remuer jusqu\'à obtenir un sirop.', duration: 8 },
            { order: 2, description: 'Ajouter le gingembre, la cannelle et le zeste. Mélanger.', duration: 2 },
            { order: 3, description: 'Incorporer la noix de coco râpée et le sel. Remuer constamment à feu moyen-fort.', duration: 2 },
            { order: 4, description: 'Cuire en mélangeant continuellement 15-20 minutes jusqu\'à ce que la masse épaississe et se détache des parois.', duration: 20 },
            { order: 5, description: 'Tester : une petite quantité sur assiette froide doit durcir en quelques secondes.', duration: 2 },
            { order: 6, description: 'Verser rapidement par cuillerées sur le papier sulfurisé. Aplatir légèrement. Laisser durcir 30 min.' }
        ],
        practicalTips: [
            'La noix de coco fraîche est idéale : râpez-la vous-même pour un résultat incomparable.',
            'Travaillez vite lors du dressage : la tablette durcit très rapidement.',
            'Le sucre brun (cassonade, rapadura) donne une profondeur de goût que le sucre blanc ne peut reproduire.'
        ],
        intro: 'Sur les marchés de Port-au-Prince, les tablettes kokoye s\'empilent dans des paniers en osier, leurs arômes de coco et de gingembre rivalisant avec la chaleur du soleil haïtien.',
        description: 'La Tablet Kokoye est la confiserie nationale haïtienne. Cousine directe de la Cocada brésilienne et des Coconut Drops jamaïcains, elle porte la mémoire des femmes africaines qui ont créé des douceurs extraordinaires avec les ressources de leur nouvel environnement.',
        relatedRecipes: ['cocada', 'tembleque']
    },
    {
        id: 'tembleque',
        title: 'Tembleque',
        origin: 'Porto Rico (héritage Afro-Caribéen)',
        region: 'Caraïbes et Antilles',
        image: '/images/tembleque.jpg',
        prepTime: 5,
        cookTime: 15,
        servings: 6,
        difficulty: 'Facile',
        ingredients: [
            { name: 'Lait de coco', quantity: '2 boîtes (800ml)' },
            { name: 'Fécule de maïs (Maïzena)', quantity: '6 c.à.s' },
            { name: 'Sucre', quantity: '1/2 tasse' },
            { name: 'Sel', quantity: '1 pincée' },
            { name: 'Cannelle moulue', quantity: 'Pour saupoudrer' },
            { name: 'Noix de coco râpée (optionnel)', quantity: 'Pour décorer' }
        ],
        utensils: ['Casserole', 'Fouet', 'Moules individuels ou plat à gratin', 'Film alimentaire'],
        steps: [
            { order: 1, description: 'Mélanger le lait de coco, la fécule, le sucre et le sel au fouet à FROID jusqu\'à dissolution complète.', duration: 3 },
            { order: 2, description: 'Placer sur feu moyen-doux et cuire en remuant CONSTAMMENT avec le fouet. Ne jamais s\'arrêter.', duration: 10 },
            { order: 3, description: 'Dès que la crème épaissit et commence à faire des bulles, retirer du feu immédiatement.', duration: 5 },
            { order: 4, description: 'Verser dans des moules rincés à l\'eau froide. Lisser la surface.', duration: 3 },
            { order: 5, description: 'Laisser refroidir 30 min à température ambiante puis réfrigérer minimum 3 heures.', duration: 180 },
            { order: 6, description: 'Démouler sur une assiette. Saupoudrer de cannelle et décorer de noix de coco râpée.' }
        ],
        practicalTips: [
            '"Tembleque" signifie "qui tremble" : le dessert doit avoir une légère consistance tremblotante.',
            'Ne jamais chauffer à feu vif : la fécule brûle instantanément. Patience.',
            'Plus simple qu\'un flan classique : pas d\'œufs, pas de bain-marie, pas de caramel.'
        ],
        suggestedAccompaniments: ['Mangue fraîche', 'Ananas', 'Fruits de la passion'],
        intro: 'Un flan au lait de coco si délicat qu\'il tremble à chaque frisson — le dessert des Caraïbes dans toute sa pureté.',
        description: 'Le Tembleque est l\'un des desserts les plus aimés de Porto Rico. Cette crème à la noix de coco, sans œufs et sans bain-marie, est d\'une simplicité trompeuse et d\'une élégance remarquable. Héritier direct des traditions culinaires africaines qui ont fait de la noix de coco le pilier de la cuisine caribéenne.',
        relatedRecipes: ['cocada', 'tablet-kokoye']
    },
    {
        id: 'gizzada',
        title: 'Gizzada (Tartelette Coco)',
        origin: 'Jamaïque',
        region: 'Caraïbes et Antilles',
        image: '/images/Gizzarda.jpg',
        prepTime: 30,
        cookTime: 25,
        servings: 8,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Pâte - Farine de blé', quantity: '2 tasses' },
            { name: 'Pâte - Beurre ou margarine froid', quantity: '100g' },
            { name: 'Pâte - Eau froide', quantity: '4-5 c.à.s' },
            { name: 'Pâte - Sel', quantity: '1/2 c.à.c' },
            { name: 'Garniture - Noix de coco râpée', quantity: '300g' },
            { name: 'Garniture - Sucre brun', quantity: '200g' },
            { name: 'Garniture - Eau', quantity: '100ml' },
            { name: 'Garniture - Gingembre frais râpé', quantity: '1 c.à.c' },
            { name: 'Garniture - Cannelle moulue', quantity: '1/2 c.à.c' },
            { name: 'Garniture - Noix de muscade', quantity: '1/4 c.à.c' },
            { name: 'Garniture - Zeste de citron vert', quantity: '1' }
        ],
        utensils: ['Moules à tartelettes ou moule à muffin', 'Casserole', 'Rouleau à pâtisserie'],
        steps: [
            { order: 1, description: 'Pâte : sabler farine, sel et beurre froid. Ajouter l\'eau cuillère par cuillère pour former une boule. Réfrigérer 30 min.', duration: 10 },
            { order: 2, description: 'Garniture : faire fondre le sucre dans l\'eau, ajouter coco, gingembre, cannelle, muscade et zeste. Cuire 10 min en remuant. Laisser refroidir.', duration: 15 },
            { order: 3, description: 'Préchauffer le four à 180°C. Étaler la pâte finement, découper des cercles.', duration: 5 },
            { order: 4, description: 'Foncer les moules. Pincer les bords pour créer la bordure crénelée signature du Gizzada.', duration: 10 },
            { order: 5, description: 'Précuire les fonds à blanc 10 min. Remplir de garniture coco. Enfourner 15-18 min.', duration: 25 },
            { order: 6, description: 'Laisser refroidir complètement avant de démouler.' }
        ],
        practicalTips: [
            'La bordure crénelée empêche la garniture de déborder pendant la cuisson.',
            'La garniture doit être refroidie avant de garnir les tartelettes.',
            'Le sucre muscovado donne la couleur dorée authentique du Gizzada.'
        ],
        intro: 'Une croûte feuilletée qui croustille, une garniture de noix de coco épicée et fondante — la tartelette jamaïcaine qui résume à elle seule l\'âme sucrée de la Caraïbe.',
        description: 'La Gizzada est l\'une des pâtisseries les plus emblématiques de la Jamaïque. Vendue dans chaque boulangerie de l\'île, elle mêle les techniques de pâtisserie européennes à la maîtrise africaine des épices et de la noix de coco.',
        relatedRecipes: ['tablet-kokoye', 'cocada']
    },
    {
        id: 'koeksisters',
        title: 'Koeksisters',
        origin: 'Afrique du Sud',
        region: 'Afrique',
        image: '/images/koeksisters-1.jpg',
        prepTime: 30,
        cookTime: 30,
        servings: 8,
        difficulty: 'Difficile',
        ingredients: [
            { name: 'Pâte - Farine de blé', quantity: '3 tasses' },
            { name: 'Pâte - Levure chimique', quantity: '3 c.à.c' },
            { name: 'Pâte - Sel', quantity: '1/2 c.à.c' },
            { name: 'Pâte - Beurre froid', quantity: '60g' },
            { name: 'Pâte - Lait', quantity: '180ml' },
            { name: 'Pâte - Œuf', quantity: '1' },
            { name: 'Sirop - Sucre', quantity: '4 tasses (800g)' },
            { name: 'Sirop - Eau', quantity: '2 tasses' },
            { name: 'Sirop - Gingembre moulu', quantity: '1 c.à.c' },
            { name: 'Sirop - Cannelle bâton', quantity: '1' },
            { name: 'Sirop - Jus de citron', quantity: '1 c.à.s' },
            { name: 'Sirop - Crème de tartre (ou vinaigre blanc)', quantity: '1/2 c.à.c' },
            { name: 'Huile végétale', quantity: 'Pour la friture' }
        ],
        utensils: ['Deux bols (dont un au congélateur)', 'Marmite pour friture', 'Couteau', 'Plateau'],
        steps: [
            { order: 1, description: 'Sirop (J-1) : Porter eau et sucre à ébullition avec gingembre, cannelle, citron et crème de tartre. Cuire 5 min. Diviser en deux portions égales et mettre AU CONGÉLATEUR.', duration: 10 },
            { order: 2, description: 'Pâte : Sabler farine, levure, sel et beurre. Ajouter œuf et lait. Pétrir brièvement pour une pâte souple.', duration: 10 },
            { order: 3, description: 'Étaler sur 1cm. Couper des rectangles 8x3cm. Faire 2 incisions dans la longueur (laisser 1cm en haut). Tresser les 3 lanières.', duration: 20 },
            { order: 4, description: 'Frire dans l\'huile à 180°C environ 3 min par côté jusqu\'à dorure complète.', duration: 20 },
            { order: 5, description: 'CRUCIAL : Plonger immédiatement les koeksisters CHAUDS dans le sirop GLACÉ. Laisser 2 min puis transférer dans le 2e bol de sirop froid.', duration: 10 },
            { order: 6, description: 'Égoutter sur une grille. Le sirop cristallise en surface. Servir froids.' }
        ],
        practicalTips: [
            'Le secret : pâte CHAUDE + sirop GLACÉ = absorption maximale et glaçage cristallisé parfait.',
            'Préparer le sirop la veille et le mettre au congélateur : il ne doit pas geler, juste être très froid.',
            'Ne pas faire des tresses trop épaisses : l\'intérieur doit cuire complètement.'
        ],
        intro: 'La tresse sucrée la plus addictive d\'Afrique du Sud : imbibée de sirop épicé, avec ce glaçage cristallisé qui craque sous les dents.',
        description: 'Les Koeksisters demandent une technique précise — notamment le choc thermique entre pâte chaude et sirop glacé — qui les rend brillantes, imbibées à cœur et croustillantes. Un défi technique, mais un résultat inoubliable.',
        relatedRecipes: ['malva-pudding']
    },
    {
        id: 'sweet-potato-pie',
        title: 'Sweet Potato Pie',
        origin: 'Afro-Américain (États-Unis)',
        region: 'Amérique du Nord',
        image: '/images/sweet-potato-pie.jpg',
        prepTime: 30,
        cookTime: 55,
        servings: 8,
        difficulty: 'Moyen',
        ingredients: [
            { name: 'Patates douces cuites et écrasées', quantity: '500g (environ 3 moyennes)' },
            { name: 'Lait concentré sucré', quantity: '200ml' },
            { name: 'Beurre fondu', quantity: '60g' },
            { name: 'Œufs', quantity: '2' },
            { name: 'Sucre brun', quantity: '100g' },
            { name: 'Cannelle moulue', quantity: '1 c.à.c' },
            { name: 'Noix de muscade', quantity: '1/2 c.à.c' },
            { name: 'Gingembre moulu', quantity: '1/2 c.à.c' },
            { name: 'Vanille', quantity: '1 c.à.c' },
            { name: 'Sel', quantity: '1/2 c.à.c' },
            { name: 'Pâte - Farine', quantity: '1½ tasse' },
            { name: 'Pâte - Beurre froid', quantity: '100g' },
            { name: 'Pâte - Eau froide', quantity: '3-4 c.à.s' },
            { name: 'Pâte - Sel', quantity: '1/4 c.à.c' }
        ],
        utensils: ['Mixeur ou fouet', 'Moule à tarte (23cm)', 'Four', 'Rouleau à pâtisserie'],
        steps: [
            { order: 1, description: 'Pâte : Sabler farine, sel et beurre froid. Lier avec l\'eau froide. Réfrigérer 30 min. Foncer le moule beurré. Précuire à blanc 10 min à 190°C.', duration: 20 },
            { order: 2, description: 'Cuire les patates douces (au four 45 min ou vapeur). Éplucher et réduire en purée très lisse.', duration: 45 },
            { order: 3, description: 'Battre les œufs et le sucre brun. Ajouter le lait concentré, le beurre fondu et la vanille.', duration: 5 },
            { order: 4, description: 'Incorporer la purée de patate douce et toutes les épices. Mélanger jusqu\'à obtenir un appareil lisse.', duration: 5 },
            { order: 5, description: 'Verser dans le fond de tarte précuit. Enfourner à 175°C pour 45-55 minutes.', duration: 55 },
            { order: 6, description: 'La tarte est cuite quand le centre est pris. Laisser refroidir complètement (minimum 2 heures) avant de découper.' }
        ],
        practicalTips: [
            'La patate douce à chair orange est idéale : plus sucrée et parfumée.',
            'Une purée parfaitement lisse est la clé : passer au mixeur après l\'avoir écrasée.',
            'Encore meilleure le lendemain : les arômes des épices se développent avec le temps.'
        ],
        suggestedAccompaniments: ['Crème chantilly', 'Glace vanille'],
        intro: 'Le trône des tables de fête afro-américaines depuis des siècles — cette tarte à la patate douce est une ode à la résilience et à la douceur d\'un peuple.',
        description: 'Le Sweet Potato Pie est bien plus qu\'un dessert : c\'est un symbole de l\'histoire afro-américaine. Né dans les cuisines des plantations, il s\'est transformé en œuvre d\'art culinaire transmise de génération en génération, indissociable de Thanksgiving et des réunions de famille du Sud des États-Unis.'
    },
    {
        id: "mangu",
        title: "Mangú",
        origin: "République Dominicaine / Porto Rico",
        region: "Caraïbes et Antilles",
        aliases: ["mangu","mangú","los tres golpes","puree de plantain","fufu caribeen"],
        image: "/images/mangu.jpg",
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
          {
                    "name": "bananes plantain vertes",
                    "quantity": "4 grandes"
          },
          {
                    "name": "beurre",
                    "quantity": "60 g"
          },
          {
                    "name": "oignon rouge",
                    "quantity": "1 moyen, émincé"
          },
          {
                    "name": "vinaigre blanc",
                    "quantity": "2 cuillères à soupe"
          },
          {
                    "name": "sel",
                    "quantity": "à volonté"
          },
          {
                    "name": "eau de cuisson",
                    "quantity": "150 ml"
          }
],
        utensils: [
          "Grand mortier en bois ou pilon",
          "Casserole",
          "Poêle",
          "Presse-purée"
],
        steps: [
          {
                    "order": 1,
                    "description": "Pelez les plantains verts en incisant la peau dans le sens de la longueur. Coupez-les en tronçons de 4 cm. L'épluchage du plantain vert peut noircir les mains ; utilisez de l'huile pour faciliter le décollement de la peau coriace.",
                    "duration": 5
          },
          {
                    "order": 2,
                    "description": "Plongez les tronçons dans une casserole d'eau salée froide. Portez à ébullition et faites cuire 20 minutes à feu moyen, jusqu'à ce qu'ils soient tendres sous la pointe d'un couteau. Réservez 150 ml d'eau de cuisson avant d'égoutter.",
                    "duration": 20
          },
          {
                    "order": 3,
                    "description": "Faites revenir l'oignon rouge émincé dans le beurre à feu doux pendant 8 minutes jusqu'à caramélisation dorée. Ajoutez le vinaigre en fin de cuisson et mélangez. Réservez pour garnir.",
                    "duration": 8
          },
          {
                    "order": 4,
                    "description": "Transférez les plantains égouttés dans le mortier ou un grand bol. Pilez vigoureusement en ajoutant progressivement l'eau de cuisson et 40 g de beurre. Travaillez la pâte jusqu'à obtenir une consistance lisse, dense et homogène, sans grumeaux. C'est le geste ancestral — donnez-lui du respect.",
                    "duration": 8
          },
          {
                    "order": 5,
                    "description": "Rectifiez le sel. Formez des boules ou servez en dôme dans des assiettes creuses. Nappez généreusement avec les oignons caramélisés au vinaigre. Servez immédiatement, le Mangú durcit en refroidissant.",
                    "duration": 2
          }
],
        suggestedAccompaniments: [
          "Œufs frits",
          "Fromage frit (queso frito)",
          "Salami dominicain grillé",
          "Sauce piquante créole"
],
        practicalTips: [
          "Plus le plantain est vert (non mûr), plus la pâte sera ferme et authentique.",
          "L'eau de cuisson amidonnée est le secret d'une texture soyeuse — ne la jetez pas.",
          "On peut remplacer le beurre par de l'huile de coco pour une version plus proche de la tradition africaine."
],
        intro: "Pâte de plantain vert pilée, née du silence des cales. Un mémorial comestible aux ancêtres du Bénin.",
        description: "Le Mangú est l'héritier direct du Fufu, ce plat fondateur façonné par des millions de mains africaines avant l'arrachement. Lorsque les navires négriers traversèrent l'Atlantique depuis les côtes du Golfe de Guinée — Bénin, Nigéria, Angola — ils emportèrent involontairement le geste millénaire de piler les tubercules bouillis. Sur les grandes plantations sucrières de Saint-Domingue et de Porto Rico, les esclaves adaptèrent ce rituel culinaire avec ce qu'ils trouvèrent : la banane plantain verte, abondante et peu coûteuse, que les maîtres laissaient aux captifs. Le pilage en mortier n'était plus seulement une technique ; c'était un acte de mémoire, une transmission codée. Dans les cases, les mères apprenaient à leurs enfants ce même mouvement de pilon que leurs propres mères avaient accompli sur les rivages de l'Afrique. Après l'indépendance dominicaine en 1844, le Mangú devint un symbole de la culture populaire, servi au petit-déjeuner avec des œufs et du fromage frit. Son nom viendrait même d'un soldat américain qui, au début du XXe siècle, goûta ce plat et s'écria \"Man, good!\" — anecdote apocryphe mais révélatrice de l'universalité de sa saveur. Piler du plantain, c'est encore aujourd'hui honorer les ancêtres."
,       tags: ["vegan"]
    },

    {
        id: "soso-mais-brede",
        title: "Soso Maïs & Brèdes",
        origin: "La Réunion / Maurice",
        region: "Océan Indien",
        aliases: ["soso maïs","sosso maïs","bredes","bouillon brede","sosso mai"],
        image: "/images/soso-mais-brede.webp",
        prepTime: 20,
        cookTime: 35,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
          {
                    "name": "semoule de maïs grossière",
                    "quantity": "300 g"
          },
          {
                    "name": "brèdes de taro (ou épinards sauvages)",
                    "quantity": "400 g de feuilles"
          },
          {
                    "name": "oignon",
                    "quantity": "2, émincés"
          },
          {
                    "name": "ail",
                    "quantity": "4 gousses écrasées"
          },
          {
                    "name": "gingembre frais",
                    "quantity": "1 morceau de 3 cm, râpé"
          },
          {
                    "name": "curcuma en poudre (safran péi)",
                    "quantity": "1 cuillère à café"
          },
          {
                    "name": "piment oiseau",
                    "quantity": "1, entier"
          },
          {
                    "name": "huile",
                    "quantity": "3 cuillères à soupe"
          },
          {
                    "name": "sel",
                    "quantity": "à volonté"
          },
          {
                    "name": "eau",
                    "quantity": "900 ml"
          }
],
        utensils: [
          "Grande marmite",
          "Poêle",
          "Couteau",
          "Cuillère en bois"
],
        steps: [
          {
                    "order": 1,
                    "description": "Lavez abondamment les brèdes de taro. Retirez les tiges les plus coriaces, ne gardez que les feuilles tendres et les petites tiges. Coupez grossièrement en lanières. Si vous utilisez des épinards sauvages, traitez-les de la même façon.",
                    "duration": 10
          },
          {
                    "order": 2,
                    "description": "Dans la marmite, faites chauffer l'huile à feu moyen. Faites revenir les oignons jusqu'à translucidité (5 min). Ajoutez l'ail écrasé, le gingembre râpé, le curcuma et le piment entier. Faites revenir encore 2 minutes en remuant constamment pour libérer les arômes sans brûler.",
                    "duration": 7
          },
          {
                    "order": 3,
                    "description": "Ajoutez les brèdes dans la marmite. Remuez énergiquement pour bien les enrober de la base épicée. Faites-les tomber à feu vif pendant 5 minutes — elles vont réduire considérablement de volume. Salez légèrement.",
                    "duration": 5
          },
          {
                    "order": 4,
                    "description": "Versez les 900 ml d'eau dans la marmite. Portez à ébullition. Dès l'ébullition, versez la semoule de maïs en pluie fine en fouettant constamment pour éviter les grumeaux. Réduisez le feu au minimum.",
                    "duration": 5
          },
          {
                    "order": 5,
                    "description": "Couvrez et laissez cuire à feu très doux pendant 20 minutes, en remuant toutes les 5 minutes avec la cuillère en bois. La semoule doit absorber tout le liquide et former une pâte épaisse qui se détache des parois. Retirez le piment entier avant de servir.",
                    "duration": 20
          },
          {
                    "order": 6,
                    "description": "Rectifiez le sel. Servez en portions généreuses dans des assiettes creuses ou des bols. Ce plat se sert chaud, nature ou accompagné d'un rougail tomate ou d'un cari léger.",
                    "duration": 2
          }
],
        suggestedAccompaniments: [
          "Rougail tomate",
          "Cari poulet réunionnais",
          "Achards de légumes",
          "Piment confit"
],
        practicalTips: [
          "Les brèdes de taro peuvent laisser une sensation légèrement âcre si mal cuites — assurez-vous de les faire cuire au moins 20 minutes.",
          "La semoule de maïs grossière (polenta grossa) donne une texture plus rustique et authentique que la fine.",
          "Ce plat se bonifie le lendemain — les saveurs se développent au repos."
],
        intro: "Semoule de maïs aux feuilles sauvages, nourrice des engagés. Dans chaque grain, l'empreinte de l'Inde et de l'Afrique entremêlées.",
        description: "Le Soso Maïs & Brèdes est né dans les champs de canne à sucre de La Réunion et de Maurice, après l'abolition de l'esclavage en 1848. Lorsque les anciens esclaves refusèrent — enfin libres — de retourner dans les plantations, les colons firent venir des travailleurs sous contrat d'engagement (engagés) depuis l'Inde, Mozambique, Madagascar et la Chine entre 1848 et 1920. Ces hommes et femmes arrachés à leur terre reçurent une ration alimentaire de misère : du maïs concassé, quelques légumes. Les brèdes — terme créole désignant toute feuille sauvage ou cultivée comestible (taro, chouchou, morelle, cresson) — devinrent leur salut nutritionnel. Collectées en lisière des champs après le travail, ces feuilles transformaient la simple bouillie de maïs en un plat vivant, parfumé, thérapeutique. Les engagés indiens y glissèrent le curcuma (safran péi), les Mozambicains la façon de lier les brèdes, créant une recette syncrétique qui raconte l'histoire du métissage forcé. Aujourd'hui encore, le Soso Maïs & Brèdes est le plat du dimanche des campagnes réunionnaises et mauriciennes, préparé par les grand-mères qui ne savent pas toujours son histoire, mais en perpétuent le geste avec amour."
,       tags: ["vegan","vegetarien"]
    },

    {
        id: "rougail-morue",
        title: "Rougail Morue",
        origin: "La Réunion / Maurice",
        region: "Océan Indien",
        aliases: ["rougaille morue","rougay mori","morue safranee","rougail piment"],
        image: "/images/rougail de  morue.jpg",
        prepTime: 30,
        cookTime: 25,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [
          {
                    "name": "morue salée séchée",
                    "quantity": "600 g"
          },
          {
                    "name": "tomates mûres",
                    "quantity": "5 grandes"
          },
          {
                    "name": "oignon",
                    "quantity": "2, émincés"
          },
          {
                    "name": "ail",
                    "quantity": "5 gousses écrasées"
          },
          {
                    "name": "gingembre frais",
                    "quantity": "2 cm, râpé"
          },
          {
                    "name": "curcuma en poudre (safran péi)",
                    "quantity": "1 cuillère à café"
          },
          {
                    "name": "piment oiseau frais",
                    "quantity": "2 (selon tolérance)"
          },
          {
                    "name": "thym frais",
                    "quantity": "3 brins"
          },
          {
                    "name": "huile",
                    "quantity": "4 cuillères à soupe"
          },
          {
                    "name": "sel",
                    "quantity": "avec précaution (la morue est déjà salée)"
          }
],
        utensils: [
          "Grand bol pour le dessalage",
          "Poêle à griller",
          "Sauteuse large",
          "Fourchette"
],
        steps: [
          {
                    "order": 1,
                    "description": "La veille ou 24 heures à l'avance : plongez la morue dans un grand bol d'eau froide. Changez l'eau 3 à 4 fois pour éliminer l'excès de sel. La morue est prête quand elle a retrouvé une texture souple et qu'un petit morceau goûté reste légèrement salé mais non agressif.",
                    "duration": 1440
          },
          {
                    "order": 2,
                    "description": "Égouttez et séchez la morue dessalée. Chauffez la poêle à griller à sec à feu vif. Grillez les morceaux de morue 3 à 4 minutes de chaque côté jusqu'à l'obtention d'une surface légèrement dorée et parfumée. La fumée légère est normale et désirable — c'est l'âme du plat.",
                    "duration": 8
          },
          {
                    "order": 3,
                    "description": "Laissez tiédir la morue grillée. Effilochez-la à la main ou à la fourchette en écartant soigneusement chaque arête. Ce geste d'effilochage est fondamental — la morue en lamelles s'imprègne mieux de la sauce.",
                    "duration": 10
          },
          {
                    "order": 4,
                    "description": "Dans la sauteuse, faites chauffer l'huile à feu moyen. Faites revenir les oignons jusqu'à coloration (6 min). Ajoutez l'ail, le gingembre, le curcuma, le thym et les piments entiers. Remuez 2 minutes. Ajoutez les tomates coupées en dés et laissez compoter à feu moyen 10 minutes, en écrasant légèrement avec la spatule.",
                    "duration": 18
          },
          {
                    "order": 5,
                    "description": "Incorporez la morue effilochée dans la sauce tomate. Mélangez délicatement pour ne pas trop émietter la chair. Laissez mijoter à feu doux 7 minutes supplémentaires. Goûtez avant d'ajouter du sel. Retirez le thym et les piments entiers avant de servir si vous préférez.",
                    "duration": 7
          }
],
        suggestedAccompaniments: [
          "Riz blanc vapeur",
          "Lentilles corail (dal)",
          "Rougail tomate frais",
          "Achards de papaye verte"
],
        practicalTips: [
          "Ne sautez jamais l'étape de dessalage — une morue trop salée gâche le plat entier.",
          "L'étape de grillage à sec est ce qui différencie le Rougail Morue réunionnais d'un simple ragoût de morue.",
          "Pour une sauce plus riche, ajoutez 2 cuillères à soupe de concentré de tomate avec les tomates fraîches."
],
        intro: "Morue grillée en sauce tomate-safran-piment. L'âme salée de La Réunion, née du commerce triangulaire.",
        description: "Le Rougail Morue est l'emblème culinaire de La Réunion, et son histoire est indissociable du commerce triangulaire. La morue — cabillaud séché et salé — fut introduite dans l'océan Indien par les navires européens du XVIIe siècle comme ration alimentaire durable pour les esclaves. Peu coûteuse, transportable sur des mois, nourrissante, elle devint la protéine assignée aux captifs africains dans les plantations de canne et de café de Bourbon (ancien nom de La Réunion). Mais les esclaves — Malgaches, Mozambicains, Comoriens, Indiens — transformèrent cette contrainte en art. Ils y ajoutèrent le rougail, préparation de tomates fraîches écrasées aux piments dont les racines sont à chercher dans les sauces piquantes d'Afrique de l'Est et de Madagascar. Le safran péi (curcuma local) donna la couleur dorée et les vertus thérapeutiques. Griller la morue avant de la mijoter n'est pas un caprice technique — c'est une mémoire des braises des campements marrons, des feux allumés en forêt par les esclaves fugitifs qui reconstituaient leur dignité autour d'une flamme. Aujourd'hui, le Rougail Morue est servi le vendredi dans les familles réunionnaises, jour maigre hérité du catholicisme colonial, mais le plat reste profondément africain dans son âme et ses techniques."
,       tags: ["poisson-fruits-de-mer"]
    },

    {
        id: "ti-jacques-boucane",
        title: "Ti-Jacques Boucané",
        origin: "La Réunion",
        region: "Océan Indien",
        aliases: ["ti jacque boucane","ti-jacque","ti-jacques","cari boucane","jacque marron"],
        image: "/images/ti-jacques-boucane.webp",
        prepTime: 25,
        cookTime: 45,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [
          {
                    "name": "jackfruit vert (en conserve ou frais)",
                    "quantity": "800 g égoutté"
          },
          {
                    "name": "viande de porc boucané (fumée)",
                    "quantity": "300 g"
          },
          {
                    "name": "oignon",
                    "quantity": "2, émincés"
          },
          {
                    "name": "ail",
                    "quantity": "4 gousses écrasées"
          },
          {
                    "name": "gingembre frais",
                    "quantity": "2 cm, râpé"
          },
          {
                    "name": "curcuma",
                    "quantity": "1 cuillère à café"
          },
          {
                    "name": "thym",
                    "quantity": "3 brins"
          },
          {
                    "name": "tomates",
                    "quantity": "3, en dés"
          },
          {
                    "name": "piment",
                    "quantity": "1, à votre goût"
          },
          {
                    "name": "huile",
                    "quantity": "3 cuillères à soupe"
          },
          {
                    "name": "sel",
                    "quantity": "à volonté"
          }
],
        utensils: [
          "Hachoir ou couteau large",
          "Marmite en fonte",
          "Cuillère en bois"
],
        steps: [
          {
                    "order": 1,
                    "description": "Si vous utilisez du jackfruit en conserve, rincez-le abondamment et égouttez-le. Hachez grossièrement les morceaux au couteau — vous voulez une texture qui rappelle de la viande effilochée, pas de la purée. Si vous utilisez du jackfruit frais, pelez-le avec précaution (sa sève est collante, utilisez de l'huile sur les mains) et découpez la chair verte en morceaux.",
                    "duration": 10
          },
          {
                    "order": 2,
                    "description": "Faites bouillir la viande de porc boucané 15 minutes dans de l'eau pour atténuer l'excès de sel et de fumée. Égouttez et détaillez en petits morceaux ou effilochez à la fourchette. Réservez.",
                    "duration": 15
          },
          {
                    "order": 3,
                    "description": "Dans la marmite en fonte, faites chauffer l'huile à feu moyen-vif. Faites revenir les oignons jusqu'à coloration dorée. Ajoutez l'ail, le gingembre, le curcuma, le thym et le piment. Remuez 2 minutes pour faire monter les arômes.",
                    "duration": 7
          },
          {
                    "order": 4,
                    "description": "Ajoutez les dés de tomates. Laissez compoter 5 minutes en écrasant légèrement. Incorporez ensuite le jackfruit haché et les morceaux de porc boucané. Mélangez bien pour que tout soit enrobé de la base aromatique.",
                    "duration": 7
          },
          {
                    "order": 5,
                    "description": "Ajoutez un demi-verre d'eau, couvrez et laissez mijoter à feu doux pendant 25 minutes. Remuez de temps en temps. Le jackfruit doit s'imprégner des saveurs fumées et de la sauce épicée. En fin de cuisson, montez le feu 2 minutes à découvert pour faire réduire et concentrer la sauce.",
                    "duration": 27
          },
          {
                    "order": 6,
                    "description": "Rectifiez l'assaisonnement. Retirez le thym et le piment entier. Servez bien chaud sur du riz blanc. La texture du jackfruit mijoté est si proche de la viande effilochée que ce plat surprend toujours ses convives.",
                    "duration": 2
          }
],
        suggestedAccompaniments: [
          "Riz blanc parfumé",
          "Lentilles du Puy",
          "Rougail mangue verte",
          "Grains (haricots rouges)"
],
        practicalTips: [
          "Le jackfruit en conserve \"young green jackfruit\" est disponible dans les épiceries asiatiques — c'est le plus pratique.",
          "Si vous ne trouvez pas de porc boucané réunionnais, utilisez du jambon fumé de qualité ou de la palette fumée.",
          "Plus vous hachez finement le jackfruit, plus la texture sera proche de la viande effilochée."
],
        intro: "Jacque vert haché à la viande fumée. La recette de la forêt, née dans les campements des marrons de Bourbon.",
        description: "Le Ti-Jacques Boucané est un plat de résistance. Dans les forêts et les ravines escarpées de Bourbon — aujourd'hui La Réunion — les esclaves fugitifs appelés \"marrons\" survivaient en développant une cuisine de survie et de dignité. Le jacque (jackfruit) sauvage poussait en abondance dans les hauteurs de l'île, et sa chair verte, dense, fibreuse, pouvait tenir lieu de viande. Les marrons fumaient et boucanaient les quelques morceaux de viande ou de porc qu'ils parvenaient à se procurer lors de raids ou d'échanges secrets avec les esclaves des plaines. Le boucané — technique de fumage lente sur bois vert — est lui-même une mémoire africaine, puisque le fumage des viandes était pratiqué depuis des millénaires au Mozambique, à Madagascar et aux Comores. Le mot \"boucané\" vient d'ailleurs des Arawaks des Caraïbes (boucan), rappelant que les techniques de conservation alimentaire des peuples autochtones circulaient dans tout l'Atlantique et l'océan Indien. Malgré l'abolition de 1848, ce plat resta dans les mémoires des descendants de marrons des Hauts de l'île, transmis de génération en génération comme un code identitaire. Manger du Ti-Jacques Boucané, c'est honorer ceux qui ont choisi la liberté dans la forêt plutôt que l'humiliation dans les plaines."
,       tags: ["viande"]
    },

    {
        id: "tchaka",
        title: "Tchaka",
        origin: "Haïti",
        region: "Caraïbes et Antilles",
        aliases: ["chaka","tjakah","mais aux haricots","ragout de porc et mais"],
        image: "/images/tchaka.webp",
        prepTime: 30,
        cookTime: 120,
        servings: 8,
        difficulty: "Difficile",
        ingredients: [
          {
                    "name": "maïs concassé blanc (grès)",
                    "quantity": "400 g trempé une nuit"
          },
          {
                    "name": "haricots rouges secs",
                    "quantity": "300 g trempés une nuit"
          },
          {
                    "name": "pieds de porc",
                    "quantity": "600 g, coupés en morceaux"
          },
          {
                    "name": "huile de palme rouge (ou huile neutre)",
                    "quantity": "4 cuillères à soupe"
          },
          {
                    "name": "oignon",
                    "quantity": "2 gros, émincés"
          },
          {
                    "name": "ail",
                    "quantity": "6 gousses"
          },
          {
                    "name": "piment Scotch Bonnet",
                    "quantity": "1, entier"
          },
          {
                    "name": "thym frais",
                    "quantity": "5 brins"
          },
          {
                    "name": "cébettes",
                    "quantity": "4 tiges"
          },
          {
                    "name": "clous de girofle",
                    "quantity": "3"
          },
          {
                    "name": "sel",
                    "quantity": "à volonté"
          },
          {
                    "name": "eau",
                    "quantity": "2 litres"
          }
],
        utensils: [
          "Très grande marmite en fonte ou aluminium épais",
          "Autocuiseur (optionnel, pour gagner du temps)",
          "Louche",
          "Couteau"
],
        steps: [
          {
                    "order": 1,
                    "description": "La veille : faites tremper séparément le maïs concassé et les haricots rouges dans de l'eau froide pendant 12 heures minimum. Cela réduit considérablement le temps de cuisson et améliore la digestibilité.",
                    "duration": 720
          },
          {
                    "order": 2,
                    "description": "Blanchissez les pieds de porc : plongez-les dans de l'eau froide, portez à ébullition 10 minutes, égouttez et rincez. Cette étape élimine les impuretés et affine la saveur. Réservez.",
                    "duration": 12
          },
          {
                    "order": 3,
                    "description": "Dans la grande marmite, chauffez l'huile à feu moyen. Faites revenir les oignons, l'ail, les cébettes 5 minutes. Ajoutez les pieds de porc blanchis et faites-les dorer légèrement sur toutes les faces, 8 minutes. Ajoutez thym, piment entier, clous de girofle.",
                    "duration": 15
          },
          {
                    "order": 4,
                    "description": "Égouttez le maïs et les haricots trempés. Ajoutez-les dans la marmite avec les 2 litres d'eau. Portez à forte ébullition. Écumez la surface pendant les 5 premières minutes pour retirer les impuretés. Réduisez le feu au minimum, couvrez et laissez mijoter.",
                    "duration": 10
          },
          {
                    "order": 5,
                    "description": "Laissez cuire à feu très doux pendant 90 minutes minimum, en remuant toutes les 15 minutes avec la louche et en ajoutant de l'eau chaude si nécessaire. Le maïs et les haricots doivent être fondants et le bouillon épais. Les pieds de porc doivent être si tendres que la viande se détache de l'os à la pression d'une cuillère.",
                    "duration": 90
          },
          {
                    "order": 6,
                    "description": "Retirez le piment entier et les brins de thym. Rectifiez le sel généreusement. La consistance finale doit être celle d'un ragoût épais, presque d'une soupe-repas. Servez en bols larges, très chaud. Le Tchaka est encore meilleur réchauffé le lendemain.",
                    "duration": 5
          }
],
        suggestedAccompaniments: [
          "Pain haïtien (pain d'épis)",
          "Pikliz (pickles pimentés haïtiens)",
          "Avocat tranché",
          "Riz collé blanc"
],
        practicalTips: [
          "Le trempage une nuit est impératif — sans lui, la cuisson peut dépasser 3 heures.",
          "L'huile de palme rouge donne une couleur et une saveur authentiques — cherchez-la dans les épiceries africaines.",
          "En autocuiseur, la cuisson totale se réduit à 45 minutes après revenu."
],
        intro: "Maïs concassé, haricots rouges, pieds de porc. Le plat du marronnage, cuit au feu de bois dans la montagne haïtienne.",
        description: "Le Tchaka est le plat de la résistance ultime. Né dans les hauteurs boisées de Saint-Domingue à la fin du XVIIIe siècle, il fut la nourriture des marrons — ces esclaves fugitifs qui s'étaient réfugiés dans les mornes (montagnes) pour vivre libres. Inspiré du plat sénégalais Thiébou Yapp et des préparations de grains d'Afrique de l'Ouest où maïs et haricots sont toujours associés (symbole d'union entre les peuples), le Tchaka fut adapté avec ce que les marrons pouvaient se procurer : du maïs concassé volé dans les plantations, des haricots rouges sauvages, et parfois des pieds de porc récupérés lors d'embuscades sur les convois de ravitaillement coloniaux. La longue cuisson au feu de bois — souvent toute la nuit — n'était pas un choix esthétique : c'était une nécessité, le feu de bois étant la seule source de chaleur disponible. Les pieds de porc, partie du cochon que les maîtres n'accordaient qu'aux esclaves (les bas morceaux), furent transformés par les cuisiniers marrons en un met gélatineux d'une richesse incomparable. Après l'indépendance haïtienne de 1804 — première République noire du monde — le Tchaka devint le symbole de la liberté reconquise. Il est encore préparé lors des cérémonies Vodou, offert aux Lwa (esprits) comme offrande de gratitude."
,       tags: ["viande"]
    },

    {
        id: "soupe-joumou",
        title: "Soupe Joumou",
        origin: "Haïti",
        region: "Caraïbes et Antilles",
        aliases: ["soupe de lindependance","soupe giraumon","joumou","soup joumou"],
        image: "/images/soupe-joumou.webp",
        prepTime: 40,
        cookTime: 90,
        servings: 8,
        difficulty: "Difficile",
        ingredients: [
          {
                    "name": "courge giraumon (ou butternut)",
                    "quantity": "1 kg, en cubes"
          },
          {
                    "name": "bœuf (gîte ou paleron)",
                    "quantity": "500 g, en morceaux"
          },
          {
                    "name": "os à moelle",
                    "quantity": "2 morceaux"
          },
          {
                    "name": "carottes",
                    "quantity": "3, en rondelles"
          },
          {
                    "name": "navets",
                    "quantity": "2, en cubes"
          },
          {
                    "name": "chou blanc",
                    "quantity": "1/4, émincé"
          },
          {
                    "name": "céleri",
                    "quantity": "2 branches"
          },
          {
                    "name": "macaroni ou spaghetti coupés",
                    "quantity": "150 g"
          },
          {
                    "name": "banane plantain verte",
                    "quantity": "1, en rondelles"
          },
          {
                    "name": "oignon",
                    "quantity": "2"
          },
          {
                    "name": "ail",
                    "quantity": "5 gousses"
          },
          {
                    "name": "cébettes",
                    "quantity": "4 tiges"
          },
          {
                    "name": "piment Scotch Bonnet",
                    "quantity": "1, entier"
          },
          {
                    "name": "thym",
                    "quantity": "4 brins"
          },
          {
                    "name": "clous de girofle",
                    "quantity": "4"
          },
          {
                    "name": "jus de citron vert",
                    "quantity": "3 cuillères à soupe"
          },
          {
                    "name": "sel et poivre",
                    "quantity": "à volonté"
          },
          {
                    "name": "eau",
                    "quantity": "2,5 litres"
          }
],
        utensils: [
          "Très grande marmite",
          "Mixeur plongeant",
          "Louche",
          "Couteau"
],
        steps: [
          {
                    "order": 1,
                    "description": "La veille : faites mariner les morceaux de bœuf avec le jus de citron vert, le sel, l'ail écrasé, le thym et les cébettes pendant 4 à 12 heures au réfrigérateur. Cette marinade est fondamentale dans la cuisine haïtienne — elle attendrit et parfume profondément la viande.",
                    "duration": 240
          },
          {
                    "order": 2,
                    "description": "Dans la grande marmite, faites dorer les morceaux de bœuf marinés à l'huile à feu vif, 8 minutes sur toutes les faces. Ajoutez les os à moelle, les oignons émincés, le piment entier, les clous de girofle. Couvrez d'eau et portez à ébullition. Écumez. Réduisez le feu et laissez mijoter 45 minutes.",
                    "duration": 55
          },
          {
                    "order": 3,
                    "description": "Pendant ce temps, faites cuire les cubes de giraumon séparément dans de l'eau salée jusqu'à tendreté (15 min). Réduisez en purée très lisse avec le mixeur plongeant. Cette purée de giraumon est l'âme et la couleur dorée de la soupe.",
                    "duration": 20
          },
          {
                    "order": 4,
                    "description": "Incorporez la purée de giraumon dans le bouillon de bœuf. Ajoutez les carottes, les navets, le chou et la banane plantain. Mélangez et laissez cuire à feu moyen 20 minutes supplémentaires.",
                    "duration": 20
          },
          {
                    "order": 5,
                    "description": "Ajoutez les pâtes (macaroni ou spaghetti coupés) directement dans la soupe. Continuez la cuisson 10 minutes jusqu'à ce que les pâtes soient al dente. La soupe doit être épaisse, dorée, parfumée — d'un jaune-orangé intense comme un lever de soleil haïtien.",
                    "duration": 10
          },
          {
                    "order": 6,
                    "description": "Retirez le piment entier et les brins de thym. Retirez les os à moelle, récupérez la moelle et remettez-la dans la soupe pour plus d'onctuosité. Rectifiez le sel. Servez en très grands bols, brûlant, le matin du 1er janvier ou n'importe quel jour où vous avez besoin de sentir la liberté.",
                    "duration": 5
          }
],
        suggestedAccompaniments: [
          "Pain haïtien grillé",
          "Pikliz haïtien",
          "Tranches d'avocat mûr",
          "Jus de fruits tropicaux"
],
        practicalTips: [
          "La marinade au citron vert (épis) est une technique haïtienne incontournable — ne la négligez pas.",
          "Si vous ne trouvez pas de giraumon, la courge butternut est l'équivalent le plus proche en goût et texture.",
          "La soupe est toujours meilleure le lendemain matin — préparez-la la veille pour la déguster chauffée le 1er janvier."
],
        intro: "Soupe de courge giraumon, bœuf et légumes. Depuis le 1er janvier 1804, elle célèbre la première République noire du monde.",
        description: "La Soupe Joumou est l'un des plats les plus chargés de sens politique et symbolique de l'histoire culinaire mondiale. Sous la colonisation française à Saint-Domingue, le joumou — courge giraumon — était un légume réservé exclusivement aux maîtres blancs. Les esclaves africains, qui cultivaient cette courge de leurs mains enchaînées, n'avaient pas le droit d'en manger. Le joumou était littéralement un marqueur de l'oppression raciale par l'alimentation. Le 1er janvier 1804, lorsque Jean-Jacques Dessalines proclama l'indépendance d'Haïti — après la seule révolte d'esclaves victorieuse de l'histoire moderne — la première geste symbolique du peuple haïtien fut de préparer et de consommer collectivement une soupe de joumou. Cet acte culinaire était une déclaration politique aussi puissante qu'un manifeste : \"ce que vous nous avez interdit de manger, nous le mangeons aujourd'hui, libres.\" Depuis 220 ans, chaque famille haïtienne prépare la Soupe Joumou le 1er janvier, peu importe où elle se trouve dans le monde. En 2021, l'UNESCO a inscrit cette tradition sur la liste du patrimoine culturel immatériel de l'humanité. Une soupe qui a changé le monde."
,       tags: ["viande"]
    },

    {
        id: "feroce-avocat",
        title: "Féroce d'Avocat",
        origin: "Martinique",
        region: "Caraïbes et Antilles",
        aliases: ["feroce","avocat morue","chiquetaille avocat","guacamole antillais"],
        image: "/images/feroce-davocat.jpg",
        prepTime: 30,
        cookTime: 0,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
          {
                    "name": "avocats bien mûrs",
                    "quantity": "4 grands"
          },
          {
                    "name": "morue salée",
                    "quantity": "300 g"
          },
          {
                    "name": "farine de manioc (ou cassave râpée)",
                    "quantity": "80 g"
          },
          {
                    "name": "piment habanero",
                    "quantity": "1 petit (très fort, à doser avec précaution)"
          },
          {
                    "name": "cébettes (oignons verts)",
                    "quantity": "4 tiges"
          },
          {
                    "name": "jus de citron vert",
                    "quantity": "3 cuillères à soupe"
          },
          {
                    "name": "huile",
                    "quantity": "3 cuillères à soupe"
          },
          {
                    "name": "sel",
                    "quantity": "avec précaution"
          }
],
        utensils: [
          "Grand bol",
          "Fourchette ou pilon",
          "Poêle",
          "Couteau"
],
        steps: [
          {
                    "order": 1,
                    "description": "Dessalez la morue : plongez-la dans de l'eau froide 24 heures en changeant l'eau 3 fois. Ou pour accélérer : faites-la bouillir 20 minutes dans de l'eau non salée, en changeant l'eau une fois à mi-cuisson. Égouttez, laissez tiédir.",
                    "duration": 20
          },
          {
                    "order": 2,
                    "description": "Faites griller les filets de morue dessalée à la poêle sèche 3 minutes de chaque côté — ou effilochez-les directement à la main si vous préférez la version non grillée, plus douce. La version grillée apporte une note fumée caractéristique. Retirez chaque arête avec soin. Émiettez finement.",
                    "duration": 10
          },
          {
                    "order": 3,
                    "description": "Coupez les avocats en deux, retirez le noyau. Prélevez la chair à la cuillère dans un grand bol. Arrosez immédiatement du jus de citron vert pour éviter l'oxydation et pour commencer à \"cuire\" légèrement l'avocat à l'acide.",
                    "duration": 5
          },
          {
                    "order": 4,
                    "description": "Hachez très finement le piment habanero (portez des gants si possible — l'huile capsaïcine brûle les yeux). Ajoutez-le progressivement à votre convenance dans le bol d'avocat avec les cébettes émincées. Mélangez grossièrement à la fourchette — le Féroce doit rester rustique, pas lisse comme une purée.",
                    "duration": 5
          },
          {
                    "order": 5,
                    "description": "Incorporez la morue effilochée et l'huile dans le bol. Ajoutez la farine de manioc en pluie et mélangez délicatement. La farine de manioc va absorber le jus de l'avocat et former une texture granuleuse et absorbante absolument caractéristique du Féroce — irremplaçable.",
                    "duration": 5
          },
          {
                    "order": 6,
                    "description": "Goûtez et rectifiez le sel avec prudence (la morue sale encore). Réfrigérez 15 minutes minimum avant de servir. Dressez dans des verrines, sur des tranches de pain grillé, ou dans les coques des avocats vidées. Servez frais.",
                    "duration": 15
          }
],
        suggestedAccompaniments: [
          "Pain au beurre grillé",
          "Rhum vieux en apéritif",
          "Ti-punch martiniquais",
          "Salade verte simple"
],
        practicalTips: [
          "La farine de manioc (cherchez \"cassave\" ou \"tapioca granulé\" en épicerie antillaise) est absolument irremplaçable — c'est elle qui fait le Féroce.",
          "Le piment habanero est l'un des plus forts au monde — commencez par un quart et ajustez.",
          "Préparez juste avant de servir — l'avocat s'oxyde même avec le citron vert si attendu trop longtemps."
],
        intro: "Avocat pilé, farine de manioc, morue effilochée, piment habanero. La férocité du goût, douceur de l'esclavage sublimée.",
        description: "Le Féroce d'Avocat est un paradoxe culinaire fascinant : son nom évoque la violence, mais sa texture est soyeuse et généreuse. \"Féroce\" vient directement du créole martiniquais et désigne la force piquante du piment habanero qui traverse le palais. Ce plat incarne parfaitement l'histoire de la Martinique : l'avocat, originaire du Mexique et cultivé dès le XVIe siècle dans les Antilles françaises, était consommé par toutes les classes sociales. La morue salée, comme partout dans les Caraïbes, était la protéine des esclaves — bon marché, durable, peu estimée des maîtres. La farine de manioc (cassave) est l'ingrédient qui révèle les racines amérindiennes de ce plat : les Arawaks et les Caraïbes, peuples autochtones des Antilles, transformaient le manioc en farine depuis des millénaires. Cette farine, que les esclaves africains adoptèrent rapidement, apporte ici une texture granuleuse et absorbante absolument unique. Le piment habanero — l'un des plus puissants du monde — fut introduit par les Arawaks et devint le marqueur identitaire de la cuisine antillaise. Mélanger ces trois cultures — africaine, amérindienne, européenne — dans un plat servi froid, sans cuisson, est un acte de synthèse culinaire qui raconte quatre siècles de Martinique en quelques bouchées."
,       tags: ["poisson-fruits-de-mer"]
    },

    {
        id: "ti-nain-morue",
        title: "Ti-Nain Morue",
        origin: "Martinique / Guadeloupe",
        region: "Caraïbes et Antilles",
        aliases: ["ti nain lanmori","tinain morue","banane verte et morue","chiquetaille ti nain"],
        image: "/images/ti nain morue.png",
        prepTime: 20,
        cookTime: 20,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
          {
                    "name": "bananes plantain vertes (ti-nain)",
                    "quantity": "4 moyennes"
          },
          {
                    "name": "morue salée",
                    "quantity": "400 g"
          },
          {
                    "name": "oignon rouge",
                    "quantity": "1, émincé finement"
          },
          {
                    "name": "cébettes",
                    "quantity": "4 tiges, émincées"
          },
          {
                    "name": "piment antillais (ou habanero)",
                    "quantity": "1/2, haché finement"
          },
          {
                    "name": "jus de citron vert",
                    "quantity": "4 cuillères à soupe"
          },
          {
                    "name": "huile",
                    "quantity": "4 cuillères à soupe"
          },
          {
                    "name": "persil frais",
                    "quantity": "1 petite botte"
          },
          {
                    "name": "sel",
                    "quantity": "avec précaution"
          }
],
        utensils: [
          "Casserole",
          "Poêle",
          "Couteau",
          "Grand bol"
],
        steps: [
          {
                    "order": 1,
                    "description": "Dessalez la morue 24 heures dans de l'eau froide en changeant l'eau 3 fois. Pour accélérer : faites-la bouillir 20 minutes dans de l'eau non salée, égouttez, recommencez 10 minutes avec de l'eau fraîche. La morue doit rester légèrement salée — c'est son caractère.",
                    "duration": 20
          },
          {
                    "order": 2,
                    "description": "Faites cuire la morue dessalée dans de l'eau frémissante (sans ébullition) pendant 10 minutes. Égouttez, laissez tiédir. Effilochez entièrement à la main — retirez chaque arête, chaque peau. La chiquetaille doit être en fils fins et réguliers, pas en gros morceaux.",
                    "duration": 15
          },
          {
                    "order": 3,
                    "description": "Préparez la chiquetaille : dans le grand bol, mélangez la morue effilochée avec l'oignon rouge émincé, les cébettes, le piment haché, le jus de citron vert, l'huile et le persil ciselé. Mélangez bien, goûtez, ajustez le piment et le citron. Réservez au moins 15 minutes pour que les saveurs se mêlent.",
                    "duration": 15
          },
          {
                    "order": 4,
                    "description": "Faites cuire les bananes plantain vertes DANS LEUR PEAU dans de l'eau salée bouillante pendant 20 minutes. La peau protège la chair et permet une cuisson à l'étouffée qui donne au ti-nain une texture ferme, dense et légèrement amidonnée — très différente d'une banane pelée bouillie.",
                    "duration": 20
          },
          {
                    "order": 5,
                    "description": "Égouttez les bananes. Incisez la peau dans le sens de la longueur et pelez — attention à la vapeur. Coupez en rondelles épaisses ou servez entières. Dressez les ti-nain dans les assiettes et nappez généreusement de chiquetaille de morue. L'acidité du citron et le piquant du piment réveillent la douceur amidonnée de la banane.",
                    "duration": 5
          }
],
        suggestedAccompaniments: [
          "Tranches d'avocat",
          "Salade de christophine râpée",
          "Ti-punch ou jus de fruit de la passion",
          "Riz créole"
],
        practicalTips: [
          "Cuisez TOUJOURS le ti-nain dans sa peau — c'est la règle absolue pour obtenir la bonne texture.",
          "La chiquetaille préparée la veille et réfrigérée une nuit est encore meilleure — les arômes se concentrent.",
          "Plus la banane est verte (non mûre), plus elle sera ferme et authentique au goût."
],
        intro: "Banane plantain verte bouillie et chiquetaille de morue. L'assiette quotidienne des gens de mer et des champs antillais.",
        description: "Le Ti-Nain Morue est le plat le plus humble et le plus quotidien des Antilles françaises — et peut-être le plus profondément chargé d'histoire. \"Ti-nain\" signifie en créole \"petite banane\" et désigne spécifiquement la banane plantain verte, immature, bouillie dans sa peau. La chiquetaille (ou chiquetaille de morue) désigne la morue effilochée finement assaisonnée de piment, d'oignon, de citron et d'huile. Ce plat est né dans les cases des esclaves des plantations de canne à sucre de la Martinique et de la Guadeloupe au XVIIIe siècle. La banane plantain verte — riche en amidon résistant, satiante, peu coûteuse — constituait la ration de base distribuée aux captifs africains dans les plantations françaises. La morue salée était l'autre pilier de cette ration de survie. Mais les esclaves, avec génie, transformèrent cette maigre pitance en un plat vivant, pimenté, acidulé, parfumé. La chiquetaille porte en elle-même la créativité née de la contrainte : effilocher la morue à la main, l'assaisonner d'herbes fraîches, la corser de piment — c'était refuser la résignation. Aujourd'hui, le Ti-Nain Morue est servi dans tous les boucheries et snacks antillais comme en-cas du matin. Il accompagne aussi bien le rhum du petit-déjeuner que le déjeuner dominical. Simple, direct, inoubliable."
,       tags: ["poisson-fruits-de-mer"]
    },

    {
        id: "bebele",
        title: "Bébélé de Marie-Galante",
        origin: "Guadeloupe / Marie-Galante",
        region: "Caraïbes et Antilles",
        aliases: ["bebele","bélbélé","dombres aux tripes","chaudron marie-galante","tripes au fruit a pain"],
        image: "/images/bebele-.webp",
        prepTime: 45,
        cookTime: 90,
        servings: 6,
        difficulty: "Difficile",
        ingredients: [
          {
                    "name": "Tripes de bœuf fraîches nettoyées et blanchies",
                    "quantity": "600g"
          },
          {
                    "name": "Morceau de queue ou groin de porc salé dessalé",
                    "quantity": "300g"
          },
          {
                    "name": "Bananes plantains vertes (ti-nains)",
                    "quantity": "4"
          },
          {
                    "name": "Fruit à pain mûr à point",
                    "quantity": "1/2 fruit (400g)"
          },
          {
                    "name": "Farine de blé (pour les dombrés)",
                    "quantity": "250g"
          },
          {
                    "name": "Eau tiède salée (pour les dombrés)",
                    "quantity": "120ml"
          },
          {
                    "name": "Citrons verts frais (pour le lavage des abats)",
                    "quantity": "3"
          },
          {
                    "name": "Cives fraîches (oignons-pays) hachées",
                    "quantity": "1 bouquet"
          },
          {
                    "name": "Gousses d'ail pilées",
                    "quantity": "5"
          },
          {
                    "name": "Feuilles de bois d'Inde (ou laurier et 4-épices)",
                    "quantity": "3 feuilles"
          },
          {
                    "name": "Thym frais",
                    "quantity": "4 branches"
          },
          {
                    "name": "Piment Bonda Man Jak entier intact",
                    "quantity": "1"
          },
          {
                    "name": "Huile de roucou ou végétale",
                    "quantity": "2 c.à.s"
          },
          {
                    "name": "Sel et poivre noir du moulin",
                    "quantity": "Au goût"
          }
],
        utensils: [
          "Grande marmite en fonte ou chaudron",
          "Saladier pour pétrir les dombrés",
          "Écumoire"
],
        steps: [
          {
                    "order": 1,
                    "description": "Le lavage et blanchiment rituel des tripes : Frotter vigoureusement les tripes de bœuf avec le gros sel et le jus des citrons verts pour éliminer toute odeur forte. Les rincer plusieurs fois, puis les faire blanchir 15 minutes dans de l'eau bouillante vinaigrée. Égoutter et découper en fines lanières régulières.",
                    "duration": 20
          },
          {
                    "order": 2,
                    "description": "Le bouillon de salaisons : Dans la grande marmite, faire suer dans l'huile les cives, l'ail pilé, le thym et le bois d'Inde. Ajouter les tripes et la queue de porc dessalée taillée en morceaux. Couvrir avec 2,5 litres d'eau. Laisser frémir à couvert à feu moyen pendant 1 heure jusqu'à ce que les viandes soient tendres et fondantes.",
                    "duration": 60
          },
          {
                    "order": 3,
                    "description": "Préparation des vivres de case : Peler les bananes vertes (ti-nains) et le fruit à pain. Les couper en morceaux réguliers. Les incorporer dans le bouillon frémissant.",
                    "duration": 10
          },
          {
                    "order": 4,
                    "description": "Le roulage des dombrés : Dans un saladier, pétrir la farine avec l'eau tiède salée pour obtenir une pâte lisse et non collante. Prélever des petites noisettes de pâte et les faire rouler entre vos paumes pour confectionner de petits fuseaux allongés.",
                    "duration": 10
          },
          {
                    "order": 5,
                    "description": "Le plongeon des dombrés et le piment vigie : Jeter les dombrés un à un dans la marmite en ébullition pour qu'ils ne s'agglutinent pas. Déposer délicatement le piment Bonda Man Jak entier sur le dessus sans l'entailler. Laisser mijoter 20 minutes : l'amidon des dombrés et du fruit à pain va velouter la sauce.",
                    "duration": 20
          },
          {
                    "order": 6,
                    "description": "Dressage et dégustation : Retirer le piment avec précaution. Goûter le bouillon, rectifier le sel et le poivre. Servir fumant dans des assiettes creuses avec un filet de jus de citron vert frais.",
                    "duration": 5
          }
],
        suggestedAccompaniments: [
          "Piment écrasé à part",
          "Tranches d'avocat pays bien crémeux",
          "Verre de sirop de batterie ou ti-punch traditionnel"
],
        practicalTips: [
          "Le lavage minutieux des tripes au citron vert et au gros sel est la clé de voûte du Bébélé : il assure un bouillon pur, soyeux et sans amertume.",
          "Surveillez attentivement le piment entier : il ne doit sous aucun prétexte éclater pendant la cuisson pour préserver la douceur du bouillon."
],
        intro: "Le chaudron sacré de Marie-Galante : abats de bœuf, bananes vertes, fruit à pain et dombrés roulés à la main, nés du cinquième quartier des sucreries.",
        description: "Le Bébélé est le trésor gastronomique absolu de Marie-Galante, la « grande galette » sucrière de l'archipel guadeloupéen. Son histoire plonge au plus profond de l'horreur et de l'ingéniosité du système de plantation. Lors de l'abattage des bœufs indispensables pour actionner les moulins à canne et tirer les lourds cabrouets, les colons s'octroyaient les pièces nobles de la viande. Les esclaves n'avaient droit qu'aux abats délaissés : la panse, les tripes, les pieds et les morceaux dits du « cinquième quartier ». Loin de se résigner, les mères africaines déployèrent un savoir-faire extraordinaire : elles lavèrent rituellement ces abats avec le jus des citrons sauvages et le sel pour les purifier, puis les firent confire des heures durant avec ce que fournissaient leurs minuscules jardins de case — bananes vertes (ti-nains), fruit à pain et petites boulettes de farine et d'eau étirées à la main (les dombrés). Le mot « bébélé » dérive probablement d'une langue bantoue d'Afrique centrale signifiant ragoût ou mélange abondant. Aujourd'hui, ce plat de misère transcendé est le roi des dimanches et des fêtes marie-galantaises, célébrant la victoire de la dignité humaine et de l'amour nourricier sur l'oppression."
,       tags: ["viande"]
    },
    {
        id: "vatapa",
        title: "Vatapá Baiana",
        origin: "Brésil (Bahia)",
        region: "Amérique du Sud",
        image: "/images/vatapa baiana.webp",
        prepTime: 30,
        cookTime: 35,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Pain rassis rassis émietté (ou farine de manioc)", "quantity": "300g" }, { "name": "Crevettes séchées fumées décortiquées", "quantity": "200g" }, { "name": "Crevettes fraîches crues", "quantity": "400g" }, { "name": "Lait de coco épais artisanal", "quantity": "400ml" }, { "name": "Huile de palme rouge brute (Azeite de Dendê)", "quantity": "100ml" }, { "name": "Cacahuètes grillées non salées", "quantity": "100g" }, { "name": "Noix de cajou grillées", "quantity": "100g" }, { "name": "Oignons blancs émincés", "quantity": "2" }, { "name": "Ail frais pilé", "quantity": "4 gousses" }, { "name": "Gingembre frais râpé", "quantity": "2 c.à.s" }, { "name": "Piment malagueta ou oiseau", "quantity": "1 à 2" }, { "name": "Jus de citron vert", "quantity": "2 citrons" }, { "name": "Coriandre fraîche ciselée", "quantity": "1 bouquet" }
],
        utensils: ["Mixeur puissant ou mortier","Grande casserole en terre cuite ou inox","Spatule en bois"],
        steps: [ { "order": 1, "description": "Faire tremper le pain rassis dans le lait de coco et un peu d'eau tiède pendant 20 minutes jusqu'à décomposition complète.", "duration": 20 }, { "order": 2, "description": "Mixer ensemble les crevettes séchées fumées, les cacahuètes, les noix de cajou, l'oignon, l'ail, le gingembre et le piment malagueta avec un filet d'eau pour former une pâte lisse et aromatique.", "duration": 5 }, { "order": 3, "description": "Dans une cocotte à feu moyen, verser l'huile de dendê. Ajouter la pâte de cacahuètes et de crevettes séchées, et faire revenir pendant 6 à 8 minutes jusqu'à ce que les parfums embaument.", "duration": 8 }, { "order": 4, "description": "Ajouter la purée de pain trempé dans le lait de coco. Cuire à feu doux en remuant continuellement à la spatule pour éviter que le fond n'accroche, jusqu'à obtenir une texture soyeuse et brillante qui se détache des parois.", "duration": 15 }, { "order": 5, "description": "Incorporer les crevettes fraîches saisies au préalable au citron vert, cuire 3 minutes de plus. Terminer avec un trait d'huile de dendê crue et la coriandre fraîche.", "duration": 5 }
],
        suggestedAccompaniments: ["Acarajé bahianais croustillant","Riz blanc parfumé","Moqueca de peixe","Molho lambão au piment"],
        practicalTips: ["Remuez sans arrêt en formant des 8 avec votre cuillère en bois : le pain épaissit vite et demande une attention constante.","L'huile de dendê authentique apporte à la fois la couleur orangée sacrée et la note de noisette fumée inimitable."],
        intro: "L'onctuosité sacrée de Bahia : pain rassis, crevettes séchées, arachides et huile de palme rouge dendê pilés en une crème voluptueuse offerte aux orishas.",
        description: "Le Vatapá est l'une des incarnations les plus éclatantes du génie culinaire afro-brésilien de Salvador de Bahia. Né dans les senzalas (quartiers d'esclaves) des plantations de canne à sucre, ce plat dérive de préparations ouest-africaines à base d'arachide et de pâte de graines pilées. Les cuisinières asservies, appelées les « tias » et « mães de santo », récupéraient le pain rassis des maîtres coloniaux portugais et le transcendaient en l'associant aux piliers de leur mémoire d'Afrique : le dendê (huile de palme rouge), les crevettes séchées fumées et le piment malagueta. Dans le culte du Candomblé, le vatapá est une offrande rituelle dédiée à Xangô et aux Ibeji. Il constitue aujourd'hui la garniture indispensable de l'Acarajé, emblème de la fierté et de la résistance afro-descendante du Brésil.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "caruru",
        title: "Caruru de Camarão",
        origin: "Brésil (Bahia)",
        region: "Amérique du Sud",
        image: "/images/caruru.webp",
        prepTime: 25,
        cookTime: 30,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [ { "name": "Gombos frais et tendres", "quantity": "500g" }, { "name": "Crevettes séchées fumées concassées", "quantity": "150g" }, { "name": "Crevettes fraîches entières", "quantity": "300g" }, { "name": "Cacahuètes grillées réduites en poudre", "quantity": "100g" }, { "name": "Noix de cajou moulues", "quantity": "100g" }, { "name": "Huile de palme dendê", "quantity": "80ml" }, { "name": "Oignons moyens râpés", "quantity": "2" }, { "name": "Gousse d'ail pressées", "quantity": "3" }, { "name": "Gingembre frais râpé", "quantity": "1 c.à.s" }, { "name": "Jus de citron vert", "quantity": "2" }
],
        utensils: ["Couteau d'office bien aiguisé","Cocotte en terre ou casserole lourde","Cuillère en bois"],
        steps: [ { "order": 1, "description": "Laver et sécher soigneusement les gombos. Couper les extrémités puis les émincer en rondelles extrêmement fines (ou en dés selon la tradition bahianaise).", "duration": 10 }, { "order": 2, "description": "Faire suer l'oignon, l'ail et le gingembre dans la moitié de l'huile de dendê chaude pendant 3 minutes.", "duration": 3 }, { "order": 3, "description": "Ajouter les gombos émincés, le jus de citron vert (qui aide à maîtriser le mucilage), la poudre de cacahuètes, les noix de cajou et les crevettes séchées pilées. Mouiller d'un verre d'eau tiède.", "duration": 5 }, { "order": 4, "description": "Cuire à feu doux en remuant fréquemment pendant 15 minutes jusqu'à ce que les graines des gombos deviennent rosées, signe infaillible de cuisson parfaite selon les Bahianaises.", "duration": 15 }, { "order": 5, "description": "Ajouter les crevettes fraîches et le reste de dendê, poursuivre la cuisson 4 minutes et servir bien chaud.", "duration": 4 }
],
        suggestedAccompaniments: ["Acarajé frit au dendê","Vatapá crémeux","Riz blanc","Farofa de manioc"],
        practicalTips: ["Le gombo doit être tranché très fin : le mucilage naturel lie la sauce sans aucun ajout de fécule industrielle.","Le virage des pépites de gombo vers une teinte rosée est le repère ancestral des baianas pour couper le feu."],
        intro: "Le plat sacré des enfants et des orishas jumeaux : gombos fondants, crevettes fumées et huile de dendê rougeoyante, héritage direct du Golfe de Guinée.",
        description: "Le Caruru est l'un des ragoûts rituels les plus vénérés de Bahia et du Candomblé. Directement cousin du Soupou Kandia sénégalais et du Calalou ouest-africain, son nom dérive du mot tupi 'caaruru', désignant des herbes potagères, mais sa technique et son esprit sont purement yoruba et fon. Les esclaves d'Afrique de l'Ouest ont adapté leur amour du gombo mucilagineux (ila en yoruba) aux ingrédients de la terre brésilienne. Le Caruru est le plat central de la fête de São Cosme e Damião (les saints jumeaux syncrétisés avec les Ibeji), où sept garçons de moins de sept ans sont assis au sol autour d'un plat commun pour déguster le caruru avec leurs doigts en signe de fraternité, de joie et de protection spirituelle.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "moqueca-baiana",
        title: "Moqueca Baiana",
        origin: "Brésil (Bahia)",
        region: "Amérique du Sud",
        image: "/images/moqueca baiana.webp",
        prepTime: 25,
        cookTime: 25,
        servings: 4,
        difficulty: "Facile",
        ingredients: [ { "name": "Pavés de poisson blanc ferme (lotte, mérou ou cabillaud)", "quantity": "800g" }, { "name": "Crevettes crues décortiquées", "quantity": "250g" }, { "name": "Lait de coco pur épais", "quantity": "300ml" }, { "name": "Huile de dendê (palme rouge)", "quantity": "4 c.à.s" }, { "name": "Poivron rouge émincé en lanières", "quantity": "1" }, { "name": "Poivron jaune émincé en lanières", "quantity": "1" }, { "name": "Tomates mûres en tranches rondes", "quantity": "3" }, { "name": "Oignons blancs taillés en rondelles", "quantity": "2" }, { "name": "Gousses d'ail hachées", "quantity": "4" }, { "name": "Jus de citron vert", "quantity": "2 citrons" }, { "name": "Coriandre fraîche et ciboule ciselées", "quantity": "1 bouquet" }, { "name": "Sel marin et poivre", "quantity": "Au goût" }
],
        utensils: ["Plat en terre cuite (panela de barro) ou cocotte large et peu profonde","Couvercle hermétique"],
        steps: [ { "order": 1, "description": "Assaisonner les morceaux de poisson et les crevettes avec l'ail pilé, le jus de citron vert, du sel et du poivre. Laisser mariner 15 minutes au frais.", "duration": 15 }, { "order": 2, "description": "Dans la panela de barro (cocotte en terre cuite), verser un filet d'huile de dendê au fond. Disposer harmonieusement une couche de rondelles d'oignons, de tomates et de poivrons.", "duration": 5 }, { "order": 3, "description": "Déposer les pavés de poisson mariné sur ce lit de légumes, puis recouvrir avec le reste d'oignons, de tomates et de poivrons colorés.", "duration": 5 }, { "order": 4, "description": "Arroser de lait de coco et des 4 cuillères à soupe d'huile de dendê. Couvrir la cocotte et porter à frémissement à feu moyen sans jamais mélanger à la cuillère pour ne pas briser la chair délicate du poisson.", "duration": 15 }, { "order": 5, "description": "Ajouter les crevettes sur le dessus pour les 4 dernières minutes de cuisson. Parsemer généreusement de coriandre et de ciboule fraîches avant de servir bouillonnant à table.", "duration": 4 }
],
        suggestedAccompaniments: ["Pirão préparé avec le bouillon de cuisson","Riz blanc brésilien bien sec","Farofa de manioc au dendê"],
        practicalTips: ["Ne mélangez pas le ragoût : secouez doucement la cocotte par les anses pour faire circuler le jus sans défaire le poisson.","La panela de barro conserve la chaleur longtemps : retirez du feu 3 minutes avant la cuisson complète, le plat finit de mijoter sur table."],
        intro: "Le chaudron incandescent de Salvador : tranches de poisson noble, poivrons colorés, lait de coco crémeux et huile de dendê mijotés en terre cuite.",
        description: "La Moqueca Baiana est le joyau gustatif de l'Atlantique Sud, né du mariage entre les techniques indigènes de cuisson à l'étouffée (pokeka) et la révolution culinaire apportée par les esclaves africains déportés à Bahia. Contrairement à la moqueca capixaba (qui n'utilise ni lait de coco ni dendê), la version baianaise porte l'empreinte indélébile de la côte des esclaves : le dendê rouge ardent, extrait du palmier Elaeis guineensis planté par les captifs africains au XVIIe siècle, et le lait de coco frais confèrent au bouillon une rondeur solaire et suave. Ce plat se déguste traditionnellement au son du berimbau dans le quartier historique du Pelourinho.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "bobo-de-camarao",
        title: "Bobô de Camarão",
        origin: "Brésil (Bahia)",
        region: "Amérique du Sud",
        image: "/images/bobo de camarao.avif",
        prepTime: 30,
        cookTime: 35,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [ { "name": "Crevettes fraîches crues nettoyées", "quantity": "700g" }, { "name": "Manioc frais (aipim/yuca) pelé et coupé en dés", "quantity": "600g" }, { "name": "Lait de coco crémeux", "quantity": "250ml" }, { "name": "Huile de palme dendê", "quantity": "4 c.à.s" }, { "name": "Tomates mûres pelées et concassées", "quantity": "3" }, { "name": "Oignon haché fin", "quantity": "1 gros" }, { "name": "Poivron rouge haché fin", "quantity": "1" }, { "name": "Gousses d'ail écrasées", "quantity": "4" }, { "name": "Jus de citron vert", "quantity": "2" }, { "name": "Coriandre fraîche hachée", "quantity": "1/2 bouquet" }, { "name": "Sel et piment doux", "quantity": "Au goût" }
],
        utensils: ["Casserole pour le manioc","Mixeur plongeant ou blender","Cocotte en fonte"],
        steps: [ { "order": 1, "description": "Cuire les morceaux de manioc dans une casserole d'eau bouillante salée pendant 25 minutes jusqu'à ce qu'ils soient tendres comme du beurre. Retirer le filament fibreux central.", "duration": 25 }, { "order": 2, "description": "Mixer le manioc cuit encore chaud avec la moitié du lait de coco et un peu d'eau de cuisson pour obtenir une crème onctueuse, soyeuse et sans grumeaux.", "duration": 5 }, { "order": 3, "description": "Mariner les crevettes avec l'ail, le jus de citron vert et du sel. Dans une cocotte avec 2 cuillères de dendê, saisir vivement les crevettes 2 minutes de chaque côté. Réserver les crevettes.", "duration": 5 }, { "order": 4, "description": "Dans la même cocotte, ajouter le reste de dendê et faire dorer l'oignon, le poivron rouge et la tomate pendant 8 minutes pour créer un fond riche et concentré.", "duration": 8 }, { "order": 5, "description": "Verser la purée de manioc et le reste de lait de coco dans la cocotte. Mélanger à feu doux jusqu'à homogénéisation. Réintégrer les crevettes, parsemer de coriandre et laisser mijoter 3 minutes avant de servir.", "duration": 5 }
],
        suggestedAccompaniments: ["Riz blanc brésilien parfumé","Farofa dorée au beurre","Sauce pimentée malagueta"],
        practicalTips: ["Retirez impérativement la tige centrale fibreuse du manioc avant de le mixer pour garantir un velouté parfait.","Ne faites pas trop cuire les crevettes pour qu'elles restent tendres et juteuses dans la crème de manioc."],
        intro: "L'onctuosité suprême de Bahia : une mousseline dorée de manioc au lait de coco parfumée d'huile de dendê, enveloppant des crevettes sautées.",
        description: "Le Bobô de Camarão tire son nom d'un terme yoruba et fon désignant à l'origine une bouillie crémeuse de féculents (haricots ou tubercules) préparée par les esclaves affranchis. À Bahia, les cuisinières noires associèrent la racine nourricière par excellence du Brésil — le manioc, appris des indigènes tupinambás — aux techniques africaines d'émulsion à l'huile de dendê et au lait de coco. Résultat : une purée d'une texture veloutée incomparable, à la fois réconfortante et fastueuse. Jadis plat du quotidien des communautés marronnes et des pêcheurs de la Baía de Todos os Santos, le bobô est devenu l'une des gloires gastronomiques nationales du Brésil.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "pirao-baiana",
        title: "Pirão Baiana",
        origin: "Brésil",
        region: "Amérique du Sud",
        image: "/images/pirao.webp",
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: [ { "name": "Bouillon parfumé de cuisson de poisson ou moqueca", "quantity": "600ml" }, { "name": "Farine de manioc fine crue (farinha de mandioca crua)", "quantity": "150g" }, { "name": "Filet d'huile de dendê", "quantity": "1 c.à.s" }, { "name": "Coriandre fraîche ciselée", "quantity": "2 c.à.s" }, { "name": "Jus de citron vert", "quantity": "1 filet" }, { "name": "Piment malagueta écrasé", "quantity": "Selon goût" }
],
        utensils: ["Casserole moyenne","Fouet ou spatule en bois"],
        steps: [ { "order": 1, "description": "Filtrer ou prélever 600ml de bouillon chaud issu d'une moqueca ou d'une cuisson de poisson corsée en herbes, tomate et épices.", "duration": 3 }, { "order": 2, "description": "Porter le bouillon à petits frémissements dans une casserole à feu doux.", "duration": 2 }, { "order": 3, "description": "Verser la farine de manioc en pluie très fine et régulière tout en fouettant vigoureusement pour éviter la moindre formation de grumeaux.", "duration": 5 }, { "order": 4, "description": "Poursuivre la cuisson en remuant énergiquement pendant 5 à 7 minutes jusqu'à ce que la crème épaississe, devienne brillante et élastique. Ajouter le filet de dendê et la coriandre.", "duration": 7 }
],
        suggestedAccompaniments: ["Moqueca de peixe","Poissons grillés","Crevettes sautées"],
        practicalTips: ["Versez la farine de manioc toujours en pluie lente avec une main tout en fouettant de l'autre main sans interruption.","La consistance idéale est celle d'une polenta soyeuse et fondante."],
        intro: "La crème d'or des côtes brésiliennes : un velouté de farine de manioc émulsionné dans le bouillon bouillonnant de la pêche du jour.",
        description: "Le Pirão est le pont culinaire absolu entre les autochtones d'Amérique du Sud et les peuples déportés d'Afrique. Chez les Tupi-Guarani, la farine de manioc mouillée de bouillon chaud constituait la base de survie. Les esclaves africains adoptèrent immédiatement cette préparation, la magnifièrent en y incorporant le piment malagueta et le dendê hérité du Golfe de Guinée. À Salvador et sur toute la côte atlantique brésilienne, aucun ragoût de poisson ou de crabe ne peut être servi sans son pirão préparé minute avec le jus même de la cuisson.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "quindim",
        title: "Quindim de Bahia",
        origin: "Brésil (Bahia)",
        region: "Amérique du Sud",
        image: "/images/quindim.jpg",
        prepTime: 20,
        cookTime: 40,
        servings: 8,
        difficulty: "Moyen",
        ingredients: [ { "name": "Jaunes d'œufs frais passés au tamis", "quantity": "10 jaunes" }, { "name": "Noix de coco fraîchement râpée (ou râpée non sucrée)", "quantity": "120g" }, { "name": "Sucre en poudre de canne", "quantity": "220g" }, { "name": "Beurre doux pommade", "quantity": "30g" }, { "name": "Beurre et sucre pour graisser les moules", "quantity": "Pour le moule" }
],
        utensils: ["Petits moules à flan individuels (forminhas)","Grand plat à gratin pour bain-marie","Tamis fin"],
        steps: [ { "order": 1, "description": "Passer les jaunes d'œufs délicatement à travers un tamis fin sans frotter la membrane (cela évite toute odeur d'œuf et garantit un éclat cristallin).", "duration": 5 }, { "order": 2, "description": "Mélanger la noix de coco râpée avec le sucre et le beurre fondu. Laisser reposer 10 minutes pour que le coco s'imprègne du sucre.", "duration": 10 }, { "order": 3, "description": "Incorporer délicatement les jaunes d'œufs tamisés au mélange de coco sans fouetter pour ne pas créer de bulles d'air.", "duration": 3 }, { "order": 4, "description": "Beurrer généreusement les moules individuels et les chemiser de sucre cristallisé. Verser la préparation aux 3/4.", "duration": 5 }, { "order": 5, "description": "Placer au bain-marie dans un four préchauffé à 160°C pendant 35 à 40 minutes jusqu'à ce que la surface soit dorée et ferme. Laisser refroidir complètement puis démouler : le fond miroitant de gelée d'œuf se retrouve au-dessus d'une base de coco.", "duration": 40 }
],
        suggestedAccompaniments: ["Café noir brésilien corsé","Glace coco artisanale"],
        practicalTips: ["Le secret du miroir jaune transparent : ne crevez pas la membrane des jaunes au fouet, laissez-les s'écouler naturellement à travers le tamis.","Démoulez le quindim lorsqu'il est à température ambiante pour qu'il garde sa forme impeccable."],
        intro: "Le soleil d'or de Bahia : un dôme translucide d'ambre et de sucre surplombant une collerette moelleuse de noix de coco râpée.",
        description: "Le Quindim est l'un des desserts les plus emblématiques de la culture afro-brésilienne. Son nom provient directement du kimbundu, langue bantoue d'Angola, où 'kendende' ou 'quindim' désigne les gestes affectueux, les caresses et les caprices gracieux des jeunes enfants. Dans les couvents portugais, les religieuses utilisaient les blancs d'œufs pour empeser leurs cornettes et fabriquaient des friandises aux amandes avec les jaunes restants. Lorsqu'elles arrivèrent au Brésil, les cuisinières noires réduites en esclavage remplacèrent l'amande européenne inexistante par la noix de coco râpée des plantations tropicales, créant cette double texture féerique : un miroir de gelée dorée reposant sur un coussin de coco blanc.",
        tags: ["sucre","vegetarien"],
    },
    {
        id: "tacu-tacu",
        title: "Tacu-Tacu Afro-Péruvien",
        origin: "Pérou",
        region: "Amérique du Sud",
        image: "/images/tacu tacu.jpg",
        prepTime: 20,
        cookTime: 20,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [ { "name": "Haricots canario (ou blancs/rouges) cuits de la veille", "quantity": "3 tasses" }, { "name": "Riz blanc cuit de la veille", "quantity": "3 tasses" }, { "name": "Pâte d'ají amarillo péruvien", "quantity": "3 c.à.s" }, { "name": "Oignon rouge haché très finement", "quantity": "1 gros" }, { "name": "Gousses d'ail râpées", "quantity": "3" }, { "name": "Saindoux ou huile végétale", "quantity": "4 c.à.s" }, { "name": "Origan séché émietté", "quantity": "1 c.à.c" }, { "name": "Sel fin et poivre noir", "quantity": "Au goût" }
],
        utensils: ["Poêle antiadhésive ou poêle en fer bien culottée","Presse-purée ou fourchette"],
        steps: [ { "order": 1, "description": "Écraser grossièrement à la fourchette les 3/4 des haricots cuits pour former une pâte rustique avec des morceaux entiers.", "duration": 5 }, { "order": 2, "description": "Dans une grande poêle, faire revenir l'oignon rouge, l'ail et la pâte d'ají amarillo dans 2 cuillères de matière grasse pendant 6 minutes pour créer le soffrito péruvien (aderezo).", "duration": 6 }, { "order": 3, "description": "Ajouter la purée de haricots, le riz cuit et l'origan dans la poêle. Mélanger intimement sur feu moyen jusqu'à ce que la pâte soit homogène et compacte.", "duration": 5 }, { "order": 4, "description": "Chauffer une poêle avec le reste d'huile ou saindoux. Déposer une généreuse portion de pâte, la façonner en forme de gros chausson ovale ou de boudin doré. Faire dorer à feu vif sans toucher pendant 4 minutes, puis retourner d'un geste sec pour croustiller l'autre face.", "duration": 8 }
],
        suggestedAccompaniments: ["Lomo Saltado juteux","Œuf au plat baveux","Banane plantain frite","Salsa criolla aux oignons rouges et citron vert"],
        practicalTips: ["Utilisez impérativement du riz et des haricots de la veille : l'amidon refroidi permet à la galette de se tenir sans se déliter.","Ne pressez pas tous les haricots : gardez un tiers entier pour apporter de la mâche."],
        intro: "La galette légendaire de la côte péruvienne : riz et haricots de la veille rôtis à la poêle jusqu'à former une croûte dorée et croustillante.",
        description: "Le Tacu-Tacu est le monument de la gastronomie afro-péruvienne née dans les haciendas côtières d'Ica et de Chincha au XVIIe siècle. Le mot dérive du quechua 'takuni' (mélanger les choses ensemble), mais sa conception est l'œuvre magistrale des esclaves noirs travaillant dans les plantations de canne et de coton. Avec les restes de haricots et de riz du souper de leurs maîtres, les cuisinières africaines confectionnaient au petit matin une épaisse galette sautée au saindoux et à l'ají amarillo, riche en énergie pour endurer le labeur harassant des champs. Servi traditionnellement 'a lo pobre' avec un œuf au plat et un bifteck mariné, le Tacu-Tacu symbolise la résilience afro-descendante du Pérou.",
        tags: ["vegetarien"],
    },
    {
        id: "cau-cau",
        title: "Cau-Cau Afro-Péruvien",
        origin: "Pérou",
        region: "Amérique du Sud",
        image: "/images/cau cau.jpg",
        prepTime: 30,
        cookTime: 50,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [ { "name": "Tripes de bœuf (panse/gras-double) blanchies", "quantity": "700g" }, { "name": "Pommes de terre blanches coupées en petits dés de 1 cm", "quantity": "600g" }, { "name": "Pâte d'ají amarillo péruvien", "quantity": "4 c.à.s" }, { "name": "Gousse d'ail émincées", "quantity": "4" }, { "name": "Oignon rouge haché fin", "quantity": "1 gros" }, { "name": "Feuilles de menthe fraîche (hierbabuena) hachées", "quantity": "1/2 bouquet" }, { "name": "Petits pois frais écossés", "quantity": "100g" }, { "name": "Bouillon de bœuf ou de cuisson des tripes", "quantity": "400ml" }, { "name": "Jus de citron vert", "quantity": "1" }, { "name": "Palillo (curcuma moulu) pour la couleur dorée", "quantity": "1 c.à.c" }, { "name": "Huile végétale, sel, cumin et poivre", "quantity": "Au goût" }
],
        utensils: ["Autocuiseur ou grande marmite","Planche à découper"],
        steps: [ { "order": 1, "description": "Nettoyer et faire bouillir les tripes avec une branche de menthe et du sel pendant 40 minutes (ou 20 min en autocuiseur) jusqu'à tendreté. Laisser tiédir et couper en dés réguliers de 1,5 cm.", "duration": 40 }, { "order": 2, "description": "Dans une cocotte, chauffer l'huile et faire revenir l'oignon, l'ail, l'ají amarillo et le curcuma (palillo) avec le cumin pendant 8 minutes pour exhaler les saveurs.", "duration": 8 }, { "order": 3, "description": "Ajouter les tripes taillées, mélanger pour bien les imprégner du sofrito doré pendant 3 minutes.", "duration": 3 }, { "order": 4, "description": "Verser le bouillon chaud, ajouter les petits dés de pommes de terre et les petits pois. Laisser mijoter à feu moyen pendant 15 minutes jusqu'à ce que les pommes de terre soient tendres et que la sauce devienne nappante.", "duration": 15 }, { "order": 5, "description": "Éteindre le feu. Ajouter la menthe fraîche hachée et un trait de jus de citron vert. Couvrir 2 minutes avant de servir fumant.", "duration": 3 }
],
        suggestedAccompaniments: ["Riz blanc cuit à l'ail (arroz graneado)","Salsa criolla aux oignons et piment"],
        practicalTips: ["La menthe fraîche (hierbabuena) en fin de cuisson est capitale : elle apporte une fraîcheur digestive qui sublime les tripes.","Taillez les pommes de terre et les tripes en cubes de même taille pour une texture harmonieuse à chaque cuillère."],
        intro: "Le curry d'abats de Lima : tripes fondantes mijotées au piment jaune ají amarillo, pommes de terre fondantes et menthe fraîche.",
        description: "Le Cau-Cau est né dans les faubourgs de Lima peuplés d'esclaves africains aux XVIe et XVIIe siècles. Lors de l'abattage du bétail pour les grandes demeures de la noblesse vice-royale espagnole, les abats étaient abandonnés aux esclaves. Les femmes africaines, héritières d'un savoir séculaire sur la cuisson des viscères, associèrent la panse de bœuf aux trésors andins : la pomme de terre indigène, le piment jaune ají amarillo et la menthe aromatique sauvage. Selon l'historienne péruvienne Martha Hildebrandt, le nom 'cau-cau' proviendrait soit d'une onomatopée imitée du gazouillis de l'eau en ébullition, soit de la langue des esclaves du golfe de Guinée. Aujourd'hui, c'est l'un des piliers de la cuisine criolla péruvienne.",
        tags: ["viande"],
        aliases: ["Cau-Cau","Guiso de mondongo limeño"],
    },
    {
        id: "carapulcra",
        title: "Carapulcra Afro-Péruvienne",
        origin: "Pérou",
        region: "Amérique du Sud",
        image: "/images/carapulcra.jpg",
        prepTime: 30,
        cookTime: 60,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Papa seca (pommes de terre andines déshydratées et toastées)", "quantity": "400g" }, { "name": "Poitrine ou échine de porc en dés", "quantity": "500g" }, { "name": "Cuisses de poulet désossées en morceaux", "quantity": "400g" }, { "name": "Cacahuètes grillées réduites en poudre fine", "quantity": "120g" }, { "name": "Pâte d'ají panca (piment rouge fumé péruvien)", "quantity": "4 c.à.s" }, { "name": "Pâte d'ají mirasol ou amarillo", "quantity": "2 c.à.s" }, { "name": "Chocolat noir amer (à 70%)", "quantity": "30g" }, { "name": "Verre de vin doux ou pisco", "quantity": "60ml" }, { "name": "Clous de girofle et cannelle en poudre", "quantity": "1 pincée" }, { "name": "Bouillon de porc ou volaille chaud", "quantity": "1.2L" }, { "name": "Oignon rouge émincé et ail pilé", "quantity": "1 oignon, 4 gousses" }
],
        utensils: ["Poêle pour torréfier la papa seca","Grande marmite en fonte"],
        steps: [ { "order": 1, "description": "Faire dorer à sec la papa seca dans une poêle sans matière grasse pendant 5 minutes pour réveiller son arôme de noisette, puis la faire tremper dans de l'eau tiède pendant 2 heures.", "duration": 120 }, { "order": 2, "description": "Dans une marmite avec de l'huile, saisir les morceaux de porc et de poulet jusqu'à belle coloration dorée. Retirer et réserver.", "duration": 8 }, { "order": 3, "description": "Dans les sucs de viande, faire revenir l'oignon, l'ail, l'ají panca et l'ají mirasol à feu doux pendant 10 minutes pour obtenir une pâte rouge sombre et parfumée.", "duration": 10 }, { "order": 4, "description": "Ajouter la papa seca égouttée, les viandes, le bouillon chaud, le vin doux, la cannelle et le clou de girofle. Couvrir et laisser mijoter à feu doux pendant 40 minutes.", "duration": 40 }, { "order": 5, "description": "En fin de cuisson, incorporer la poudre d'arachide et le chocolat noir amer râpé. Remuer jusqu'à ce que la sauce devienne brillante, veloutée et couleur acajou.", "duration": 5 }
],
        suggestedAccompaniments: ["Sopa Seca (nouilles assaisonnées au basilic et achiote)","Riz blanc péruvien","Yuca bouillie"],
        practicalTips: ["La torréfaction préalable de la papa seca est le secret des grands chefs afro-péruviens de Chincha.","Le chocolat noir et l'arachide apportent l'épaisseur et la profondeur aromatique sans nécessiter de liant artificiel."],
        intro: "Le festin noir de Chincha : ragoût de pommes de terre séchées au feu, porc doré, piment panca, arachides et pointe de chocolat.",
        description: "La Carapulcra est considérée comme le ragoût le plus ancien du Pérou, prédatant l'arrivée des Espagnols sous sa forme autochtone (Qala Phurk'a). Mais c'est dans la région de Chincha, berceau de la communauté noire du Pérou, que les Afro-Péruviens l'ont révolutionnée : ils y ont insufflé l'usage des arachides pilées, du porc mijoté aux épices douces et d'un soupçon de chocolat noir hérité des routes commerciales coloniales. Associée à la Sopa Seca de Chincha dans le célèbre mariage 'Mancha Pecho' (qui tache la chemise avec fierté), la Carapulcra est le plat d'honneur des baptêmes, mariages et fêtes afro-péruviennes.",
        tags: ["viande"],
    },
    {
        id: "choncholi",
        title: "Choncholi Grillé",
        origin: "Pérou / Chili",
        region: "Amérique du Sud",
        image: "/images/choncholi.jpg",
        prepTime: 25,
        cookTime: 20,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [ { "name": "Tripes fines d'agneau ou de bœuf (boyaux fins bien nettoyés)", "quantity": "800g" }, { "name": "Pâte d'ají panca", "quantity": "4 c.à.s" }, { "name": "Pisco péruvien ou vinaigre de vin rouge", "quantity": "3 c.à.s" }, { "name": "Gousses d'ail écrasées", "quantity": "5" }, { "name": "Origan séché et cumin moulu", "quantity": "1 c.à.s chacun" }, { "name": "Jus de citrons verts", "quantity": "2" }, { "name": "Huile de maïs ou de tournesol", "quantity": "4 c.à.s" }, { "name": "Gros sel marin et poivre noir", "quantity": "Au goût" }
],
        utensils: ["Plancha ou gril au charbon de bois","Pinceaux de cuisine en feuilles de maïs"],
        steps: [ { "order": 1, "description": "Laver minutieusement les boyaux avec de l'eau tiède, du vinaigre et du sel. Les faire pocher dans de l'eau frémissante avec de l'origan pendant 15 minutes, puis égoutter et couper en tronçons de 4 cm.", "duration": 20 }, { "order": 2, "description": "Préparer la marinade : émulsionner l'ají panca, le pisco, l'ail râpé, le cumin, le jus de citron vert, l'origan, du sel et un filet d'huile.", "duration": 5 }, { "order": 3, "description": "Laisser mariner les morceaux de choncholi dans cette sauce rouge vive pendant au moins 30 minutes au frais.", "duration": 30 }, { "order": 4, "description": "Chauffer une plancha en fonte ou un gril au charbon à feu très vif. Saisir les morceaux de choncholi en les badigeonnant sans cesse de marinade à l'aide d'un pinceau traditionnel, jusqu'à ce qu'ils soient délicieusement dorés et croustillants à l'extérieur.", "duration": 10 }
],
        suggestedAccompaniments: ["Pommes de terre bouillies dorées sur le gril (papas doradas)","Maïs géant de Cusco (choclo)","Sauce ají de rocoto"],
        practicalTips: ["Le pochage initial évite que les boyaux ne durcissent à la flamme : ils restent moelleux au cœur et croustillants dehors.","Le pinceau en feuilles d'épi de maïs est l'outil traditionnel pour laquer la viande sur la braise."],
        intro: "La braise des nuits de Lima : petits boyaux marinés à l'ají panca et au pisco, grillés au charbon jusqu'au croustillant parfait.",
        description: "Le Choncholi est l'un des piliers de la street food nocturne afro-péruvienne, cousin direct des célèbres Anticuchos de cœur de bœuf. Durant la traite négrière vers les mines et les vignobles côtiers du Pérou et du nord du Chili, les esclaves noirs ne recevaient que les viscères et les boyaux du bétail abattu. En les nettoyant à l'eau de source, en les tressant parfois et en les marinant longuement avec le piment fumé ají panca et la lie de vin ou le pisco, ils ont transformé un déchet de boucherie en une gourmandise de braise croustillante irrésistible. Vendu à la nuit tombée par les 'anticucheras' afro-descendantes au coin des ruelles de Lima, le choncholi exhale l'odeur chaleureuse de la fête populaire.",
        tags: ["grillades","viande"],
    },
    {
        id: "encocado",
        title: "Encocado de Pescado",
        origin: "Équateur / Colombie",
        region: "Amérique du Sud",
        image: "/images/encocado de pescado.webp",
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        difficulty: "Facile",
        ingredients: [ { "name": "Filets de poisson blanc ferme (dorade, corvina ou mérou)", "quantity": "700g" }, { "name": "Lait de coco frais pressé (première et deuxième extraction)", "quantity": "400ml" }, { "name": "Huile végétale teintée à l'achiote (rocou)", "quantity": "3 c.à.s" }, { "name": "Poivron vert émincé", "quantity": "1" }, { "name": "Poivron rouge émincé", "quantity": "1" }, { "name": "Oignon rouge taillé en dés fins", "quantity": "1 gros" }, { "name": "Gousses d'ail pilées", "quantity": "3" }, { "name": "Culantro (chillangua/coriandre longue) frais ciselé", "quantity": "4 feuilles" }, { "name": "Jus de citron vert", "quantity": "2" }, { "name": "Sel de mer et poivre fraîchement moulu", "quantity": "Au goût" }
],
        utensils: ["Grande poêle ou sauteuse profonde à fond épais"],
        steps: [ { "order": 1, "description": "Assaisonner les morceaux de poisson avec du sel, du poivre, l'ail pilé et le jus de citron vert. Réserver 10 minutes.", "duration": 10 }, { "order": 2, "description": "Faire chauffer l'huile d'achiote rouge dans la sauteuse. Faire revenir l'oignon, les poivrons et l'ail pendant 6 minutes pour former le refrito traditionnel.", "duration": 6 }, { "order": 3, "description": "Verser la deuxième extraction de lait de coco (plus légère) et amener à frémissement doux pendant 5 minutes.", "duration": 5 }, { "order": 4, "description": "Déposer délicatement les morceaux de poisson dans la sauce. Couvrir et laisser pocher à feu doux pendant 8 minutes.", "duration": 8 }, { "order": 5, "description": "Verser la première extraction (la crème de coco très épaisse), ajouter la chillangua (culantro) ciselée. Cuire encore 3 minutes à découvert pour napper le poisson d'un velouté nacré.", "duration": 3 }
],
        suggestedAccompaniments: ["Patacones croustillants de plantain vert","Riz au coco caramélisé (arroz con coco)","Tranches d'avocat"],
        practicalTips: ["La chillangua (coriandre sauvage d'Équateur) est l'herbe sacrée qui signe l'authenticité de l'Encocado afro-pacifique.","Ne laissez pas bouillir à gros bouillons après l'ajout de la crème de coco pour éviter que la sauce ne tranche."],
        intro: "L'âme du Pacifique afro-latino : poisson noble baigné dans une émulsion onctueuse de noix de coco sauvage et d'herbes de la mangrove.",
        description: "L'Encocado est l'hymne culinaire de la province côtière d'Esmeraldas en Équateur et de la côte pacifique colombienne (Chocó), régions où se réfugièrent les marrons noirs échappés des navires négriers espagnols dès 1553 sous la conduite du leader Alonso de Illescas. Dans cette forêt de mangrove luxuriante bordée d'océan, les Afro-Équatoriens ont su marier la fraîcheur de la pêche locale au lait de coco fraîchement râpé et à la chillangua (coriandre sauvage). L'huile d'achiote apporte cette lueur dorée symbolique de l'énergie solaire. L'Encocado raconte quatre siècles de liberté conquise au cœur de la côte Pacifique.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "aborrajados",
        title: "Aborrajados de Plátano Maduro",
        origin: "Colombie (Valle del Cauca)",
        region: "Amérique du Sud",
        image: "/images/aborrajados.jpg",
        prepTime: 20,
        cookTime: 15,
        servings: 6,
        difficulty: "Facile",
        ingredients: [ { "name": "Bananes plantains très mûres (peau presque noire)", "quantity": "3 grosses" }, { "name": "Fromage frais fondant salé (queso costeño, feta douce ou mozzarella)", "quantity": "200g" }, { "name": "Pâte de goyave (bocadillo de guayaba) en fines tranches (optionnel)", "quantity": "100g" }, { "name": "Farine de blé", "quantity": "1 tasses (120g)" }, { "name": "Œuf entier battu", "quantity": "1" }, { "name": "Lait entier", "quantity": "80ml" }, { "name": "Sucre de canne", "quantity": "1 c.à.s" }, { "name": "Pincée de sel", "quantity": "1" }, { "name": "Huile de friture", "quantity": "Pour le bain" }
],
        utensils: ["Poêle à frire profonde","Papier film ou plastique pour écraser"],
        steps: [ { "order": 1, "description": "Peler les bananes mûres et les couper en 4 tronçons chacune. Les faire frire dans l'huile chaude à feu moyen jusqu'à ce qu'elles soient bien dorées et moelleuses.", "duration": 6 }, { "order": 2, "description": "Retirer et égoutter sur papier absorbant. Déposer chaque tronçon entre deux feuilles de plastique et aplatir délicatement à l'aide d'une planchette en formant un rectangle.", "duration": 3 }, { "order": 3, "description": "Placer un bâtonnet de fromage (et une tranche de bocadillo de goyave si souhaité) au centre. Replier la banane sur elle-même pour sceller hermétiquement la garniture en petit boudin.", "duration": 5 }, { "order": 4, "description": "Préparer la pâte à beignet en fouettant la farine, l'œuf, le lait, le sucre et la pincée de sel jusqu'à consistance lisse et nappante.", "duration": 3 }, { "order": 5, "description": "Plonger chaque chausson de banane dans la pâte puis immédiatement dans l'huile de friture chaude à 180°C pendant 2 à 3 minutes jusqu'à croûte bien croustillante et dorée. Servir chaud et fondant.", "duration": 5 }
],
        suggestedAccompaniments: ["Café noir chaud","Chocolat chaud à la cannelle","Sauce ají colombienne"],
        practicalTips: ["Les bananes doivent avoir la peau noire tachetée : c'est cette maturité qui apporte la sucrosité caramélisée nécessaire pour contraster avec le fromage salé.","Scellez bien les bords de la banane écrasée pour que le fromage ne s'échappe pas dans le bain d'huile."],
        intro: "Le prodige sucré-salé de Colombie : banane plantain caramélisée garnie de fromage coulant, enrobée d'une pâte à beignet croustillante.",
        description: "L'Aborrajado trouve ses racines directes dans les cuisines des haciendas sucrières de la vallée du Cauca en Colombie au XIXe siècle. Les femmes esclaves africaines, dépositaires de l'art millénaire de la friture de la banane plantain (comme le dodo ou l'alloco en Afrique de l'Ouest), ont créé ce beignet en combinant la banane surmûrie aux produits laitiers des ranchs. L'alliance entre la douceur suave et confite du plantain et le piquant salé du fromage frais incarne le dialogue culinaire né de la servitude. Ce chef-d'œuvre de la street food colombienne est devenu un symbole culturel indépassable de Cali et de la côte pacifique.",
        tags: ["vegetarien","sucre"],
    },
    {
        id: "patacones",
        title: "Patacones (Tostones)",
        origin: "Colombie / Caraïbes",
        region: "Caraïbes et Antilles",
        image: "/images/patacones.jpg",
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: [ { "name": "Bananes plantains bien vertes et très fermes", "quantity": "3" }, { "name": "Huile de friture végétale", "quantity": "Pour le bain" }, { "name": "Gousses d'ail écrasées dans un bol d'eau salée (eau d'ail)", "quantity": "3 gousses + 1 verre d'eau" }, { "name": "Fleur de sel", "quantity": "Au goût" }
],
        utensils: ["Tostonera ou fond de verre plat ou deux planchettes en bois","Poêle à frire"],
        steps: [ { "order": 1, "description": "Inciser la peau des bananes vertes dans le sens de la longueur et les peler. Les couper en rondelles très épaisses d'environ 2,5 à 3 cm.", "duration": 5 }, { "order": 2, "description": "Première friture : plonger les rondelles dans une huile à feu moyen (150°C) pendant 4 à 5 minutes pour cuire le cœur de la banane sans la brunir. Elles doivent être tendres à la pointe d'un couteau.", "duration": 5 }, { "order": 3, "description": "Retirer et écraser immédiatement chaque rondelle chaude à l'aide d'une tostonera ou d'un fond de verre entre deux feuilles de papier cuisson, pour obtenir une galette plate de 5 mm d'épaisseur.", "duration": 4 }, { "order": 4, "description": "Tremper une fraction de seconde chaque galette dans l'eau aillée salée (secret croustillant des Caraïbes) puis replonger dans l'huile très chaude (190°C) pendant 1 à 2 minutes jusqu'à ce qu'elles deviennent dorées et ultra-croustillantes.", "duration": 3 }, { "order": 5, "description": "Égoutter, parsemer de fleur de sel et déguster immédiatement bien chaud.", "duration": 1 }
],
        suggestedAccompaniments: ["Hogao colombien (sauce tomate oignon aillée)","Guacamole frais","Ceviche de poisson","Fromage costeño râpé"],
        practicalTips: ["La banane doit être entièrement verte sans une trace de jaune pour garantir la fermeté et l'amidon indispensables.","Le trempage éclair dans l'eau aillée avant la deuxième friture crée une vapeur interne qui fait croustiller la surface comme une chips géante."],
        intro: "La galette d'or croquante des Caraïbes : banane plantain verte cuite deux fois, aplatie au maillet et salée à chaud.",
        description: "Les Patacones (appelés Tostones dans les îles hispanophones et Bananes Pesées en Haïti) sont l'un des cadeaux les plus universels légués par la diaspora africaine aux Amériques. Leur nom dérive des anciennes pièces de monnaie coloniales en argent ('patacón'), dont la forme ronde et écrasée rappelait celle de ces beignets. Les esclaves africains, familiers de la banane plantain rapportée par les marins portugais, inventèrent la technique de la double friture avec écrasement pour rendre digeste et croustillante la chair coriace des bananes immatures. Présents sur chaque table de Cartagena à San Juan, les patacones célèbrent la victoire du croquant sur la frugalité.",
        tags: ["vegetarien","vegan"],
    },
    {
        id: "cafunga",
        title: "Cafunga Garifuna",
        origin: "Belize / Honduras (Garifuna)",
        region: "Caraïbes et Antilles",
        image: "/images/cafunga.jpg",
        prepTime: 25,
        cookTime: 35,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Bananes plantains mûres", "quantity": "3" }, { "name": "Farine de manioc (ou manioc frais râpé)", "quantity": "150g" }, { "name": "Noix de coco râpée fraîche", "quantity": "100g" }, { "name": "Sucre de canne complet (panela)", "quantity": "3 c.à.s" }, { "name": "Pincée de cannelle moulue et muscade", "quantity": "1/2 c.à.c" }, { "name": "Feuilles de bananier nettoyées pour emballer", "quantity": "6 grands carrés" }
],
        utensils: ["Presse-purée ou mortier en bois","Four ou poêle en fonte / gril"],
        steps: [ { "order": 1, "description": "Passer les feuilles de bananier rapidement sur la flamme pour les assouplir et éviter qu'elles ne se déchirent au pliage.", "duration": 3 }, { "order": 2, "description": "Écraser les bananes plantains au mortier ou au presse-purée jusqu'à formation d'une pulpe consistante.", "duration": 5 }, { "order": 3, "description": "Incorporer la farine de manioc, la noix de coco fraîchement râpée, la panela râpée, la cannelle et la muscade. Mélanger pour obtenir une pâte dense et parfumée.", "duration": 5 }, { "order": 4, "description": "Déposer 3 belles cuillères à soupe de pâte au centre de chaque feuille de bananier. Replier en paquet rectangulaire hermétique.", "duration": 5 }, { "order": 5, "description": "Cuire au four à 190°C (ou sur un comal en fonte) pendant 30 minutes jusqu'à ce que les feuilles brunissent et diffusent leur parfum fumé végétal.", "duration": 30 }
],
        suggestedAccompaniments: ["Thé au gingembre","Chocolat chaud garifuna","Poisson grillé"],
        practicalTips: ["La feuille de bananier n'est pas qu'un emballage : sous la chaleur, elle diffuse des huiles aromatiques uniques dans la pâte.","Laissez tiédir 5 minutes avant d'ouvrir le paquet pour que la texture de manioc se raffermisse."],
        intro: "Le pain secret des Garifunas : papillote fumée de plantain, manioc et noix de coco cuite en feuille de bananier.",
        description: "La Cafunga est une création emblématique du peuple Garifuna — communauté afro-autochtone issue de la rencontre historique entre Africains rescapés de naufrages de négriers et Indiens Caraïbes sur l'île de Saint-Vincent au XVIIe siècle, avant d'être déportés vers les côtes du Belize et du Honduras. Ce petit pain étuvé à la braise dans une feuille de bananier scelle l'union de la banane plantain africaine et du manioc arawak. Nourriture de voyage et de rituel sacré lors des cérémonies ancestrales 'Dugu', la Cafunga incarne la survie, l'identité et l'autonomie d'un peuple noir jamais totalement soumis.",
        tags: ["vegetarien","sucre"],
    },
    {
        id: "hallaca",
        title: "Hallaca Afro-Vénézuélienne",
        origin: "Venezuela",
        region: "Caraïbes et Antilles",
        image: "/images/hallaca.jpg",
        prepTime: 60,
        cookTime: 60,
        servings: 8,
        difficulty: "Difficile",
        ingredients: [ { "name": "Farine de maïs blanc précuite (harina PAN)", "quantity": "500g" }, { "name": "Bouillon de volaille corsé teinté à l'achiote", "quantity": "700ml" }, { "name": "Huile végétale teintée au rocou (onoto)", "quantity": "80ml" }, { "name": "Bœuf, porc et poulet taillés en petits cubes", "quantity": "600g au total" }, { "name": "Oignons, poivrons, ail et poireau émincés pour le guiso", "quantity": "Pour le ragoût" }, { "name": "Olives vertes dénoyautées, câpres et raisins secs", "quantity": "Pour la garniture" }, { "name": "Feuilles de bananier assouplies à la flamme et ficelle de cuisine", "quantity": "16 feuilles" }
],
        utensils: ["Grande marmite pour la cuisson à l'eau bouillante","Grand plan de travail","Ficelle de coton"],
        steps: [ { "order": 1, "description": "Le Guiso : Mijoter les viandes avec les légumes émincés, un peu de vin doux et d'achiote pendant 45 minutes jusqu'à ragoût riche et parfumé. Laisser refroidir.", "duration": 45 }, { "order": 2, "description": "La Masa : Pétrir la farine de maïs avec le bouillon de volaille chaud et l'huile rouge d'onoto pour obtenir une pâte souple, brillante et jaune d'or.", "duration": 10 }, { "order": 3, "description": "Étaler une boule de pâte très finement sur une feuille de bananier huilée.", "duration": 5 }, { "order": 4, "description": "Déposer au centre une cuillère de ragoût de viandes, puis disposer harmonieusement olives, câpres, raisins secs et lamelles d'oignon.", "duration": 5 }, { "order": 5, "description": "Replier la feuille de bananier en rectangle parfait, doubler d'une seconde feuille de renfort et ficeler soigneusement.", "duration": 10 }, { "order": 6, "description": "Plonger les hallacas ficelées dans une grande marmite d'eau bouillante salée et cuire pendant 45 minutes. Égoutter et servir bien chaud.", "duration": 45 }
],
        suggestedAccompaniments: ["Pan de jamón","Salade de poule vénézuélienne","Verre de ponche crema"],
        practicalTips: ["Étalez la pâte le plus finement possible : la délicatesse d'une hallaca se juge à la finesse de son enveloppe de maïs.","Le ficelage doit être serré mais sans déchirer la feuille pour empêcher l'eau de pénétrer."],
        intro: "Le trésor de Noël des Caraïbes du Sud : pâte de maïs dorée à l'achiote, ragoût de trois viandes et fruits confits, ficelés en feuilles de bananier.",
        description: "L'Hallaca est le chef-d'œuvre du syncrétisme vénézuélien, né selon la tradition orale dans les cuisines des grandes plantations de cacao de Barlovento. À la veille de Noël, les esclaves noirs récupéraient les reliefs de table des maîtres (volailles, porc, bœuf, câpres et olives importées d'Europe) et les dissimulaient au sein d'une fine pâte de maïs amérindienne, le tout scellé dans des feuilles de bananier selon les techniques ancestrales d'Afrique centrale. Le nom proviendrait de la combinaison 'allá' (les ingrédients venus de là-bas) et 'acá' (les produits d'ici). Ouvrir une hallaca le soir de Noël est un rituel de rassemblement familial et de mémoire collective.",
        tags: ["viande"],
    },
    {
        id: "arepa",
        title: "Arepa",
        origin: "Colombie / Venezuela",
        region: "Caraïbes et Antilles",
        image: "/images/arepa.avif",
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: [ { "name": "Farine de maïs blanc ou jaune précuite", "quantity": "300g" }, { "name": "Eau tiède", "quantity": "400ml" }, { "name": "Fromage râpé salé (queso costeño)", "quantity": "100g" }, { "name": "Beurre doux fondu", "quantity": "2 c.à.s" }, { "name": "Sel de mer fin", "quantity": "1 c.à.c" }
],
        utensils: ["Comal, budare ou poêle en fonte épaisse"],
        steps: [ { "order": 1, "description": "Dans un grand saladier, dissoudre le sel dans l'eau tiède. Verser la farine de maïs en pluie tout en remuant du bout des doigts pour éviter les grumeaux.", "duration": 3 }, { "order": 2, "description": "Ajouter le beurre fondu et le fromage costeño râpé. Pétrir avec énergie pendant 3 à 4 minutes jusqu'à obtenir une pâte souple, douce et malléable qui ne colle plus aux mains.", "duration": 4 }, { "order": 3, "description": "Former des boules de la taille d'une mandarine puis les aplatir entre les paumes pour obtenir des galettes régulières d'environ 1,5 cm d'épaisseur.", "duration": 4 }, { "order": 4, "description": "Cuire sur un budare ou une poêle en fonte bien chaude légèrement huilée, environ 5 minutes par face, jusqu'à formation d'une croûte dorée qui résonne creux lorsqu'on tape dessus.", "duration": 10 }
],
        suggestedAccompaniments: ["Œufs brouillés aux oignons et tomates (pericos)","Fromage frais fondant","Viande effilochée (carne desmechada)"],
        practicalTips: ["Laissez reposer la pâte 5 minutes après pétrissage pour que la farine de maïs hydrate complètement son amidon.","Si les bords de l'arepa se fissurent lors de l'aplatissement, humidifiez vos mains avec un peu d'eau tiède."],
        intro: "Le pain d'or quotidien : galette de maïs ronde dorée sur pierre brûlante, croustillante dehors et fumante de fromage au cœur.",
        description: "L'Arepa est l'âme nourricière de la Colombie et du Venezuela. Si le maïs est l'héritage originel des peuples indigènes arawaks et chibchas, ce sont les femmes africaines asservies sur les côtes caraïbes (Palenque de San Basilio, Cartagena) qui sont devenues les gardiennes suprêmes de l'art de l'arepa. En pilant le maïs au mortier en bois (pilón) hérité d'Afrique de l'Ouest, en l'enrichissant de beurre et de fromage côtier salé, elles en ont fait le pain de la liberté. Les 'palenqueras' vendant leurs arepas chaudes sur les places célèbrent cette autonomie économique forgée par les premières femmes libres des Amériques.",
        tags: ["vegetarien"],
    },
    {
        id: "caldos-de-res",
        title: "Caldo de Res Afro-Latino",
        origin: "Amérique Centrale / Mexique",
        region: "Caraïbes et Antilles",
        image: "/images/caldos de res.jpg",
        prepTime: 25,
        cookTime: 75,
        servings: 6,
        difficulty: "Facile",
        ingredients: [ { "name": "Jarret de bœuf avec os à moelle (ou queue de bœuf)", "quantity": "1kg" }, { "name": "Manioc (yuca) pelé et coupé en gros morceaux", "quantity": "300g" }, { "name": "Épis de maïs frais coupés en rondelles épaisses", "quantity": "2" }, { "name": "Chayottes (chayote / christophine) en quartiers", "quantity": "2" }, { "name": "Plantain vert ou semi-mûr en tronçons", "quantity": "2" }, { "name": "Carottes et courgettes taillées en gros morceaux", "quantity": "2 de chaque" }, { "name": "Oignon blanc, ail, coriandre et branches de céleri", "quantity": "Pour le bouillon" }, { "name": "Jus de citrons verts et piment pour servir", "quantity": "À table" }
],
        utensils: ["Grande marmite en fonte ou inox de 6 litres"],
        steps: [ { "order": 1, "description": "Dans la grande marmite, couvrir les morceaux de jarret de bœuf avec 3 litres d'eau froide. Porter à ébullition et écumer soigneusement toutes les impuretés pour un bouillon limpide.", "duration": 15 }, { "order": 2, "description": "Ajouter l'oignon entier, les gousses d'ail écrasées, le céleri, du sel et du poivre. Laisser frémir à couvert à feu doux pendant 1 heure jusqu'à ce que la viande commence à s'attendrir.", "duration": 60 }, { "order": 3, "description": "Ajouter les épis de maïs et le manioc (qui demandent plus de cuisson). Poursuivre la cuisson 15 minutes.", "duration": 15 }, { "order": 4, "description": "Ajouter la chayotte, les carottes et le plantain. Laisser mijoter encore 15 minutes.", "duration": 15 }, { "order": 5, "description": "Terminer en ajoutant les courgettes et une généreuse botte de coriandre fraîche pour les 5 dernières minutes. Servir dans de grands bols avec quartier de citron vert et piment haché.", "duration": 5 }
],
        suggestedAccompaniments: ["Arepas ou tortillas de maïs chaudes","Riz blanc","Sauce pimentée écrasée"],
        practicalTips: ["Gardez les légumes taillés en très gros morceaux pour qu'ils ne se délitent pas dans le bouillon ardent.","L'os à moelle est indispensable : il donne au bouillon sa richesse gélatineuse et reconstituante."],
        intro: "Le chaudron réparateur des plantations : os à moelle, jarret de bœuf et tubercules des Caraïbes mijotés des heures dans un bouillon limpide.",
        description: "Le Caldo de Res est l'adaptation créole du pot-au-feu ou de l'olla podrida espagnole, réinventée par les cuisinières noires dans les haciendas et les ports négriers d'Amérique centrale et du Golfe du Mexique (Veracruz). Les esclaves, recevant les pièces de bœuf les plus dures et gélatineuses (jarret, queue, cou), leur appliquèrent la méthode ancestrale du long mijotage ouest-africain avec les légumes-racines locaux (manioc, maïs doux, chayotte, plantain). Ce grand bouillon réconfortant, servi lors des journées de repos dominicales, était réputé redonner vigueur et santé aux travailleurs éprouvés par les champs de canne.",
        tags: ["viande"],
    },
    {
        id: "moksi-alesi",
        title: "Moksi Alesi",
        origin: "Suriname (Creool)",
        region: "Caraïbes et Antilles",
        image: "/images/moksi alesi.jpg",
        prepTime: 25,
        cookTime: 40,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Riz long grain lavé", "quantity": "400g" }, { "name": "Morue salée ou poisson séché dessalé et effiloché", "quantity": "150g" }, { "name": "Lard fumé ou queue de porc fumée en dés", "quantity": "150g" }, { "name": "Crevettes séchées pilées", "quantity": "50g" }, { "name": "Haricots noirs ou cornilles (black-eyed peas) cuits", "quantity": "200g" }, { "name": "Lait de coco", "quantity": "250ml" }, { "name": "Bouillon de volaille ou eau", "quantity": "400ml" }, { "name": "Feuilles d'épinard ou de bitawiri émincées", "quantity": "150g" }, { "name": "Piment Madame Jeanette entier", "quantity": "1" }, { "name": "Oignon haché, ail et pâte de tomate", "quantity": "1 oignon, 3 gousses, 1 c.à.s concentré" }
],
        utensils: ["Grande marmite en fonte à fond épais (djote)"],
        steps: [ { "order": 1, "description": "Dans la marmite, faire rissoler le lard fumé dans un filet d'huile jusqu'à ce qu'il rende sa graisse. Ajouter l'oignon haché, l'ail et la morue effilochée.", "duration": 6 }, { "order": 2, "description": "Ajouter la pâte de tomate et les crevettes séchées pilées. Faire revenir 3 minutes en remuant.", "duration": 3 }, { "order": 3, "description": "Incorporer les haricots cuits et les feuilles de bitawiri (ou épinards). Mélanger soigneusement.", "duration": 3 }, { "order": 4, "description": "Ajouter le riz lavé et égoutté. Faire nacrer les grains pendant 2 minutes dans le mélange aromatique.", "duration": 2 }, { "order": 5, "description": "Mouiller avec le lait de coco et le bouillon chaud. Déposer délicatement le piment Madame Jeanette entier sur le dessus SANS le percer. Couvrir hermétiquement et cuire à feu très doux pendant 25 minutes sans remuer.", "duration": 25 }
],
        suggestedAccompaniments: ["Bananes plantains frites (bakabana)","Concombre mariné au vinaigre","Pikant de poulet surinamais"],
        practicalTips: ["Ne percez jamais le piment Madame Jeanette pendant la cuisson : il doit seulement parfumer délicatement la vapeur sans brûler le riz.","Le riz doit être légèrement moelleux grâce au lait de coco tout en restant détaché."],
        intro: "Le riz mêlé de la liberté marronne : riz au lait de coco mijoté avec poisson salé, viandes fumées, haricots noirs et piment Madame Jeanette.",
        description: "Le Moksi Alesi (littéralement 'riz mélangé' en langue sranan tongo) est le plat identitaire des Créoles et des Marrons du Suriname (les Boni, Ndjuka et Saramaka). Au cours des XVIIe et XVIIIe siècles, des milliers d'Africains réduits en esclavage dans les plantations hollandaises s'enfuirent vers la jungle impénétrable de l'intérieur, fondant des sociétés libres autonomes. Avec ce qu'ils pouvaient cultiver ou troquer — riz, haricots cornilles d'Afrique, poisson séché, viandes fumées et noix de coco sauvage —, ils créèrent ce chef-d'œuvre de marmite unique, direct descendant du Waakye ghanéen et du Jollof rice. Le Moksi Alesi est le symbole vibrant de l'indépendance et de la fraternité surinamaise.",
        tags: ["viande","poisson-fruits-de-mer"],
    },
    {
        id: "mondongo",
        title: "Mondongo Caribeño",
        origin: "Puerto Rico / République Dominicaine",
        region: "Caraïbes et Antilles",
        image: "/images/mondongo.webp",
        prepTime: 30,
        cookTime: 75,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Tripes de bœuf (panse) nettoyées et blanchies", "quantity": "800g" }, { "name": "Pied de porc ou de veau coupé en rondelles (pour la gélatine)", "quantity": "1" }, { "name": "Manioc (yuca) et courge (calabaza) en dés", "quantity": "200g de chaque" }, { "name": "Banane plantain verte en rondelles", "quantity": "1" }, { "name": "Sofrito caribéen (ail, oignon, poivrons ají dulce, coriandre/recao)", "quantity": "1/2 tasse" }, { "name": "Pois chiches cuits", "quantity": "1 boîte (250g)" }, { "name": "Sauce tomate et pâte d'achiote", "quantity": "2 c.à.s de chaque" }, { "name": "Jus de citrons verts et origan séché", "quantity": "Pour l'assaisonnement" }
],
        utensils: ["Grande cocotte en fonte ou autocuiseur"],
        steps: [ { "order": 1, "description": "Frotter vigoureusement les tripes avec du gros sel et du jus de citron. Rincer à grande eau et faire bouillir 15 minutes, puis égoutter et découper en petits dés de 2 cm.", "duration": 25 }, { "order": 2, "description": "Faire cuire les tripes et le pied de veau dans 2,5 litres d'eau avec de l'origan et du sel pendant 1 heure jusqu'à ce que les viandes soient tendres et fondantes.", "duration": 60 }, { "order": 3, "description": "Dans une casserole avec de l'huile d'achiote, faire revenir le sofrito parfumé pendant 5 minutes. Incorporer la sauce tomate.", "duration": 5 }, { "order": 4, "description": "Verser le sofrito dans le bouillon de tripes. Ajouter les dés de manioc, de courge calabaza, les rondelles de plantain vert et les pois chiches.", "duration": 5 }, { "order": 5, "description": "Laisser mijoter 25 minutes supplémentaires jusqu'à ce que la courge fonde légèrement et veloute le bouillon. Servir avec du jus de citron frais et du piment.", "duration": 25 }
],
        suggestedAccompaniments: ["Riz blanc au maïs","Tranches d'avocat mûr","Tostones croustillants"],
        practicalTips: ["Le pied de veau apporte la richesse soyeuse naturelle qui lie le bouillon sans fécule ajoutée.","La feuille de recao (coriandre longue) donne au bouillon son arôme caribéen inimitable."],
        intro: "La marmite du cinquième quartier caribéen : tripes confites, pois chiches, manioc et sofrito dans un bouillon vermillon parfumé à l'achiote.",
        description: "Le Mondongo est le ragoût d'abats par excellence des Caraïbes hispaniques (Porto Rico, République Dominicaine, Colombie, Cuba). Comme pour le Bébélé marie-galantais ou le Cau-Cau péruvien, le mondongo tire ses origines des règles de rationnement des sucreries esclavagistes : les colons se réservaient la viande noble et donnaient les tripes et abats aux Africains captifs. Les esclaves déployèrent tout le raffinement de leurs marinades aux agrumes sauvages, associant les tripes au sofrito riche en ail et herbes fraîches et aux tubercules locaux. Le mot 'mondongo' proviendrait des langues bantoues d'Afrique centrale. Réputé magique pour dissiper la fatigue et célébrer les réunions du dimanche, le Mondongo est une fête populaire.",
        tags: ["viande"],
    },
    {
        id: "hudutu",
        title: "Hudutu Garifuna",
        origin: "Belize / Honduras (Garifuna)",
        region: "Caraïbes et Antilles",
        image: "/images/hudutu.jpg",
        prepTime: 30,
        cookTime: 35,
        servings: 4,
        difficulty: "Moyen",
        ingredients: [ { "name": "Poisson entier frais (vivaneau rouge / snapper ou mérou)", "quantity": "800g" }, { "name": "Lait de coco frais épais pressé", "quantity": "500ml" }, { "name": "Bananes plantains bien vertes (pour le foufou)", "quantity": "3" }, { "name": "Bananes plantains très mûres (pour le foufou)", "quantity": "2" }, { "name": "Gousses d'ail pilées", "quantity": "3" }, { "name": "Oignon rouge émincé", "quantity": "1" }, { "name": "Herbes fraîches (origan sauvage, thym, coriandre)", "quantity": "1 bouquet" }, { "name": "Sel de mer et poivre", "quantity": "Au goût" }
],
        utensils: ["Hana (mortier géant en bois garifuna) ou grand mortier","Marmite pour la soupe de coco"],
        steps: [ { "order": 1, "description": "Préparation du Fu-Fu / Mahya : Éplucher et faire bouillir séparément les bananes vertes et les bananes mûres dans de l'eau salée pendant 20 minutes jusqu'à tendreté.", "duration": 20 }, { "order": 2, "description": "Dans le mortier en bois, piler d'abord les bananes vertes jusqu'à obtenir une pâte compacte et élastique. Ajouter progressivement les bananes mûres et continuer de piler avec énergie jusqu'à fusion parfaite en une boule soyeuse et légèrement sucrée-salée.", "duration": 15 }, { "order": 3, "description": "Préparation du Falumoun (soupe de coco) : Dans une marmite, chauffer le lait de coco avec l'ail, l'oignon, le thym et l'origan. Laisser frémir doucement sans ébullition brutale pendant 10 minutes.", "duration": 10 }, { "order": 4, "description": "Assaisonner le poisson frais de sel et de poivre. Le pocher doucement dans le bouillon de coco parfumé pendant 10 à 12 minutes jusqu'à chair nacrée.", "duration": 12 }, { "order": 5, "description": "Servir le bouillon de coco et le poisson fumant dans un grand bol en terre, accompagné de la boule de foufou de plantain que l'on trempe traditionnellement avec les doigts.", "duration": 2 }
],
        suggestedAccompaniments: ["Sauce piment habanero écrasé au citron vert"],
        practicalTips: ["L'équilibre parfait du foufou garifuna repose sur la proportion : 3 plantains verts pour 2 plantains mûrs.","Ne laissez jamais bouillir le lait de coco à feu trop vif pour qu'il garde sa texture onctueuse et douce."],
        intro: "Le plat sacré du peuple Garifuna : poisson poché dans un lait de coco parfumé, servi avec le Fu-Fu de plantain vert et mûr pilé au mortier.",
        description: "Le Hudutu est le cœur battant de la culture Garifuna, peuple issu de la résistance des Africains marrons et des Amérindiens Caraïbes. Ce plat est la transcription directe du Foufou ou Foutou de banane ouest-africain (Côte d'Ivoire, Ghana, Bénin) transporté à travers l'Atlantique : la coutume de piler le plantain dans un mortier en bois géant (le 'hana') avec un pilon lourd s'est transmise intacte de mère en fille depuis plus de trois siècles sur les plages du Belize et du Honduras. Déguster le Hudutu en famille est un acte de mémoire sacrée qui célèbre la victoire de la survie collective et de l'harmonie avec la mer caraïbe.",
        tags: ["poisson-fruits-de-mer"],
    },
    {
        id: "casava-bread",
        title: "Casava Bread (Galette de Manioc)",
        origin: "Guyana / Caraïbes",
        region: "Caraïbes et Antilles",
        image: "/images/casava bread.jpg",
        prepTime: 40,
        cookTime: 15,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Racines de manioc frais pelées", "quantity": "1.5kg" }, { "name": "Pincée de sel de mer fin", "quantity": "1 c.à.c" }, { "name": "Toile de jute ou torchon en coton épais pour presser", "quantity": "1" }
],
        utensils: ["Râpe à manioc fine","Plaque en fonte (budare / platine)","Spatule plate"],
        steps: [ { "order": 1, "description": "Peler soigneusement le manioc, retirer la peau marron et la sous-peau rosée. Laver et râper très finement sur une râpe métallique.", "duration": 20 }, { "order": 2, "description": "Le pressage rituel : Placer la pulpe râpée dans un torchon propre ou un pressoir (le matapi traditionnel). Presser de toutes vos forces pour extraire entièrement le jus laiteux (le tucupi qui contient l'acide cyanhydrique toxique). La pulpe doit être sèche et friable.", "duration": 15 }, { "order": 3, "description": "Passer la pulpe sèche à travers un tamis pour obtenir une farine blanche floconneuse. Ajouter la pincée de sel.", "duration": 5 }, { "order": 4, "description": "Chauffer une plaque en fonte ou une grande poêle à feu doux sans aucune matière grasse. Étaler une couche régulière de farine de manioc d'environ 5 mm d'épaisseur en forme de grand disque.", "duration": 3 }, { "order": 5, "description": "Sous l'effet de la chaleur, l'amidon gélifie et soude les grains entre eux en une galette solide. Cuire 4 minutes, retourner d'un geste avec la spatule et cuire 3 minutes sur l'autre face jusqu'à texture croustillante.", "duration": 7 }
],
        suggestedAccompaniments: ["Pepperpot guyanais","Poisson en sauce au coco","Avocat crémeux","Beurre salé"],
        practicalTips: ["Le pressage absolu du jus est essentiel : plus la pulpe est essorée, plus la cassave sera légère et croustillante.","La cassave bien cuite et séchée au soleil se conserve plusieurs mois sans altération."],
        intro: "Le pain immémorial des forêts et des mers : pure farine de manioc pressée et toastée en galette croustillante sans levure ni matière grasse.",
        description: "Le Casava Bread (la Cassave) est le pain ancestral des peuples Arawaks et Taïnos, que les marrons africains adoptèrent dès leur arrivée aux Caraïbes et dans les Guyanes. Incapables d'importer le blé européen dans l'épaisseur de la jungle ou dans les cases de plantation, les esclaves africains apprirent des autochtones à extraire le poison du manioc amer par pressage au 'matapi' avant de cuire la farine sur des platines chauffées au feu de bois. Ce pain sec, imputrescible et léger constituait la ration vitale des guérilleros marrons lors de leurs expéditions de liberté. Il accompagne aujourd'hui le célèbre Pepperpot du Guyana et les ragoûts de poissons antillais.",
        tags: ["vegetarien","vegan"],
    },
    {
        id: "griot",
        title: "Griot Haïtien",
        origin: "Haïti",
        region: "Caraïbes et Antilles",
        image: "/images/griot haiti.webp",
        prepTime: 30,
        cookTime: 50,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [ { "name": "Épaule de porc bien persillée taillée en gros cubes de 4-5 cm", "quantity": "1.2kg" }, { "name": "Jus d'oranges amères (ou mélange 2 oranges + 2 citrons verts)", "quantity": "1 tasse" }, { "name": "Épis haïtien (purée d'ail, cives/scallions, persil, thym, piment)", "quantity": "4 c.à.s" }, { "name": "Piment Scotch Bonnet / Habanero piqué sans le crever", "quantity": "1" }, { "name": "Clous de girofle moulus", "quantity": "1/4 c.à.c" }, { "name": "Huile végétale pour la friture", "quantity": "Pour le bain" }, { "name": "Gros sel et poivre noir concassé", "quantity": "Au goût" }
],
        utensils: ["Grande cocotte en fonte ou faitout","Écumoire","Poêle profonde pour frire"],
        steps: [ { "order": 1, "description": "Laver les morceaux de porc au jus de citron vert et au sel. Rincer à l'eau chaude et égoutter soigneusement.", "duration": 10 }, { "order": 2, "description": "Masser la viande avec l'épis haïtien, le jus d'orange amère, le clou de girofle, du sel et du poivre. Laisser mariner au moins 2 heures (idéalement toute une nuit au frais).", "duration": 120 }, { "order": 3, "description": "Placer le porc avec sa marinade et le piment entier dans une grande cocotte. Ajouter un demi-verre d'eau. Cuire à couvert à feu moyen pendant 35 à 40 minutes jusqu'à ce que la viande soit parfaitement tendre et ait bu tout son jus.", "duration": 40 }, { "order": 4, "description": "Retirer les morceaux de porc et les égoutter pour qu'ils soient bien secs avant la friture.", "duration": 5 }, { "order": 5, "description": "Faire chauffer l'huile de friture à 180°C. Plonger les morceaux de porc par petites portions et les frire vivement 3 à 4 minutes jusqu'à obtenir une couleur acajou brillante, ultra-croustillante dehors et fondante à cœur.", "duration": 6 }
],
        suggestedAccompaniments: ["Pikliz haïtien au vinaigre bien relevé","Banan pesé (plantains écrasés frits)","Diri ak djon-djon (riz aux champignons noirs)"],
        practicalTips: ["Le secret du vrai griot est la double cuisson : d'abord bouilli dans sa marinade pour attendrir les fibres, puis doré dans l'huile bouillante.","L'orange amère (oranger sauvage) apporte l'acidité tranchante qui attendrit le porc sans agresser la chair."],
        intro: "La fierté des dimanches de Port-au-Prince : morceaux d'épaule de porc marinés aux agrumes et à l'épis, mijotés puis saisis au croustillant couleur acajou.",
        description: "Le Griot est le roi indiscuté des célébrations haïtiennes et le symbole de la gastronomie d'Ayiti, première république noire libre du monde (1804). Après la guerre de libération contre les armées napoléoniennes, le porc créole noir élevé en liberté devint le symbole de l'autosuffisance paysanne haïtienne. Les cuisiniers haïtiens créèrent ce chef-d'œuvre de texture : la viande est d'abord cuite à l'étouffée dans un jus d'orange amère parfumé d'épis ancestral, puis saisie dans l'huile bouillante pour former une croûte caramélisée sublime. Accompagné du Pikliz (condiment de chou vinaigré au piment scotch bonnet), le Griot est la célébration vivante de la liberté.",
        tags: ["viande"],
    },
    {
        id: "tassot",
        title: "Tassot de Cabrit",
        origin: "Haïti",
        region: "Caraïbes et Antilles",
        image: "/images/anticuchos-de corazon.webp",
        prepTime: 25,
        cookTime: 45,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [ { "name": "Viande de chèvre (cabri) ou de bœuf en cubes", "quantity": "1kg" }, { "name": "Jus d'oranges amères et citrons verts", "quantity": "1 tasse" }, { "name": "Épis haïtien (ail, cives, persil, thym pilés)", "quantity": "4 c.à.s" }, { "name": "Piment habanero piqué", "quantity": "1" }, { "name": "Échalotes émincées", "quantity": "2" }, { "name": "Huile de friture", "quantity": "Pour dorer" }, { "name": "Sel, poivre et clou de girofle", "quantity": "Au goût" }
],
        utensils: ["Faitout lourd","Poêle de friture"],
        steps: [ { "order": 1, "description": "Nettoyer les cubes de cabri au citron vert et au gros sel. Les mariner avec l'épis haïtien, le jus d'agrumes, le poivre et le clou de girofle pendant au moins 3 heures.", "duration": 180 }, { "order": 2, "description": "Cuire la viande dans une cocotte avec sa marinade et le piment entier à feu doux pendant 35 minutes jusqu'à ce que la chèvre soit tendre et le liquide totalement évaporé.", "duration": 35 }, { "order": 3, "description": "Retirer la viande et la laisser sécher à l'air libre 10 minutes (ou la passer sous le gril du four pour répliquer le séchage traditionnel du tassot).", "duration": 10 }, { "order": 4, "description": "Faire frire les morceaux de cabri dans l'huile très chaude pendant 3 minutes pour créer une pellicule croustillante et torréfiée. Servir immédiatement avec le pikliz.", "duration": 4 }
],
        suggestedAccompaniments: ["Pikliz haïtien vinaigré","Riz collé aux pois (diri ak pwa)","Bananes pesées"],
        practicalTips: ["La chèvre demande une cuisson douce préalable pour être parfaitement tendre avant le choc thermique de la friture.","Le tassot doit être dégusté fumant dès la sortie du bain de friture."],
        intro: "La quintessence du croustillant caribéen : dés de cabri marinés aux agrumes amers et herbes des mornes, saisis à l'huile jusqu'à caramélisation.",
        description: "Le Tassot (qui peut être confectionné de cabri ou de bœuf) plonge ses racines dans les techniques de salaison et de séchage au soleil développées par les chasseurs marrons dans les mornes escarpés d'Haïti. Le mot dérive du verbe créole désignant la viande séchée puis réhydratée et frite. La viande de chèvre, robuste et parfumée, était l'animal des terrains pentus que possédaient les affranchis. Attendrie par la marinade d'oranges amères sauvages puis frite jusqu'à former des bouchées croustillantes et juteuses, le Tassot de cabrit est le plat d'élite des banquets, des communions et des dimanches sous les tonnelles haïtiennes.",
        tags: ["viande"],
    },
    {
        id: "ducana",
        title: "Ducana",
        origin: "Antigua & Barbuda / Saint-Kitts",
        region: "Caraïbes et Antilles",
        image: "/images/ducana.jpg",
        prepTime: 25,
        cookTime: 35,
        servings: 6,
        difficulty: "Facile",
        ingredients: [ { "name": "Patates douces blanches ou violettes râpées très fin", "quantity": "500g" }, { "name": "Noix de coco râpée fraîche", "quantity": "150g" }, { "name": "Sucre de canne roux", "quantity": "120g" }, { "name": "Farine de maïs ou de blé", "quantity": "80g" }, { "name": "Raisins secs", "quantity": "50g" }, { "name": "Extrait de vanille pure et essence d'amande", "quantity": "1 c.à.c de chaque" }, { "name": "Cannelle moulue et noix de muscade râpée", "quantity": "1 c.à.c de chaque" }, { "name": "Pincée de sel", "quantity": "1" }, { "name": "Feuilles de bananier pour emballer (ou papier d'aluminium)", "quantity": "6 carrés" }
],
        utensils: ["Râpe fine","Marmite d'eau bouillante avec panier vapeur ou écumoire","Ficelle"],
        steps: [ { "order": 1, "description": "Passer les feuilles de bananier à la flamme pour les ramollir.", "duration": 3 }, { "order": 2, "description": "Râper finement les patates douces et la noix de coco fraîche. Les mélanger dans un saladier.", "duration": 10 }, { "order": 3, "description": "Ajouter le sucre, la farine, les raisins secs, la vanille, la cannelle, la muscade et la pincée de sel. Mélanger intimement pour former une pâte épaisse et homogène.", "duration": 5 }, { "order": 4, "description": "Déposer deux belles cuillères de préparation au centre de chaque feuille de bananier. Enrouler et replier les extrémités en paquets bien scellés, attachés avec de la ficelle.", "duration": 7 }, { "order": 5, "description": "Plonger les paquets dans une marmite d'eau bouillante et laisser cuire à petits bouillons pendant 30 à 35 minutes. Égoutter, laisser tiédir 5 minutes et ouvrir les papillotes parfumées.", "duration": 35 }
],
        suggestedAccompaniments: ["Morue salée en ragoût (saltfish stew)","Épinards ou callaloo étuvé","Aubergines sautées"],
        practicalTips: ["Les patates douces tropicales (à peau violette et chair blanche) offrent la meilleure tenue : elles sont moins aqueuses que les patates douces orangées.","La Ducana se mange traditionnellement en contraste sucré-salé avec la morue salée aux oignons."],
        intro: "La douceur étuvée des îles sous le vent : patates douces râpées, noix de coco et épices douces cuites à la vapeur en feuilles de bananier.",
        description: "La Ducana (ou Dokonon en Guyane et Dukana aux îles Vierges) est l'un des desserts-légumes les plus poétiques des îles Caraïbes anglophones (Antigua, Barbuda, Saint-Kitts, Montserrat). Dérivé du mot akan d'Afrique de l'Ouest désignant les puddings cuits à l'étouffée dans des feuilles végétales, ce plat tire parti de la patate douce — tubercule américain adopté avec ferveur par les esclaves africains pour sa richesse calorique et sa douceur réconfortante. Associée à la noix de coco râpée et aux épices douces apportées par le commerce triangulaire, la Ducana était servie le vendredi saint et lors des récoltes pour accompagner le poisson salé.",
        tags: ["sucre","vegetarien"],
    },
    {
        id: "johnny-cake",
        title: "Johnny Cake Caraïbéen",
        origin: "Caraïbes",
        region: "Caraïbes et Antilles",
        image: "/images/johnny cake.jpg",
        prepTime: 15,
        cookTime: 15,
        servings: 6,
        difficulty: "Facile",
        ingredients: [ { "name": "Farine de blé", "quantity": "350g" }, { "name": "Levure chimique", "quantity": "1 c.à.s" }, { "name": "Sucre de canne", "quantity": "2 c.à.s" }, { "name": "Beurre froid en petits dés", "quantity": "40g" }, { "name": "Lait tiède ou lait de coco", "quantity": "180ml" }, { "name": "Sel fin", "quantity": "1 c.à.c" }, { "name": "Huile de friture", "quantity": "Pour dorer" }
],
        utensils: ["Saladier","Poêle à frire profonde","Rouleau à pâtisserie"],
        steps: [ { "order": 1, "description": "Dans un saladier, mélanger la farine, la levure chimique, le sucre et le sel. Incorporer le beurre froid du bout des doigts jusqu'à consistance sableuse.", "duration": 5 }, { "order": 2, "description": "Verser le lait tiède progressivement et pétrir 3 minutes jusqu'à obtenir une pâte souple, lisse et non collante. Laisser reposer 15 minutes sous un torchon.", "duration": 15 }, { "order": 3, "description": "Diviser la pâte en 6 à 8 pâtons. Façonner des disques ronds d'environ 1,5 cm d'épaisseur à l'aide de la paume ou d'un rouleau. Piquer la surface avec une fourchette.", "duration": 5 }, { "order": 4, "description": "Chauffer l'huile à feu moyen-doux (environ 160°C). Plonger les galettes délicatement et les frire environ 4 à 5 minutes de chaque côté jusqu'à ce qu'elles gonflent et arborent une belle croûte dorée.", "duration": 10 }, { "order": 5, "description": "Égoutter sur papier absorbant et servir chaud : la croûte est croustillante et la mie dense et moelleuse comme un nuage de pain.", "duration": 2 }
],
        suggestedAccompaniments: ["Fromage cheddar caribéen fondu","Poisson frit ou saltfish","Chocolat chaud au lait de coco"],
        practicalTips: ["Cuisez à feu moyen-doux pour laisser le temps à la mie de gonfler et cuire à cœur sans brûler la croûte dorée.","Pour une version au four traditionnelle des Bahamas, cuisez à 190°C pendant 20 minutes avec une dorure au beurre."],
        intro: "Le petit pain doré de voyage : beignet rond croustillant dehors et moelleux dedans, compagnon inséparable des petits-déjeuners des îles.",
        description: "Le Johnny Cake (déformation phonétique de 'Journey Cake', le gâteau de voyage, ou de 'Shawnee Cake') est le pain nomade par excellence de toutes les Caraïbes anglophones et francophones (Saint-Martin, Bahamas, Jamaïque, Trinité). À l'époque de la colonisation, les esclaves et les pêcheurs qui devaient s'absenter de longues journées pour travailler en mer ou sur des chantiers lointains confectionnaient ces galettes denses et nourrissantes capables de se conserver plusieurs jours sous la chaleur tropicale sans rancir. Frits à la poêle au petit matin ou cuits sur des pierres chaudes, les Johnny Cakes sont aujourd'hui l'âme des snacks côtiers et des retrouvailles matinales de l'archipel caribéen.",
        tags: ["vegetarien"],
    },
    {
        id: "man-tindjan",
        title: "Man Tindjan (Sauce Légumes)",
        origin: "Bénin / Togo",
        region: "Afrique",
        image: "/images/man tindjan.jpeg",
        prepTime: 30,
        cookTime: 40,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Feuilles d'amarante fraîche (Fotètè) et/ou grande morelle (Gboma)", quantity: "800g" },
            { name: "Fromage peul béninois (Wagashi) frit en dés", quantity: "250g" },
            { name: "Poisson fumé (maquereau ou silure) effiloché", quantity: "300g" },
            { name: "Viande de bœuf ou jarret précuit en morceaux", quantity: "400g" },
            { name: "Huile de palme rouge artisanale (Zomi)", quantity: "120ml" },
            { name: "Tomates fraîches bien mûres concassées", quantity: "4" },
            { name: "Oignons rouges émincés", quantity: "2 gros" },
            { name: "Afintin (moutarde de graines de néré fermentées)", quantity: "2 c.à.s" },
            { name: "Lanhouin (poisson fermenté salé)", quantity: "1 petit morceau (20g)" },
            { name: "Gingembre frais et ail écrasés", quantity: "1 c.à.s de chaque" },
            { name: "Piment vert ou rouge frais", quantity: "1 à 2" },
            { name: "Sel marin", quantity: "Au goût" }
        ],
        utensils: ["Grande marmite en fonte ou aluminium épais", "Mortier ou mixeur", "Écumoire"],
        steps: [
            { order: 1, description: "Lavage et blanchiment des feuilles : Trier soigneusement les feuilles de gboma et d'amarante, retirer les tiges dures et laver à grande eau. Les émincer grossièrement puis les blanchir 4 minutes dans l'eau bouillante (avec une pincée de potasse alimentaire kanwou si gboma est amer), puis bien essorer à la main.", duration: 15 },
            { order: 2, description: "Préparation des protéines : Faire dorer les dés de fromage wagashi dans un filet d'huile chaude jusqu'à croûte dorée et réserver. Nettoyer le poisson fumé en retirant les arêtes.", duration: 10 },
            { order: 3, description: "La base rouge béninoise : Dans la marmite, faire chauffer l'huile rouge zomi à feu moyen sans la brûler. Faire revenir les oignons, le morceau de lanhouin qui fond instantanément dans l'huile, l'ail, le gingembre et l'afintin pendant 4 minutes.", duration: 5 },
            { order: 4, description: "Mijotage du fond tomate : Ajouter les tomates concassées, les morceaux de bœuf et un verre de bouillon de viande. Laisser mijoter 12 minutes jusqu'à ce que l'huile rouge remonte en surface.", duration: 12 },
            { order: 5, description: "Union des feuilles : Incorporer les feuilles essorées, le poisson fumé, le fromage wagashi doré et le piment entier. Mélanger délicatement et laisser mijoter à feu doux 15 minutes en ajustant le sel. Les feuilles doivent rester vert sombre et charnues dans une sauce courte et riche.", duration: 15 }
        ],
        suggestedAccompaniments: ["Pâte de maïs fermentée (Akassa)", "Pâte rouge (Amiwo)", "Igname pilée (Agoun)", "Piron de gari"],
        practicalTips: [
            "L'association du lanhouin (poisson fermenté) et de l'afintin (néré fermenté) remplace naturellement n'importe quel cube industriel avec une richesse umami incomparable.",
            "Ne couvrez pas entièrement la marmite après avoir ajouté les feuilles afin qu'elles conservent une belle teinte végétale intense."
        ],
        intro: "La reine des sauces feuilles du Sud-Bénin : feuilles de gboma et fotètè confites dans l'huile rouge zomi avec fromage wagashi doré, poisson fumé et afintin.",
        description: "Le Man Tindjan (littéralement « sauce de feuilles découpées » en langue fon) est l'un des joyaux patrimoniaux de la cuisine du Bénin, particulièrement vénéré entre Abomey, Porto-Novo et Cotonou. Né dans les cuisines royales du Danxomè comme dans les foyers populaires des lagunes côtières, ce plat témoigne d'un savoir-faire botanique exceptionnel : les femmes béninoises savent marier l'amertume bienfaisante du gboma (Solanum macrocarpon) à la douceur du fotètè (amarante). L'ajout du wagashi — ce fromage traditionnel fabriqué par les femmes peules du Nord-Bénin — scelle l'alliance gastronomique entre le Nord pastoral et le Sud lagunaire du pays.",
        tags: ["viande", "poisson-fruits-de-mer"],
        aliases: ["Sauce Légumes Bénin", "Gboma Dessi", "Man Tchonman"]
    },
    {
        id: "kpete",
        title: "Kpété (Ragoût Traditionnel Bénin & Togo)",
        origin: "Bénin / Togo",
        region: "Afrique",
        image: "/images/kpete.jpg",
        prepTime: 35,
        cookTime: 55,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Viande de porc (épaule et poitrine) en petits cubes", quantity: "800g" },
            { name: "Abats de porc (foie, cœur) ou viande fumée (optionnel : sang cuit préparé)", quantity: "300g" },
            { name: "Huile de palme rouge (Zomi)", quantity: "80ml" },
            { name: "Oignons rouges hachés finement", quantity: "3 gros" },
            { name: "Concentré de tomate et tomates fraîches mixées", quantity: "2 c.à.s + 3 tomates" },
            { name: "Afintin / Soumbala (graines de néré fermentées)", quantity: "1.5 c.à.s" },
            { name: "Gousses d'ail, gingembre frais et poivre noir africain (Kétékpétè)", quantity: "4 gousses, 3cm, 1 c.à.c" },
            { name: "Clous de girofle moulus et graines d'anis ou muscade", quantity: "1/2 c.à.c" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Piment rouge frais entier", quantity: "1 à 2" },
            { name: "Sel de mer", quantity: "Au goût" }
        ],
        utensils: ["Cocotte en fonte épaisse", "Mortier traditionnel ou mixeur", "Spatule en bois"],
        steps: [
            { order: 1, description: "Marinade aux épices bénino-togolaises : Écraser ensemble l'ail, le gingembre, le poivre noir, le clou de girofle et 1 oignon. Frotter les cubes de porc et abats avec cette pâte et du sel, puis laisser mariner 30 minutes.", duration: 30 },
            { order: 2, description: "Pré-cuisson et saisie : Faire revenir les morceaux de porc marinés dans une cocotte à sec ou avec un filet d'huile rouge jusqu'à ce qu'ils rendent leur jus et dorent légèrement. Retirer si besoin pour éviter de brûler les épices.", duration: 15 },
            { order: 3, description: "Le soffrito au Zomi et Afintin : Dans la cocotte avec l'huile rouge zomi, faire fondre les 2 autres oignons émincés avec l'afintin pendant 5 minutes. Ajouter les tomates mixées et le concentré, laisser réduire 10 minutes jusqu'à obtenir une sauce rouge sombre et parfumée.", duration: 15 },
            { order: 4, description: "Le grand mijotage : Remettre les morceaux de porc (et abats ou sang cuit émietté selon la recette familiale) dans la sauce. Mouiller avec 250 ml d'eau chaude, ajouter le laurier et le piment entier. Couvrir et laisser confire à feu doux pendant 30 minutes jusqu'à ce que la sauce devienne épaisse, foncée, brillante et onctueuse.", duration: 30 }
        ],
        suggestedAccompaniments: ["Akassa (pâte de maïs fermentée)", "Akumé / Pâte blanche", "Gari Piron (farine de manioc hydratée)", "Riz blanc"],
        practicalTips: [
            "Dans sa version cérémonielle pure à Abomey ou Porto-Novo, le kpété intègre du sang de porc coagulé émietté en fin de cuisson qui donne cette couleur brun-ébène et un velouté unique ; la version aux abats et foie grillé offre une alternative tout aussi riche.",
            "Le mélange gingembre-girofle-afintin est la signature olfactive qui distingue le kpété d'un simple ragoût de porc."
        ],
        intro: "Le mets sacré des grandes célébrations du Golfe du Bénin : porc et abats confits aux épices chaudes, afintin et huile rouge zomi.",
        description: "Le Kpété est l'un des plats cérémoniels les plus emblématiques et identitaires du Bénin (Porto-Novo, Ouidah, Abomey) et du Togo côtier (Aného, Lomé). Symbole de convivialité et de respect des traditions lors des fêtes familiales, funérailles d'honneur et cérémonies vaudou, le kpété valorise chaque partie de l'animal avec une noblesse absolue. Sa sauce sombre, corsée en poivre noir de Guinée, gingembre, girofle et afintin, illustre le raffinement des cuisinières fon, goun et mina capables de transformer un ragoût rustique en un élixir aromatique complexe et inoubliable.",
        tags: ["viande"],
        aliases: ["Gbota", "Kpété-Kpété", "Sauce Kpété du Bénin"]
    },
    {
        id: "fetri-fevi",
        title: "Fétri / Févi Dessi (Sauce Gombo Bénin-Togo)",
        origin: "Bénin / Togo",
        region: "Afrique",
        image: "/images/fétri.jpg",
        prepTime: 25,
        cookTime: 30,
        servings: 5,
        difficulty: "Facile",
        ingredients: [
            { name: "Gombos frais bien tendres (Févi / Fétri)", quantity: "500g" },
            { name: "Feuilles d'adémè (corète potagère) ou gboma hachées (optionnel)", quantity: "150g" },
            { name: "Crabes bleus de lagune nettoyés et coupés en deux", quantity: "4" },
            { name: "Poisson fumé (maquereau, silure ou chinchard)", quantity: "300g" },
            { name: "Crevettes séchées fumées entières ou en poudre", quantity: "80g" },
            { name: "Lanhouin (poisson fermenté bénino-togolais)", quantity: "25g" },
            { name: "Afintin (moutarde de néré)", quantity: "1.5 c.à.s" },
            { name: "Huile de palme rouge (Zomi) ou huile végétale", quantity: "3 c.à.s" },
            { name: "Tomates fraîches râpées et oignon émincé", quantity: "2 tomates, 1 oignon" },
            { name: "Piment vert entier et potasse alimentaire (Kanwou) ou bicarbonate", quantity: "1 piment, 1 pincée" }
        ],
        utensils: ["Marmite traditionnelle ou cocotte", "Râpe ou couteau fin", "Battonnet fouet (Atikplè) ou fourchette"],
        steps: [
            { order: 1, description: "Préparation des gombos : Laver et équeuter les gombos. Pour la texture bénino-togolaise authentique, soit les râper finement, soit les émincer en très fines rondelles puis les hacher au couteau.", duration: 10 },
            { order: 2, description: "Le bouillon lagunaire : Dans la marmite, porter à ébullition 700 ml d'eau avec les oignons, les tomates râpées, le lanhouin écrasé, l'afintin, le poisson fumé et les crabes de lagune. Laisser cuire 15 minutes à couvert pour bien infuser les saveurs marines.", duration: 15 },
            { order: 3, description: "Ajout des gombos : Ajouter la pincée de potasse (kanwou) pour exalter le vert éclatant et l'élasticité du gombo. Verser les gombos hachés (et les feuilles d'adémè si utilisées) ainsi que les crevettes séchées.", duration: 3 },
            { order: 4, description: "Le battage et l'huile rouge : Cuire à découvert à feu moyen pendant 8 à 10 minutes en fouettant énergiquement avec une cuillère en bois ou un petit fouet traditionnel (atikplè) jusqu'à ce que la sauce devienne mousseuse, filante et onctueuse. Ajouter l'huile rouge zomi (ou la servir nappée sur le dessus) et le piment entier. Rectifier le sel et servir immédiatement.", duration: 10 }
        ],
        suggestedAccompaniments: ["Akumé (pâte de maïs togolaise)", "Akassa (pâte fermentée béninoise)", "Pâte de farine de manioc (Agbeli / Banku)"],
        practicalTips: [
            "Attention à ne pas trop saler au départ : le lanhouin et les crevettes séchées sont déjà naturellement riches en sel marin.",
            "Ne couvrez jamais la marmite une fois les gombos versés, sous peine de casser leur belle viscosité soyeuse."
        ],
        intro: "L'or vert des lagunes entre Lomé et Cotonou : gombo battu velouté aux crabes de lagune, poisson fumé, lanhouin et huile zomi.",
        description: "Appelé « Févi Dessi » en fon au Bénin et « Fétri Dessi » en éwé/mina au Togo, cette sauce gombo royale est le pilier quotidien et affectif de la côte du Golfe de Guinée. Bien plus qu'un simple ragoût de légumes, le Févi incarne l'art de vivre lagunaire entre le lac Nokoué et le lac Togo : les crabes bleus frais pêchés à l'aube s'unissent au lanhouin fermenté au soleil et à la moutarde de néré (afintin). Servi accompagné d'akumé ou d'akassa dans un bol familial partagé avec les doigts, le Fétri-Févi est une madeleine de Proust absolue pour toute la diaspora bénino-togolaise — et le cousin direct du Gumbo louisianais.",
        tags: ["poisson-fruits-de-mer"],
        aliases: ["Févi Dessi", "Fétri Dessi", "Sauce Gombo Bénin-Togo", "Adémè-Fétri"]
    },
    {
        id: "akpan",
        title: "Akpan Glacé (Yaourt Végétal)",
        origin: "Bénin / Togo",
        region: "Afrique",
        image: "/images/akpan glacé.jpg",
        prepTime: 15,
        cookTime: 25,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
            { name: "Pâte de maïs fermentée fine pour akassa (ou farine de maïs fine + yaourt nature pour fermentation rapide)", quantity: "300g" },
            { name: "Eau filtrée", quantity: "1.2L" },
            { name: "Lait concentré sucré (ou lait de coco + sucre de canne)", quantity: "200g" },
            { name: "Gousses de vanille ou sucre vanillé", quantity: "1 c.à.c" },
            { name: "Noix de muscade fraîchement râpée", quantity: "1 pincée" },
            { name: "Glaçons pilés", quantity: "Généreusement pour servir" },
            { name: "Lait concentré non sucré (facultatif pour l'onctuosité)", quantity: "100ml" }
        ],
        utensils: ["Casserole à fond épais", "Fouet manuel", "Tamis fin", "Grands verres ou bols"],
        steps: [
            { order: 1, description: "Dilution de l'amidon : Délayer la pâte de maïs fermentée (ou farine de maïs préalablement fermentée 24h avec 2 c.à.s de yaourt et un peu d'eau) dans la moitié de l'eau froide en passant au tamis fin pour éliminer tout grain ou son.", duration: 5 },
            { order: 2, description: "Cuisson de la crème : Porter l'autre moitié de l'eau à ébullition dans la casserole. Baisser à feu doux-moyen et verser le mélange de maïs en filet tout en fouettant sans interruption pendant 12 à 15 minutes jusqu'à obtenir une bouillie blanche translucide, lisse, nacrée et fluide (moins épaisse que l'akassa solide).", duration: 15 },
            { order: 3, description: "Refroidissement : Retirer du feu, transférer dans un saladier, couvrir au contact avec un film alimentaire (pour éviter la croûte) et laisser refroidir complètement puis réfrigérer au moins 2 heures.", duration: 120 },
            { order: 4, description: "Service glacé de Cotonou : Fouetter l'akpan froid avec un peu d'eau glacée si trop épais. Verser dans de grands verres remplis de glaçons, napper généreusement de lait concentré sucré, d'un filet de lait évaporé, de vanille et d'une pincée de muscade. Déguster immédiatement à la paille ou à la cuillère !", duration: 5 }
        ],
        suggestedAccompaniments: ["Cacahuètes grillées croquantes", "Beignets Ata ou Yovo Doko"],
        practicalTips: [
            "L'akpan se prépare traditionnellement avec du maïs blanc trempé 3 jours, moulu puis décanté ; à la maison, fermenter de la semoule très fine de maïs blanc (ou maïzena + farine de maïs) avec un peu de yaourt nature reproduit cette acidité lactique rafraîchissante.",
            "Servez-le très glacé : le contraste entre la pointe acidulée du maïs fermenté et le velouté du lait concentré sucré est irrésistible."
        ],
        intro: "La boisson-dessert iconique des rues de Cotonou et Abomey : crème veloutée de maïs fermenté servie sur lit de glaçons au lait sucré et muscade.",
        description: "Surnommé « le yaourt végétal africain », l'Akpan est l'une des grandes fiertés culinaires du Bénin (et du sud du Togo). Issu du savoir-faire millénaire des femmes adja et fon en matière de fermentation lactique naturelle des céréales, l'akpan exploite le cœur amidonné du maïs blanc trempé et tamisé. Sa fermentation spontanée développe des probiotiques naturels et une légère acidité désaltérante qui en fait l'allié idéal face à la chaleur tropicale. Vendu à chaque carrefour de Cotonou dans de grands seaux isothermes par les « bonnes dames » souriantes, l'akpan glacé nappé de lait concentré sucré incarne la douceur de vivre et la créativité street-food du Bénin.",
        tags: ["sucre", "vegetarien"],
        aliases: ["Akpan du Bénin", "Yaourt végétal béninois"]
    },
    {
        id: "tchakpalo",
        title: "Tchakpalo / Bili-Bili / Dolo (Boisson au Sorgho Malté)",
        origin: "Afrique de l'Ouest & Centrale (Bénin, Togo, Cameroun, Burkina Faso, Côte d'Ivoire)",
        region: "Afrique",
        image: "/images/tchakpalo.jpg",
        prepTime: 30,
        cookTime: 90,
        servings: 8,
        difficulty: "Moyen",
        ingredients: [
            { name: "Grains de sorgho rouge (ou mil malté moulu)", quantity: "500g" },
            { name: "Sucre de canne brut (Panela / Rapadura) ou cassonade", quantity: "180g" },
            { name: "Eau pure", quantity: "3 litres" },
            { name: "Gousses de vanille ou zeste de citron vert (facultatif)", quantity: "1" },
            { name: "Graines de gombo sec ou un peu de mucilage de tige de gombo (optionnel traditionnel pour clarifier)", quantity: "1 pincée" }
        ],
        utensils: ["Grande marmite", "Tamis très fin ou étamine en mousseline", "Carafe en verre"],
        steps: [
            { order: 1, description: "Le maltage et brassage : Si vous utilisez du sorgho rouge entier, le faire tremper 24h, germer 2 jours dans un torchon humide, sécher puis moudre grossièrement (ou utiliser directement de la farine de sorgho rouge malté du marché africain).", duration: 15 },
            { order: 2, description: "Empâtage et décantation : Délayer la farine de sorgho malté dans les 3 litres d'eau tiède. Laisser reposer 2 heures pour que les enzymes naturelles transforment l'amidon en sucres doux, puis filtrer le liquide ambré à travers une étamine fine.", duration: 20 },
            { order: 3, description: "Le caramel sacré : Prélever la moitié du sucre et le faire fondre à sec dans une casserole jusqu'à obtenir un caramel brun-acajou bien parfumé (sans le brûler). Déglacer prudemment avec un verre de jus de sorgho.", duration: 10 },
            { order: 4, description: "Cuisson et concentration : Porter le reste du jus de sorgho filtré à ébullition, ajouter le caramel et le reste de sucre. Laisser bouillir doucement à découvert pendant 45 à 60 minutes en écumant régulièrement jusqu'à réduction légère et robe cuivrée brillante.", duration: 55 },
            { order: 5, description: "Dégustation fraîche : Laisser refroidir puis réserver au réfrigérateur (ou laisser fermenter naturellement 12h à température ambiante pour la version légèrement pétillante des cérémonies). Servir bien frais avec une mousse onctueuse.", duration: 10 }
        ],
        suggestedAccompaniments: ["Brochettes de bœuf ou porc grillé", "Cacahuètes grillées", "Pâte et sauce pimentée"],
        practicalTips: [
            "Une seule tradition panafricaine aux mille noms : Tchakpalo (Bénin/Togo), Tchapalo (Côte d'Ivoire), Tchoukoutou (Nord-Bénin/Togo), Bili-Bili (Cameroun & Tchad), Dolo (Burkina Faso & Mali), Pito (Ghana & Nigeria) et cousine de l'Umqombothi d'Afrique du Sud.",
            "Le passage par le caramel brun apporte non seulement cette couleur ambrée profonde typique du tchakpalo, mais aussi une saveur maltée torréfiée irrésistible.",
            "Pour une version sans alcool 100% familiale et rafraîchissante, conservez au frais dès refroidissement ; pour les amateurs de fermentation douce traditionnelle (dolo / bili-bili), laissez reposer une nuit hors du frigo."
        ],
        intro: "L'élixir cuivré d'Afrique : breuvage ancestral de sorgho rouge germé et caramélisé, connu sous les noms de Tchakpalo, Bili-Bili, Dolo, Pito ou Tchoukoutou.",
        description: "Le Tchakpalo est la grande boisson céréalière millénaire des maîtresses brasseuses d'Afrique, portant un nom différent à chaque frontière pour un même savoir-faire ancestral autour du sorgho rouge ou du mil malté : « Tchakpalo » au Bénin et au Togo, « Tchapalo » en Côte d'Ivoire, « Tchoukoutou » dans le Nord-Bénin, « Bili-Bili » au Cameroun et au Tchad, « Dolo » au Burkina Faso et au Mali, « Pito » au Ghana et au Nigeria, jusqu'à sa cousine australe « Umqombothi » en Afrique du Sud. Brassé dans de grands canaris en terre ou chaudrons en fonte, cet élixir ambré accompagne les retrouvailles villageoises et cérémonies de bienvenue. Dans sa version douce caramélisée sans alcool, c'est un nectar nutritif, riche en minéraux et profondément désaltérant.",
        tags: ["vegetarien", "vegan", "sucre"],
        aliases: [
            "Bili-Bili (Cameroun / Tchad)",
            "Dolo (Burkina Faso / Mali)",
            "Pito (Ghana / Nigeria)",
            "Tchoukoutou (Bénin / Togo)",
            "Tchapalo (Côte d'Ivoire)",
            "Umqombothi (Afrique du Sud)"
        ],
        relatedRecipes: ["bissap-sorrel", "gnamakoudji", "panela-aguapanela"]
    },
    {
        id: "pastels-poisson",
        title: "Pastels au Poisson Sénégalais",
        origin: "Sénégal",
        region: "Afrique",
        image: "/images/pastels poisson.webp",
        prepTime: 40,
        cookTime: 25,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Farine de blé tamisée", quantity: "500g" },
            { name: "Beurre doux fondu (ou huile végétale)", quantity: "70g" },
            { name: "Œuf entier", quantity: "1" },
            { name: "Eau tiède", quantity: "180ml" },
            { name: "Filets de poisson blanc ou thon frais (Thiof, dorade ou maquereau)", quantity: "450g" },
            { name: "Persil frais plat finement ciselé", quantity: "1 bouquet" },
            { name: "Gousses d'ail et oignons nouveaux (ciboule)", quantity: "4 gousses, 1 gros oignon" },
            { name: "Piment vert ou Scotch Bonnet haché très fin", quantity: "1/2 à 1" },
            { name: "Concentré de tomate (pour la sauce d'accompagnement)", quantity: "3 c.à.s" },
            { name: "Tomates fraîches mixées (pour la sauce)", quantity: "3" },
            { name: "Levure chimique, sel fin et poivre noir", quantity: "1 c.à.c levure, au goût" },
            { name: "Huile de friture", quantity: "Pour le bain" }
        ],
        utensils: ["Saladier et rouleau à pâtisserie", "Emporte-pièce rond (8 à 10 cm) ou bol", "Casserole pour la sauce tomate", "Friteuse ou sauteuse profonde"],
        steps: [
            { order: 1, description: "La pâte dorée : Mélanger la farine, le sel et la levure chimique. Ajouter l'œuf battu, le beurre fondu et l'eau tiède petit à petit. Pétrir 5 minutes jusqu'à obtenir une pâte souple et lisse. Couvrir et laisser reposer 30 minutes.", duration: 35 },
            { order: 2, description: "La farce au poisson (Nokoss) : Cuire le poisson à la vapeur ou poché 8 minutes avec une pincée de sel et laurier, puis l'émietter finement en vérifiant qu'il ne reste aucune arête. Faire revenir l'oignon, l'ail, le persil et une touche de piment dans 2 c.à.s d'huile, ajouter le poisson émietté, poivrer généreusement et laisser tiédir.", duration: 15 },
            { order: 3, description: "La sauce tomate pimentée indispensable : Dans une petite casserole, faire revenir un peu d'oignon haché et le concentré de tomate dans 2 c.à.s d'huile pendant 3 minutes. Ajouter les tomates mixées, un demi-verre d'eau, du poivre, du sel et un peu de piment. Laisser confire à feu doux 15 minutes.", duration: 15 },
            { order: 4, description: "Façonnage des chaussons : Étaler la pâte finement (2-3 mm) sur un plan fariné. Découper des disques de 9 cm. Déposer une cuillère à café bombée de farce au centre, humidifier le bord au doigt, plier en demi-lune et souder en pinçant ou écrasant les bords à la fourchette.", duration: 15 },
            { order: 5, description: "Friture dorée : Plonger les pastels par petites fournées dans l'huile chaude à 175°C pendant 3 à 4 minutes en les retournant jusqu'à ce qu'ils soient gonflés, croustillants et dorés. Égoutter sur papier absorbant et servir brûlants avec la sauce tomate pimentée.", duration: 10 }
        ],
        suggestedAccompaniments: ["Sauce tomate pimentée dakaroise", "Jus de bissap glacé à la menthe", "Jus de bouye (pain de singe)"],
        practicalTips: [
            "Ne surchargez pas la pâte de farce et pressez bien les bords à la fourchette : les pastels ne doivent jamais s'ouvrir dans l'huile bouillante.",
            "Faites frire à température modérée (175°C) : une huile trop brûlante colore l'extérieur avant que la pâte ne soit bien cuite à cœur."
        ],
        intro: "L'icône dorée de la street-food sénégalaise : chaussons feuilletés croustillants farcis au poisson émietté aux herbes, nappés de sauce tomate pimentée.",
        description: "Les Pastels au Poisson sont le roi incontesté de l'apéritif et de la street-food à Dakar, Saint-Louis et dans toute l'Afrique de l'Ouest francophone. Hérités d'une rencontre entre les techniques ibériques/portugaises d'empanadas apportées sur la Petite Côte sénégalaise au XVe-XVIe siècle (du portugais « pastel ») et le génie des cuisinières wolofs, ces chaussons doivent leur âme au « nokoss » — l'assaisonnement frais de persil, ail, oignon et piment qui parfume le poisson pêché le matin même (thiof ou thon). Vendus à la tombée du jour à la sortie des bureaux ou préparés en montagnes lors des baptêmes (nguenté) et fêtes familiales, les pastels s'accompagnent toujours d'une sauce tomate maison ardente.",
        tags: ["poisson-fruits-de-mer"],
        aliases: ["Pastels dakarois", "Fataya sénégalaise"]
    },
    {
        id: "kat-kat-manioc",
        title: "Kat-Kat Manioc",
        origin: "Île Maurice / Océan Indien",
        region: "Océan Indien",
        image: "/images/kat kat manioc.jpg",
        prepTime: 25,
        cookTime: 40,
        servings: 5,
        difficulty: "Facile",
        ingredients: [
            { name: "Manioc frais ou surgelé, épluché et coupé en gros tronçons (fibre centrale retirée)", quantity: "800g" },
            { name: "Viande de bœuf à mijoter (paleron) ou viande fumée boucanée en morceaux", quantity: "450g" },
            { name: "Brèdes fraîches (brèdes martin, chouchou ou épinards/cresson en équivalent)", quantity: "300g" },
            { name: "Tomates bien mûres concassées", quantity: "3" },
            { name: "Oignons émincés", quantity: "2 gros" },
            { name: "Pâte d'ail et gingembre frais râpé", quantity: "1.5 c.à.s" },
            { name: "Branches de thym frais et persil plat ciselé", quantity: "3 branches + 1/2 bouquet" },
            { name: "Piment vert ou rouge frais entier (selon votre goût)", quantity: "1" },
            { name: "Huile végétale", quantity: "3 c.à.s" },
            { name: "Eau chaude", quantity: "600ml" },
            { name: "Sel marin et poivre noir concassé", quantity: "Au goût" }
        ],
        utensils: ["Grande marmite ou cocotte en fonte", "Couteau d'office robuste", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Préparation du manioc : Éplucher les racines de manioc (ou décongeler les tronçons surgelés), les fendre en deux pour retirer la fibre centrale dure et les découper en gros morceaux réguliers. Les faire précuire 10 minutes dans une casserole d'eau bouillante salée puis égoutter.", duration: 15 },
            { order: 2, description: "Saisie de la viande et des aromates : Dans la cocotte chaude avec l'huile, faire dorer les morceaux de bœuf (ou de boucané préalablement blanchi 5 min pour dessaler) pendant 6 minutes. Ajouter les oignons émincés, la pâte d'ail-gingembre et le thym, puis faire revenir 3 minutes jusqu'à ce que tout embaume.", duration: 10 },
            { order: 3, description: "Fond de tomate créole : Incorporer les tomates concassées, saler légèrement et poivrer. Laisser compoter 6 minutes à feu moyen jusqu'à obtenir une sauce rouge parfumée.", duration: 6 },
            { order: 4, description: "Mijotage fondant avec le manioc : Déposer les tronçons de manioc précuits et le piment entier dans la marmite. Verser l'eau chaude presque à hauteur, couvrir et laisser mijoter 20 à 25 minutes à feu doux : le manioc doit devenir ultra-fondant et son amidon naturel va lier délicatement le jus.", duration: 22 },
            { order: 5, description: "Touche finale aux brèdes : Ajouter les brèdes (ou épinards/cresson) et le persil ciselé dans les 4 dernières minutes de cuisson. Mélanger avec précaution pour ne pas tout réduire en purée, rectifier l'assaisonnement et servir bien chaud.", duration: 5 }
        ],
        suggestedAccompaniments: ["Chatini pomme d'amour (sauce tomate pimentée)", "Achard de légumes mauricien", "Riz blanc nature"],
        practicalTips: [
            "Hors de l'Océan Indien, le manioc surgelé épluché (rayon exotique) et un mélange d'épinards frais et de cresson remplacent parfaitement les brèdes locales sans rien perdre du goût authentique.",
            "Laissez volontairement quelques morceaux de manioc s'effriter légèrement sur les bords : c'est cet amidon qui donne au Kat-Kat sa sauce onctueuse sans farine ni bouillon cube."
        ],
        intro: "Le ragoût-doudou de l'Île Maurice : tronçons de manioc fondants, viande mijotée aux aromates créoles et brèdes vertes liées dans un jus velouté.",
        description: "Le Kat-Kat Manioc est l'un des plats d'antan les plus affectifs du patrimoine culinaire mauricien et des Mascareignes. Né à l'époque où le manioc — cultivé dans les cours familiales et sur les plantations de l'Océan Indien grâce aux savoir-faire africains et malgaches — assurait la subsistance des foyers modestes, ce ragoût tire son nom évocateur de sa texture rustique et réconfortante où les tubercules fondants s'entremêlent à la viande et aux brèdes. Aujourd'hui encore, un bol fumant de Kat-Kat Manioc évoque les dimanches pluvieux de Port-Louis et les tables familiales chaleureuses.",
        tags: ["viande"],
        aliases: ["Katkat Manioc", "Ragoût de manioc mauricien"]
    },
    {
        id: "ravitoto-poisson-porc-fume",
        title: "Ravitoto au Porc ou Poisson Fumé",
        origin: "Madagascar",
        region: "Océan Indien",
        image: "/images/ravitoto poisson porc fumé.webp",
        prepTime: 25,
        cookTime: 65,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Feuilles de manioc pilées (Ravitoto frais ou surgelé, ou épinards + blettes hachés très fin en équivalent)", quantity: "700g" },
            { name: "Poitrine de porc fumée en cubes et/ou poisson fumé charnu (maquereau, capitaine) effiloché", quantity: "600g" },
            { name: "Lait de coco épais (option côtière très appréciée, ou bouillon clair)", quantity: "250ml" },
            { name: "Oignons jaunes finement émincés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Gingembre frais râpé", quantity: "2cm" },
            { name: "Tomate mûre coupée en petits dés (facultatif)", quantity: "1" },
            { name: "Huile végétale", quantity: "2 c.à.s" },
            { name: "Eau chaude", quantity: "750ml" },
            { name: "Sel marin et piment malgache (Sakay) à servir à part", quantity: "Au goût" }
        ],
        utensils: ["Cocotte en fonte ou marmite épaisse", "Mortier ou hachoir", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Préparation des protéines fumées : Si vous utilisez du porc fumé (ou poitrine fraîche + poitrine fumée), le couper en cubes et le faire revenir à feu moyen dans 1 c.à.s d'huile jusqu'à ce qu'il dore bien et rende son gras parfumé. Pour la version poisson fumé, bien nettoyer le poisson, retirer les arêtes et réserver la chair en gros flocons.", duration: 12 },
            { order: 2, description: "Base aromatique malgache : Ajouter les oignons émincés, l'ail pilé, le gingembre râpé (et la tomate si désirée) dans la cocotte. Faire suer 4 minutes sans brûler l'ail.", duration: 5 },
            { order: 3, description: "Cuisson longue des feuilles de ravitoto : Incorporer les feuilles de manioc pilées (décongelées et bien pressées) dans la marmite. Verser l'eau chaude et porter à ébullition à découvert pendant 20 minutes pour adoucir totalement la feuille de manioc.", duration: 20 },
            { order: 4, description: "Mijotage au lait de coco et fumé : Ajouter le poisson fumé effiloché (si vous préparez la variante poisson ou mixte) et verser le lait de coco. Baisser à feu doux, couvrir à moitié et laisser mijoter encore 30 à 35 minutes en remuant de temps en temps jusqu'à ce que le liquide réduise en un vert profond, onctueux et fondant.", duration: 35 },
            { order: 5, description: "Service malgache traditionnel : Rectifier le sel en fin de cuisson (les produits fumés sont déjà salés). Servir brûlant sur un grand monticule de riz blanc malgache accompagné d'un rougail de tomates crues (lasary voatabia) et de piment sakay.", duration: 5 }
        ],
        suggestedAccompaniments: ["Riz blanc parfumé (Vary)", "Lasary Voatabia (rougail tomates-oignons crus)", "Piment Sakay au gingembre"],
        practicalTips: [
            "Hors de Madagascar, les sachets de ravitoto (feuilles de manioc déjà pilées) sont faciles à trouver au rayon surgelés des épiceries exotiques et asiatiques. En dernier recours, un mélange 2/3 épinards + 1/3 blettes hachées très fin réduit le temps de cuisson à 25 minutes.",
            "Le contraste entre le ravitoto brûlant, le gras fumé et la fraîcheur acidulée d'une salade de tomates crues (lasary) est le secret absolu des tables d'Antananarivo."
        ],
        intro: "Le grand plat national de Madagascar : feuilles de manioc pilées longuement mijotées au porc ou poisson fumé, adoucies d'une touche de lait de coco.",
        description: "Le Ravitoto — littéralement « feuilles pilées » en malgache — est le cœur battant de la gastronomie de la Grande Île et le trait d'union vivant entre Madagascar et le continent africain (où il porte les noms de Pondu, Saka-Saka ou Matapa). Traditionnellement pilées patiemment au mortier en bois, les jeunes feuilles de manioc développent en mijotant une douceur herbacée incomparable. Sur les Hauts Plateaux, on le prépare avec de la poitrine de porc grasse (Ravitoto sy Henakisoa), tandis que sur les côtes on le sublime avec du lait de coco et du poisson fumé ou des crevettes séchées.",
        tags: ["viande", "poisson-fruits-de-mer"],
        aliases: ["Ravitoto sy Henakisoa", "Ravitoto au lait de coco", "Saka-saka malgache"]
    },
    {
        id: "mofogasy",
        title: "Mofogasy (Petits Pains Malgaches à la Farine de Riz)",
        origin: "Madagascar",
        region: "Océan Indien",
        image: "/images/mofogasy.avif",
        prepTime: 20,
        cookTime: 20,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
            { name: "Farine de riz finement moulue (sans gluten)", quantity: "300g" },
            { name: "Sucre de canne blond ou blanc", quantity: "80g" },
            { name: "Levure boulangère sèche instantanée", quantity: "1 sachet (7g)" },
            { name: "Eau tiède", quantity: "300ml" },
            { name: "Lait de coco (facultatif, pour une mie encore plus moelleuse)", quantity: "100ml" },
            { name: "Extrait ou graines de vanille Bourbon de Madagascar", quantity: "1 c.à.c" },
            { name: "Sel fin", quantity: "1 pincée" },
            { name: "Huile végétale (pour graisser les alvéoles)", quantity: "2 c.à.s" }
        ],
        utensils: ["Saladier et fouet", "Moule à mofogasy traditionnel (ou poêle à blinis / moule à muffins / poêle à aebleskiver)", "Pinceau de cuisine"],
        steps: [
            { order: 1, description: "Préparation de la pâte fluide : Dans un grand saladier, mélanger la farine de riz, le sucre, la pincée de sel et la levure boulangère sèche. Verser progressivement l'eau tiède, le lait de coco et la vanille tout en fouettant jusqu'à obtenir une pâte lisse et semi-liquide (comme une pâte à crêpes épaisse).", duration: 10 },
            { order: 2, description: "Fermentation douce : Couvrir le saladier d'un torchon propre et laisser lever dans un endroit tiède pendant 1h30 à 2 heures (ou toute une nuit au frais pour le parfum authentique du matin). La pâte doit mousser légèrement et gonfler.", duration: 90 },
            { order: 3, description: "Cuisson dorée en alvéoles : Faire chauffer le moule à mofogasy (ou une poêle à blinis / mini-pancakes) à feu moyen-doux et huiler généreusement chaque cavité au pinceau. Verser la pâte aux trois quarts de la hauteur.", duration: 5 },
            { order: 4, description: "Retournement et croûte croustillante : Cuire 4 à 5 minutes à couvert (ou jusqu'à ce que des petites bulles percent à la surface et que les bords dorent), puis retourner délicatement chaque mofogasy à l'aide d'une pointe de couteau ou d'une cuillère. Laisser dorer l'autre face 3 à 4 minutes. Servir tiède avec un café ou un thé malgache.", duration: 10 }
        ],
        suggestedAccompaniments: ["Café noir malgache ou thé à la vanille", "Confiture de mangue ou de litchi", "Chocolat chaud épicé"],
        practicalTips: [
            "Pas de moule à mofogasy en fonte ? Une simple poêle à blinis, un moule à muffins huilé au four à 190°C (18 min) ou une poêle à takoyaki donnent un résultat bluffant, croustillant dehors et alvéolé dedans.",
            "Pour la variante salée adorée au petit-déjeuner (Ramanonaka), remplacez le sucre par 1 c.à.c de sel et de la ciboulette fraîche hachée."
        ],
        intro: "Le parfum matinal des rues d'Antananarivo : petits pains dorés à la farine de riz et vanille Bourbon, croustillants à l'extérieur et aériens au cœur.",
        description: "Le Mofogasy — littéralement « pain malgache » — est l'âme des petits-déjeuners de Madagascar. Dès l'aube, les marchandes installées aux coins des rues d'Antananarivo et d'Antsirabe font chauffer leurs moules en fonte alvéolés sur de petits braseros de charbon. Cette spécialité naturellement sans gluten témoigne de l'héritage austronésien et africain de l'île, où le riz règne en maître absolu. Dégusté brûlant avec un café sucré (kafe gasy), le mofogasy est une gourmandise populaire, économique et universelle.",
        tags: ["sucre", "vegetarien", "vegan"],
        aliases: ["Mofo Gasy", "Pain malgache", "Ramanonaka"]
    },
    {
        id: "tapao-de-pescado",
        title: "Tapao de Pescado (Chocó & Pacifique)",
        origin: "Colombie (Pacifique afro-colombien)",
        region: "Amérique du Sud",
        image: "/images/tapao de pescado.jpg",
        prepTime: 25,
        cookTime: 40,
        servings: 5,
        difficulty: "Moyen",
        ingredients: [
            { name: "Darnes de poisson blanc ferme (vivaneau, bar, dorade ou mérou)", quantity: "1kg" },
            { name: "Bananes plantains vertes, pelées et cassées en gros tronçons à la main", quantity: "3" },
            { name: "Manioc (Yuca) frais ou surgelé en gros morceaux", quantity: "400g" },
            { name: "Lait de coco (ou moitié eau, moitié lait de coco)", quantity: "400ml" },
            { name: "Eau chaude", quantity: "400ml" },
            { name: "Cebolla larga (oignons nouveaux / ciboule) et oignon rouge hachés", quantity: "3 tiges + 1 oignon" },
            { name: "Tomates mûres concassées et poivron rouge en dés", quantity: "2 tomates + 1/2 poivron" },
            { name: "Gousses d'ail écrasées et jus de citron vert", quantity: "4 gousses + 1 citron vert" },
            { name: "Hierbas de azotea : Chillangua (coriandre longue), poleo et coriandre fraîche", quantity: "1 beau bouquet" },
            { name: "Huile à l'achiote (rocou) ou huile végétale + 1 c.à.c de paprika doux", quantity: "3 c.à.s" },
            { name: "Feuilles de bananier ou bijao (ou papier cuisson pour couvrir à l'étouffée)", quantity: "2 feuilles" },
            { name: "Cumin moulu, sel marin et poivre noir", quantity: "1/2 c.à.c cumin, au goût" }
        ],
        utensils: ["Grande marmite large à couvercle lourd", "Couteau d'office", "Pince de cuisine"],
        steps: [
            { order: 1, description: "Assaisonnement du poisson : Arroser les darnes de poisson de jus de citron vert, frotter avec la moitié de l'ail écrasé, du sel, du poivre et une pincée de cumin. Réserver au frais 15 minutes.", duration: 15 },
            { order: 2, description: "Le sofrito du Pacifique (Refrito) : Dans la marmite, faire chauffer l'huile à l'achiote. Faire revenir 5 minutes les oignons nouveaux, l'oignon rouge, le reste d'ail, le poivron et les tomates jusqu'à obtenir un lit aromatique fondant et doré.", duration: 6 },
            { order: 3, description: "Lit de plantains et manioc : Disposer harmonieusement sur le sofrito les morceaux de banane plantain verte et de manioc (yuca). Ajouter les hierbas de azotea ciselées (chillangua, poleo ou leur équivalent coriandre + pointe de menthe/origan), puis verser l'eau et le lait de coco.", duration: 5 },
            { order: 4, description: "Cuisson des tubercules : Couvrir et laisser mijoter à feu moyen 20 minutes jusqu'à ce que les plantains et le manioc soient presque tendres et que le bouillon soit bien parfumé.", duration: 20 },
            { order: 5, description: "Cuisson « tapao » (à l'étouffée) du poisson : Déposer délicatement les darnes de poisson au sommet des plantains sans remuer. Poser les feuilles de bananier nettoyées (ou une feuille de papier sulfurisé) directement sur le poisson avant de fermer hermétiquement le couvercle. Laisser cuire à feu doux 12 à 15 minutes à la vapeur parfumée. Parsemer de coriandre fraîche et servir en assiette creuse.", duration: 15 }
        ],
        suggestedAccompaniments: ["Riz blanc ou riz au coco (Arroz con coco)", "Quartiers de citron vert frais", "Sauce ají maison"],
        practicalTips: [
            "Les « hierbas de azotea » (chillangua, poleo, albahaca morada) sont cultivées sur des potagers surélevés dans le Chocó : ailleurs dans le monde, doublez la coriandre fraîche et ajoutez 2 feuilles de menthe + 1 pincée d'origan et un peu de zeste de citron vert.",
            "Ne remuez plus la marmite une fois le poisson posé sur les plantains : la cuisson douce et couverte (« tapao ») garde la chair nacrée et intacte."
        ],
        intro: "L'âme du Pacifique afro-colombien : poisson ferme cuit à l'étouffée sur un lit de bananes plantains vertes, manioc, lait de coco et herbes de jardin.",
        description: "Le Tapao de Pescado est le plat signature du Chocó, de Buenaventura et de toute la côte Pacifique afro-colombienne. Son nom vient de la technique ancestrale de cuisson « tapado » (hermétiquement couvert de feuilles de bananier ou de bijao), héritée à la fois des pratiques culinaires d'Afrique de l'Ouest et centrale (cousine directe du Liboké congolais et du Kédjénou ivoirien) et des savoir-faire autochtones. Parfumé aux « hierbas de azotea » cultivées par les femmes afro-descendantes dans des pirogues hors-sol remplies de terreau, le Tapao célèbre l'abondance des rivières, de l'océan et de la forêt tropicale.",
        tags: ["poisson-fruits-de-mer"],
        aliases: ["Tapado de Pescado", "Tapao Chocoano"]
    },
    {
        id: "feijao-tropeiro",
        title: "Feijão Tropeiro (Minas Gerais)",
        origin: "Brésil (Minas Gerais)",
        region: "Amérique du Sud",
        image: "/images/feijao tropeiro.webp",
        prepTime: 25,
        cookTime: 30,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
            { name: "Feijão carioca (ou haricots pinto / haricots rosés) cuits al dente et bien égouttés", quantity: "500g (cuits)" },
            { name: "Farinha de mandioca torréfiée (ou gari fin en équivalent)", quantity: "180g" },
            { name: "Poitrine de porc fumée (bacon épais) ou torresmo en dés", quantity: "200g" },
            { name: "Saucisse fumée calabresa ou chorizo doux en rondelles", quantity: "250g" },
            { name: "Feuilles de couve mineira (ou chou kale / chou vert tendre) en fines lanières", quantity: "150g" },
            { name: "Œufs frais", quantity: "3" },
            { name: "Oignon jaune haché finement", quantity: "1 gros" },
            { name: "Gousses d'ail écrasées", quantity: "4" },
            { name: "Cheiro-verde (ciboule et persil plat ciselés)", quantity: "1/2 bouquet" },
            { name: "Sel marin et poivre noir du moulin", quantity: "Au goût" }
        ],
        utensils: ["Grande poêle profonde ou sauteuse", "Passoire", "Spatule en bois"],
        steps: [
            { order: 1, description: "Cuisson des haricots al dente : Si vous partez de haricots secs, les cuire simplement à l'eau salée avec une feuille de laurier jusqu'à ce qu'ils soient tendres mais encore parfaitement entiers (non écrasés), puis bien les égoutter.", duration: 10 },
            { order: 2, description: "Saisie des charcuteries : Dans la grande poêle sans matière grasse, faire dorer les dés de poitrine fumée jusqu'à ce qu'ils soient croustillants et rendent leur gras. Ajouter les rondelles de saucisse fumée et faire revenir 5 minutes.", duration: 10 },
            { order: 3, description: "Sofrito et œufs brouillés : Pousser les viandes sur un côté de la poêle. Dans le gras parfumé, faire revenir l'oignon et l'ail 3 minutes. Casser les 3 œufs directement dans l'espace libre, les brouiller rapidement en gros morceaux tendres puis tout mélanger.", duration: 5 },
            { order: 4, description: "Chou couve et haricots : Incorporer les fines lanières de couve (ou chou kale) et faire sauter 2 minutes jusqu'à ce qu'elles s'attendrissent tout en restant vert vif. Ajouter les haricots bien égouttés et mélanger délicatement.", duration: 4 },
            { order: 5, description: "L'enrobage à la farinha : Baisser à feu très doux et saupoudrer progressivement la farinha de mandioca (farine de manioc) en remuant doucement pour que chaque grain soit enrobé mais que le plat reste moelleux, jamais sec. Terminer par le cheiro-verde ciselé, ajuster le sel et le poivre, et servir aussitôt.", duration: 3 }
        ],
        suggestedAccompaniments: ["Riz blanc brésilien à l'ail", "Côtelette de porc grillée (Bisteca)", "Œuf au plat sur le dessus et tranches d'orange fraîche"],
        practicalTips: [
            "Le secret du vrai Tropeiro : n'ajoutez pas toute la farine de manioc d'un seul coup ! Dosez-la cuillère par cuillère pour garder une texture humide et savoureuse.",
            "Impossible de trouver de la farinha de mandioca brésilienne ? Le gari fin ouest-africain (son cousin direct issu du manioc) ou de la chapelure rustique dorée à la poêle fonctionne remarquablement bien."
        ],
        intro: "Le plat légendaire des caravaniers du Minas Gerais : haricots entiers, farine de manioc dorée, saucisse fumée, chou couve et œufs brouillés.",
        description: "Né au XVIIe et XVIIIe siècle sur les routes de l'or du Minas Gerais, le Feijão Tropeiro était le repas énergétique des « tropeiros » — les conducteurs de caravanes de mules qui ravitaillaient les villes minières d'Ouro Preto et Diamantina. Contraints de voyager des semaines sans réfrigération, ils transportaient des vivres secs impérissables (haricots, farine de manioc, porc salé et fumé) cuisinés le soir autour du feu par des cuisiniers afro-brésiliens qui y ont insufflé l'art de la farofa et des feuilles vertes sautées. C'est aujourd'hui l'un des plus grands symboles culinaires du Brésil.",
        tags: ["viande"],
        aliases: ["Haricots des muletiers", "Tropeiro Mineiro"]
    },
    {
        id: "frango-com-quiabo",
        title: "Frango com Quiabo (Poulet au Gombo Mineiro)",
        origin: "Brésil (Minas Gerais)",
        region: "Amérique du Sud",
        image: "/images/frango com quiabo.jpg",
        prepTime: 25,
        cookTime: 45,
        servings: 5,
        difficulty: "Facile",
        ingredients: [
            { name: "Poulet fermier découpé en morceaux (cuisses, hauts de cuisses, pilons)", quantity: "1.2kg" },
            { name: "Gombos frais bien tendres (Quiabo), lavés et soigneusement séchés", quantity: "450g" },
            { name: "Oignons jaunes hachés", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "6" },
            { name: "Colorau (poudre de rocou / urucum) ou paprika doux", quantity: "1 c.à.s" },
            { name: "Jus de citron vert frais", quantity: "1 citron vert" },
            { name: "Tomate bien mûre concassée (facultatif)", quantity: "1" },
            { name: "Cheiro-verde (ciboule et persil plat hachés)", quantity: "1/2 bouquet" },
            { name: "Huile végétale", quantity: "4 c.à.s" },
            { name: "Eau chaude", quantity: "350ml" },
            { name: "Sel marin et poivre noir fraîchement moulu", quantity: "Au goût" }
        ],
        utensils: ["Cocotte en fonte ou faitout", "Grande poêle pour saisir les gombos", "Torchon propre"],
        steps: [
            { order: 1, description: "Marinade du poulet : Frotter les morceaux de poulet avec la moitié de l'ail pilé, la moitié du jus de citron vert, le sel et le poivre. Laisser reposer 20 minutes.", duration: 20 },
            { order: 2, description: "Technique mineira pour des gombos sans viscosité : Essuyer soigneusement chaque gombo avec un torchon sec (zéro humidité !), retirer les extrémités et couper en tronçons de 2 cm. Les saisir à feu vif dans une poêle avec 2 c.à.s d'huile et quelques gouttes de jus de citron vert pendant 7 à 8 minutes sans remuer trop souvent, jusqu'à ce qu'ils dorent et que tout mucilage disparaisse. Réserver.", duration: 10 },
            { order: 3, description: "Coloration intense du poulet : Dans la cocotte avec 2 c.à.s d'huile chaude, faire bien dorer les morceaux de poulet sur toutes les faces (10 min) afin de créer des sucs caramélisés au fond de la marmite.", duration: 10 },
            { order: 4, description: "Mijotage au colorau : Ajouter les oignons, le reste d'ail, le colorau (urucum) et la tomate concassée. Faire revenir 3 minutes puis verser l'eau chaude en grattant les sucs du fond. Couvrir et laisser mijoter 20 à 25 minutes à feu doux jusqu'à ce que le poulet soit fondant et la sauce ambrée.", duration: 25 },
            { order: 5, description: "Union finale : Déposer les gombos dorés dans la cocotte, mélanger délicatement et laisser réchauffer à découvert 4 minutes (pas plus, pour qu'ils restent fermes et verts). Parsemer généreusement de cheiro-verde et servir avec un angu (polenta crémeuse) bien chaud.", duration: 5 }
        ],
        suggestedAccompaniments: ["Angu (polenta brésilienne nature à la farine de maïs)", "Riz blanc à l'ail", "Chou couve sauté à l'ail"],
        practicalTips: [
            "Contrairement aux sauces gombo filantes d'Afrique de l'Ouest, la tradition du Minas Gerais veut un gombo ferme et sans « baba » (mucilage) : le secret est de sécher parfaitement les gombos avant découpe et de les saisir à part à feu vif avec un trait de citron.",
            "L'association du Frango com Quiabo et de l'Angu (cousin direct du Tô, du Fufu et du Pap africains) forme le duo le plus célèbre du Brésil intérieur."
        ],
        intro: "Le grand classique du dimanche au Minas Gerais : poulet fermier doré dans un jus caramélisé au rocou, couronné de gombos poêlés fondants.",
        description: "Le Frango com Quiabo est l'emblème absolu de la cuisine afro-brésilienne du Minas Gerais. Le mot « quiabo » lui-même vient directement du kimbundu « kingombo » (Angola), tout comme son fidèle accompagnement « angu » (dérivé des pâtes de céréales bantoues). Apporté par les Africains déportés dans les exploitations agricoles et minières du XVIIIe siècle, le gombo a trouvé dans les fermes du Minas un mariage divin avec la volaille fermière (frango caipira), donnant naissance à l'un des plats les plus aimés et réconfortants de tout le Brésil.",
        tags: ["volaille"],
        aliases: ["Poulet au gombo brésilien", "Frango caipira com quiabo"]
    },
    {
        id: "bamba-de-couve",
        title: "Bambá de Couve (Velouté de Maïs au Chou et Porc)",
        origin: "Brésil (Minas Gerais / Ouro Preto)",
        region: "Amérique du Sud",
        image: "/images/bamba de couve.jpg",
        prepTime: 20,
        cookTime: 50,
        servings: 5,
        difficulty: "Facile",
        ingredients: [
            { name: "Travers de porc (costelinha) en petits morceaux ou porc confit (carne de lata)", quantity: "600g" },
            { name: "Fubá de milho (semoule très fine de maïs jaune ou polenta fine)", quantity: "100g (env. 5 c.à.s)" },
            { name: "Feuilles de couve mineira (ou chou kale / feuilles de blettes) déchirées ou émincées", quantity: "200g" },
            { name: "Oignon jaune finement haché", quantity: "1 gros" },
            { name: "Gousses d'ail écrasées", quantity: "5" },
            { name: "Œufs frais (optionnel, pochés directement dans le bouillon brûlant)", quantity: "2" },
            { name: "Saindoux ou huile végétale", quantity: "2 c.à.s" },
            { name: "Eau chaude", quantity: "1.4L" },
            { name: "Ciboule fraîche, sel marin, poivre noir et pointe de piment doux", quantity: "Au goût" }
        ],
        utensils: ["Grande cocotte à fond épais", "Bol et fouet pour délayer le fubá", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Dorure du porc : Assaisonner les morceaux de travers de porc (ou carne de lata) avec la moitié de l'ail, du sel et du poivre. Les faire dorer longuement dans la cocotte avec 2 c.à.s de graisse ou d'huile pendant 12 minutes jusqu'à obtenir une belle croûte ambrée.", duration: 12 },
            { order: 2, description: "Bouillon riche maison : Ajouter l'oignon et le reste d'ail, faire revenir 3 minutes. Mouiller avec 1,2 L d'eau chaude en grattant bien les sucs dorés, couvrir et laisser mijoter 25 minutes jusqu'à ce que la viande soit tendre et le bouillon très parfumé.", duration: 25 },
            { order: 3, description: "Liaison veloutée au fubá : Délayer le fubá (semoule fine de maïs) dans les 200 ml d'eau froide restants à l'aide d'un fouet. Verser ce mélange en mince filet dans le bouillon frémissant tout en remuant sans cesse pour éviter les grumeaux.", duration: 5 },
            { order: 4, description: "Cuisson crémeuse : Baisser à feu doux et laisser cuire doucement 15 minutes en remuant régulièrement le fond : le maïs gonfle et transforme le bouillon en une crème dorée fluide et soyeuse.", duration: 15 },
            { order: 5, description: "Ajout du chou couve et des œufs : Incorporer la couve (ou chou kale) déchirée à la main. Laisser frémir 4 minutes. Selon la coutume d'Ouro Preto, on peut casser 2 œufs dans le velouté frémissant et laisser pocher 3 minutes sans remuer. Servir brûlant avec de la ciboule et un filet d'huile pimentée.", duration: 5 }
        ],
        suggestedAccompaniments: ["Pain rustique grillé", "Huile pimentée (Azeite de pimenta)", "Torresmo (poitrine de porc croustillante)"],
        practicalTips: [
            "Délayez TOUJOURS le fubá (ou la polenta fine) dans de l'eau froide avant de l'incorporer : c'est la garantie zéro grumeau.",
            "Hors du Brésil, le chou kale (nervure retirée) ou les feuilles de blettes vertes remplacent idéalement la couve mineira."
        ],
        intro: "La soupe historique d'Ouro Preto : un bouillon velouté de semoule fine de maïs doré, enrichi de porc mijoté et de rubans de chou couve.",
        description: "Originaire des montagnes brumeuses d'Ouro Preto au Minas Gerais, le Bambá de Couve est un témoignage émouvant de la résilience culinaire afro-brésilienne à l'époque coloniale. Né dans les senzalas (quartiers d'esclaves), ce plat tire son nom d'une racine linguistique bantoue (« mbamba » / bouillie riche). Les cuisinières africaines transformaient un simple bouillon d'os de porc, quelques cuillères de farine de maïs (fubá) et des feuilles de couve du potager en un velouté d'une richesse extraordinaire, capable de réchauffer les nuits froides des hauts plateaux miniers.",
        tags: ["viande"],
        aliases: ["Soupe Bambá d'Ouro Preto", "Caldo de Fubá com Couve"]
    },
    {
        id: "carne-de-lata",
        title: "Carne de Lata (Porc Confit Traditionnel Mineiro)",
        origin: "Brésil (Minas Gerais)",
        region: "Amérique du Sud",
        image: "/images/carne de lata.jxl",
        prepTime: 25,
        cookTime: 90,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Échine, épaule ou travers de porc charnus coupés en gros cubes (4-5 cm)", quantity: "1.2kg" },
            { name: "Saindoux de porc pur (Banha de porco — ou graisse de canard en équivalent)", quantity: "500g" },
            { name: "Gousses d'ail écrasées en pâte", quantity: "8" },
            { name: "Jus de citron vert frais (ou vinaigre de canne)", quantity: "2 c.à.s" },
            { name: "Colorau (poudre d'urucum) ou paprika doux", quantity: "1 c.à.s" },
            { name: "Feuilles de laurier", quantity: "3" },
            { name: "Grains de poivre noir concassés et coriandre moulue", quantity: "1 c.à.c de chaque" },
            { name: "Gros sel marin", quantity: "1.5 c.à.s" },
            { name: "Eau", quantity: "200ml" }
        ],
        utensils: ["Cocotte en fonte lourde", "Écumoire", "Bocal en verre stérilisé (si conservation en confit)"],
        steps: [
            { order: 1, description: "Marinade rustique à l'ail : Dans un plat, masser les gros cubes de porc avec la pâte d'ail, le gros sel, le poivre concassé, la coriandre, le colorau, les feuilles de laurier et le jus de citron vert. Laisser mariner au frais 2 heures (ou une nuit entière).", duration: 20 },
            { order: 2, description: "Pré-cuisson fondante : Déposer la viande marinée dans la cocotte avec les 200 ml d'eau. Couvrir et laisser mijoter à feu moyen-doux pendant 35 minutes jusqu'à évaporation complète de l'eau : la chair s'attendrit en profondeur.", duration: 35 },
            { order: 3, description: "Confit lent dans la banha : Ajouter le saindoux (banha de porco) dans la cocotte afin qu'il fonde et baigne presque entièrement la viande. Baisser à feu très doux et laisser confire doucement à découvert pendant 45 à 55 minutes en retournant les morceaux de temps en temps : ils doivent devenir dorés-acajou dehors et fondants à la fourchette dedans.", duration: 50 },
            { order: 4, description: "Dégustation ou mise en bocal : Égoutter les morceaux dorés pour les servir immédiatement bien chauds et croustillants. Pour la conservation traditionnelle (« na lata »), placer la viande dans un bocal propre et couvrir intégralement de sa graisse filtrée tiède : une fois figée au frais, elle se conserve plusieurs semaines et parfume tous vos plats !", duration: 10 }
        ],
        suggestedAccompaniments: ["Farofa de manioc croquante", "Haricots noirs ou Feijão Tropeiro", "Riz blanc, chou couve sauté et manioc bouilli"],
        practicalTips: [
            "Pas de saindoux (banha) chez votre boucher ? La graisse de canard confite donne un résultat tout aussi somptueux, ou utilisez de la poitrine de porc bien grasse coupée en dés qui rendra son propre gras pendant la cuisson lente.",
            "Ne jetez jamais le saindoux parfumé en fin de cuisson : filtrez-le et utilisez une cuillère pour faire revenir votre riz, vos haricots ou votre Bambá de Couve !"
        ],
        intro: "Le secret ancestral des fermes du Minas Gerais : morceaux de porc marinés à l'ail et lentement confits dans leur graisse dorée jusqu'au fondant absolu.",
        description: "Avant l'arrivée de l'électricité et des réfrigérateurs dans les fermes rurales du Brésil intérieur, la « Carne de Lata » (littéralement « viande en boîte ») était la technique géniale de conservation du porc — cousine directe du confit du Sud-Ouest français et des salaisons d'Afrique et des Caraïbes. Après l'abattage familial, la viande était généreusement frottée d'ail et de sel, longuement confite puis immergée dans sa propre graisse (banha) au fond de grandes boîtes métalliques scellées. Aujourd'hui encore, la Carne de Lata est vénérée comme un mets gastronomique au parfum rustique incomparable.",
        tags: ["viande"],
        aliases: ["Porco na Lata", "Confit de porc mineiro"]
    },
    {
        id: "canjiquinha-costelinha",
        title: "Canjiquinha com Costelinha",
        origin: "Brésil (Minas Gerais)",
        region: "Amérique du Sud",
        image: "/images/canjiquinha costelinha.jpg",
        prepTime: 25,
        cookTime: 55,
        servings: 6,
        difficulty: "Facile",
        ingredients: [
            { name: "Canjiquinha / Quirera de milho (maïs concassé — ou polenta gros grain en équivalent)", quantity: "400g" },
            { name: "Travers de porc (costelinha suína) découpés en morceaux", quantity: "1kg" },
            { name: "Poitrine fumée (bacon) ou saucisse fumée en dés (facultatif)", quantity: "100g" },
            { name: "Oignons jaunes hachés", quantity: "2" },
            { name: "Tomates bien mûres concassées", quantity: "2" },
            { name: "Gousses d'ail pilées", quantity: "5" },
            { name: "Colorau (urucum / rocou) ou paprika doux", quantity: "1 c.à.s" },
            { name: "Jus de citron vert frais", quantity: "1/2 citron vert" },
            { name: "Feuilles de laurier et branche de thym", quantity: "2 feuilles + 1 branche" },
            { name: "Cheiro-verde (ciboule et persil plat ciselés)", quantity: "1 bouquet" },
            { name: "Eau bouillante", quantity: "1.6L" },
            { name: "Huile végétale, sel marin et poivre noir", quantity: "2 c.à.s huile, au goût" }
        ],
        utensils: ["Cocotte-minute ou grande marmite en fonte", "Passoire fine pour rincer le maïs", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Marinade des travers et rinçage du maïs : Frotter la costelinha avec la moitié de l'ail, le jus de citron vert, du sel et du poivre ; laisser reposer 20 minutes. Rincer soigneusement la canjiquinha (ou polenta gros grain) à l'eau froide puis égoutter.", duration: 15 },
            { order: 2, description: "Caramélisation des travers de porc : Dans la marmite avec un filet d'huile (et le bacon si utilisé), faire dorer les morceaux de costelinha sur toutes les faces pendant 10 minutes jusqu'à formation d'une belle croûte dorée au fond.", duration: 10 },
            { order: 3, description: "Refogado aromatique : Ajouter les oignons, le reste d'ail, le colorau et les tomates concassées. Faire revenir 5 minutes en grattant les sucs dorés du fond.", duration: 5 },
            { order: 4, description: "Cuisson crémeuse du maïs : Verser la canjiquinha rincée dans la marmite, ajouter le laurier, le thym et couvrir avec 1,4 L d'eau bouillante. Cuire 25 minutes à la cocotte-minute (ou 40 à 45 minutes à feu doux en marmite classique, en remuant régulièrement et en ajoutant un peu d'eau chaude si besoin) jusqu'à ce que la viande se détache de l'os et que le maïs devienne fondant et crémeux.", duration: 40 },
            { order: 5, description: "Finition généreuse : Rectifier le sel et le poivre, parsemer abondamment de cheiro-verde frais et servir fumant dans de grands bols creux.", duration: 3 }
        ],
        suggestedAccompaniments: ["Chou couve sauté à l'ail", "Sauce pimentée maison (Molho de pimenta)", "Pain de maïs rustique"],
        practicalTips: [
            "Introuvable hors du Brésil ? La polenta gros grain (semoule de maïs grossière) ou les grits américains remplacent admirablement la canjiquinha — réduisez simplement le temps de cuisson en marmite ouverte à 25 minutes.",
            "En refroidissant, la canjiquinha épaissit naturellement : ajoutez une louche d'eau chaude en la réchauffant pour retrouver toute son onctuosité."
        ],
        intro: "L'étreinte réconfortante des dimanches du Minas Gerais : maïs concassé fondant mijoté longuement avec des travers de porc dorés au rocou.",
        description: "Également appelée « Quirera » dans le Sud ou « Xerém » dans le Nordeste (un mot d'origine africaine !), la Canjiquinha com Costelinha est un pilier de la cuisine familiale brésilienne. Dès l'époque coloniale, le maïs concassé au pilão (grand mortier en bois) par les populations afro-brésiliennes et rurales constituait une base nourrissante et économique. Mijoté lentement avec des travers de porc bien caramélisés dans leur jus d'ail et de rocou, le maïs libère un amidon doré qui enveloppe chaque bouchée d'une douceur rustique irrésistible.",
        tags: ["viande"],
        aliases: ["Quirera com Costelinha", "Xerém com Costelinha"]
    },
    {
        id: "matoutou-crabe",
        title: "Matoutou de Crabe (Antilles)",
        origin: "Martinique / Guadeloupe",
        region: "Caraïbes et Antilles",
        image: "/images/matoutou crabe.png",
        prepTime: 40,
        cookTime: 45,
        servings: 6,
        difficulty: "Difficile",
        ingredients: [
            { name: "Crabes de terre nettoyés (Mantou — ou crabes bleus / tourteaux découpés en équivalent)", quantity: "6 à 8 crabes (env. 1.5kg)" },
            { name: "Riz long grain rincé", quantity: "400g" },
            { name: "Cive (oignon-pays / oignons nouveaux) ciselée", quantity: "1 beau bouquet" },
            { name: "Oignon jaune et gousses d'ail hachés", quantity: "1 oignon + 6 gousses" },
            { name: "Piments végétariens antillais (ou poivron doux finement haché)", quantity: "4" },
            { name: "Tomates bien mûres concassées", quantity: "3" },
            { name: "Poudre à colombo (ou curry doux + 1/2 c.à.c de cumin et coriandre)", quantity: "2 c.à.s" },
            { name: "Graines de bois d'Inde (piment de la Jamaïque) et clous de girofle", quantity: "4 baies + 2 clous" },
            { name: "Thym frais, persil plat et feuilles de laurier", quantity: "1 bouquet garni" },
            { name: "Jus de citrons verts frais", quantity: "2 citrons verts" },
            { name: "Piment fort antillais entier (Bonda man jak / Habanero)", quantity: "1" },
            { name: "Huile de rocou (ou huile végétale + 1 c.à.c de paprika doux)", quantity: "4 c.à.s" },
            { name: "Eau chaude, sel marin et poivre noir", quantity: "850ml, au goût" }
        ],
        utensils: ["Grande marmite large ou faitout en fonte", "Grand couteau pour casser légèrement les pinces", "Spatule en bois"],
        steps: [
            { order: 1, description: "Marinade créole des crabes : Couper les crabes nettoyés en deux, casser légèrement les grosses pinces au dos d'un couteau pour faciliter la diffusion des sucs (et conserver précieusement le corail/graisse jaune dans un bol). Mariner les crabes 30 minutes avec le jus d'un citron vert, la moitié de l'ail, du sel et du poivre.", duration: 30 },
            { order: 2, description: "Saisie des aromates et épices : Dans la grande marmite, chauffer l'huile de rocou. Faire revenir les crabes marinés 5 minutes à feu vif jusqu'à ce que les carapaces rougissent, puis ajouter la cive, l'oignon, le reste d'ail, les piments végétariens, le thym et le persil.", duration: 8 },
            { order: 3, description: "Le parfum du colombo et du bois d'Inde : Ajouter les tomates concassées, la poudre à colombo, les baies de bois d'Inde écrasées, les clous de girofle et le laurier. Mélanger 3 minutes puis verser la graisse/corail réservée et 850 ml d'eau chaude. Laisser mijoter 12 minutes à couvert pour obtenir un bouillon marin rouge-doré intense.", duration: 15 },
            { order: 4, description: "Cuisson du riz dans les sucs de crabe : Verser le riz rincé directement dans la marmite autour des crabes, déposer le piment fort entier à la surface sans le crever. Porter à frémissement, couvrir hermétiquement et laisser cuire à feu très doux pendant 18 à 20 minutes jusqu'à absorption complète du bouillon.", duration: 20 },
            { order: 5, description: "Finition au citron vert : Retirer délicatement le piment entier, arroser du jus du second citron vert et laisser reposer 5 minutes hors du feu avant de servir au centre de la table.", duration: 5 }
        ],
        suggestedAccompaniments: ["Avocat frais en tranches (Féroce d'avocat)", "Sauce chien maison", "Quartiers de citron vert et jus local frais"],
        practicalTips: [
            "Hors des Antilles, les crabes de terre (mantou) sont introuvables : remplacez-les par des crabes bleus, des étrilles ou des tourteaux frais/surgelés découpés, qui offrent un jus tout aussi parfumé.",
            "Ne percez pas le piment fort antillais pendant la cuisson : il diffuse son parfum fruité unique dans le riz, et chacun pourra l'écraser dans son assiette selon sa tolérance."
        ],
        intro: "Le festin sacré de Pâques en Martinique et en Guadeloupe : crabes parfumés au colombo, bois d'Inde et cive, mijotés directement avec un riz doré au rocou.",
        description: "Le Matoutou (ou Matété en Guadeloupe) est le plat mythique du dimanche et du lundi de Pâques aux Antilles françaises. Après les quarante jours de Carême, familles et amis se rassemblent sur les plages sous les raisiniers autour d'une marmite fumante de crabes de terre longuement « blanchis » et nourris aux fruits tropicaux avant la fête. Son nom dériverait du kali'na amérindien, tandis que sa technique de riz cuit dans un bouillon épicé au rocou et aux crustacés reflète la rencontre fertile entre les héritages amérindiens, africains (cousin du Thieboudienne) et indiens (colombo).",
        tags: ["poisson-fruits-de-mer"],
        aliases: ["Matété de Crabe", "Riz au crabe antillais"]
    },
    {
        id: "dombre-haricot-rouge",
        title: "Dombré aux Haricots Rouges",
        origin: "Guadeloupe / Martinique",
        region: "Caraïbes et Antilles",
        image: "/images/dombre haricot rouge,.jpg",
        prepTime: 30,
        cookTime: 65,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Haricots rouges secs (trempés toute une nuit — ou 600g déjà cuits en version rapide)", quantity: "400g secs" },
            { name: "Queue de cochon salée (groin) dessalée — ou poitrine fumée / jarret demi-sel en équivalent", quantity: "350g" },
            { name: "Farine de blé (pour les boulettes dombrés)", quantity: "250g" },
            { name: "Eau tiède (pour la pâte à dombrés)", quantity: "120ml" },
            { name: "Cive (oignon-pays / ciboule) et oignon jaune ciselés", quantity: "4 tiges + 1 oignon" },
            { name: "Gousses d'ail écrasées", quantity: "5" },
            { name: "Piments végétariens antillais (ou poivron doux finement haché)", quantity: "3" },
            { name: "Tomate mûre concassée et concentré de tomate", quantity: "2 tomates + 1 c.à.s" },
            { name: "Thym frais, persil plat et 2 feuilles de bois d'Inde (ou 1 laurier + 1 pincée quatre-épices)", quantity: "1 bouquet garni" },
            { name: "Piment fort antillais entier (facultatif)", quantity: "1" },
            { name: "Huile végétale, sel marin et poivre noir", quantity: "2 c.à.s huile, au goût" }
        ],
        utensils: ["Grande cocotte en fonte", "Saladier pour pétrir les dombrés", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Dessalage et pré-cuisson des haricots : Faire blanchir la queue de cochon salée (ou poitrine demi-sel) 10 minutes dans l'eau bouillante puis égoutter. Dans la cocotte, couvrir les haricots rouges trempés et la viande avec 1,5 L d'eau fraîche et le bouquet garni (thym, bois d'Inde). Cuire 40 minutes jusqu'à ce que les haricots soient tendres.", duration: 40 },
            { order: 2, description: "Façonnage des boulettes « dombrés » : Pendant la cuisson des haricots, mélanger la farine avec 1/2 c.à.c de sel et verser progressivement les 120 ml d'eau tiède. Pétrir 3 minutes jusqu'à obtenir une pâte souple et non collante. Rouler entre vos paumes de petites boules de la taille d'une bille (1,5 à 2 cm), puis les fariner légèrement pour qu'elles ne collent pas.", duration: 15 },
            { order: 3, description: "Roussi créole aux aromates : Dans une petite poêle avec 2 c.à.s d'huile, faire suer 4 minutes la cive, l'oignon, l'ail, les piments végétariens, les tomates concassées et le concentré de tomate. Verser cette base rouge parfumée directement dans la cocotte de haricots.", duration: 6 },
            { order: 4, description: "Cuisson des dombrés dans la sauce : Porter le bouillon de haricots à frémissement doux. Plonger les boulettes de pâte une à une dans la marmite, poser le piment fort entier dessus, puis laisser mijoter 20 à 25 minutes à feu doux en remuant délicatement de temps en temps : la farine des dombrés va naturellement épaissir le jus en une sauce veloutée couleur acajou.", duration: 22 },
            { order: 5, description: "Service convivial : Retirer le piment entier, rectifier l'assaisonnement, parsemer de persil et cive fraîche, et servir fumant dans des assiettes creuses.", duration: 3 }
        ],
        suggestedAccompaniments: ["Tranches d'avocat frais", "Chiquetaille de morue ou poisson grillé", "Un trait de citron vert au moment de servir"],
        practicalTips: [
            "Pas de queue de cochon salée chez votre boucher ? La poitrine fumée ou un petit jarret demi-sel donne un résultat délicieux — et pour une version 100% végétarienne, remplacez la viande par 1 c.à.c de paprika fumé et des champignons dorés.",
            "Façonnez les dombrés de petite taille (comme des billes) : ils gonflent en cuisant et cuisent ainsi parfaitement à cœur tout en liant la sauce."
        ],
        intro: "Le plat-réconfort absolu de Guadeloupe et de Martinique : petites boulettes de pâte fondantes mijotées dans un ragoût velouté de haricots rouges, cive et bois d'Inde.",
        description: "Le Dombré aux Haricots Rouges est l'un des trésors les plus tendres de la cuisine familiale antillaise, particulièrement emblématique de la Guadeloupe. Cousin caribéen des dumplings africains-américains et des boulettes de farine cuites au bouillon d'Afrique de l'Ouest, le dombré incarne l'ingéniosité des cuisines créoles capables de transformer des ingrédients simples — farine, haricots rouges, salaisons et herbes du jardin créole — en un plat complet d'une onctuosité royale, partagé les soirs de pluie ou les dimanches en famille.",
        tags: ["viande"],
        aliases: ["Dombrés aux pois rouges", "Boulettes créoles aux haricots rouges"]
    },
    {
        id: "blue-drawers-duckunoo",
        title: "Blue Drawers / Duckunoo (Pudding Jamaïcain)",
        origin: "Jamaïque",
        region: "Caraïbes et Antilles",
        image: "/images/blue drawers duckunoo.avif",
        prepTime: 35,
        cookTime: 55,
        servings: 6,
        difficulty: "Moyen",
        ingredients: [
            { name: "Patate douce fraîchement râpée finement", quantity: "400g" },
            { name: "Banane verte (ou banane plantain verte) râpée finement (optionnel, ou 100g de patate douce en plus)", quantity: "150g" },
            { name: "Semoule fine de maïs jaune (Cornmeal)", quantity: "150g" },
            { name: "Farine de blé (ou farine de riz pour version sans gluten)", quantity: "60g" },
            { name: "Lait de coco riche", quantity: "350ml" },
            { name: "Sucre brun (cassonade ou muscovado)", quantity: "140g" },
            { name: "Beurre fondu (ou huile de coco fondue)", quantity: "50g" },
            { name: "Raisins secs (idéalement trempés 15 min dans 2 c.à.s de rhum ambré ou jus d'orange)", quantity: "80g" },
            { name: "Cannelle moulue, noix de muscade fraîchement râpée et piment de la Jamaïque (Allspice)", quantity: "1 c.à.c cannelle + 1/2 c.à.c muscade + 1/2 c.à.c allspice" },
            { name: "Extrait de vanille pure et pincée de sel fin", quantity: "1.5 c.à.c vanille + 1/2 c.à.c sel" },
            { name: "Feuilles de bananier assouplies à la flamme (ou papier sulfurisé + papier aluminium)", quantity: "6 carrés de 30x30cm" }
        ],
        utensils: ["Râpe fine ou robot râpeur", "Ficelle de cuisine", "Grande marmite d'eau bouillante ou cuit-vapeur"],
        steps: [
            { order: 1, description: "Préparation des emballages : Passer rapidement les feuilles de bananier lavées au-dessus d'une flamme ou dans l'eau bouillante 10 secondes pour qu'elles deviennent souples sans casser (si vous n'avez pas de feuilles de bananier, préparez 6 rectangles de papier sulfurisé doublés de papier aluminium).", duration: 10 },
            { order: 2, description: "La pâte parfumée aux épices : Dans un grand saladier, mélanger la patate douce râpée, la banane verte râpée, la semoule de maïs jaune, la farine, le sucre brun, le sel, la cannelle, la muscade et le piment de la Jamaïque (allspice).", duration: 10 },
            { order: 3, description: "Hydratation au lait de coco : Verser le lait de coco, le beurre (ou huile de coco) fondu, la vanille et les raisins secs. Bien mélanger jusqu'à obtenir une pâte épaisse, souple et homogène (elle doit tenir sur une cuillère sans couler).", duration: 5 },
            { order: 4, description: "Façonnage des paquets « Tie-a-Leaf » : Déposer 3 grosses cuillères à soupe de pâte au centre de chaque feuille. Rabattre les côtés en rectangle serré (en laissant un léger espace pour le gonflement) et ficeler solidement comme un petit paquet cadeau (ou bien replier le papier cuisson + alu).", duration: 10 },
            { order: 5, description: "Cuisson pochée ou vapeur : Plonger les paquets dans une grande marmite d'eau bouillante (ou les déposer dans un panier vapeur) pendant 45 à 55 minutes jusqu'à ce qu'ils soient fermes au toucher. Laisser tiédir 15 minutes avant de déballer et trancher ce pudding fondant aux arômes d'îles !", duration: 50 }
        ],
        suggestedAccompaniments: ["Un peu de crème de coco fraîche", "Thé noir jamaïcain à la cannelle ou chocolat chaud épicé", "Fruits tropicaux frais"],
        practicalTips: [
            "Pas de feuilles de bananier sous la main ? L'astuce de la diaspora jamaïcaine : enveloppez chaque portion dans du papier sulfurisé puis dans du papier aluminium bien scellé, et cuisez à la vapeur 50 minutes.",
            "Le piment de la Jamaïque (allspice) se remplace aisément par un mélange quatre-épices (cannelle, muscade, clou de girofle)."
        ],
        intro: "Un pudding sucré-épicé à la patate douce, maïs jaune et lait de coco cuit à l'étouffée en feuille de bananier : l'héritage akan vivant de la Jamaïque.",
        description: "Appelé « Duckunoo », « Tie-a-Leaf » ou affectueusement « Blue Drawers » en Jamaïque, ce gâteau cuit en papillote porte dans son nom même la mémoire de l'Afrique de l'Ouest : il descend directement du « Dokonon » (ou Kenkey / Aboloo) des peuples Akan du Ghana et de Côte d'Ivoire ! Arrivé dans les Caraïbes aux XVIIe-XVIIIe siècles, ce savoir-faire de cuisson à l'étouffée en feuilles a épousé le lait de coco, la cassonade, la patate douce et le piment de la Jamaïque pour devenir l'une des douceurs les plus emblématiques du patrimoine afro-caribéen.",
        tags: ["sucre", "vegetarien"],
        aliases: ["Duckunoo", "Tie-a-Leaf", "Dukunoo", "Dokonon (héritage Akan)"]
    },
    {
        id: "fufu-de-platano",
        title: "Fufú de Plátano (Cuba)",
        origin: "Cuba",
        region: "Caraïbes et Antilles",
        image: "/images/fufu de platano.jpg",
        prepTime: 15,
        cookTime: 30,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Bananes plantains vertes (pour la tenue)", quantity: "3 grandes" },
            { name: "Banane plantain mi-mûre (pintón, peau jaune ferme pour une touche douce)", quantity: "1 grande" },
            { name: "Chicharrones de porc croustillants (ou poitrine de porc fraîche/fumée en petits dés grillés)", quantity: "200g" },
            { name: "Oignon jaune finement émincé", quantity: "1 moyen" },
            { name: "Gousses d'ail écrasées en purée", quantity: "5" },
            { name: "Saindoux de porc (Manteca) ou huile d'olive + 1 noix de beurre", quantity: "3 c.à.s" },
            { name: "Jus de citron vert (ou jus d'orange amère cubaine)", quantity: "2 c.à.s" },
            { name: "Sel marin et poivre noir", quantity: "Au goût" }
        ],
        utensils: ["Grande casserole", "Poêle pour le mojo et les chicharrones", "Pilon ou presse-purée manuel"],
        steps: [
            { order: 1, description: "Cuisson des bananes plantains : Éplucher les plantains verts et le plantain mi-mûr, puis les couper en gros tronçons. Les plonger dans une casserole d'eau bouillante salée avec 1 filet de jus de citron vert (pour éviter qu'ils noircissent) et cuire 20 à 25 minutes jusqu'à ce qu'ils s'écrasent facilement à la fourchette.", duration: 25 },
            { order: 2, description: "Les chicharrones dorés : Pendant ce temps, faire griller lentement dans une poêle les dés de poitrine de porc salés (ou réchauffer des chicharrones) jusqu'à ce qu'ils soient bien dorés et ultra-croustillants. Les retirer à l'écumoire en gardant 3 c.à.s de gras parfumé dans la poêle.", duration: 12 },
            { order: 3, description: "Le mojo criollo à l'ail : Dans ce gras chaud (ou dans l'huile d'olive), faire fondre à feu doux l'oignon émincé et l'ail écrasé pendant 4 minutes sans les brûler, puis déglacer hors du feu avec le reste de jus de citron vert (ou d'orange amère).", duration: 5 },
            { order: 4, description: "Écrasage rustique (le Fufú) : Égoutter les plantains bien chauds en gardant 150 ml d'eau de cuisson. Les écraser aussitôt au pilon ou au presse-purée en incorporant le mojo chaud à l'ail et un peu d'eau de cuisson par petites touches jusqu'à obtenir une purée rustique, souple et soyeuse.", duration: 5 },
            { order: 5, description: "Mariage croustillant : Incorporer les deux tiers des chicharrones concassés dans le fufú chaud, rectifier le sel, mouler en dôme généreux et parsemer du reste des chicharrones croustillants sur le dessus. Servir immédiatement !", duration: 3 }
        ],
        suggestedAccompaniments: ["Porc rôti au mojo (Lechón asado)", "Haricots noirs cubains (Frijoles negros)", "Salade d'avocat et oignons rouges au citron vert"],
        practicalTips: [
            "L'équilibre 3 plantains verts + 1 plantain mi-mûr (pintón) est le secret des grand-mères de La Havane : le vert donne la tenue et le mi-mûr apporte une douceur subtile.",
            "Pour une version sans porc ou végétarienne, remplacez les chicharrones par des dés de tofu fumé ou d'oignons frits ultra-croustillants revenus à l'huile d'olive et à l'ail."
        ],
        intro: "Le pont vivant entre le Golfe de Guinée et La Havane : purée rustique de plantains chauds arrosée d'un mojo à l'ail et parsemée de chicharrones croustillants.",
        description: "Le Fufú de Plátano cubain porte fièrement son nom africain inchangé depuis des siècles : hérité directement du Fufu / Foutou des peuples Akan, Yoruba et Kongo arrivés à Cuba, il est le cousin proche du Mangú dominicain et du Mofongo portoricain. À Cuba, les plantains bouillis et pilés rencontrent le « mojo criollo » parfumé à l'ail, à l'oignon et aux agrumes, et la texture irrésistible des chicharrones dorés. C'est un monument de la cuisine afro-cubaine, à la fois humble, généreux et inoubliable.",
        tags: ["viande"],
        aliases: ["Fufú Cubano", "Machuquillo"]
    },
    {
        id: "ajiaco-criollo",
        title: "Ajiaco Criollo (Grand Pot-au-Feu Cubain)",
        origin: "Cuba",
        region: "Caraïbes et Antilles",
        image: "/images/ajiaco criollo.webp",
        prepTime: 35,
        cookTime: 90,
        servings: 8,
        difficulty: "Moyen",
        ingredients: [
            { name: "Viande de bœuf à mijoter (paleron ou plat-de-côtes — ou tasajo dessalé en tradition)", quantity: "500g" },
            { name: "Travers ou épaule de porc en morceaux (plus 100g de poitrine fumée pour rappeler le tasajo)", quantity: "500g" },
            { name: "Manioc (Yuca) pelé et coupé en gros tronçons", quantity: "350g" },
            { name: "Malanga (taro — ou pommes de terre farineuses Bintje en équivalent)", quantity: "350g" },
            { name: "Boniato (patate douce blanche — ou patate douce classique)", quantity: "300g" },
            { name: "Courge calabaza (ou potimarron / butternut) en gros cubes", quantity: "350g" },
            { name: "Bananes plantains vertes et 1 banane plantain mi-mûre en tronçons épais", quantity: "2 vertes + 1 mi-mûre" },
            { name: "Épis de maïs doux coupés en tronçons de 4 cm", quantity: "2 épis" },
            { name: "Oignon jaune, poivron vert (ají cachucha ou doux) et gousses d'ail hachés", quantity: "1 oignon + 1 poivron + 5 gousses" },
            { name: "Purée de tomates (ou tomates concassées)", quantity: "200ml" },
            { name: "Cumin moulu et origan séché", quantity: "1 c.à.c de chaque" },
            { name: "Jus de citrons verts frais (indispensable en final)", quantity: "2 citrons verts" },
            { name: "Huile végétale, eau (2,5 L), sel marin et poivre noir", quantity: "3 c.à.s huile, au goût" }
        ],
        utensils: ["Très grande marmite ou faitout (6 L minimum)", "Poêle pour le sofrito", "Louche"],
        steps: [
            { order: 1, description: "Bouillon profond des viandes : Dans la grande marmite, couvrir les morceaux de bœuf, de porc et de poitrine fumée avec 2,5 L d'eau froide et un peu de sel. Porter à ébullition, écumer soigneusement, puis laisser mijoter à couvert pendant 40 minutes pour bâtir un bouillon riche et naturel sans aucun cube.", duration: 40 },
            { order: 2, description: "Le sofrito cubain : Dans une poêle avec 3 c.à.s d'huile, faire revenir l'oignon, le poivron haché et l'ail 5 minutes. Ajouter la purée de tomates, le cumin et l'origan, cuire 5 minutes et verser ce sofrito parfumé dans la marmite de viandes.", duration: 10 },
            { order: 3, description: "Premier ajout des viandas fermes : Incorporer dans le bouillon frémissant les tronçons de maïs, le manioc (yuca) et les plantains verts. Laisser cuire 15 minutes à feu moyen.", duration: 15 },
            { order: 4, description: "Second ajout des tubercules fondants : Ajouter la malanga (ou pommes de terre farineuses), le boniato (patate douce), la courge calabaza et le plantain mi-mûr. Poursuivre le mijotage à feu doux 20 à 25 minutes jusqu'à ce que toutes les racines soient tendres.", duration: 25 },
            { order: 5, description: "Velouté naturel et touche de citron vert : Écraser volontairement 2 ou 3 morceaux de courge et de malanga contre la paroi de la marmite pour épaissir le bouillon en un velouté ambré généreux. Hors du feu, presser le jus des citrons verts pour réveiller toute la marmite. Servir brûlant avec des quartiers de citron vert.", duration: 5 }
        ],
        suggestedAccompaniments: ["Riz blanc cubain", "Quartiers de citron vert frais", "Tranches d'avocat mûr"],
        practicalTips: [
            "Introuvable hors de Cuba ? Remplacez le tasajo par du bœuf + un peu de poitrine fumée, la malanga par des pommes de terre farineuses (Bintje) et la calabaza par du potimarron ou de la courge butternut : vous obtiendrez exactement le velouté doré traditionnel.",
            "L'Ajiaco est encore meilleur réchauffé le lendemain, quand tous les amidons des tubercules ont fondu ensemble."
        ],
        intro: "La métaphore vivante de la culture cubaine : un pot-au-feu doré où viandes mijotées, maïs, plantains, manioc et courge fondent dans un bouillon parfumé au citron vert.",
        description: "Pour l'anthropologue cubain Fernando Ortiz, l'Ajiaco Criollo est le symbole même de l'identité cubaine — un « grand chaudron en perpétuelle ébullition » qui unit les racines taïnos (manioc, maïs, courge, piment ají), l'héritage africain (igname, banane plantain, cuisson longue des tubercules ou « viandas ») et les apports espagnols (porc, bœuf, cumin, ail). Préparé dans d'immenses marmites pour les fêtes de quartier et les grandes réunions familiales, l'Ajiaco célèbre le partage, la patience et l'harmonie des saveurs.",
        tags: ["viande"],
        aliases: ["Ajiaco Cubano", "Pot-au-feu créole cubain"]
    },
    {
        id: "mote-de-queso",
        title: "Mote de Queso (Velouté d'Igname au Fromage)",
        origin: "Colombie (Côte Caraïbe : Córdoba & Sucre)",
        region: "Amérique du Sud",
        image: "/images/mote de queso.jpg",
        prepTime: 25,
        cookTime: 45,
        servings: 5,
        difficulty: "Facile",
        ingredients: [
            { name: "Igname fraîche (Ñame espino ou igname blanche — ou pommes de terre farineuses en équivalent)", quantity: "1kg" },
            { name: "Queso costeño en gros dés (ou feta ferme / halloumi salé en équivalent)", quantity: "350g" },
            { name: "Oignons rouges finement hachés", quantity: "2 moyens" },
            { name: "Cebolla larga (oignons nouveaux / ciboule) ciselée", quantity: "3 tiges" },
            { name: "Gousses d'ail écrasées", quantity: "6" },
            { name: "Tomate bien mûre concassée (pour le sofrito)", quantity: "1" },
            { name: "Suero costeño (ou crème fraîche épaisse + 1 c.à.c de jus de citron vert + sel)", quantity: "4 c.à.s" },
            { name: "Jus de citron vert frais", quantity: "1 citron vert" },
            { name: "Feuilles d'épinards frais ou bleo de chupa (optionnel, pour une touche verte)", quantity: "1 petite poignée" },
            { name: "Huile végétale ou beurre, eau (1,4 L), sel marin et poivre noir", quantity: "2 c.à.s, au goût" }
        ],
        utensils: ["Grande marmite à fond épais", "Poêle pour le sofrito", "Cuillère en bois"],
        steps: [
            { order: 1, description: "Préparation de l'igname : Éplucher l'igname (légèrement huiler vos mains si elle est un peu glissante), la rincer à l'eau citronnée et la couper en cubes moyens de 3 cm.", duration: 10 },
            { order: 2, description: "Cuisson veloutée de l'igname : Déposer les cubes d'igname dans la marmite avec 1,4 L d'eau, 2 gousses d'ail écrasées et une pincée de sel (attention, le fromage sera salé !). Porter à ébullition puis cuire 30 à 35 minutes à feu moyen en remuant de temps en temps : la moitié de l'igname doit se défaire naturellement pour créer un velouté blanc épais et soyeux, tandis que quelques morceaux restent fondants.", duration: 32 },
            { order: 3, description: "Le sofrito caribéen : Dans une poêle, chauffer 2 c.à.s d'huile ou de beurre et faire fondre doucement les oignons rouges, la ciboule, les 4 gousses d'ail restantes et la tomate concassée pendant 7 minutes jusqu'à ce qu'ils soient bien dorés et parfumés.", duration: 8 },
            { order: 4, description: "Union du fromage costeño et du sofrito : Verser les trois quarts du sofrito dans le velouté d'igname brûlant (garder un peu pour garnir les bols). Ajouter les dés de queso costeño (ou feta ferme / halloumi) et les feuilles vertes si utilisées. Laisser frémir 5 minutes à feu très doux : le fromage s'attendrit et libère son sel parfumé sans disparaître.", duration: 6 },
            { order: 5, description: "Touche acidulée finale : Hors du feu, incorporer le jus de citron vert et le suero costeño (ou crème fraîche citronnée). Rectifier le poivre et servir immédiatement avec le reste du sofrito sur le dessus.", duration: 3 }
        ],
        suggestedAccompaniments: ["Riz blanc ou riz au coco (Arroz con coco)", "Banane plantain mûre frite (Tajadas)", "Avocat frais en tranches"],
        practicalTips: [
            "Hors de Colombie, l'association igname + feta ferme (ou halloumi en dés) + crème fraîche battue avec un filet de citron vert reproduit avec une fidélité bluffante le mariage queso costeño / suero costeño.",
            "Salez très légèrement l'eau de cuisson au départ : attendez d'avoir ajouté le fromage avant d'ajuster le sel final !"
        ],
        intro: "Le joyau crémeux de la côte Caraïbe colombienne : un velouté soyeux d'igname enrichi de dés fondants de fromage salé et relevé d'un filet de citron vert.",
        description: "Originaire des plaines côtières de Córdoba et Sucre (vallées du Sinú et des Montes de María), le Mote de Queso est l'un des plats végétariens les plus raffinés et emblématiques d'Amérique du Sud. L'igname (ñame) — introduite sur la côte caraïbe colombienne par les communautés afro-descendantes et cultivée dans les palenques libres — forme la colonne vertébrale veloutée de cette soupe, mariée au fromage salé des plaines d'élevage (queso costeño) et au suero fermenté. C'est un plat réconfortant, profondément enraciné dans l'histoire afro-caribéenne et paysanne de la Colombie.",
        tags: ["vegetarien"],
        aliases: ["Mote de Ñame", "Soupe d'igname au fromage costeño"]
    },
    {
        id: "enyucado",
        title: "Enyucado (Gâteau Fondant au Manioc et Coco)",
        origin: "Colombie (Côte Caraïbe / Carthagène & Palenque)",
        region: "Amérique du Sud",
        image: "/images/enyucado.jpg",
        prepTime: 25,
        cookTime: 45,
        servings: 8,
        difficulty: "Facile",
        ingredients: [
            { name: "Manioc frais ou surgelé (Yuca), épluché, fibre retirée et râpé finement", quantity: "800g" },
            { name: "Queso costeño râpé (ou feta ferme dessalée / mozzarella ferme râpée + 1/2 c.à.c sel)", quantity: "250g" },
            { name: "Noix de coco fraîchement râpée (ou noix de coco râpée sèche réhydratée dans un peu de lait)", quantity: "150g" },
            { name: "Lait de coco", quantity: "250ml" },
            { name: "Sucre de canne blond ou panela râpée", quantity: "180g" },
            { name: "Beurre doux fondu (ou huile de coco)", quantity: "80g" },
            { name: "Graines d'anis vert (Anís en grano) légèrement écrasées", quantity: "1.5 c.à.c" },
            { name: "Extrait de vanille (facultatif) et pincée de sel", quantity: "1 c.à.c vanille" }
        ],
        utensils: ["Râpe fine ou mixeur", "Moule carré ou rectangulaire (22x22 cm)", "Saladier et spatule"],
        steps: [
            { order: 1, description: "Préparation du manioc râpé : Préchauffer le four à 180°C et beurrer généreusement un moule carré (ou le chemiser de papier cuisson). Râper finement le manioc (ou le mixer par impulsions avec un peu de lait de coco si vous utilisez du manioc surgelé décongelé) en veillant à retirer la fibre dure centrale.", duration: 15 },
            { order: 2, description: "Infusion rapide des graines d'anis : Faire tiédir 2 minutes le lait de coco avec les graines d'anis écrasées et le sucre pour bien dissoudre le sucre et libérer tout l'arôme anisé.", duration: 5 },
            { order: 3, description: "L'appareil fondant sans gluten : Dans un grand saladier, mélanger le manioc râpé, le fromage râpé, la noix de coco râpée et le beurre fondu. Verser le lait de coco tiède parfumé à l'anis et la vanille, puis mélanger longuement jusqu'à obtenir une pâte épaisse et homogène.", duration: 5 },
            { order: 4, description: "Cuisson dorée et caramélisée : Étaler l'appareil uniformément dans le moule sur 3 à 4 cm d'épaisseur et lisser la surface. Enfourner pendant 40 à 45 minutes jusqu'à ce que le dessus soit joliment doré, légèrement caramélisé sur les bords, et le cœur moelleux-fondant.", duration: 45 },
            { order: 5, description: "Repos et découpe en carrés : Laisser tiédir au moins 20 minutes avant de découper en beaux carrés généreux : l'enyucado se raffermit en refroidissant et révèle un contraste irrésistible entre croûte dorée et cœur fondant sucré-salé.", duration: 20 }
        ],
        suggestedAccompaniments: ["Café noir colombien (Tinto)", "Sorbet ou jus frais de corossol / tamarin", "Crème légère à la vanille"],
        practicalTips: [
            "Hors de Colombie, le manioc surgelé décongelé et mixé finement au robot (sans en faire une bouillie liquide) remplace parfaitement le manioc frais râpé à la main — et le gâteau reste 100% naturellement sans gluten !",
            "Le mariage sucré-salé du fromage et de la noix de coco avec les graines d'anis est la signature des palenqueras de Carthagène : si vous utilisez de la mozzarella douce, ajoutez 1/2 c.à.c de sel fin pour garder cet équilibre magique."
        ],
        intro: "La douceur emblématique des palenqueras de Carthagène : un gâteau sans gluten fondant au manioc râpé, noix de coco, fromage salé et graines d'anis doré au four.",
        description: "L'Enyucado est un trésor pâtissier de la côte Caraïbe colombienne, porté dans les rues colorées de Carthagène des Indes et de Barranquilla sur les plateaux des « palenqueras » (les femmes de San Basilio de Palenque, premier village libre fondé par des Africains marrons en Amérique). Confectionné à partir de manioc râpé (yuca), de lait et pulpe de coco, de fromage costeño et de graines d'anis, ce gâteau dense, parfumé et naturellement sans gluten incarne le génie sucré-salé afro-caribéen.",
        tags: ["sucre", "vegetarien"],
        aliases: ["Torta de Yuca costeña", "Gâteau de manioc caribéen"]
    },
    {
        id: "bissap-sorrel",
        title: "Bissap / Sorrel / Foléré (Élixir d'Hibiscus)",
        origin: "Afrique & Caraïbes (Sénégal, Cameroun, Nigeria, Égypte, Jamaïque)",
        region: "Afrique",
        image: "/images/sorrel.webp",
        prepTime: 15,
        cookTime: 25,
        servings: 8,
        difficulty: "Facile",
        ingredients: [
            { name: "Calices séchés d'hibiscus rouge (Fleurs de Bissap / Flor de Jamaica / Sorrel)", quantity: "120g" },
            { name: "Eau filtrée pure", quantity: "2 litres" },
            { name: "Sucre de canne brut (Panela / Rapadura) ou sucre roux, ajusté au goût", quantity: "140g à 180g" },
            { name: "Feuilles de menthe fraîche (signature ouest-africaine)", quantity: "1 beau bouquet" },
            { name: "Gingembre frais râpé ou en fines tranches", quantity: "4cm" },
            { name: "Jus de citron vert frais (ou jus d'ananas naturel pour la variante Zobo / Côte d'Ivoire)", quantity: "1 citron vert (ou 250ml jus d'ananas)" },
            { name: "Gousse de vanille ou sucre vanillé (option Dakar / Abidjan)", quantity: "1 gousse" },
            { name: "Clous de girofle, bâton de cannelle et baies de piment de la Jamaïque (option caribéenne Sorrel / Zobo)", quantity: "4 clous + 1 bâton + 4 baies" }
        ],
        utensils: ["Grande casserole en inox ou émail (éviter l'aluminium nu)", "Passoire fine ou étamine", "Grande carafe en verre"],
        steps: [
            {
                order: 1,
                stepNumber: 1,
                title: "Rincer rapidement les fleurs d'hibiscus",
                description: "Déposer les calices séchés d'hibiscus dans une passoire et les rincer brièvement à l'eau froide pour retirer la poussière naturelle du séchage au soleil.",
                instruction: "Déposer les calices séchés d'hibiscus dans une passoire et les rincer brièvement à l'eau froide pour retirer la poussière naturelle du séchage au soleil.",
                duration: 2,
                durationMinutes: 2,
                tip: "Ne les laissez pas tremper pendant le rinçage afin de ne pas perdre leurs précieux pigments rouge rubis."
            },
            {
                order: 2,
                stepNumber: 2,
                title: "Infuser l'hibiscus et le gingembre",
                description: "Porter les 2 litres d'eau à frémissement avec le gingembre en tranches (et, pour la version caribéenne Sorrel ou nigériane Zobo, le bâton de cannelle, les clous de girofle et le bois d'Inde). Ajouter les fleurs d'hibiscus, laisser frémir doucement 10 minutes puis couper le feu.",
                instruction: "Porter les 2 litres d'eau à frémissement avec le gingembre en tranches (et, pour la version caribéenne Sorrel ou nigériane Zobo, le bâton de cannelle, les clous de girofle et le bois d'Inde). Ajouter les fleurs d'hibiscus, laisser frémir doucement 10 minutes puis couper le feu.",
                duration: 10,
                durationMinutes: 10,
                tip: "Évitez une ébullition trop longue et violente : une infusion douce préserve la vitamine C, les antioxydants et évite toute astringence amère."
            },
            {
                order: 3,
                stepNumber: 3,
                title: "Parfumer hors du feu à la menthe et vanille",
                description: "Ajouter hors du feu le bouquet de menthe fraîche légèrement froissée et la gousse de vanille fendue. Couvrir la casserole et laisser infuser encore 20 à 30 minutes pour libérer toute la richesse florale.",
                instruction: "Ajouter hors du feu le bouquet de menthe fraîche légèrement froissée et la gousse de vanille fendue. Couvrir la casserole et laisser infuser encore 20 à 30 minutes pour libérer toute la richesse florale.",
                duration: 25,
                durationMinutes: 25,
                tip: "Pour une version ultra-parfumée façon Sorrel de Noël en Jamaïque, laissez macérer toute une nuit au frais avant de filtrer."
            },
            {
                order: 4,
                stepNumber: 4,
                title: "Filtrer et sucrer au sucre de canne brut",
                description: "Filtrer l'infusion rubis à travers une passoire fine ou une étamine en pressant bien les fleurs. Tant que le jus est encore tiède, dissoudre le sucre de canne brut (Panela ou cassonade) en goûtant pour équilibrer l'acidité naturelle de l'hibiscus.",
                instruction: "Filtrer l'infusion rubis à travers une passoire fine ou une étamine en pressant bien les fleurs. Tant que le jus est encore tiède, dissoudre le sucre de canne brut (Panela ou cassonade) en goûtant pour équilibrer l'acidité naturelle de l'hibiscus.",
                duration: 5,
                durationMinutes: 5,
                tip: "Les fleurs infusées ne se jettent pas : hachées et revenues avec oignon et épices, elles font une excellente garniture végétale façon tacos ou confiture !"
            },
            {
                order: 5,
                stepNumber: 5,
                title: "Ajouter le citron vert et servir glacé",
                description: "Une fois le bissap refroidi, incorporer le jus de citron vert (ou le jus d'ananas frais) et placer au réfrigérateur au moins 2 heures. Servir sur de gros glaçons avec un quartier de citron vert.",
                instruction: "Une fois le bissap refroidi, incorporer le jus de citron vert (ou le jus d'ananas frais) et placer au réfrigérateur au moins 2 heures. Servir sur de gros glaçons avec un quartier de citron vert.",
                duration: 120,
                durationMinutes: 120,
                tip: "Le jus de citron vert réveille instantanément la brillance pourpre de l'hibiscus et rehausse sa fraîcheur."
            }
        ],
        suggestedAccompaniments: ["Pastels au poisson ou Accras de morue", "Alloco et brochettes Suya", "Mofogasy ou Chin-Chin"],
        practicalTips: [
            "Même fleur, dix noms à travers le monde : demandez « Bissap » en épicerie ouest-africaine, « Foléré » au Cameroun, « Zobo » au Nigeria, « Sobolo » au Ghana, « Karkadé » en épicerie orientale/égyptienne, « Sorrel » en boutique caribéenne, « Groseille-pays » aux Antilles ou « Flor de Jamaica » en épicerie latino-américaine !",
            "Pour la variante caribéenne (Jamaïque / Trinité), privilégiez gingembre + clou de girofle + cannelle + bois d'Inde ; pour la variante Dakar / Abidjan, privilégiez menthe fraîche + vanille + jus d'ananas.",
            "En sucrant à la Panela (sucre de canne brut non raffiné), vous ajoutez des minéraux naturels et une profondeur caramélisée irrésistible."
        ],
        intro: "Le grand rubis liquide qui unit l'Afrique aux Caraïbes et à l'Amérique latine : Bissap, Foléré, Zobo, Sobolo, Karkadé, Sorrel et Agua de Jamaica en un même héritage.",
        description: "Originaire d'Afrique de l'Ouest et de la vallée du Nil où les pharaons buvaient déjà le « Karkadé », l'oseille de Guinée (Hibiscus sabdariffa) est la reine absolue des boissons du monde noir et de sa diaspora. Appelée « Bissap » au Sénégal et en Côte d'Ivoire, « Dabileni » au Mali, « Wonjo » en Gambie, « Foléré » au Cameroun et au Tchad, « Zobo » au Nigeria et « Sobolo » au Ghana, la fleur rouge a traversé l'Atlantique dans les poches et la mémoire des Africains déportés pour devenir l'indispensable « Sorrel Drink » de Noël en Jamaïque et à Trinité, le sirop de « Groseille-pays » en Guadeloupe, Martinique et Haïti, et l'emblématique « Agua de Jamaica » au Mexique et en Colombie. Riche en antioxydants et désaltérante, chaque gorgée relie quatre continents.",
        tags: ["sucre", "vegetarien", "vegan"],
        aliases: [
            "Sorrel (Jamaïque & Caraïbes)",
            "Foléré (Cameroun / Tchad)",
            "Zobo (Nigeria)",
            "Sobolo (Ghana)",
            "Karkadé (Égypte / Soudan)",
            "Agua de Jamaica (Mexique / Colombie)",
            "Groseille-pays (Antilles / Haïti)",
            "Dabileni (Mali)",
            "Wonjo (Gambie)"
        ],
        relatedRecipes: ["gnamakoudji", "thiakry", "panela-aguapanela"]
    },
    {
        id: "gnamakoudji",
        title: "Gnamakoudji / Tangawisi / Ginger Beer (Jus de Gingembre)",
        origin: "Afrique & Caraïbes (Côte d'Ivoire, Mali, Sénégal, RDC, Jamaïque)",
        region: "Afrique",
        image: "/images/gnamakoudji.webp",
        prepTime: 25,
        cookTime: 0,
        servings: 8,
        difficulty: "Facile",
        ingredients: [
            { name: "Racines de gingembre frais bien fermes et juteuses", quantity: "300g" },
            { name: "Eau filtrée bien fraîche", quantity: "1.8 litre" },
            { name: "Jus de citrons verts frais (et 1 zeste bio non traité)", quantity: "4 citrons verts" },
            { name: "Jus d'ananas frais (ou 200g d'ananas bien mûr mixé — secret d'Abidjan et Kinshasa)", quantity: "300ml" },
            { name: "Sucre de canne brut (Panela / Rapadura) ou miel naturel", quantity: "130g à 160g" },
            { name: "Feuilles de menthe fraîche", quantity: "1/2 bouquet" },
            { name: "Sucre vanillé ou extrait de vanille (facultatif)", quantity: "1 c.à.c" },
            { name: "Clous de girofle ou 1 pointe de poivre noir (option Ginger Beer jamaïcaine)", quantity: "2 clous (facultatif)" }
        ],
        utensils: ["Mixeur puissant (blender)", "Tamis très fin et étamine / sac à lait végétal", "Grande carafe en verre"],
        steps: [
            {
                order: 1,
                stepNumber: 1,
                title: "Nettoyer et découper le gingembre",
                description: "Brosser soigneusement les racines de gingembre sous l'eau fraîche. Les peler légèrement à la petite cuillère (inutile d'enlever toute la peau si le gingembre est bio) puis les couper en rondelles fines.",
                instruction: "Brosser soigneusement les racines de gingembre sous l'eau fraîche. Les peler légèrement à la petite cuillère (inutile d'enlever toute la peau si le gingembre est bio) puis les couper en rondelles fines.",
                duration: 8,
                durationMinutes: 8,
                tip: "Plus les rondelles sont fines, plus le mixeur extrait facilement le jus ardent sans chauffer."
            },
            {
                order: 2,
                stepNumber: 2,
                title: "Mixer le gingembre à froid",
                description: "Placer le gingembre dans le blender avec 500 ml d'eau froide (et l'ananas frais en morceaux si vous utilisez le fruit entier). Mixer à pleine puissance pendant 1 à 2 minutes jusqu'à obtenir une purée fine et fibreuse.",
                instruction: "Placer le gingembre dans le blender avec 500 ml d'eau froide (et l'ananas frais en morceaux si vous utilisez le fruit entier). Mixer à pleine puissance pendant 1 à 2 minutes jusqu'à obtenir une purée fine et fibreuse.",
                duration: 3,
                durationMinutes: 3,
                tip: "Le mixage à froid préserve toute la fraîcheur piquante du gingérol, contrairement au gingembre bouilli qui devient plus doux."
            },
            {
                order: 3,
                stepNumber: 3,
                title: "Laisser macérer pour concentrer l'arôme",
                description: "Verser la purée de gingembre dans un grand récipient avec le reste de l'eau froide (1,3 L) et les feuilles de menthe froissées. Laisser macérer 30 minutes à température ambiante (ou 2 heures au frais pour une force maximale).",
                instruction: "Verser la purée de gingembre dans un grand récipient avec le reste de l'eau froide (1,3 L) et les feuilles de menthe froissées. Laisser macérer 30 minutes à température ambiante (ou 2 heures au frais pour une force maximale).",
                duration: 30,
                durationMinutes: 30,
                tip: "Ajustez la durée de macération selon votre amour du piquant : 20 minutes pour un jus doux, 2 heures pour un vrai Gnamakoudji d'Abidjan !"
            },
            {
                order: 4,
                stepNumber: 4,
                title: "Filtrer finement et presser la pulpe",
                description: "Passer le mélange à travers un tamis fin puis une étamine propre (ou un sac à lait végétal) en pressant fermement la pulpe avec les mains pour extraire jusqu'à la dernière goutte dorée.",
                instruction: "Passer le mélange à travers un tamis fin puis une étamine propre (ou un sac à lait végétal) en pressant fermement la pulpe avec les mains pour extraire jusqu'à la dernière goutte dorée.",
                duration: 6,
                durationMinutes: 6,
                tip: "Zéro gaspillage : congelez la pulpe de gingembre pressée en petits glaçons pour parfumer vos marinades (Poulet Yassa, Kédjénou) ou infusions chaudes."
            },
            {
                order: 5,
                stepNumber: 5,
                title: "Assembler agrumes, ananas et sucre brut",
                description: "Incorporer le jus des citrons verts, le jus d'ananas, la vanille et le sucre de canne brut (Panela ou miel). Remuer jusqu'à dissolution complète et mettre en bouteille bien fraîche.",
                instruction: "Incorporer le jus des citrons verts, le jus d'ananas, la vanille et le sucre de canne brut (Panela ou miel). Remuer jusqu'à dissolution complète et mettre en bouteille bien fraîche.",
                duration: 5,
                durationMinutes: 5,
                tip: "Pensez à secouer doucement la bouteille avant de servir : l'amidon blanc naturel du gingembre se dépose toujours au fond, preuve d'un jus 100 % artisanal !"
            }
        ],
        suggestedAccompaniments: ["Garba ou Attiéké poisson braisé", "Alloco croustillant", "Brochettes Suya ou Grillades Braai"],
        practicalTips: [
            "Le gingembre frais est l'un des ingrédients les plus accessibles au monde : vous pouvez réussir un Gnamakoudji / Tangawisi authentique sur n'importe quel continent sans aucun ingrédient introuvable !",
            "Pour transformer votre Gnamakoudji en véritable « Jamaican Ginger Beer » pétillante, ajoutez un peu d'eau pétillante au service ou laissez fermenter 24–48h avec 1 pincée de levure et de sucre de canne brut.",
            "Si le jus vous semble trop corsé pour les enfants, allongez simplement avec davantage de jus d'ananas frais ou d'eau fraîche."
        ],
        intro: "Le coup de fouet doré qui traverse les continents : Gnamakoudji d'Abidjan, Tangawisi de Kinshasa, Djin-djin de Douala et Ginger Beer de Kingston.",
        description: "« Gnamakoudji » en Côte d'Ivoire, au Mali, au Burkina Faso et au Sénégal (littéralement « eau de gingembre / eau piquante » en dioula et bambara), « Tangawisi » en RD Congo et au Congo-Brazzaville, « Tangawizi » en Afrique de l'Est swahilie, « Djin-djin » au Cameroun, au Togo et au Bénin, jusqu'à la célèbre « Ginger Beer » jamaïcaine et au « Gemmerbier » sud-africain : ce nectar ardent de gingembre frais incarne la vitalité des tropiques. Vendu glacé dans les maquis, les marchés et lors des fêtes familiales, ce tonique naturel digestif et stimulant marie la fougue du gingembre à la douceur solaire de l'ananas, du citron vert et de la menthe.",
        tags: ["sucre", "vegetarien", "vegan"],
        aliases: [
            "Gnamankoudji (Côte d'Ivoire / Mali / Sénégal)",
            "Tangawisi (RD Congo / Congo)",
            "Tangawizi (Afrique de l'Est)",
            "Djin-djin / Djindja (Cameroun / Togo / Bénin)",
            "Ginger Beer (Jamaïque & Caraïbes)",
            "Gemmerbier (Afrique du Sud)"
        ],
        relatedRecipes: ["bissap-sorrel", "thiakry", "panela-aguapanela"]
    },
    {
        id: "panela-aguapanela",
        title: "Panela / Rapadura & Aguapanela (Or Brut de la Canne à Sucre)",
        origin: "Colombie, Brésil, Afrique & Océan Indien (Valorisation de la Canne à Sucre)",
        region: "Amérique du Sud",
        image: "/images/panela.jpg",
        prepTime: 15,
        cookTime: 60,
        servings: 8,
        difficulty: "Moyen",
        ingredients: [
            { name: "Option A (Fabrication de la Panela brute) : Jus de canne à sucre frais pur (Vesou / Guarapo)", quantity: "2 litres (donne env. 250g de panela)" },
            { name: "Option B (Boisson Aguapanela directe) : Panela / Rapadura en bloc ou râpée (ou Sucre Galabé / Jaggery / Muscovado)", quantity: "200g" },
            { name: "Eau filtrée pure (pour l'Aguapanela con Limón)", quantity: "1.5 litre" },
            { name: "Citrons verts frais bien juteux (pour l'Aguapanela glacée ou chaude)", quantity: "3 citrons verts" },
            { name: "Bâton de cannelle et 2 clous de girofle (option chaude andine ou sirop épicé)", quantity: "1 bâton + 2 clous" },
            { name: "Tranche de gingembre frais (option tonique afro-caribéenne)", quantity: "2cm (facultatif)" }
        ],
        utensils: ["Grande casserole large à fond épais (ou bassine en cuivre/inox)", "Écumoire fine", "Spatule en bois robuste", "Moules rectangulaires ou carafe en verre"],
        steps: [
            {
                order: 1,
                stepNumber: 1,
                title: "Filtrer et porter le jus de canne frais à frémissement (Fabrication Panela)",
                description: "Si vous transformez du jus de canne fraîchement pressé (vesou / guarapo), passez-le dans une étamine fine puis versez-le dans une grande casserole large. Portez doucement à ébullition à feu moyen.",
                instruction: "Si vous transformez du jus de canne fraîchement pressé (vesou / guarapo), passez-le dans une étamine fine puis versez-le dans une grande casserole large. Portez doucement à ébullition à feu moyen.",
                duration: 10,
                durationMinutes: 10,
                tip: "Si vous partez déjà d'un pain de Panela, Rapadura ou Sucre Galabé du commerce, passez directement à l'étape 4 pour préparer l'Aguapanela con Limón !"
            },
            {
                order: 2,
                stepNumber: 2,
                title: "Écumer et réduire en miel de canne (Miel de caña)",
                description: "Retirez patiemment la mousse verdâtre (cachaza) à l'écumoire dès qu'elle remonte pour clarifier le jus naturellement. Laissez évaporer à découvert 35 à 40 minutes jusqu'à obtenir un sirop ambré épais et brillant (le fameux miel de canne ou sirop la cuite).",
                instruction: "Retirez patiemment la mousse verdâtre (cachaza) à l'écumoire dès qu'elle remonte pour clarifier le jus naturellement. Laissez évaporer à découvert 35 à 40 minutes jusqu'à obtenir un sirop ambré épais et brillant (le fameux miel de canne ou sirop la cuite).",
                duration: 38,
                durationMinutes: 38,
                tip: "Contrairement au sucre blanc industriel raffiné, cette évaporation douce conserve 100 % de la mélasse, du fer, du calcium, du magnésium, du potassium et des antioxydants."
            },
            {
                order: 3,
                stepNumber: 3,
                title: "Battre au point de cristallisation et mouler la Panela",
                description: "Poursuivez la réduction 10 minutes à feu doux en remuant sans cesse jusqu'au stade où une goutte plongée dans l'eau froide forme une bille souple (env. 122–125°C). Retirez du feu, battez vigoureusement 3 minutes à la spatule en bois pour aérer la pâte dorée puis tassez dans un moule huilé — ou continuez de remuer jusqu'à obtenir une poudre cristallisée dorée (panela granulée).",
                instruction: "Poursuivez la réduction 10 minutes à feu doux en remuant sans cesse jusqu'au stade où une goutte plongée dans l'eau froide forme une bille souple (env. 122–125°C). Retirez du feu, battez vigoureusement 3 minutes à la spatule en bois pour aérer la pâte dorée puis tassez dans un moule huilé — ou continuez de remuer jusqu'à obtenir une poudre cristallisée dorée (panela granulée).",
                duration: 15,
                durationMinutes: 15,
                tip: "Démoulez dès que le pain de panela est tiède et ferme : il se conserve des mois à l'abri de l'humidité et remplace le sucre blanc dans toutes vos boissons et pâtisseries !"
            },
            {
                order: 4,
                stepNumber: 4,
                title: "Préparer l'Aguapanela (Infusion dorée de Panela)",
                description: "Concassez ou râpez 200 g de Panela (ou Rapadura / Galabé / Jaggery). Faites chauffer 1,5 L d'eau avec la panela, le bâton de cannelle et les clous de girofle (et le gingembre si désiré) pendant 8 minutes jusqu'à dissolution complète en un nectar ambré parfumé.",
                instruction: "Concassez ou râpez 200 g de Panela (ou Rapadura / Galabé / Jaggery). Faites chauffer 1,5 L d'eau avec la panela, le bâton de cannelle et les clous de girofle (et le gingembre si désiré) pendant 8 minutes jusqu'à dissolution complète en un nectar ambré parfumé.",
                duration: 8,
                durationMinutes: 8,
                tip: "Dans les Andes colombiennes, l'Aguapanela se boit fumante avec un morceau de fromage frais (queso campesino) fondu dans la tasse !"
            },
            {
                order: 5,
                stepNumber: 5,
                title: "Réveiller au citron vert et servir glacé (Papelón con Limón)",
                description: "Laissez refroidir le nectar de panela, filtrez les épices puis pressez généreusement le jus des 3 citrons verts frais. Servez dans de grands verres remplis de glaçons avec des rondelles de citron vert.",
                instruction: "Laissez refroidir le nectar de panela, filtrez les épices puis pressez généreusement le jus des 3 citrons verts frais. Servez dans de grands verres remplis de glaçons avec des rondelles de citron vert.",
                duration: 5,
                durationMinutes: 5,
                tip: "Idéal comme boisson isotonique 100 % naturelle après l'effort ou sous forte chaleur — et base parfaite pour sucrer sainement votre Bissap, votre Gnamakoudji ou votre Dèguè !"
            }
        ],
        suggestedAccompaniments: ["Enyucado ou Arepa au fromage", "Beignets Puff-Puff ou Mofogasy", "Base sucrante naturelle pour Bissap, Gnamakoudji et Tchakpalo"],
        practicalTips: [
            "Valorisation majeure en Afrique : l'Afrique cultive abondamment la canne à sucre (Côte d'Ivoire, Sénégal, Cameroun, Bénin, Nigeria, Kenya, Ouganda, Madagascar, La Réunion), mais elle est trop souvent mâchée brute ou vendue à bas prix aux sucreries raffinant un sucre blanc appauvri. Transformer localement le jus de canne en Panela / Rapadura / Galabé / Sukari Nguru crée une filière artisanale africaine à forte valeur ajoutée, nutritive et souveraine !",
            "Même or brut de canne, plusieurs noms selon les continents : « Panela » en Colombie et Équateur, « Rapadura » au Brésil et au Cap-Vert, « Sucre Galabé » à La Réunion, « Sukari Nguru / Jaggery » en Afrique de l'Est (Kenya, Tanzanie, Ouganda) et Océan Indien, « Papelón » au Venezuela, « Piloncillo » au Mexique et « Chancaca » au Pérou.",
            "Si vous n'avez pas de pain de Panela sous la main, le sucre complet non raffiné (Rapadura bio ou Muscovado foncé) est rigoureusement le même produit sous forme granulée."
        ],
        intro: "L'or brut non raffiné de la canne à sucre : de la Panela colombienne et Rapadura brésilienne au Sucre Galabé réunionnais et au Sukari Nguru d'Afrique de l'Est.",
        description: "La Panela (appelée « Rapadura » au Brésil et au Cap-Vert, « Sucre Galabé » à La Réunion, « Sukari Nguru / Jaggery » en Afrique de l'Est, « Papelón » au Venezuela, « Piloncillo » au Mexique et « Chancaca » au Pérou) est du pur jus de canne à sucre lentement évaporé sans raffinage, sans blanchiment chimique et sans centrifugation. Si la canne à sucre fut tragiquement au cœur de l'économie esclavagiste transatlantique, les artisans afro-descendants d'Amérique latine et des îles ont su détourner cette plante pour créer un aliment populaire complet, riche en fer, calcium, potassium et magnésium. En Afrique, où la canne pousse généreusement des vallées du Sénégal et de Côte d'Ivoire jusqu'au Cameroun, au Kenya et à Madagascar, développer la transformation artisanale en panela représente un formidable levier d'autonomie agricole, économique et de santé publique face au sucre blanc raffiné — à déguster en bloc, en poudre dans le Bissap et le Dèguè, ou infusée en délicieuse « Aguapanela con Limón ».",
        tags: ["sucre", "vegetarien", "vegan"],
        aliases: [
            "Rapadura (Brésil / Cap-Vert)",
            "Sucre Galabé (La Réunion)",
            "Sukari Nguru / Jaggery (Afrique de l'Est)",
            "Aguapanela con Limón (Colombie)",
            "Papelón con Limón (Venezuela)",
            "Piloncillo (Mexique)",
            "Chancaca (Pérou / Chili)"
        ],
        relatedRecipes: ["bissap-sorrel", "gnamakoudji", "tchakpalo", "enyucado"]
    },
    {
        id: "cari-poulet",
        title: "Cari Poulet",
        origin: "La Réunion / Océan Indien",
        region: "Océan Indien",
        image: "/images/cari_poulet1.png",
        prepTime: 20,
        cookTime: 40,
        servings: 4,
        difficulty: "Facile",
        ingredients: [
            { name: "Poulet fermier découpé en morceaux (cuisses, pilons, hauts de cuisses)", quantity: "1.2 kg" },
            { name: "Oignons jaunes finement émincés", quantity: "3 gros" },
            { name: "Tomates bien mûres concassées (type Roma ou cœur de bœuf)", quantity: "4" },
            { name: "Gousses d'ail", quantity: "5" },
            { name: "Gingembre frais pelé", quantity: "1 morceau (3 cm)" },
            { name: "Curcuma moulu (safran péi de La Réunion)", quantity: "1.5 c.à.c" },
            { name: "Branches de thym frais", quantity: "3 branches" },
            { name: "Feuilles de caloupilé (feuilles de curry — facultatif)", quantity: "6 à 8 feuilles" },
            { name: "Gros sel marin", quantity: "1 c.à.c" },
            { name: "Poivre noir en grains ou fraîchement concassé", quantity: "1/2 c.à.c" },
            { name: "Huile végétale neutre", quantity: "3 c.à.s" },
            { name: "Eau chaude", quantity: "250 ml" },
            { name: "Piment oiseau frais (pour le rougail à part, facultatif)", quantity: "2" }
        ],
        utensils: ["Marmite en fonte ou cocotte à fond épais", "Pilon et mortier (ou râpe fine)", "Cuillère en bois"],
        steps: [
            {
                order: 1,
                stepNumber: 1,
                title: "Piler les épices fraîches au mortier",
                description: "Épluchez l'ail et le gingembre frais. Dans un mortier (pilon), écrasez l'ail, le gingembre, le gros sel et le poivre noir jusqu'à obtenir une pâte aromatique parfumée.",
                instruction: "Épluchez l'ail et le gingembre frais. Dans un mortier (pilon), écrasez l'ail, le gingembre, le gros sel et le poivre noir jusqu'à obtenir une pâte aromatique parfumée.",
                duration: 6,
                durationMinutes: 6,
                tip: "Le pilon libère les huiles essentielles de l'ail et du gingembre sans les chauffer : c'est le premier secret d'un vrai cari réunionnais !"
            },
            {
                order: 2,
                stepNumber: 2,
                title: "Faire roussir les morceaux de poulet",
                description: "Faites chauffer l'huile dans la marmite à feu vif. Déposez les morceaux de poulet côté peau et laissez-les bien dorer sur toutes les faces pendant 8 à 10 minutes afin de créer de beaux sucs au fond de la marmite.",
                instruction: "Faites chauffer l'huile dans la marmite à feu vif. Déposez les morceaux de poulet côté peau et laissez-les bien dorer sur toutes les faces pendant 8 à 10 minutes afin de créer de beaux sucs au fond de la marmite.",
                duration: 10,
                durationMinutes: 10,
                tip: "Retirez l'excès de gras si le poulet en rend beaucoup, en gardant environ 2 cuillères à soupe d'huile parfumée pour la sauce."
            },
            {
                order: 3,
                stepNumber: 3,
                title: "Faire fondre les oignons et les aromates",
                description: "Baissez à feu moyen, ajoutez les oignons finement émincés dans la marmite avec le poulet et faites-les revenir 4 à 5 minutes jusqu'à ce qu'ils deviennent translucides et légèrement dorés. Ajoutez ensuite la pâte ail-gingembre pilée, le thym et les feuilles de caloupilé, puis remuez 2 minutes.",
                instruction: "Baissez à feu moyen, ajoutez les oignons finement émincés dans la marmite avec le poulet et faites-les revenir 4 à 5 minutes jusqu'à ce qu'ils deviennent translucides et légèrement dorés. Ajoutez ensuite la pâte ail-gingembre pilée, le thym et les feuilles de caloupilé, puis remuez 2 minutes.",
                duration: 7,
                durationMinutes: 7,
                tip: "Ne laissez jamais l'ail brunir : remuez bien dès qu'il commence à embaumer."
            },
            {
                order: 4,
                stepNumber: 4,
                title: "Ajouter le curcuma (safran péi) et compoter les tomates",
                description: "Saupoudrez le curcuma moulu sur la préparation, mélangez 30 secondes pour réveiller ses arômes puis incorporez immédiatement les tomates concassées. Laissez fondre 5 minutes en grattant les sucs au fond de la marmite.",
                instruction: "Saupoudrez le curcuma moulu sur la préparation, mélangez 30 secondes pour réveiller ses arômes puis incorporez immédiatement les tomates concassées. Laissez fondre 5 minutes en grattant les sucs au fond de la marmite.",
                duration: 6,
                durationMinutes: 6,
                tip: "Le curcuma ne doit pas brûler sous peine de devenir amer : les tomates fraîches stoppent sa torréfaction au moment parfait."
            },
            {
                order: 5,
                stepNumber: 5,
                title: "Mijoter doucement jusqu'à une sauce nappante",
                description: "Versez l'eau chaude (juste à mi-hauteur du poulet), couvrez et laissez mijoter à feu doux pendant 25 minutes. Découvrez ensuite pour les 5 dernières minutes afin de faire réduire la sauce jusqu'à ce qu'elle soit brillante, dorée et nappante.",
                instruction: "Versez l'eau chaude (juste à mi-hauteur du poulet), couvrez et laissez mijoter à feu doux pendant 25 minutes. Découvrez ensuite pour les 5 dernières minutes afin de faire réduire la sauce jusqu'à ce qu'elle soit brillante, dorée et nappante.",
                duration: 28,
                durationMinutes: 28,
                tip: "Un vrai cari réunionnais n'est pas noyé dans l'eau : la sauce doit être riche, dense et enrober généreusement le riz."
            },
            {
                order: 6,
                stepNumber: 6,
                title: "Dresser selon le rituel créole (Riz, Grains & Rougail)",
                description: "Rectifiez l'assaisonnement en sel si nécessaire et retirez les branches de thym. Servez bien chaud accompagné de riz blanc, de grains (lentilles de Cilaos ou haricots rouges) et d'un rougail frais pimenté servi à part.",
                instruction: "Rectifiez l'assaisonnement en sel si nécessaire et retirez les branches de thym. Servez bien chaud accompagné de riz blanc, de grains (lentilles de Cilaos ou haricots rouges) et d'un rougail frais pimenté servi à part.",
                duration: 3,
                durationMinutes: 3,
                tip: "Préparez le rougail à part (tomates crues hachées, oignon fin, piment oiseau écrasé, sel, filet d'huile) afin que chacun dose le piquant à sa guise."
            }
        ],
        suggestedAccompaniments: [
            "Riz blanc parfumé",
            "Grains (lentilles de Cilaos, haricots rouges ou pois du Cap)",
            "Rougail tomates ou rougail mangue verte pimenté"
        ],
        practicalTips: [
            "À La Réunion, on appelle le curcuma « safran péi » : choisissez-le bien parfumé et n'ajoutez jamais de poudre de curry industrielle ni de cube bouillon — le trio ail, gingembre frais et thym suffit amplement.",
            "Cette base de cari fonctionne à merveille avec d'autres protéines (espadon/poisson, porc ou boucané, crevettes/camarons ou légumes chouchou) : consultez la section Variantes ci-dessous !",
            "Comme tous les plats mijotés créoles, le Cari Poulet est encore plus savoureux réchauffé le lendemain."
        ],
        intro: "Le pilier chaleureux de la table réunionnaise : un poulet doré mijoté dans une sauce veloutée aux tomates mûres, oignons fondants, gingembre pilé et curcuma doré (safran péi).",
        description: "Le Cari Poulet est l'âme quotidienne et festive de La Réunion et de l'Océan Indien. Né du métissage historique entre les cuisines africaines, malgaches, indiennes, créoles et françaises au fil des siècles, le mot « cari » (ou « kari ») vient du tamoul « kari » qui désigne un plat mijoté en sauce servi avec du riz. Contrairement aux currys indiens riches en mélanges d'épices complexes, le cari réunionnais brille par sa pureté lumineuse : des morceaux de volaille roussis au feu, des oignons fondus, de l'ail et du gingembre fraîchement écrasés au pilon, du thym du jardin, des tomates bien mûres et une touche d'or de curcuma local (safran péi). Toujours servi autour de la trinité créole — riz blanc, grains (lentilles ou haricots) et rougail pimenté à part — il rassemble toute la famille autour de la marmite.",
        tags: ["volaille"],
        aliases: [
            "Carry Poulet",
            "Carri Poulet",
            "Cari Volaille (La Réunion)",
            "Kari Poulet (Île Maurice)"
        ],
        relatedRecipes: ["rougail-morue", "ti-jacques-boucane", "soso-mais-brede", "kat-kat-manioc"]
    }
];
