# Architecture & Arborescence Technique — Saveurs d'Afrique

Ce document présente l'architecture globale, l'arborescence détaillée des composants React (`.tsx`), les modèles de données TypeScript (`.ts`) ainsi que les fichiers de configuration du projet **Saveurs d'Afrique**.

---

## 1. Vue d'Ensemble & Stack Technique

* **Framework UI** : React 19 (`react` ^19.2.0, `react-dom` ^19.2.0)
* **Bundler & Outillage** : Vite 7 (`vite` ^7.2.4) avec `@vitejs/plugin-react`
* **Langage & Typage** : TypeScript 5.9 (`typescript` ~5.9.3) en mode strict
* **Routage** : React Router 7 (`react-router-dom` ^7.10.1)
* **Styles & Design System** : Tailwind CSS 3 (`tailwindcss` ^3.4.17), PostCSS, Autoprefixer, `tailwind-merge`, `clsx`
* **Animations** : Framer Motion 12 (`framer-motion` ^12.23.26)
* **Icônes** : Lucide React (`lucide-react` ^0.561.0)
* **PWA & Offline** : `vite-plugin-pwa` ^1.3.0 (Service Worker avec Workbox)
* **Internationalisation** : `i18next` & `react-i18next`

---

## 2. Arborescence Globale du Projet

```text
saveurs-afrique/
├── dist/                              # Artefacts de production générés par Vite
├── node_modules/                      # Dépendances Node.js
├── public/                            # Fichiers statiques servis à la racine
│   ├── favicon.ico                    # Favicon du site
│   ├── manifest.webmanifest           # Manifest PWA (généré ou statique)
│   ├── pwa-192x192.png                # Icône PWA 192px
│   ├── pwa-512x512.png                # Icône PWA 512px
│   └── images/                        # Banque d'images culinaires (90+ photos webp/jpg/avif)
├── src/                               # Code source de l'application
│   ├── assets/                        # Assets statiques importés en JS/TS
│   │   └── react.svg
│   ├── components/                    # Composants réutilisables
│   │   ├── ui/                        # Composants d'interface atomiques
│   │   │   ├── Button.tsx             # Bouton générique stylisé
│   │   │   ├── Confetti.tsx           # Animation de célébration (Framer Motion)
│   │   │   ├── RecipeCard.tsx         # Carte de recette (image, temps, niveau, favoris, alias)
│   │   │   ├── RecipeCelebrationModal.tsx # Modale de félicitations fin de préparation
│   │   │   ├── ThematicCarousel.tsx   # Carrousel thématique défilant
│   │   │   └── Timer.tsx              # Minuteur interactif pour les étapes de cuisson
│   │   ├── ErrorBoundary.tsx          # Barrière d'interception des erreurs React
│   │   └── ScrollToTop.tsx            # Réinitialisation du défilement lors des navigations
│   ├── context/                       # Contexte React global
│   │   └── AuthContext.tsx            # Gestion d'authentification, favoris et historique de cuisine
│   ├── data/                          # Données statiques & catalogue culinaire
│   │   ├── avatars.ts                 # Avatars utilisateur disponibles
│   │   ├── badges.ts                  # Définitions des badges & trophées déblocables
│   │   ├── categories.ts              # Catégorisation des plats (BBQ, desserts, etc.)
│   │   ├── ingredients.ts             # Glossaire détaillé des ingrédients ancestraux
│   │   └── recipes.ts                 # Catalogue des 93 recettes panafricaines et diasporiques
│   ├── layouts/                       # Mises en page structurelles
│   │   ├── AppLayout.tsx              # Enveloppe principale avec Outlet React Router
│   │   └── FixedBottomNavigation.tsx  # Barre de navigation mobile inférieure (Accueil, Recettes, etc.)
│   ├── lib/                           # Fonctions utilitaires transverses
│   │   └── utils.ts                   # Helper `cn()` combinant clsx et tailwind-merge
│   ├── pages/                         # Vues et écrans de l'application (Routes)
│   │   ├── FavoritesPage.tsx          # Gestion et affichage des recettes favorites
│   │   ├── HealthySeasoningPage.tsx   # Page de sensibilisation aux assaisonnements 100% naturels
│   │   ├── HomePage.tsx               # Page d'accueil (Hero, catégories, carrousels, tendances)
│   │   ├── IngredientsGlossary.tsx    # Glossaire & vertus des ingrédients africains
│   │   ├── LoginPage.tsx              # Écran de connexion utilisateur
│   │   ├── ProfilePage.tsx            # Profil chef, statistiques, badges et historique
│   │   ├── RecipeDetail.tsx           # Page détaillée de recette & Mode cuisine pas-à-pas
│   │   ├── RecipesListPage.tsx        # Catalogue complet avec filtres multiples et tri
│   │   ├── RegisterPage.tsx           # Écran d'inscription utilisateur
│   │   └── SearchPage.tsx             # Moteur de recherche multimodal & filtres par alias
│   ├── types/                         # Contrats d'interfaces et types TypeScript
│   │   └── index.ts                   # Définitions de Recipe, Step, Ingredient, User, Badge
│   ├── utils/                         # Logique métier pure et algorithmique
│   │   └── recipeClassification.ts    # Moteur de filtrage, normalisation d'accents et recherche
│   ├── App.css                        # Styles spécifiques d'application
│   ├── App.tsx                        # Configuration du routeur et arborescence des routes
│   ├── i18n.ts                        # Configuration d'internationalisation
│   ├── index.css                      # Configuration Tailwind CSS (@tailwind directives & variables)
│   └── main.tsx                       # Point d'entrée React (ReactDOM.createRoot)
├── index.html                         # Fichier HTML hôte (Single Page Application)
├── package.json                       # Métadonnées, scripts npm et dépendances
├── postcss.config.js                  # Configuration PostCSS pour Tailwind CSS
├── tailwind.config.js                 # Configuration du thème, palette et polices Tailwind
├── tsconfig.json                      # Configuration TypeScript globale (références projets)
├── tsconfig.app.json                  # Configuration TypeScript pour le code client `src`
├── tsconfig.node.json                 # Configuration TypeScript pour les scripts Vite/Node
└── vite.config.ts                     # Configuration principale du bundler Vite & PWA
```

