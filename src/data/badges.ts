import type { Recipe } from '../types';

export interface Badge {
    id: string;
    title: string;
    description: string;
    emoji: string;
    category: 'discovery' | 'skills' | 'tradition' | 'health';
    hint: string;
}

export const ALL_BADGES: Badge[] = [
    {
        id: 'first_dish',
        title: 'Premier Marmiton',
        description: 'Vous avez cuisiné et terminé votre toute première recette africaine !',
        emoji: '🍳',
        category: 'skills',
        hint: 'Cuisiner 1 recette complète en mode guidé',
    },
    {
        id: 'spice_master',
        title: 'Palais de Feu',
        description: 'Amateur de sensations fortes ! Vous avez relevé le défi d’un plat épicé.',
        emoji: '🌶️',
        category: 'skills',
        hint: 'Cuisiner un plat relevé (Suya, Sauce Gombo, Kédjénou...)',
    },
    {
        id: 'diaspora_voyager',
        title: 'Grand Voyageur',
        description: 'Vous explorez l’héritage africain à travers les océans et continents.',
        emoji: '🌍',
        category: 'discovery',
        hint: 'Cuisiner une recette de la Diaspora (Caraïbes ou Amériques)',
    },
    {
        id: 'dessert_lover',
        title: 'Douceur d’Ébène',
        description: 'Le secret des saveurs sucrées : beignets dorés et délices parfumés.',
        emoji: '🍮',
        category: 'discovery',
        hint: 'Cuisiner un dessert ou encas sucré (Puff-Puff, Thiakry, Malva...)',
    },
    {
        id: 'classic_keeper',
        title: 'Gardien des Traditions',
        description: 'Vous perpétuez les monuments sacrés de la gastronomie africaine.',
        emoji: '👑',
        category: 'tradition',
        hint: 'Cuisiner un grand classique (Jollof, Thieb, Mafé, Ndolé...)',
    },
    {
        id: 'sauce_master',
        title: 'Maître des Sauces',
        description: 'L’art de mijoter les sauces profondes et onctueuses n’a plus de secret.',
        emoji: '🥣',
        category: 'skills',
        hint: 'Cuisiner une sauce mijotée (Moambe, Gouagouassou, Kpala, Egusi)',
    },
    {
        id: 'speedy_chef',
        title: 'Chef Éclair',
        description: 'Efficace et gourmand : un repas savoureux préparé en moins de 30 minutes.',
        emoji: '⚡',
        category: 'skills',
        hint: 'Cuisiner une recette de 30 minutes ou moins (Alloco, Garba...)',
    },
    {
        id: 'curious_foodie',
        title: 'Cœur Gourmet',
        description: 'Vous avez constitué une collection de recettes coups de cœur.',
        emoji: '❤️',
        category: 'discovery',
        hint: 'Ajouter au moins 3 recettes à vos favoris',
    },
];

const BADGE_TRANSLATIONS: Record<string, Record<string, { title: string; description: string; hint: string }>> = {
    en: {
        first_dish: {
            title: 'First Sous-Chef',
            description: 'You cooked and completed your very first African recipe!',
            hint: 'Cook 1 complete recipe in guided mode',
        },
        spice_master: {
            title: 'Fire Palate',
            description: 'Heat lover! You conquered a bold and spicy signature dish.',
            hint: 'Cook a spicy dish (Suya, Okra Sauce, Kedjenou...)',
        },
        diaspora_voyager: {
            title: 'Grand Voyager',
            description: 'You explore African culinary heritage across oceans and continents.',
            hint: 'Cook a Diaspora recipe (Caribbean or Americas)',
        },
        dessert_lover: {
            title: 'Ebony Sweet',
            description: 'The secret of sweet traditions: golden fritters and aromatic desserts.',
            hint: 'Cook a dessert or sweet treat (Puff-Puff, Thiakry, Malva...)',
        },
        classic_keeper: {
            title: 'Tradition Keeper',
            description: 'You keep the sacred classics of African gastronomy alive.',
            hint: 'Cook a classic (Jollof, Thieboudienne, Mafé, Ndolé...)',
        },
        sauce_master: {
            title: 'Sauce Master',
            description: 'The art of simmering rich, velvety stews holds no secret for you.',
            hint: 'Cook a slow-simmered sauce (Moambe, Gouagouassou, Egusi...)',
        },
        speedy_chef: {
            title: 'Lightning Chef',
            description: 'Fast and delicious: a flavorful meal ready in 30 minutes or less.',
            hint: 'Cook a recipe under 30 minutes (Alloco, Garba...)',
        },
        curious_foodie: {
            title: 'Gourmet Heart',
            description: 'You built a curated collection of your favorite recipes.',
            hint: 'Add at least 3 recipes to your favorites',
        },
    },
    pt: {
        first_dish: {
            title: 'Primeiro Cozinheiro',
            description: 'Você preparou e concluiu sua primeira receita africana!',
            hint: 'Preparar 1 receita completa no modo guiado',
        },
        spice_master: {
            title: 'Paladar de Fogo',
            description: 'Amante de pimenta! Você encarou o desafio de um prato picante.',
            hint: 'Preparar um prato picante (Suya, Quiabo, Kedjenou...)',
        },
        diaspora_voyager: {
            title: 'Grande Viajante',
            description: 'Você explora a herança africana através dos oceanos e continentes.',
            hint: 'Preparar uma receita da Diáspora (Caribe ou Américas)',
        },
        dessert_lover: {
            title: 'Doçura de Ébano',
            description: 'O segredo dos doces ancestrais: bolinhos dourados e sobremesas perfumadas.',
            hint: 'Preparar uma sobremesa ou doce (Puff-Puff, Quindim, Cocada...)',
        },
        classic_keeper: {
            title: 'Guardião das Tradições',
            description: 'Você mantém vivos os grandes clássicos da gastronomia africana.',
            hint: 'Preparar um clássico (Jollof, Thieb, Mafé, Ndolé...)',
        },
        sauce_master: {
            title: 'Mestre dos Molhos',
            description: 'A arte dos ensopados profundos e aveludados não tem segredos para você.',
            hint: 'Preparar um molho cozido lento (Moambe, Moqueca, Egusi...)',
        },
        speedy_chef: {
            title: 'Chef Relâmpago',
            description: 'Rápido e saboroso: uma refeição deliciosa pronta em até 30 minutos.',
            hint: 'Preparar uma receita de até 30 minutos (Alloco, Garba...)',
        },
        curious_foodie: {
            title: 'Coração Gourmet',
            description: 'Você montou uma coleção especial das suas receitas preferidas.',
            hint: 'Adicionar pelo menos 3 receitas aos favoritos',
        },
    },
};

