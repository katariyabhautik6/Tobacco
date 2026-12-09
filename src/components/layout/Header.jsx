import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
  User,
  X
} from 'lucide-react';
import brandLogoImg from '../../assets/images/brand-logo.png';
import { BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../../data/catalogData';
import { THEME_PRESETS, getThemePresetById } from '../../data/themePresets';
import './Header.css';

function buildMegaMenuColumns(categoryId) {
  const items = CATALOGUE_ITEMS.filter((item) => item.categoryId === categoryId);
  if (items.length === 0) return [];

  const grouped = new Map();
  for (const item of items) {
    const groupTitle = (item.strength || item.classification || 'Signature').toUpperCase();
    if (!grouped.has(groupTitle)) {
      grouped.set(groupTitle, []);
    }
    grouped.get(groupTitle).push(item);
  }

  // Split large groups into balanced columns of max 8 items so the mega-menu stays crisp
  const columns = [];
  for (const [title, groupItems] of grouped.entries()) {
    if (groupItems.length <= 8) {
      columns.push({ id: title, title, items: groupItems });
    } else {
      for (let i = 0; i < groupItems.length; i += 8) {
        const chunk = groupItems.slice(i, i + 8);
        const suffix = i === 0 ? '' : ` (${Math.floor(i / 8) + 1})`;
        columns.push({
          id: `${title}-${i}`,
          title: `${title}${suffix}`,
          items: chunk
        });
      }
    }
  }
  return columns;
}

export function Header({
  activeCategoryId = null,
  onSelectCategory,
  onSelectMegaMenuItem,
  cartCount = 0,
  cartSubtotal = 0,
  favouriteCount = 0,
  accountName = 'Guest',
  searchQuery = '',
  searchResults = [],
  onSearchChange,
  onSelectSearchItem,
  onSubmitSearchToCatalogue,
  onGoHome,
  onOpenModal,
  onOpenWishlist,
  onOpenCart,
  themeId,
  onSelectTheme
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [appPopoverOpen, setAppPopoverOpen] = useState(false);
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);

  const searchWrapRef = useRef(null);
  const themeWrapRef = useRef(null);
  const appWrapRef = useRef(null);
  const activeTheme = getThemePresetById(themeId);

  const megaMenusByCat = useMemo(() => {
    const map = {};
    for (const cat of BROWSE_CATEGORIES) {
      map[cat.id] = buildMegaMenuColumns(cat.id);
    }
    return map;
  }, []);

  const hoveredCategory = useMemo(
    () => BROWSE_CATEGORIES.find((c) => c.id === hoveredCategoryId) || null,
    [hoveredCategoryId]
  );

  const hoveredColumns = hoveredCategoryId ? megaMenusByCat[hoveredCategoryId] || [] : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (themeWrapRef.current && !themeWrapRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
      if (appWrapRef.current && !appWrapRef.current.contains(e.target)) {
        setAppPopoverOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setThemeMenuOpen(false);
        setAppPopoverOpen(false);
        setHoveredCategoryId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDropdownOpen(false);
    onSubmitSearchToCatalogue?.(searchQuery);
  };

  const displayFirstName = useMemo(() => {
    const clean = String(accountName || 'Member').trim();
    return clean.split(/\s+/)[0].toUpperCase();
  }, [accountName]);

  return (
    <header className="fl-header">
      {/* Main Header Row: Logo + Name | Search Bar | Get App Icons | Account | Wishlist | Cart Amount */}
      <div className="fl-header-top-band">
        <div className="fl-header-inner">
          {/* Left: Brand Logo & Name */}
          <div className="fl-header-left">
            <button
              type="button"
              className="fl-brand-lockup"
              aria-label="Return to Flavor & Leaf Storefront"
              onClick={onGoHome}
            >
              <img
                src={brandLogoImg}
                alt="Flavor & Leaf Seal"
                className="fl-brand-logo-img"
              />
              <div className="fl-brand-wordmark">
                <span className="fl-brand-title">FLAVOR &amp; LEAF</span>
                <span className="fl-brand-subtitle">EXPRESS STORE</span>
              </div>
            </button>
          </div>

          {/* Search Bar */}
          <div ref={searchWrapRef} className="fl-header-search-wrap">
            <form className="fl-header-search-form" onSubmit={handleSubmit} role="search">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  onSearchChange?.(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Find your desired product effortlessly..."
                aria-label="Search tobacco products"
                className="fl-header-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="fl-header-search-clear"
                  aria-label="Clear search"
                  onClick={() => onSearchChange?.('')}
                >
                  <X size={14} />
                </button>
              )}
              <button
                type="submit"
                className="fl-header-search-submit"
                aria-label="Search products"
              >
                <Search size={16} strokeWidth={2.3} />
              </button>
            </form>

            {dropdownOpen && searchQuery.trim().length > 0 && (
              <div className="fl-header-search-dropdown" role="listbox" aria-label="Search results">
                {searchResults.length === 0 ? (
                  <p className="fl-header-search-empty">
                    No products match &quot;{searchQuery}&quot;.
                  </p>
                ) : (
                  <>
                    <div className="fl-header-search-list">
                      {searchResults.slice(0, 6).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="fl-header-search-item"
                          onClick={() => {
                            setDropdownOpen(false);
                            onSelectSearchItem?.(item);
                          }}
                        >
                          <img src={item.image} alt={item.name} />
                          <div className="fl-header-search-item-meta">
                            <strong>{item.name}</strong>
                            <span>
                              {item.categoryLabel} • {item.price}
                            </span>
                          </div>
                          <ChevronRight size={14} />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="fl-header-search-all"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSubmitSearchToCatalogue?.(searchQuery);
                      }}
                    >
                      View all {searchResults.length} results
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Actions: Get App Icons | Theme | Hello Account | Wishlist | Cart Amount */}
          <div className="fl-header-actions">
            {/* Get App + App Store & Google Play Icons */}
            <div ref={appWrapRef} className="fl-get-app-wrap">
              <span className="fl-get-app-label">
                Get
                <br />
                App
              </span>
              <button
                type="button"
                className="fl-store-icon-btn is-ios"
                aria-label="Get iOS App on App Store"
                title="App Store — Flavor & Leaf iOS App"
                onClick={() => setAppPopoverOpen((prev) => (prev === 'ios' ? false : 'ios'))}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4.5 6.2 15.2M12 4.5l5.8 10.7M5 12.8h14M8.2 15.2l-1.5 2.7M15.8 15.2l1.5 2.7" />
                </svg>
              </button>
              <button
                type="button"
                className="fl-store-icon-btn is-play"
                aria-label="Get Android App on Google Play"
                title="Google Play — Flavor & Leaf Android App"
                onClick={() => setAppPopoverOpen((prev) => (prev === 'play' ? false : 'play'))}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="5,3 19,12 5,21" />
                  <path d="m5.5 3.6 9.2 8.4-9.2 8.4" />
                </svg>
              </button>

              {appPopoverOpen && (
                <div className="fl-app-popover" role="dialog" aria-label="Download Flavor & Leaf App">
                  <div className="fl-app-popover-head">
                    <Smartphone size={16} />
                    <strong>
                      {appPopoverOpen === 'ios' ? 'Flavor & Leaf for iOS' : 'Flavor & Leaf for Android'}
                    </strong>
                    <button
                      type="button"
                      className="fl-theme-popover-close"
                      aria-label="Close app info"
                      onClick={() => setAppPopoverOpen(false)}
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <p>
                    21+ Verified Mobile Ordering, Live Courier Tracking &amp; Instant Reorder on{' '}
                    {appPopoverOpen === 'ios' ? 'Apple App Store' : 'Google Play'}.
                  </p>
                </div>
              )}
            </div>

            {/* Theme Switcher */}
            <div ref={themeWrapRef} className="fl-theme-picker-wrap">
              <button
                type="button"
                className={`fl-theme-trigger-btn ${themeMenuOpen ? 'is-open' : ''}`}
                aria-label={`Change background color theme (Current: ${activeTheme.name})`}
                aria-expanded={themeMenuOpen}
                onClick={() => {
                  setDropdownOpen(false);
                  setAppPopoverOpen(false);
                  setThemeMenuOpen((prev) => !prev);
                }}
                title={`Theme: ${activeTheme.name}`}
              >
                <span className="fl-theme-orb" aria-hidden="true">
                  <span
                    className="fl-theme-active-dot"
                    style={{
                      backgroundColor: activeTheme.swatch,
                      borderColor: activeTheme.ring
                    }}
                  />
                </span>
                <span className="fl-theme-btn-text">
                  <Palette size={13} strokeWidth={2.2} />
                  <span>Theme</span>
                </span>
              </button>

              {themeMenuOpen && (
                <div
                  className="fl-theme-popover"
                  role="dialog"
                  aria-label="Select background color theme"
                >
                  <div className="fl-theme-popover-head">
                    <div>
                      <strong>Background Theme</strong>
                      <span>
                        {activeTheme.name} • {activeTheme.label}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="fl-theme-popover-close"
                      aria-label="Close theme palette"
                      onClick={() => setThemeMenuOpen(false)}
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="fl-theme-swatch-grid">
                    {THEME_PRESETS.map((preset) => {
                      const isSelected = preset.id === activeTheme.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          className={`fl-theme-swatch-item ${isSelected ? 'is-selected' : ''}`}
                          aria-pressed={isSelected}
                          onClick={() => onSelectTheme?.(preset.id)}
                        >
                          <span
                            className="fl-theme-swatch-circle"
                            style={{
                              backgroundColor: preset.swatch,
                              borderColor: preset.ring
                            }}
                          >
                            {isSelected && (
                              <Check
                                size={13}
                                strokeWidth={2.6}
                                color={preset.isLight ? '#111827' : '#ffffff'}
                              />
                            )}
                          </span>
                          <span className="fl-theme-swatch-name">{preset.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Account Pill ("Hello NAME") */}
            <button
              type="button"
              className="fl-header-action-item fl-profile-pill-btn"
              onClick={() => onOpenModal('profile')}
              aria-label="Profile & Preferences"
            >
              <span className="fl-profile-avatar-chip" aria-hidden="true">
                <User size={15} strokeWidth={2.2} />
                <span className="fl-profile-online-dot" />
              </span>
              <span className="fl-profile-greeting">
                <small>Hello</small>
                <strong>{displayFirstName}</strong>
              </span>
            </button>

            {/* Wishlist Pill */}
            <button
              type="button"
              className="fl-header-action-item fl-wishlist-btn"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${favouriteCount} saved)`}
            >
              <span className="fl-wishlist-icon-wrap">
                <Heart size={16} strokeWidth={2.1} />
                {favouriteCount > 0 && (
                  <span className="fl-mini-badge">{favouriteCount}</span>
                )}
              </span>
              <span className="fl-header-action-label">Wishlist</span>
            </button>

            {/* Cart Amount Pill */}
            <button
              type="button"
              className={`fl-header-action-item fl-header-cart-btn ${cartCount > 0 ? 'has-items' : ''}`}
              onClick={onOpenCart}
              aria-label={`Cart (${cartCount} items, $${cartSubtotal.toFixed(2)})`}
            >
              <span className="fl-cart-icon-wrap">
                <ShoppingCart size={18} strokeWidth={2.2} />
                <span className={`fl-cart-count-bubble ${cartCount > 0 ? 'is-active' : ''}`}>
                  {cartCount}
                </span>
              </span>
              <span className="fl-cart-amount-meta">
                <small>Cart Amount</small>
                <strong>${cartSubtotal.toFixed(2)}</strong>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Sub-Brand Tabs (< 900px) */}
        <div className="fl-mobile-mode-strip" aria-label="Storefronts">
          <button
            type="button"
            className={`fl-mode-pill ${!activeCategoryId ? 'is-active' : ''}`}
            onClick={() => onSelectCategory?.(null)}
          >
            All Store
          </button>
          <button
            type="button"
            className={`fl-mode-pill ${activeCategoryId === 'cigars' ? 'is-active' : ''}`}
            onClick={() => onSelectCategory?.('cigars')}
          >
            Cigars
          </button>
          <button
            type="button"
            className={`fl-mode-pill ${activeCategoryId === 'cigarettes' ? 'is-active' : ''}`}
            onClick={() => onSelectCategory?.('cigarettes')}
          >
            Cigarettes
          </button>
          <button
            type="button"
            className={`fl-mode-pill ${activeCategoryId === 'nicotine-pouches' ? 'is-active' : ''}`}
            onClick={() => onSelectCategory?.('nicotine-pouches')}
          >
            Pouches
          </button>
        </div>
      </div>

      {/* Category Bar with Hover-Triggered Mega-Menu (Photo 2) */}
      <nav
        className="fl-header-cat-bar"
        aria-label="Category navigation"
        onMouseLeave={() => setHoveredCategoryId(null)}
      >
        <div className="fl-header-cat-scroll">
          <button
            type="button"
            className={`fl-header-cat-tab ${!activeCategoryId && !hoveredCategoryId ? 'is-active' : ''}`}
            onMouseEnter={() => setHoveredCategoryId(null)}
            onClick={() => {
              setHoveredCategoryId(null);
              onSelectCategory?.(null);
            }}
          >
            <span>ALL DEALS</span>
          </button>

          {BROWSE_CATEGORIES.map((cat) => {
            const isHovered = hoveredCategoryId === cat.id;
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`fl-header-cat-tab ${isHovered ? 'is-hovered' : ''} ${isActive ? 'is-active' : ''}`}
                aria-expanded={isHovered}
                onMouseEnter={() => setHoveredCategoryId(cat.id)}
                onFocus={() => setHoveredCategoryId(cat.id)}
                onClick={() => {
                  setHoveredCategoryId(null);
                  onSelectCategory?.(cat.id);
                }}
              >
                <span>{cat.shortName.toUpperCase()}</span>
                {isHovered ? (
                  <ChevronUp size={14} className="fl-cat-chevron" aria-hidden="true" />
                ) : (
                  <ChevronDown size={14} className="fl-cat-chevron" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Hover Mega-Menu Panel */}
        {hoveredCategory && hoveredColumns.length > 0 && (
          <div
            className="fl-mega-menu-panel"
            role="region"
            aria-label={`${hoveredCategory.name} subcategories`}
          >
            <div className="fl-mega-menu-scroll">
              <div className="fl-mega-menu-columns">
                {hoveredColumns.map((col) => (
                  <div key={col.id} className="fl-mega-menu-col">
                    <button
                      type="button"
                      className="fl-mega-menu-col-title"
                      onClick={() => {
                        setHoveredCategoryId(null);
                        onSelectCategory?.(hoveredCategory.id);
                      }}
                    >
                      {col.title}
                    </button>
                    <ul className="fl-mega-menu-list">
                      {col.items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            className="fl-mega-menu-item-btn"
                            onClick={() => {
                              setHoveredCategoryId(null);
                              onSelectMegaMenuItem?.(item);
                            }}
                          >
                            {item.name.toUpperCase()}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
