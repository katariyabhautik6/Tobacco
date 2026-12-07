import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Heart,
  ImageOff,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import { BRAND_INFO, BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../../data/catalogData';
import './InfoModal.css';

export function InfoModal({
  modalState,
  onClose,
  searchQuery,
  onSearchChange,
  searchCategoryFilter,
  onSearchCategoryChange,
  searchResults,
  onSelectItem,
  preferences,
  onUpdatePreferences,
  cartQtyById = {},
  cartCount = 0,
  favouriteIds = [],
  onAddToCart,
  onUpdateCartQty,
  onBuyNowItem,
  onToggleFavourite
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setImgLoaded(false);
  }, [modalState]);

  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalState, onClose]);

  const relatedEntries = useMemo(() => {
    if (!modalState || modalState.type !== 'product' || !modalState.item?.categoryId) {
      return [];
    }
    return CATALOGUE_ITEMS.filter(
      (entry) =>
        entry.categoryId === modalState.item.categoryId &&
        entry.id !== modalState.item.id &&
        entry.name !== modalState.item.name
    ).slice(0, 2);
  }, [modalState]);

  if (!modalState) return null;

  const modalTitle =
    modalState.type === 'product'
      ? modalState.item.name
      : modalState.type === 'compliance'
        ? 'US Regulatory & Age Information'
        : modalState.type === 'search'
          ? 'Search Tobacco Archive'
          : modalState.type === 'information'
            ? 'Information & Disclaimers'
            : modalState.type === 'profile'
              ? 'Profile & Preferences'
              : 'Archive Navigation';

  return (
    <div className="fl-modal-backdrop" role="dialog" aria-modal="true" aria-label={modalTitle} onClick={onClose}>
      <div className="fl-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="fl-modal-head">
          {(modalState.type === 'product' || modalState.type === 'search') && (
            <button
              type="button"
              className="fl-modal-back-btn"
              aria-label="Back to previous view"
              onClick={onClose}
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </button>
          )}
          <h3 className="fl-modal-title">{modalTitle}</h3>
          <button type="button" className="fl-modal-close" aria-label="Close dialog" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Item Details View */}
        {modalState.type === 'product' && (
          <div className="fl-modal-body">
            <div className="fl-modal-large-visual">
              {imgFailed ? (
                <div className="fl-modal-img-fallback">
                  <ImageOff size={24} />
                  <span>Representative visual unavailable</span>
                </div>
              ) : (
                <img
                  src={modalState.item.image}
                  alt={`${modalState.item.name} representative visual`}
                  width={480}
                  height={320}
                  decoding="async"
                  className={imgLoaded ? 'is-visible' : ''}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgFailed(true)}
                />
              )}
              <span className="fl-modal-visual-badge">Representative Image</span>
            </div>

            <div>
              <span className="fl-modal-tag">
                {modalState.item.categoryLabel ||
                  modalState.item.classification ||
                  modalState.item.category}
              </span>
              <p className="fl-modal-copy">
                {modalState.item.description || modalState.item.shortDesc}
              </p>
            </div>

            <dl className="fl-modal-specs">
              <div>
                <dt>Price</dt>
                <dd style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>
                  {modalState.item.price || '$0.00'}
                </dd>
              </div>
              {modalState.item.packSize && (
                <div>
                  <dt>Pack / Size</dt>
                  <dd>{modalState.item.packSize}</dd>
                </div>
              )}
              {modalState.item.strength && (
                <div>
                  <dt>Strength</dt>
                  <dd>{modalState.item.strength}</dd>
                </div>
              )}
              {(modalState.item.formatSpec || modalState.item.cut) && (
                <div>
                  <dt>Cut / Format</dt>
                  <dd>{modalState.item.formatSpec || modalState.item.cut}</dd>
                </div>
              )}
              {(modalState.item.curingSpec ||
                modalState.item.cure ||
                modalState.item.cureMethod) && (
                <div>
                  <dt>Curing</dt>
                  <dd>
                    {modalState.item.curingSpec ||
                      modalState.item.cure ||
                      modalState.item.cureMethod}
                  </dd>
                </div>
              )}
              {modalState.item.flavorNotes && (
                <div>
                  <dt>Flavor Notes</dt>
                  <dd>{modalState.item.flavorNotes}</dd>
                </div>
              )}
              {(modalState.item.packagingSpec || modalState.item.packaging) && (
                <div>
                  <dt>Packaging</dt>
                  <dd>{modalState.item.packagingSpec || modalState.item.packaging}</dd>
                </div>
              )}
              {modalState.item.origin && (
                <div>
                  <dt>Origin</dt>
                  <dd>{modalState.item.origin}</dd>
                </div>
              )}
            </dl>

            <p className="fl-modal-disclaimer">{BRAND_INFO.regulatoryNotice}</p>

            {/* Quick Commerce ADD / Stepper + Express Buy Now */}
            {onAddToCart && modalState.item.id && (
              <div className="fl-modal-collection-actions">
                {(cartQtyById[modalState.item.id] || 0) > 0 && onUpdateCartQty ? (
                  <div className="fl-zepto-stepper" style={{ height: '40px', minWidth: '112px' }}>
                    <button
                      type="button"
                      className="fl-stepper-btn"
                      onClick={() => onUpdateCartQty(modalState.item.id, -1)}
                    >
                      <Minus size={14} strokeWidth={2.4} />
                    </button>
                    <span className="fl-stepper-count">{cartQtyById[modalState.item.id]}</span>
                    <button
                      type="button"
                      className="fl-stepper-btn"
                      onClick={() => onUpdateCartQty(modalState.item.id, 1)}
                    >
                      <Plus size={14} strokeWidth={2.4} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="fl-modal-col-btn"
                    onClick={() => onAddToCart(modalState.item)}
                  >
                    <Plus size={14} />
                    <span>ADD to Bag • {modalState.item.price}</span>
                  </button>
                )}

                {onBuyNowItem && (
                  <button
                    type="button"
                    className="gold-pill-btn"
                    onClick={() => onBuyNowItem(modalState.item)}
                  >
                    <span>Buy Now</span>
                    <ArrowRight size={14} />
                  </button>
                )}

                {onToggleFavourite && (
                  <button
                    type="button"
                    className={`fl-modal-col-btn ${
                      favouriteIds.includes(modalState.item.id) ? 'is-active' : ''
                    }`}
                    onClick={() => onToggleFavourite(modalState.item)}
                  >
                    <Heart
                      size={14}
                      fill={
                        favouriteIds.includes(modalState.item.id) ? 'currentColor' : 'none'
                      }
                    />
                    <span>
                      {favouriteIds.includes(modalState.item.id) ? 'Saved' : 'Save'}
                    </span>
                  </button>
                )}
              </div>
            )}

            {/* Related Informational Entries */}
            {relatedEntries.length > 0 && (
              <div className="fl-related-block">
                <span className="fl-related-heading">
                  Related in {modalState.item.categoryLabel}
                </span>
                <div className="fl-related-list">
                  {relatedEntries.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      className="fl-related-item"
                      onClick={() => onSelectItem(rel)}
                    >
                      <img src={rel.image} alt={rel.name} />
                      <div className="fl-related-meta">
                        <strong>{rel.name}</strong>
                        <span>{rel.formatSpec}</span>
                      </div>
                      <ChevronRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Global Search Modal */}
        {modalState.type === 'search' && (
          <div className="fl-modal-body">
            <div className="fl-modal-search-box">
              <Search size={15} className="fl-modal-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search item names, categories, or specs..."
                className="fl-search-input fl-search-input-padded"
                aria-label="Global tobacco archive search"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  className="fl-modal-search-clear"
                  aria-label="Clear search query"
                  onClick={() => onSearchChange('')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category Filter Pills inside Global Search */}
            <div className="fl-modal-filter-strip" role="tablist" aria-label="Filter search by category">
              <button
                type="button"
                role="tab"
                aria-selected={searchCategoryFilter === 'all'}
                className={`fl-modal-filter-chip ${searchCategoryFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => onSearchCategoryChange('all')}
              >
                All
              </button>
              {BROWSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={searchCategoryFilter === cat.id}
                  className={`fl-modal-filter-chip ${searchCategoryFilter === cat.id ? 'is-active' : ''}`}
                  onClick={() => onSearchCategoryChange(cat.id)}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>

            <div className="fl-search-meta-bar">
              <span>
                {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
              </span>
              {(searchQuery || searchCategoryFilter !== 'all') && (
                <button
                  type="button"
                  className="fl-clear-link"
                  onClick={() => {
                    onSearchChange('');
                    onSearchCategoryChange('all');
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="fl-search-results">
              {searchResults.length === 0 ? (
                <div className="fl-search-empty">
                  <p className="fl-modal-copy">
                    No informational entries matched your current search or category filter.
                  </p>
                  <button
                    type="button"
                    className="outline-gold-btn"
                    onClick={() => {
                      onSearchChange('');
                      onSearchCategoryChange('all');
                    }}
                  >
                    Reset Search &amp; Filter
                  </button>
                </div>
              ) : (
                searchResults.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="fl-search-item"
                    onClick={() => onSelectItem(entry)}
                  >
                    <img src={entry.image} alt={entry.name} />
                    <div className="fl-search-item-text">
                      <strong>{entry.name}</strong>
                      <span>
                        {entry.categoryLabel || entry.classification || entry.category}
                      </span>
                    </div>
                    <ChevronRight size={14} className="fl-search-item-arrow" />
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        {/* Information View (Step 8) */}
        {(modalState.type === 'information' || modalState.type === 'compliance') && (
          <div className="fl-modal-body">
            <div className="fl-info-block">
              <h4>About Flavor &amp; Leaf US</h4>
              <p className="fl-modal-copy">
                Flavor &amp; Leaf (ESTD 1881) is a US 21+ quick-commerce storefront offering express
                dispatch across {BROWSE_CATEGORIES.length} complete collections including Cigarettes,
                Premium Cigars, Cigarillos, Smokeless, Nicotine Pouches, Pipe, RYO, Hookah Shisha,
                Vapes, Heated Tobacco, and Specialty Wraps.
              </p>
            </div>

            <div className="fl-info-block">
              <h4>US Delivery &amp; 21+ Verification</h4>
              <p className="fl-modal-highlight">{BRAND_INFO.ageNotice}</p>
              <p className="fl-modal-copy" style={{ marginTop: '8px' }}>
                {BRAND_INFO.regulatoryNotice}
              </p>
            </div>

            <div className="fl-info-block">
              <h4>Express Shipping</h4>
              <p className="fl-modal-copy">
                Orders over $35 qualify for FREE US Express Courier delivery (25–40 min local metro
                dispatch). Adult signature &amp; valid ID required at doorstep.
              </p>
            </div>
          </div>
        )}

        {/* Profile & Interface Preferences View */}
        {modalState.type === 'profile' && (
          <div className="fl-modal-body">
            <div className="fl-info-block">
              <h4>US 21+ Verified Session</h4>
              <p className="fl-modal-highlight">{BRAND_INFO.ageNotice}</p>
            </div>

            <div className="fl-info-block">
              <h4>Motion &amp; Visual Preferences</h4>
              <label className="fl-pref-row">
                <div>
                  <strong>Reduce Scroll &amp; Ambient Motion</strong>
                  <span>Minimize parallax, animated backdrop, and transitions</span>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(preferences?.reducedMotion)}
                  onChange={(e) =>
                    onUpdatePreferences({
                      ...preferences,
                      reducedMotion: e.target.checked
                    })
                  }
                />
              </label>
            </div>

            <div className="fl-info-block">
              <h4>Flavor &amp; Leaf US Catalog</h4>
              <p className="fl-modal-copy">
                Fast US quick-commerce storefront covering {BROWSE_CATEGORIES.length} categories and{' '}
                {CATALOGUE_ITEMS.length} products with instant bag checkout and 21+ express delivery.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Drawer */}
        {modalState.type === 'drawer' && (
          <div className="fl-modal-body">
            <div className="fl-drawer-links">
              <button type="button" onClick={() => modalState.onJump('home', 'section-hero')}>
                01. Homepage Overview
              </button>
              <button
                type="button"
                onClick={() => modalState.onJump('categories', 'section-catalogue')}
              >
                02. All {BROWSE_CATEGORIES.length} Store Categories
              </button>
              {BROWSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="fl-drawer-sublink"
                  onClick={() => modalState.onJumpCategory(cat.id)}
                >
                  ↳ {cat.name} ({cat.count})
                </button>
              ))}
              <button type="button" onClick={() => modalState.onOpenDrawer?.('cart')}>
                03. Shopping Bag &amp; Bill ({cartCount})
              </button>
              <button type="button" onClick={() => modalState.onOpenDrawer?.('favourites')}>
                04. Saved Favourites ({favouriteIds.length})
              </button>
              <button type="button" onClick={() => modalState.onOpenModal('information')}>
                05. About, Disclaimer &amp; US Regulatory Info
              </button>
              <button type="button" onClick={() => modalState.onOpenModal('profile')}>
                06. Profile &amp; Preferences
              </button>
              {modalState.onReplayIntro && (
                <button type="button" onClick={modalState.onReplayIntro}>
                  Replay Opening Sequence
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