---

## 3. Architecture des Composants React & Routage

### 3.1 Arborescence des Vues & Routes (`src/App.tsx`)

Le routage est orchestré par `react-router-dom`. Toutes les pages enfants sont encapsulées par `AppLayout`, qui assure la persistance de la barre de navigation basse `FixedBottomNavigation` :

```mermaid
flowchart TD
    App["App.tsx\n(AuthProvider & BrowserRouter)"] --> Layout["AppLayout.tsx\n(Header & FixedBottomNavigation)"]
    Layout --> R1["/ : HomePage.tsx"]
    Layout --> R2["/recipes : RecipesListPage.tsx"]
    Layout --> R3["/recipe/:id : RecipeDetail.tsx"]
    Layout --> R4["/search : SearchPage.tsx"]
    Layout --> R5["/ingredients : IngredientsGlossary.tsx"]
    Layout --> R6["/healthy-seasoning : HealthySeasoningPage.tsx"]
    Layout --> R7["/favorites : FavoritesPage.tsx"]
    Layout --> R8["/profile : ProfilePage.tsx"]
    Layout --> R9["/login : LoginPage.tsx"]
    Layout --> R10["/register : RegisterPage.tsx"]
```

### 3.2 Relations Composants / Pages

* **`RecipeCard.tsx`** : Utilisé dans `HomePage`, `RecipesListPage`, `SearchPage` et `FavoritesPage`. Il affiche la photo, le temps, le nombre de portions, l'origine, les badges de variantes régionales (*aliases*), ainsi que l'action favoris interactive.
* **`RecipeDetail.tsx`** :
  * Présente la fiche recette : image, temps, niveau, badges d'appellations régionales (ex. *Atassi*, *Agoun*, *Gbofloto*).
  * Section histoire et contexte culturel (150-250 mots par recette).
  * Liste d'ingrédients à cocher interactive.
  * **Mode Cuisine Pas-à-Pas** immersif intégrant le composant `Timer.tsx` pour le minutage des étapes.
  * Déclenchement de `RecipeCelebrationModal.tsx` et `Confetti.tsx` lors de la complétion du plat.