export function getLocalizedBadges(lang = 'fr'): Badge[] {
    const short = lang.slice(0, 2).toLowerCase();
    const map = BADGE_TRANSLATIONS[short];
    if (!map) return ALL_BADGES;
    return ALL_BADGES.map((b) => (map[b.id] ? { ...b, ...map[b.id] } : b));
}

export function computeUnlockedBadges(cookedRecipeIds: string[], favoriteIds: string[], allRecipes: Recipe[]): string[] {
    const unlocked: string[] = [];
    const cooked = allRecipes.filter((r) => cookedRecipeIds.includes(r.id));

    if (cooked.length >= 1) {
        unlocked.push('first_dish');
    }

    const spicyIds = ['suya-chanchanga', 'suya', 'sauce-gombo', 'kedjenou', 'griot-haitien', 'griot', 'efo-riro', 'pepe-soup', 'fetri-fevi'];
    if (cooked.some((r) => spicyIds.includes(r.id))) {
        unlocked.push('spice_master');
    }

    if (cooked.some((r) => r.region !== 'Afrique')) {
        unlocked.push('diaspora_voyager');
    }

    const dessertIds = ['puff-puff', 'chin-chin', 'mandazi', 'kakro', 'cocada', 'thiakry', 'malva-pudding', 'tablet-kokoye', 'tembleque', 'gizzada', 'koeksisters', 'sweet-potato-pie', 'akpan', 'quindim', 'ducana'];
    if (cooked.some((r) => dessertIds.includes(r.id) || r.tags?.includes('sucre'))) {
        unlocked.push('dessert_lover');
    }

    const classicIds = ['jollof-rice', 'thieboudienne', 'mafe', 'ndole', 'poulet-yassa', 'poulet-dg', 'man-tindjan', 'moqueca-baiana'];
    if (cooked.some((r) => classicIds.includes(r.id))) {
        unlocked.push('classic_keeper');
    }

    const sauceIds = ['sauce-gombo', 'moambe-chicken', 'poulet-nyembwe', 'sauce-gouagouassou', 'placali-sauce-kpala', 'egusi-soup', 'soupou-kandja', 'fetri-fevi', 'man-tindjan'];
    if (cooked.some((r) => sauceIds.includes(r.id))) {
        unlocked.push('sauce_master');
    }

    if (cooked.some((r) => r.prepTime + r.cookTime <= 30)) {
        unlocked.push('speedy_chef');
    }

    if (favoriteIds.length >= 3) {
        unlocked.push('curious_foodie');
    }

    return unlocked;
}

const RANK_TITLES: Record<string, string[]> = {
    fr: ['Apprenti Marmiton', 'Cuisinier Passionné', 'Chef de Rue Émérite', 'Maître Sauces & Épices', 'Gardien Suprême des Saveurs', 'Maître Légendaire'],
    en: ['Kitchen Apprentice', 'Passionate Cook', 'Street Food Chef', 'Sauce & Spice Master', 'Supreme Flavor Guardian', 'Legendary Master'],
    pt: ['Aprendiz de Cozinha', 'Cozinheiro Apaixonado', 'Chef de Rua Emérito', 'Mestre dos Molhos & Especiarias', 'Guardião Supremo dos Sabores', 'Mestre Lendário'],
};

export function computeChefLevel(cookedCount: number, lang = 'fr') {
    const short = lang.slice(0, 2).toLowerCase();
    const titles = RANK_TITLES[short] || RANK_TITLES.fr;

    if (cookedCount === 0) {
        return {
            title: titles[0],
            progress: 10,
            nextLevel: titles[1],
            targetCount: 1,
            color: 'from-orange-400 to-amber-500',
        };
    }
    if (cookedCount < 3) {
        return {
            title: titles[1],
            progress: Math.round((cookedCount / 3) * 100),
            nextLevel: titles[2],
            targetCount: 3,
            color: 'from-amber-500 to-orange-500',
        };
    }
    if (cookedCount < 6) {
        return {
            title: titles[2],
            progress: Math.round((cookedCount / 6) * 100),
            nextLevel: titles[3],
            targetCount: 6,
            color: 'from-orange-500 to-primary',
        };
    }
    if (cookedCount < 10) {
        return {
            title: titles[3],
            progress: Math.round((cookedCount / 10) * 100),
            nextLevel: titles[4],
            targetCount: 10,
            color: 'from-primary to-rose-600',
        };
    }
    return {
        title: titles[4],
        progress: 100,
        nextLevel: titles[5],
        targetCount: 10,
        color: 'from-yellow-400 to-amber-600',
    };
}
