import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Heart, ShoppingBag, FolderHeart, Plus, Trash2, CheckCircle2,
    Circle, Share2, Copy, Check, X, ChefHat
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { recipes } from '../data/recipes';
import { RecipeCard } from '../components/ui/RecipeCard';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import {
    getShoppingList, toggleShoppingItem, removeShoppingItem,
    clearCheckedShoppingItems, clearAllShoppingItems, formatShoppingListForShare,
    type ShoppingItem
} from '../lib/shoppingList';
import {
    getUserCollections, createCollection, deleteCollection,
    type RecipeCollection
} from '../lib/collections';

export function FavoritesPage() {
    const { isAuthenticated, effectiveFavorites } = useAuth();
    const [activeTab, setActiveTab] = useState<'favorites' | 'shopping' | 'collections'>('favorites');

    // Shopping List State
    const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
    const [copiedShare, setCopiedShare] = useState(false);

    // Collections State
    const [collections, setCollections] = useState<RecipeCollection[]>([]);
    const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
    const [showCreateColModal, setShowCreateColModal] = useState(false);
    const [newColTitle, setNewColTitle] = useState('');
    const [newColDesc, setNewColDesc] = useState('');
    const [newColEmoji, setNewColEmoji] = useState('🥘');

    const favoriteRecipes = recipes.filter(r => effectiveFavorites?.includes(r.id));

    // Reload shopping list & collections
    useEffect(() => {
        setShoppingItems(getShoppingList());
        setCollections(getUserCollections());

        const handleShoppingUpdate = () => setShoppingItems(getShoppingList());
        const handleCollectionsUpdate = () => setCollections(getUserCollections());

        window.addEventListener('shopping_list_updated', handleShoppingUpdate);
        window.addEventListener('collections_updated', handleCollectionsUpdate);

        return () => {
            window.removeEventListener('shopping_list_updated', handleShoppingUpdate);
            window.removeEventListener('collections_updated', handleCollectionsUpdate);
        };
    }, []);

    // Shopping list actions
    const handleToggleItem = (id: string) => {
        setShoppingItems(toggleShoppingItem(id));
    };

    const handleRemoveItem = (id: string) => {
        setShoppingItems(removeShoppingItem(id));
    };

    const handleClearChecked = () => {
        setShoppingItems(clearCheckedShoppingItems());
    };

    const handleClearAll = () => {
        if (confirm('Voulez-vous vraiment vider toute votre liste de courses ?')) {
            clearAllShoppingItems();
            setShoppingItems([]);
        }
    };

    const handleShareWhatsApp = () => {
        const text = formatShoppingListForShare(shoppingItems);
        if (!text) return;
        const encoded = encodeURIComponent(text);
        window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
    };

    const handleCopyList = async () => {
        const text = formatShoppingListForShare(shoppingItems);
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            setCopiedShare(true);
            setTimeout(() => setCopiedShare(false), 3000);
        } catch {
            // ignore
        }
    };

    // Collection actions
    const handleCreateCollection = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newColTitle.trim()) return;
        createCollection(newColTitle.trim(), newColDesc.trim(), newColEmoji);
        setCollections(getUserCollections());
        setNewColTitle('');
        setNewColDesc('');
        setShowCreateColModal(false);
    };

    const handleDeleteCollection = (id: string) => {
        if (confirm('Supprimer ce carnet ?')) {
            deleteCollection(id);
            setCollections(getUserCollections());
            if (selectedCollectionId === id) setSelectedCollectionId(null);
        }
    };

    // Group shopping items by recipeTitle
    const groupedShopping = shoppingItems.reduce((acc, item) => {
        const key = item.recipeTitle || 'Ingrédients divers';
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {} as Record<string, ShoppingItem[]>);

    const checkedShoppingCount = shoppingItems.filter(i => i.checked).length;

    // Active collection details
    const activeCollection = collections.find(c => c.id === selectedCollectionId);
    const activeCollectionRecipes = activeCollection
        ? recipes.filter(r => activeCollection.recipeIds.includes(r.id))
        : [];

    return (
        <div className="min-h-screen bg-gray-50/50 pb-36">
            {/* Header with Segmented Control */}
            <div className="px-6 pt-6 pb-3 bg-white sticky top-0 z-20 shadow-xs border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-serif font-black text-gray-900 flex items-center gap-2">
                            <span>Carnet & Outils</span>
                        </h1>
                        <p className="text-xs text-gray-400 font-medium">Vos recettes favorites, courses et collections privées</p>
                    </div>

                    {!isAuthenticated && (
                        <Link
                            to="/login"
                            className="px-3 py-1.5 bg-orange-50 text-primary text-xs font-bold rounded-xl border border-orange-200/60 hover:bg-orange-100 transition-all"
                        >
                            Connexion
                        </Link>
                    )}
                </div>

                {/* 3-Tab Segmented Control */}
                <div className="flex p-1 bg-gray-100/90 rounded-2xl gap-1">
                    <button
                        type="button"
                        onClick={() => { setActiveTab('favorites'); setSelectedCollectionId(null); }}
                        className={cn(
                            "flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
                            activeTab === 'favorites'
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-800"
                        )}
                    >
                        <Heart className={cn("w-3.5 h-3.5", activeTab === 'favorites' && "text-rose-500 fill-rose-500")} />
                        <span>Favoris</span>
                        <span className="text-[10px] px-1.5 py-0.2 bg-gray-100 rounded-full text-gray-500">
                            {favoriteRecipes.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => { setActiveTab('shopping'); setSelectedCollectionId(null); }}
                        className={cn(
                            "flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
                            activeTab === 'shopping'
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-800"
                        )}
                    >
                        <ShoppingBag className={cn("w-3.5 h-3.5", activeTab === 'shopping' && "text-primary")} />
                        <span>Courses</span>
                        {shoppingItems.length > 0 && (
                            <span className="text-[10px] px-1.5 py-0.2 bg-primary/10 text-primary font-bold rounded-full">
                                {shoppingItems.length}
                            </span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => { setActiveTab('collections'); setSelectedCollectionId(null); }}
                        className={cn(
                            "flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
                            activeTab === 'collections'
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-800"
                        )}
                    >
                        <FolderHeart className={cn("w-3.5 h-3.5", activeTab === 'collections' && "text-amber-500")} />
                        <span>Carnets</span>
                        <span className="text-[10px] px-1.5 py-0.2 bg-gray-100 rounded-full text-gray-500">
                            {collections.length}
                        </span>
                    </button>
                </div>
            </div>

            {/* TAB 1: FAVORITES */}
            {activeTab === 'favorites' && (
                <div className="p-6">
                    {favoriteRecipes.length > 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {favoriteRecipes.map(recipe => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))}
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl p-8 border border-gray-100 mt-4 shadow-2xs">
                            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
                                <Heart className="w-7 h-7 text-rose-400" />
                            </div>
                            <h2 className="text-xl font-serif font-bold text-gray-900 mb-2">Aucun favori enregistré</h2>
                            <p className="text-xs text-gray-500 mb-6 max-w-xs leading-relaxed">
                                Cliquez sur le cœur sur n'importe quelle recette pour la retrouver ici en un clin d'œil.
                            </p>
                            <Link to="/recipes" className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md">
                                Explorer nos {recipes.length} recettes
                            </Link>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 2: SHOPPING LIST */}
            {activeTab === 'shopping' && (
                <div className="p-6 max-w-2xl mx-auto">
                    {shoppingItems.length > 0 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {/* Action Toolbar */}
                            <div className="bg-white p-4 rounded-3xl border border-gray-100 mb-6 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                                <div className="text-xs text-gray-500 font-semibold">
                                    <strong className="text-gray-900">{checkedShoppingCount}</strong> sur <strong>{shoppingItems.length}</strong> cochés
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleShareWhatsApp}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95"
                                        title="Partager sur WhatsApp"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        WhatsApp
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleCopyList}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-all active:scale-95"
                                        title="Copier la liste de courses"
                                    >
                                        {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                        {copiedShare ? 'Copié !' : 'Copier'}
                                    </button>

                                    {checkedShoppingCount > 0 && (
                                        <button
                                            type="button"
                                            onClick={handleClearChecked}
                                            className="px-2.5 py-1.5 text-xs text-rose-500 hover:bg-rose-50 rounded-xl font-bold transition-all"
                                            title="Effacer les éléments cochés"
                                        >
                                            Effacer cochés
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleClearAll}
                                        className="p-1.5 text-gray-400 hover:text-rose-500 rounded-xl transition-colors"
                                        title="Tout supprimer"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Grouped Shopping Items */}
                            <div className="space-y-6">
                                {Object.entries(groupedShopping).map(([recipeTitle, items]) => (
                                    <div key={recipeTitle} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
                                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-50">
                                            <h3 className="font-serif font-bold text-sm text-gray-900 flex items-center gap-2">
                                                <ChefHat className="w-4 h-4 text-primary" />
                                                <span>{recipeTitle}</span>
                                            </h3>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase">
                                                {items.length} ingrédient{items.length > 1 ? 's' : ''}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            {items.map(item => (
                                                <div
                                                    key={item.id}
                                                    onClick={() => handleToggleItem(item.id)}
                                                    className={cn(
                                                        "flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer group",
                                                        item.checked
                                                            ? "bg-gray-50 border-gray-100 opacity-60"
                                                            : "bg-white border-gray-100 hover:border-primary/30"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className={cn("transition-colors", item.checked ? "text-emerald-500" : "text-gray-300")}>
                                                            {item.checked ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                                        </div>
                                                        <span className={cn("text-xs sm:text-sm font-medium text-gray-800 truncate", item.checked && "line-through text-gray-400")}>
                                                            {item.name}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-3 shrink-0 ml-2">
                                                        <span className="text-xs font-bold text-gray-400">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleRemoveItem(item.id);
                                                            }}
                                                            className="text-gray-300 hover:text-rose-500 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl p-8 border border-gray-100 mt-4 shadow-2xs">
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                                <ShoppingBag className="w-7 h-7 text-primary" />
                            </div>
                            <h2 className="text-xl font-serif font-bold text-gray-900 mb-2">Votre liste de courses est vide</h2>
                            <p className="text-xs text-gray-500 mb-6 max-w-xs leading-relaxed">
                                Ouvrez une recette et cliquez sur <em>"Ajouter à ma liste de courses"</em> pour générer votre panier automatique avec export WhatsApp !
                            </p>
                            <Link to="/recipes" className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md">
                                Parcourir les recettes
                            </Link>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 3: COLLECTIONS */}
            {activeTab === 'collections' && (
                <div className="p-6 max-w-4xl mx-auto">
                    {/* If a collection is selected, show its recipes */}
                    {selectedCollectionId && activeCollection ? (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <button
                                    onClick={() => setSelectedCollectionId(null)}
                                    className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1.5"
                                >
                                    ← Tous mes carnets
                                </button>
                                <button
                                    onClick={() => handleDeleteCollection(activeCollection.id)}
                                    className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-semibold"
                                >
                                    <Trash2 className="w-3.5 h-3.5" /> Supprimer ce carnet
                                </button>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-gray-100 mb-6 shadow-2xs">
                                <div className="text-4xl mb-2">{activeCollection.emoji}</div>
                                <h2 className="text-2xl font-serif font-black text-gray-900 mb-1">{activeCollection.title}</h2>
                                {activeCollection.description && (
                                    <p className="text-xs text-gray-500 mb-2">{activeCollection.description}</p>
                                )}
                                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                    {activeCollectionRecipes.length} recette{activeCollectionRecipes.length > 1 ? 's' : ''}
                                </span>
                            </div>

                            {activeCollectionRecipes.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {activeCollectionRecipes.map(recipe => (
                                        <RecipeCard key={recipe.id} recipe={recipe} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 p-6">
                                    <p className="text-xs text-gray-500 mb-4">Ce carnet ne contient pas encore de recettes.</p>
                                    <Link to="/recipes" className="inline-block bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl">
                                        Ajouter des recettes
                                    </Link>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-lg font-serif font-bold text-gray-900">Mes Carnets Thématiques</h2>
                                    <p className="text-xs text-gray-400">Organisez vos recettes selon vos envies et moments.</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowCreateColModal(true)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
                                >
                                    <Plus className="w-4 h-4" />
                                    Nouveau Carnet
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {collections.map((col) => (
                                    <div
                                        key={col.id}
                                        onClick={() => setSelectedCollectionId(col.id)}
                                        className="bg-white p-5 rounded-3xl border border-gray-100 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer shadow-2xs group relative"
                                    >
                                        <div className="text-3xl mb-3">{col.emoji}</div>
                                        <h3 className="font-serif font-bold text-base text-gray-900 mb-1 group-hover:text-primary transition-colors">
                                            {col.title}
                                        </h3>
                                        {col.description && (
                                            <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">
                                                {col.description}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-[11px] font-bold text-gray-400">
                                            <span>{col.recipeIds.length} recette{col.recipeIds.length > 1 ? 's' : ''}</span>
                                            <span className="text-primary group-hover:translate-x-1 transition-transform">Explorer →</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* CREATE COLLECTION MODAL */}
            <AnimatePresence>
                {showCreateColModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                        onClick={() => setShowCreateColModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-serif font-bold text-lg text-gray-900">Nouveau Carnet</h3>
                                <button onClick={() => setShowCreateColModal(false)} className="p-1 text-gray-400 hover:text-gray-600">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleCreateCollection} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                        Icône Emoji
                                    </label>
                                    <div className="flex gap-2">
                                        {['🥘', '🌴', '🍢', '🌶️', '🍲', '✨', '🎉'].map(emoji => (
                                            <button
                                                key={emoji}
                                                type="button"
                                                onClick={() => setNewColEmoji(emoji)}
                                                className={cn(
                                                    "w-9 h-9 rounded-xl text-lg flex items-center justify-center border transition-all",
                                                    newColEmoji === emoji ? "border-primary bg-primary/10 scale-110" : "border-gray-200 hover:bg-gray-50"
                                                )}
                                            >
                                                {emoji}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                        Titre du carnet
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="ex: Recettes pour impressionner"
                                        value={newColTitle}
                                        onChange={(e) => setNewColTitle(e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:border-primary"
                                    />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                        Description (optionnelle)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="ex: Sélection pour les dîners du samedi"
                                        value={newColDesc}
                                        onChange={(e) => setNewColDesc(e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:border-primary"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all mt-2 active:scale-95 shadow-md"
                                >
                                    Créer le carnet
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
