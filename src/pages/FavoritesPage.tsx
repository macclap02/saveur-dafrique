import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    Heart, ShoppingBag, FolderHeart, Plus, Trash2, CheckCircle2,
    Share2, Copy, Check, X, ChefHat, Store, ShoppingCart,
    ChevronDown, ChevronUp, RotateCcw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { RecipeCard } from '../components/ui/RecipeCard';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import { useLocalizedRecipes } from '../lib/localizedData';
import {
    getShoppingList, toggleShoppingItem, removeShoppingItem, removeShoppingItemsByRecipe,
    clearCheckedShoppingItems, clearAllShoppingItems, formatShoppingListForShare,
    type ShoppingItem
} from '../lib/shoppingList';
import {
    getUserCollections, createCollection, deleteCollection,
    type RecipeCollection
} from '../lib/collections';
import { WhereToBuyDrawer } from '../components/ui/WhereToBuyDrawer';

export function FavoritesPage() {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const localizedRecipes = useLocalizedRecipes();
    const { isAuthenticated, effectiveFavorites } = useAuth();
    const initialTab = searchParams.get('tab');
    const [activeTab, setActiveTab] = useState<'favorites' | 'shopping' | 'collections'>(
        initialTab === 'shopping' || initialTab === 'collections' ? initialTab : 'favorites'
    );

    // Shopping List State
    const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
    const [selectedRecipeFilter, setSelectedRecipeFilter] = useState<string>('all');
    const [selectedForBuy, setSelectedForBuy] = useState<Set<string>>(new Set());
    const [showBoughtItems, setShowBoughtItems] = useState(false);
    const [showWhereToBuy, setShowWhereToBuy] = useState(false);
    const [copiedShare, setCopiedShare] = useState(false);
    const [toastMsg, setToastMsg] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(null), 2600);
    };

    useEffect(() => {
        const paramTab = searchParams.get('tab');
        if (paramTab === 'favorites' || paramTab === 'shopping' || paramTab === 'collections') {
            setActiveTab(paramTab);
        }
        const paramRecipe = searchParams.get('recipe');
        if (paramRecipe) {
            setSelectedRecipeFilter(paramRecipe);
            setSelectedForBuy(new Set());
        }
        if (searchParams.get('find') === '1') {
            setActiveTab('shopping');
            setShowWhereToBuy(true);
            const next = new URLSearchParams(searchParams);
            next.delete('find');
            setSearchParams(next, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    // Collections State
    const [collections, setCollections] = useState<RecipeCollection[]>([]);
    const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
    const [showCreateColModal, setShowCreateColModal] = useState(false);
    const [newColTitle, setNewColTitle] = useState('');
    const [newColDesc, setNewColDesc] = useState('');
    const [newColEmoji, setNewColEmoji] = useState('🥘');

    const favoriteRecipes = localizedRecipes.filter(r => effectiveFavorites?.includes(r.id));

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
        setSelectedForBuy((prev) => {
            if (!prev.has(id)) return prev;
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    };

    const handleRemoveRecipeGroup = (recipeTitle: string, isMisc: boolean) => {
        const keyToRemove = isMisc ? '' : recipeTitle;
        setShoppingItems(removeShoppingItemsByRecipe(keyToRemove));
        setSelectedForBuy(new Set());
        if (selectedRecipeFilter === recipeTitle) {
            setSelectedRecipeFilter('all');
        }
    };

    const handleToggleSelectForBuy = (id: string) => {
        setSelectedForBuy((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const handleToggleSelectGroup = (items: ShoppingItem[]) => {
        const allSelected = items.length > 0 && items.every((i) => selectedForBuy.has(i.id));
        setSelectedForBuy((prev) => {
            const next = new Set(prev);
            if (allSelected) {
                items.forEach((i) => next.delete(i.id));
            } else {
                items.forEach((i) => next.add(i.id));
            }
            return next;
        });
    };

    const handleClearChecked = () => {
        setShoppingItems(clearCheckedShoppingItems());
    };

    const handleClearAll = () => {
        if (confirm(t('favorites.confirm_clear_all'))) {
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
        if (confirm(t('favorites.confirm_delete_collection'))) {
            deleteCollection(id);
            setCollections(getUserCollections());
            if (selectedCollectionId === id) setSelectedCollectionId(null);
        }
    };

    const remainingItems = useMemo(() => shoppingItems.filter((i) => !i.checked), [shoppingItems]);
    const boughtItems = useMemo(() => shoppingItems.filter((i) => i.checked), [shoppingItems]);
    const miscLabel = t('favorites.other_ingredients');

    // Group remaining items by recipeTitle
    const groupedRemaining = useMemo(() => {
        return remainingItems.reduce((acc, item) => {
            const key = item.recipeTitle || miscLabel;
            if (!acc[key]) acc[key] = [];
            acc[key].push(item);
            return acc;
        }, {} as Record<string, ShoppingItem[]>);
    }, [remainingItems, miscLabel]);

    const recipeGroupNames = useMemo(() => Object.keys(groupedRemaining), [groupedRemaining]);

    // Auto-reset recipe filter if that recipe was removed
    useEffect(() => {
        if (selectedRecipeFilter !== 'all' && !groupedRemaining[selectedRecipeFilter]) {
            setSelectedRecipeFilter('all');
        }
    }, [selectedRecipeFilter, groupedRemaining]);

    const visibleGroups = useMemo(() => {
        if (selectedRecipeFilter !== 'all' && groupedRemaining[selectedRecipeFilter]) {
            return [[selectedRecipeFilter, groupedRemaining[selectedRecipeFilter]] as [string, ShoppingItem[]]];
        }
        return Object.entries(groupedRemaining);
    }, [selectedRecipeFilter, groupedRemaining]);

    const visibleRemainingItems = useMemo(
        () => visibleGroups.flatMap(([, items]) => items),
        [visibleGroups]
    );

    const activeSelectedItems = useMemo(
        () => visibleRemainingItems.filter((i) => selectedForBuy.has(i.id)),
        [visibleRemainingItems, selectedForBuy]
    );

    // Items passed to the compact WhereToBuyDrawer: explicitly checked items, or all visible items in the isolated recipe
    const drawerTargetItems =
        activeSelectedItems.length > 0 ? activeSelectedItems : visibleRemainingItems;

    const checkedShoppingCount = boughtItems.length;

    // Active collection details
    const activeCollection = collections.find(c => c.id === selectedCollectionId);
    const activeCollectionRecipes = activeCollection
        ? localizedRecipes.filter(r => activeCollection.recipeIds.includes(r.id))
        : [];

    return (
        <div className="min-h-screen bg-gray-50/50 pb-36">
            {/* Header with Segmented Control */}
            <div className="px-6 pt-6 pb-3 bg-white sticky top-0 z-20 shadow-xs border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-serif font-black text-gray-900 flex items-center gap-2">
                            <span>{t('favorites.header_title')}</span>
                        </h1>
                        <p className="text-xs text-gray-400 font-medium">{t('favorites.header_sub')}</p>
                    </div>

                    {!isAuthenticated && (
                        <Link
                            to="/login"
                            className="px-3 py-1.5 bg-orange-50 text-primary text-xs font-bold rounded-xl border border-orange-200/60 hover:bg-orange-100 transition-all"
                        >
                            {t('favorites.login_btn')}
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
                        <span>{t('favorites.tab_favorites')}</span>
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
                        <span>{t('favorites.tab_shopping')}</span>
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
                        <span>{t('favorites.tab_collections')}</span>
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
                                <div key={recipe.id} className="space-y-1.5">
                                    <RecipeCard recipe={recipe} />
                                    <Link
                                        to={`/recipe/${recipe.id}#ingredients`}
                                        className="w-full py-2 px-3.5 rounded-2xl bg-white hover:bg-orange-50 border border-gray-200/80 hover:border-orange-200 text-xs font-bold text-gray-700 hover:text-primary flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                                    >
                                        <ShoppingCart className="w-3.5 h-3.5 text-primary shrink-0" />
                                        <span>{t('favorites.pick_ingredients_link')}</span>
                                    </Link>
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl p-8 border border-gray-100 mt-4 shadow-2xs">
                            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
                                <Heart className="w-7 h-7 text-rose-400" />
                            </div>
                            <h2 className="text-xl font-serif font-bold text-gray-900 mb-2">{t('favorites.empty_title')}</h2>
                            <p className="text-xs text-gray-500 mb-6 max-w-xs leading-relaxed">
                                {t('favorites.empty_desc')}
                            </p>
                            <Link to="/recipes" className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md">
                                {t('favorites.explore_btn', { count: localizedRecipes.length })}
                            </Link>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 2: SHOPPING LIST — Recipe isolation + compact selection + WhereToBuyDrawer */}
            {activeTab === 'shopping' && (
                <div className="p-5 sm:p-6 pb-44 max-w-2xl mx-auto">
                    {shoppingItems.length > 0 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                            {/* Horizontal Recipe Isolation Pills */}
                            {recipeGroupNames.length > 1 && (
                                <div className="space-y-1.5">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1">
                                        {t('favorites.isolate_recipe_label')}
                                    </p>
                                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-1">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedRecipeFilter('all');
                                                setSelectedForBuy(new Set());
                                            }}
                                            className={cn(
                                                'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors',
                                                selectedRecipeFilter === 'all'
                                                    ? 'bg-gray-900 text-white border-gray-900 shadow-2xs'
                                                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary/40'
                                            )}
                                        >
                                            {t('favorites.filter_all_recipes', { count: remainingItems.length })}
                                        </button>
                                        {recipeGroupNames.map((name) => {
                                            const active = selectedRecipeFilter === name;
                                            return (
                                                <button
                                                    key={name}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedRecipeFilter(active ? 'all' : name);
                                                        setSelectedForBuy(new Set());
                                                    }}
                                                    className={cn(
                                                        'px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors',
                                                        active
                                                            ? 'bg-primary text-white border-primary shadow-2xs'
                                                            : 'bg-white text-gray-700 border-gray-200 hover:bg-orange-50 hover:text-primary'
                                                    )}
                                                >
                                                    {name} ({groupedRemaining[name].length})
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Action Toolbar */}
                            <div className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-2xs flex flex-wrap items-center justify-between gap-2.5">
                                <div className="text-xs text-gray-500 font-semibold leading-snug">
                                    {activeSelectedItems.length > 0
                                        ? t('favorites.selected_to_buy_count', { count: activeSelectedItems.length })
                                        : t('favorites.remaining_hint', { count: visibleRemainingItems.length })}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleShareWhatsApp}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        {t('favorites.whatsapp_btn')}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleCopyList}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-all active:scale-95"
                                    >
                                        {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                        {copiedShare ? t('common.copied') : t('common.copy')}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleClearAll}
                                        className="p-1.5 text-gray-400 hover:text-rose-500 rounded-xl transition-colors"
                                        aria-label={t('common.delete')}
                                        title={t('common.delete')}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Grouped Remaining Shopping Items */}
                            {visibleGroups.length > 0 ? (
                                <div className="space-y-4">
                                    {visibleGroups.map(([recipeTitle, items]) => {
                                        const allSelectedInGroup = items.every((i) => selectedForBuy.has(i.id));
                                        const isMisc = recipeTitle === miscLabel && items.every((i) => !i.recipeTitle);
                                        return (
                                            <div key={recipeTitle} className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-3">
                                                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                                                    <h3 className="font-serif font-bold text-sm sm:text-base text-gray-900 flex items-center gap-2 min-w-0">
                                                        <ChefHat className="w-4 h-4 text-primary shrink-0" />
                                                        <span className="break-words">{recipeTitle}</span>
                                                    </h3>
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleSelectGroup(items)}
                                                            className="text-[11px] font-bold text-primary hover:underline"
                                                        >
                                                            {allSelectedInGroup
                                                                ? t('recipe.deselect_all_ingredients')
                                                                : t('recipe.select_all_ingredients')}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveRecipeGroup(recipeTitle, isMisc)}
                                                            className="px-2 py-1 rounded-lg bg-gray-100 hover:bg-rose-50 text-gray-500 hover:text-rose-600 text-[10px] font-bold transition-colors"
                                                            title={t('favorites.remove_recipe_btn')}
                                                        >
                                                            {t('favorites.remove_recipe_btn')}
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    {items.map((item) => {
                                                        const isSelected = selectedForBuy.has(item.id);
                                                        return (
                                                            <div
                                                                key={item.id}
                                                                onClick={() => handleToggleSelectForBuy(item.id)}
                                                                className={cn(
                                                                    'flex items-center justify-between gap-2.5 p-3 rounded-2xl border transition-all cursor-pointer',
                                                                    isSelected
                                                                        ? 'bg-orange-50/80 border-primary/50 ring-1 ring-primary/15'
                                                                        : 'bg-white border-gray-100 hover:border-primary/30'
                                                                )}
                                                            >
                                                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                                                    <span
                                                                        className={cn(
                                                                            'w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all',
                                                                            isSelected
                                                                                ? 'bg-primary border-primary text-white'
                                                                                : 'border-gray-300 bg-white text-transparent'
                                                                        )}
                                                                    >
                                                                        <Check className="w-3 h-3 stroke-[3]" />
                                                                    </span>
                                                                    <div className="min-w-0 flex-1">
                                                                        <span
                                                                            className={cn(
                                                                                'text-xs sm:text-sm font-medium leading-snug break-words block',
                                                                                isSelected ? 'text-gray-900 font-bold' : 'text-gray-800'
                                                                            )}
                                                                        >
                                                                            {item.name}
                                                                        </span>
                                                                        {item.quantity && (
                                                                            <span className="text-[11px] font-semibold text-gray-400 block">
                                                                                {item.quantity}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                <div className="flex items-center gap-1 shrink-0">
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            handleToggleItem(item.id);
                                                                        }}
                                                                        title={t('favorites.mark_bought_btn')}
                                                                        aria-label={t('favorites.mark_bought_btn')}
                                                                        className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold transition-colors"
                                                                    >
                                                                        {t('favorites.mark_bought_short')}
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            handleRemoveItem(item.id);
                                                                        }}
                                                                        aria-label={t('common.delete')}
                                                                        className="text-gray-300 hover:text-rose-500 p-1.5 rounded-lg transition-colors"
                                                                    >
                                                                        <Trash2 className="w-3.5 h-3.5" />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 text-center space-y-2">
                                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                                    <p className="text-sm font-serif font-bold text-emerald-950">
                                        {t('favorites.all_bought_title')}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleClearChecked}
                                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                                    >
                                        {t('favorites.clear_checked')}
                                    </button>
                                </div>
                            )}

                            {/* Collapsible "Already Bought" Drawer */}
                            {checkedShoppingCount > 0 && (
                                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                                    <div className="px-4 py-3 flex items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setShowBoughtItems((v) => !v)}
                                            className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-800"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                            <span>{t('favorites.bought_section_title', { count: checkedShoppingCount })}</span>
                                            <ChevronDown
                                                className={cn(
                                                    'w-3.5 h-3.5 transition-transform',
                                                    showBoughtItems && 'rotate-180'
                                                )}
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleClearChecked}
                                            className="text-[11px] font-bold text-rose-500 hover:underline"
                                        >
                                            {t('favorites.clear_checked')}
                                        </button>
                                    </div>
                                    {showBoughtItems && (
                                        <div className="px-4 pb-3 pt-1 border-t border-gray-100 space-y-1.5">
                                            {boughtItems.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center justify-between gap-2 py-1.5 text-xs text-gray-400"
                                                >
                                                    <span className="line-through break-words">{item.name}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleItem(item.id)}
                                                        className="inline-flex items-center gap-1 text-[10px] font-bold text-gray-500 hover:text-primary shrink-0"
                                                    >
                                                        <RotateCcw className="w-3 h-3" />
                                                        {t('favorites.restore_item_btn')}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl p-8 border border-gray-100 mt-4 shadow-2xs">
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                                <ShoppingBag className="w-7 h-7 text-primary" />
                            </div>
                            <h2 className="text-xl font-serif font-bold text-gray-900 mb-2">{t('favorites.shopping_empty_title')}</h2>
                            <p className="text-xs text-gray-500 mb-6 max-w-xs leading-relaxed">
                                {t('favorites.shopping_empty_desc')}
                            </p>
                            <Link to="/recipes" className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md">
                                {t('favorites.browse_recipes')}
                            </Link>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 3: COLLECTIONS */}
            {activeTab === 'collections' && (
                <div className="p-6 max-w-4xl mx-auto">
                    {selectedCollectionId && activeCollection ? (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <button
                                    onClick={() => setSelectedCollectionId(null)}
                                    className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1.5"
                                >
                                    {t('favorites.back_collections')}
                                </button>
                                <button
                                    onClick={() => handleDeleteCollection(activeCollection.id)}
                                    className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-semibold"
                                >
                                    <Trash2 className="w-3.5 h-3.5" /> {t('favorites.delete_collection')}
                                </button>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-gray-100 mb-6 shadow-2xs">
                                <div className="text-4xl mb-2">{activeCollection.emoji}</div>
                                <h2 className="text-2xl font-serif font-black text-gray-900 mb-1">{activeCollection.title}</h2>
                                {activeCollection.description && (
                                    <p className="text-xs text-gray-500 mb-2">{activeCollection.description}</p>
                                )}
                                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                    {t(activeCollectionRecipes.length <= 1 ? 'recipe.collection_recipe_one' : 'recipe.collection_recipe_other', { count: activeCollectionRecipes.length })}
                                </span>
                            </div>

                            {activeCollectionRecipes.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {activeCollectionRecipes.map(recipe => (
                                        <div key={recipe.id} className="space-y-1.5">
                                            <RecipeCard recipe={recipe} />
                                            <Link
                                                to={`/recipe/${recipe.id}#ingredients`}
                                                className="w-full py-2 px-3.5 rounded-2xl bg-white hover:bg-orange-50 border border-gray-200/80 hover:border-orange-200 text-xs font-bold text-gray-700 hover:text-primary flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                                            >
                                                <ShoppingCart className="w-3.5 h-3.5 text-primary shrink-0" />
                                                <span>{t('favorites.pick_ingredients_link')}</span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 p-6">
                                    <p className="text-xs text-gray-500 mb-4">{t('favorites.collection_empty')}</p>
                                    <Link to="/recipes" className="inline-block bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl">
                                        {t('favorites.add_recipes_btn')}
                                    </Link>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-lg font-serif font-bold text-gray-900">{t('favorites.collections_title')}</h2>
                                    <p className="text-xs text-gray-400">{t('favorites.collections_sub')}</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowCreateColModal(true)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
                                >
                                    <Plus className="w-4 h-4" />
                                    {t('favorites.new_collection_btn')}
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
                                            <span>{t(col.recipeIds.length <= 1 ? 'recipe.collection_recipe_one' : 'recipe.collection_recipe_other', { count: col.recipeIds.length })}</span>
                                            <span className="text-primary group-hover:translate-x-1 transition-transform">{t('common.explore')} →</span>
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
                                <h3 className="font-serif font-bold text-lg text-gray-900">{t('favorites.new_collection_title')}</h3>
                                <button onClick={() => setShowCreateColModal(false)} className="p-1 text-gray-400 hover:text-gray-600">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleCreateCollection} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                        {t('favorites.emoji_label')}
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
                                        {t('favorites.title_label')}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder={t('favorites.title_placeholder')}
                                        value={newColTitle}
                                        onChange={(e) => setNewColTitle(e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:border-primary"
                                    />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                        {t('favorites.desc_label')}
                                    </label>
                                    <input
                                        type="text"
                                        placeholder={t('favorites.desc_placeholder')}
                                        value={newColDesc}
                                        onChange={(e) => setNewColDesc(e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:border-primary"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all mt-2 active:scale-95 shadow-md"
                                >
                                    {t('favorites.create_btn')}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            {/* Floating Bottom Bar on Shopping Tab: "Où les acheter ?" */}
            <AnimatePresence>
                {activeTab === 'shopping' && visibleRemainingItems.length > 0 && (
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 30, opacity: 0 }}
                        className="fixed bottom-24 inset-x-0 px-4 z-[60] pointer-events-none"
                    >
                        <div className="max-w-md mx-auto pointer-events-auto">
                            <button
                                type="button"
                                onClick={() => setShowWhereToBuy(true)}
                                className="w-full py-3.5 px-5 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white shadow-2xl border border-amber-400/25 flex items-center justify-between gap-3 active:scale-[0.99] transition-all"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                                        <Store className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs sm:text-sm font-bold text-white truncate">
                                        {activeSelectedItems.length > 0
                                            ? t('favorites.floating_selected_label', { count: activeSelectedItems.length })
                                            : t('favorites.floating_remaining_label', { count: visibleRemainingItems.length })}
                                    </span>
                                </div>
                                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-black shrink-0 shadow-sm">
                                    <span>{t('favorites.floating_where_to_buy_btn')}</span>
                                    <ChevronUp className="w-3.5 h-3.5" />
                                </span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Compact Where-To-Buy Bottom Drawer (Top 3 Local + Top 3 Online) */}
            <WhereToBuyDrawer
                isOpen={showWhereToBuy}
                selectedItems={drawerTargetItems}
                contextLabel={
                    selectedRecipeFilter !== 'all' ? selectedRecipeFilter : undefined
                }
                onClose={() => setShowWhereToBuy(false)}
                onToggleItem={handleToggleItem}
                onNotify={showToast}
            />

            {/* Toast Feedback */}
            <AnimatePresence>
                {toastMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] max-w-[90vw] px-4 py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-bold shadow-xl flex items-center gap-2"
                    >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{toastMsg}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