* **`SearchPage.tsx`** : Utilise `recipeClassification.ts` pour une recherche sans accent couvrant les titres, descriptions, ingrédients et alias transfrontaliers.

---

## 4. Structure des Types TypeScript (`src/types/index.ts`)

Le fichier `src/types/index.ts` définit la structure centrale du catalogue de recettes :

```typescript
export interface Ingredient {
    name: string;
    quantity: string;
}

export interface Step {
    order: number;
    description: string;
    duration?: number; // durée en minutes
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
    suggestedAccompaniments?: string[]; // Accompagnements recommandés
    relatedRecipes?: string[];          // IDs des recettes apparentées
    practicalTips?: string[];           // Astuces de chef et de conservation
    intro?: string;                     // Mise en bouche évocatrice (1-2 phrases)
    description?: string;               // Récit historique et anecdote culturelle
    tags?: ('viande' | 'volaille' | 'poisson-fruits-de-mer' | 'vegetarien' | 'vegan' | 'grillades' | 'sucre')[];
    aliases?: string[];                 // Noms régionaux et équivalences culturelles
}
```

> [!NOTE]
> Le champ `aliases?: string[]` permet la recherche transfrontalière et l'affichage des correspondances culturelles (ex : *Agoun*, *Atassi*, *Ayimolou*, *Gbofloto*, *Mikate*, *Alélé*, *Dégué*, *Dodo*).

---

## 5. Couche de Données & Logique Métier

* **`src/data/recipes.ts`** :
  * Contient les **93 recettes** de l'application (Afrique de l'Ouest, Centrale, Australe, Nord, Caraïbes, Océan Indien, Amériques).
  * Toutes les recettes respectent la charte **100% sans bouillon cube industriel** (substitutions par bouillons maison, soumbala, akpi, tucupi preto, sel marin).
  * Descriptions historiques approfondies pour chaque recette (héritage de résistance, marronnage, traditions royales et familiales).
* **`src/utils/recipeClassification.ts`** :
  * Fonction `normalizeText()` : suppression des diacritiques (accents) et passage en minuscules.
  * Fonction `matchesQuery(recipe, query)` : vérifie que chaque token de recherche est présent dans le titre, l'origine, la région, l'intro, la description, les ingrédients ou les alias.
  * Fonctions de filtrage : `matchesComposition` (viande, poisson, végétarien, etc.), `matchesDuration` (rapide < 30m, moyen, long), `matchesDifficulty`.
* **`src/context/AuthContext.tsx`** :
  * Gestion locale via `localStorage` de l'état utilisateur (`user`), des recettes cuisinées (`cookedRecipes`), des favoris (`favorites`) et du déblocage des badges de chef.

---

## 6. Fichiers de Configuration Principaux

### 6.1 `vite.config.ts`

Configure le bundler Vite, les alias de chemins `@/`, ainsi que la génération automatique du Service Worker PWA :

```typescript
import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Saveurs d\'Afrique',
        short_name: 'Saveurs',
        description: 'Explorez la richesse culinaire de l\'Afrique',
        theme_color: '#ea580c', // orange-600
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 3000,
  },
})
```

### 6.2 `package.json`

Définit les dépendances et les scripts de build :

```json
{
  "name": "saveurs-afrique",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

### 6.3 `tailwind.config.js`

Gère la palette de couleurs thématique (`primary`, `secondary`, nuances d'orange terre cuite) et les polices :

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ea580c', // orange-600
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#ca8a04', // yellow-600
          foreground: '#ffffff',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
```
