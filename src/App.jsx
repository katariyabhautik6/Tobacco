import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import {
  CATALOGUE_ITEMS,
  CATEGORY_CARDS,
  FEATURED_PRODUCT
} from './data/catalogData';
import { DEFAULT_THEME_ID, getThemePresetById } from './data/themePresets';
import { useSavedCollections } from './hooks/useSavedCollections';
import { useUserAccount } from './hooks/useUserAccount';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { AdBannerCarousel } from './components/layout/AdBannerCarousel';
import { AgeVerificationGate } from './components/intro/AgeVerificationGate';
import { IntroOverlay } from './components/intro/IntroOverlay';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { HeroBanner } from './sections/HeroBanner';
import { CategoryBrowser } from './sections/CategoryBrowser';
import { EditorialShowcase } from './sections/EditorialShowcase';
import { FeaturedInfoPanel } from './sections/FeaturedInfoPanel';
import { InfoModal } from './components/ui/InfoModal';
import { ProductDetailPage } from './components/ui/ProductDetailPage';
import { ProfileModal } from './components/ui/ProfileModal';
import { CollectionDrawer } from './components/ui/CollectionDrawer';
import { ToastNotice } from './components/ui/ToastNotice';

export default function App() {
  const initialCategory = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const catParam = new URLSearchParams(window.location.search).get('category');
    return CATEGORY_CARDS.some((c) => c.id === catParam) ? catParam : null;
  }, []);

  const initialView = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const v = new URLSearchParams(window.location.search).get('view');
    return v === 'profile' ? { type: 'profile' } : null;
  }, []);

  const [activeTab, setActiveTab] = useState(initialCategory ? 'categories' : 'overview');
  const [browseCategoryId, setBrowseCategoryId] = useState(initialCategory);
  const [catalogueSearch, setCatalogueSearch] = useState('');
  const [modalState, setModalState] = useState(initialView);
  const [collectionView, setCollectionView] = useState(null);
  const [inStorefront, setInStorefront] = useState(false);
  const [introCovered, setIntroCovered] = useState(false);
  const [isAgeVerified, setIsAgeVerified] = useState(() => {
    try {
      return (
        localStorage.getItem('fl_age_verified_v1') === 'true' ||
        sessionStorage.getItem('fl_age_verified_v1') === 'true'
      );
    } catch {
      return false;
    }
  });
  const storefrontRef = useRef(null);
  const introSpacerRef = useRef(null);

  const isAccountPageOpen = modalState?.type === 'profile';
  const isProductPageOpen = modalState?.type === 'product' && Boolean(modalState?.item);

  useScrollReveal(
    storefrontRef,
    `${browseCategoryId || 'all'}::${catalogueSearch}::${isAccountPageOpen}::${isProductPageOpen}`
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategoryFilter, setSearchCategoryFilter] = useState('all');
  const [deliveryZip, setDeliveryZip] = useState('10001');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('fl_preferences');
      return saved ? JSON.parse(saved) : { reducedMotion: false };
    } catch {
      return { reducedMotion: false };
    }
  });

  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem('fl_theme_id') || DEFAULT_THEME_ID;
    } catch {
      return DEFAULT_THEME_ID;
    }
  });

  useEffect(() => {
    const preset = getThemePresetById(themeId);
    const root = document.documentElement;
    root.setAttribute('data-theme', preset.id);
    root.setAttribute('data-theme-mode', preset.isLight ? 'light' : 'dark');
    Object.entries(preset.vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
    try {
      localStorage.setItem('fl_theme_id', preset.id);
    } catch {
      // Ignore storage errors
    }
  }, [themeId]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }, []);

  useEffect(() => {
    const hashId = window.location.hash ? window.location.hash.slice(1) : '';
    const targetId = hashId || (initialCategory ? 'section-catalogue' : '');
    if (targetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    }
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [initialCategory]);

  const allEntries = useMemo(() => {
    const map = new Map();
    [...CATALOGUE_ITEMS, FEATURED_PRODUCT, ...CATEGORY_CARDS].forEach((entry) => {
      if (!map.has(entry.id)) {
        map.set(entry.id, entry);
      }
    });
    return Array.from(map.values());
  }, []);

  const entryById = useMemo(() => {
    const map = new Map();
    allEntries.forEach((entry) => map.set(entry.id, entry));
    return map;
  }, [allEntries]);

  const {
    cartIds,
    cartQtyById,
    cartCount,
    cartItems,
    favouriteIds,
    favouriteItems,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleFavourite,
    clearFavourites
  } = useSavedCollections(entryById, showToast);

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.lineTotal || 0), 0),
    [cartItems]
  );

  const account = useUserAccount(showToast, setDeliveryZip);

  useEffect(() => {
    try {
      localStorage.setItem('fl_preferences', JSON.stringify(preferences));
    } catch {
      // Ignore storage failures
    }
    if (preferences.reducedMotion) {
      document.documentElement.setAttribute('data-motion', 'reduced');
    } else {
      document.documentElement.removeAttribute('data-motion');
    }
  }, [preferences]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const searchable = [];
    const seenKeys = new Set();
    for (const item of allEntries) {
      const key = `${item.name}::${item.categoryId || 'cat'}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        searchable.push(item);
      }
    }
    return searchable.filter((item) => {
      if (searchCategoryFilter !== 'all' && item.categoryId !== searchCategoryFilter) {
        return false;
      }
      if (!q) return true;
      const text = [
        item.name,
        item.categoryLabel,
        item.classification,
        item.formatSpec,
        item.shortDesc,
        item.flavorNotes
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [allEntries, searchQuery, searchCategoryFilter]);

  const handleGoHome = () => {
    setActiveTab('overview');
    setBrowseCategoryId(null);
    setCatalogueSearch('');
    setModalState(null);
    setCollectionView(null);
    const shell = document.getElementById('storefront-shell');
    if (shell) {
      shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBrowseCategory = (catId) => {
    setBrowseCategoryId(catId);
    setActiveTab('categories');
    setModalState(null);
    setCollectionView(null);
  };

  const scrollToSection = useCallback((id) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }, []);

  const handleSelectCategoryAndScroll = (catId) => {
    setCatalogueSearch('');
    setSearchQuery('');
    handleBrowseCategory(catId);
    scrollToSection(catId ? 'section-catalogue' : 'storefront-shell');
  };

  const handleSelectMegaMenuItem = (item) => {
    if (!item) return;
    setModalState(null);
    setCollectionView(null);
    setBrowseCategoryId(item.categoryId || null);
    setCatalogueSearch(item.name);
    setSearchQuery(item.name);
    setActiveTab('categories');
    scrollToSection('section-catalogue');
  };

  const handleAgeVerified = useCallback((rememberMe) => {
    try {
      sessionStorage.setItem('fl_age_verified_v1', 'true');
      if (rememberMe) {
        localStorage.setItem('fl_age_verified_v1', 'true');
      }
    } catch {
      // Ignore storage errors
    }
    setIsAgeVerified(true);
  }, []);

  const handleOpenProductDetails = (item) => {
    setCollectionView(null);
    setModalState({ type: 'product', item });
    requestAnimationFrame(() => {
      const shell = document.getElementById('storefront-shell');
      if (shell) {
        shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleOpenModalType = (type, section = 'orders') => {
    setCollectionView(null);
    setModalState(type === 'profile' ? { type: 'profile', section } : { type });
    setActiveTab(type);
    if (type === 'profile') {
      requestAnimationFrame(() => {
        const shell = document.getElementById('storefront-shell');
        if (shell) {
          shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };

  const handleOpenCollection = (view) => {
    setModalState(null);
    setCollectionView(view);
    setActiveTab(view);
  };

  const handleBuyNowItem = (item) => {
    if (item?.id && !(cartQtyById[item.id] > 0)) {
      addToCart(item);
    }
    setModalState(null);
    setCollectionView('cart');
    setActiveTab('cart');
  };

  const handleOrderAgain = (order) => {
    if (!order?.items?.length) return;
    let addedCount = 0;
    order.items.forEach((orderItem) => {
      const catalogEntry = entryById.get(orderItem.id);
      if (catalogEntry) {
        const repeatCount = Math.max(1, orderItem.qty || 1);
        for (let k = 0; k < repeatCount; k += 1) {
          addToCart(catalogEntry);
          addedCount += 1;
        }
      }
    });
    setModalState(null);
    setCollectionView('cart');
    setActiveTab('cart');
    if (addedCount > 0) {
      showToast(`Added ${addedCount} item${addedCount === 1 ? '' : 's'} from #${order.id} to bag`);
    }
  };

  const handleSelectTheme = useCallback(
    (nextThemeId) => {
      const preset = getThemePresetById(nextThemeId);
      setThemeId(preset.id);
      showToast(`Theme switched to ${preset.name}`);
    },
    [showToast]
  );

  useEffect(() => {
    if (!isAgeVerified) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
    const el = storefrontRef.current;
    const spacer = introSpacerRef.current;
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const cleanups = [];
    if (el) {
      const obsStorefront = new IntersectionObserver(
        (entries) => {
          if (entries[0]) {
            setInStorefront(entries[0].isIntersecting);
          }
        },
        { rootMargin: '0px 0px -35% 0px', threshold: 0 }
      );
      obsStorefront.observe(el);
      cleanups.push(() => obsStorefront.disconnect());
    }

    if (spacer) {
      const obsSpacer = new IntersectionObserver(
        (entries) => {
          if (entries[0]) {
            setIntroCovered(!entries[0].isIntersecting);
          }
        },
        { threshold: 0 }
      );
      obsSpacer.observe(spacer);
      cleanups.push(() => obsSpacer.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, [isAgeVerified]);

  if (!isAgeVerified) {
    return <AgeVerificationGate onVerified={handleAgeVerified} />;
  }

  return (
    <div className="app-stage">
      <IntroOverlay isCovered={introCovered} themeId={themeId} />
      <div className="fl-intro-spacer" ref={introSpacerRef} aria-hidden="true" />

      <div className="mobile-shell" id="storefront-shell" ref={storefrontRef}>
        <AmbientBackground themeId={themeId} />

        <AdBannerCarousel
          onSelectCategory={handleSelectCategoryAndScroll}
          themeId={themeId}
        />

        <Header
          activeCategoryId={browseCategoryId}
          onSelectCategory={handleSelectCategoryAndScroll}
          onSelectMegaMenuItem={handleSelectMegaMenuItem}
          cartCount={cartCount}
          cartSubtotal={cartSubtotal}
          favouriteCount={favouriteItems.length}
          accountName={account.profile.name}
          searchQuery={searchQuery}
          searchResults={searchResults}
          themeId={themeId}
          onSelectTheme={handleSelectTheme}
          deliveryZip={deliveryZip}
          onChangeZip={setDeliveryZip}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setCatalogueSearch(q);
          }}
          onSelectSearchItem={handleOpenProductDetails}
          onSubmitSearchToCatalogue={(q) => {
            setModalState(null);
            setCollectionView(null);
            setBrowseCategoryId(null);
            setActiveTab('categories');
            setCatalogueSearch(q);
            scrollToSection('section-catalogue');
          }}
          onGoHome={handleGoHome}
          onOpenModal={handleOpenModalType}
          onOpenWishlist={() => handleOpenCollection('favourites')}
          onOpenCart={() => handleOpenCollection('cart')}
        />

        {isAccountPageOpen ? (
          <main className="fl-account-page-main">
            <ProfileModal
              isOpen={true}
              initialSection={modalState?.section || 'orders'}
              onClose={() => setModalState(null)}
              profile={account.profile}
              walletBalance={account.walletBalance}
              orders={account.orders}
              addresses={account.addresses}
              tickets={account.tickets}
              onAddWalletFunds={account.addWalletFunds}
              onRedeemGiftCard={account.redeemGiftCard}
              onUpdateProfile={account.updateProfile}
              onOrderAgain={handleOrderAgain}
              onAddAddress={account.addAddress}
              onSelectDefaultAddress={account.selectDefaultAddress}
              onRemoveAddress={account.removeAddress}
              onSubmitTicket={account.submitSupportTicket}
              onResolveTicket={account.resolveSupportTicket}
              onResetDemo={account.resetDemoAccount}
              preferences={preferences}
              onUpdatePreferences={setPreferences}
              onOpenCompliance={() => setModalState({ type: 'information' })}
            />
          </main>
        ) : isProductPageOpen ? (
          <main className="fl-account-page-main">
            <ProductDetailPage
              item={modalState.item}
              onBack={() => setModalState(null)}
              onSelectCategory={handleSelectCategoryAndScroll}
              onSelectItem={handleOpenProductDetails}
              cartQty={cartQtyById[modalState.item.id] || 0}
              isFavourite={favouriteIds.includes(modalState.item.id)}
              onAddToCart={addToCart}
              onUpdateCartQty={updateCartQty}
              onBuyNowItem={handleBuyNowItem}
              onToggleFavourite={toggleFavourite}
              onNotify={showToast}
            />
          </main>
        ) : (
          <main className="main-feed">
            <HeroBanner
              onOrderNow={() => handleSelectCategoryAndScroll('cigars')}
            />

            <CategoryBrowser
              selectedCategoryId={browseCategoryId}
              onSelectCategory={handleBrowseCategory}
              searchQuery={catalogueSearch}
              onSearchChange={setCatalogueSearch}
              onInspectItem={handleOpenProductDetails}
              cartQtyById={cartQtyById}
              favouriteIds={favouriteIds}
              onAddToCart={addToCart}
              onUpdateCartQty={updateCartQty}
              onToggleFavourite={toggleFavourite}
            />

            <EditorialShowcase
              onInspectItem={handleOpenProductDetails}
              onAddToCart={addToCart}
              onSelectCategory={handleSelectCategoryAndScroll}
              onQuickSearch={(query) => {
                setBrowseCategoryId(null);
                setSearchQuery(query);
                setCatalogueSearch(query);
                document.getElementById('section-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onOpenSupport={() => handleOpenModalType('profile', 'support')}
            />

            <FeaturedInfoPanel
              onOpenCompliance={() => handleOpenModalType('information')}
              onSelectCategory={handleSelectCategoryAndScroll}
              onBrowseAll={() => {
                setBrowseCategoryId(null);
                setCatalogueSearch('');
                document.getElementById('section-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onOpenProfile={(sec) => handleOpenModalType('profile', typeof sec === 'string' ? sec : 'orders')}
              onOpenCart={() => handleOpenCollection('cart')}
              onNotify={showToast}
              deliveryZip={deliveryZip}
              onChangeZip={(zip) => {
                setDeliveryZip(zip);
                showToast(`Active express ZIP set to ${zip}`);
              }}
            />
          </main>
        )}

        {/* Floating Cart CTA */}
        {inStorefront && !collectionView && cartCount > 0 && (
          <div className="fl-zepto-bottom-bar">
            <button
              type="button"
              className="fl-cart-float-cta"
              onClick={() => handleOpenCollection('cart')}
            >
              <ShoppingCart size={16} strokeWidth={2.3} />
              <div className="fl-cart-float-meta">
                <strong>Cart</strong>
                <span>
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
            </button>
          </div>
        )}

        {inStorefront && (
          <BottomNav
            activeTab={isAccountPageOpen ? 'orders' : activeTab}
            onGoHome={handleGoHome}
            onBrowseCategories={() => {
              setModalState(null);
              setBrowseCategoryId(null);
              setActiveTab('categories');
              requestAnimationFrame(() => {
                document.getElementById('section-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }}
            onOpenOrders={() => handleOpenModalType('profile', 'orders')}
            onOpenCorner={() => handleSelectCategoryAndScroll('cigarettes')}
          />
        )}
      </div>

      <ToastNotice message={toastMessage} onDismiss={() => setToastMessage('')} />

      <InfoModal
        modalState={
          modalState?.type === 'profile' || modalState?.type === 'product' ? null : modalState
        }
        onClose={() => setModalState(null)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchCategoryFilter={searchCategoryFilter}
        onSearchCategoryChange={setSearchCategoryFilter}
        searchResults={searchResults}
        onSelectItem={handleOpenProductDetails}
        preferences={preferences}
        onUpdatePreferences={setPreferences}
        cartQtyById={cartQtyById}
        cartCount={cartCount}
        favouriteIds={favouriteIds}
        onAddToCart={addToCart}
        onUpdateCartQty={updateCartQty}
        onBuyNowItem={handleBuyNowItem}
        onToggleFavourite={toggleFavourite}
      />

      <CollectionDrawer
        activeView={collectionView}
        onSwitchView={setCollectionView}
        onClose={() => setCollectionView(null)}
        cartItems={cartItems}
        cartCount={cartCount}
        favouriteItems={favouriteItems}
        walletBalance={account.walletBalance}
        deliveryZip={deliveryZip}
        onUpdateQty={updateCartQty}
        onRemoveCart={removeFromCart}
        onClearCart={clearCart}
        onToggleFavourite={toggleFavourite}
        onClearFavourites={clearFavourites}
        onAddToCart={addToCart}
        onInspectItem={handleOpenProductDetails}
        onBrowseCategories={() => {
          setModalState(null);
          setBrowseCategoryId(null);
          requestAnimationFrame(() => {
            document.getElementById('section-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }}
        onCheckoutOrder={account.recordOrder}
      />
    </div>
  );
}
