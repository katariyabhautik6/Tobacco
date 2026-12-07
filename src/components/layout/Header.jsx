import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  LayoutGrid,
  Palette,
  Search,
  ShoppingBag,
  User,
  X
} from 'lucide-react';
import brandLogoImg from '../../assets/images/brand-logo.png';
import { BROWSE_CATEGORIES } from '../../data/catalogData';
import { THEME_PRESETS, getThemePresetById } from '../../data/themePresets';
import './Header.css';

export function Header({
  activeCategoryId = null,
  onSelectCategory,
  cartCount = 0,
  searchQuery = '',
  searchResults = [],
  onSearchChange,
  onSelectSearchItem,
  onSubmitSearchToCatalogue,
  onGoHome,
  onOpenModal,
  onOpenCart,
  themeId,
  onSelectTheme
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const searchWrapRef = useRef(null);
  const themeWrapRef = useRef(null);
  const activeTheme = getThemePresetById(themeId);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (themeWrapRef.current && !themeWrapRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setThemeMenuOpen(false);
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

  return (
    <header className="fl-header">
      <div className="fl-header-top-band">
        <div className="fl-header-inner">
          {/* Left: Brand Logo + Delivery in Minutes + Location */}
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
              <span className="fl-brand-title">FLAVOR &amp; LEAF</span>
            </button>
          </div>

          {/* Center Search Bar + Theme Button Beside It */}
          <div ref={searchWrapRef} className="fl-header-search-wrap">
            <form className="fl-header-search-form" onSubmit={handleSubmit} role="search">
              <Search size={16} className="fl-header-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  onSearchChange?.(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder='Search for "Marlboro, Cohiba, ZYN, Vuse..."'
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
            </form>

            {dropdownOpen && searchQuery.trim().length > 0 && (
              <div className="fl-header-search-dropdown" role="listbox" aria-label="Search results">
                {searchResults.length === 0 ? (
                  <p className="fl-header-search-empty">
                    No products match "{searchQuery}".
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

          {/* Right Actions: Theme Palette + Profile + Cart */}
          <div className="fl-header-actions">
            <div ref={themeWrapRef} className="fl-theme-picker-wrap">
              <button
                type="button"
                className={`fl-theme-trigger-btn ${themeMenuOpen ? 'is-open' : ''}`}
                aria-label={`Change background color theme (Current: ${activeTheme.name})`}
                aria-expanded={themeMenuOpen}
                onClick={() => {
                  setDropdownOpen(false);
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

            <button
              type="button"
              className="fl-header-action-item fl-profile-pill-btn"
              onClick={() => onOpenModal('profile')}
              aria-label="Profile & Preferences"
            >
              <span className="fl-profile-avatar-chip" aria-hidden="true">
                <User size={14} strokeWidth={2.2} />
                <span className="fl-profile-online-dot" />
              </span>
              <span className="fl-header-action-label">Account</span>
            </button>

            <button
              type="button"
              className={`fl-header-action-item fl-header-cart-btn ${cartCount > 0 ? 'has-items' : ''}`}
              onClick={onOpenCart}
              aria-label={`Cart (${cartCount} items)`}
            >
              <span className="fl-cart-icon-wrap">
                <ShoppingBag size={15} strokeWidth={2.3} />
              </span>
              <span className="fl-header-action-label">Bag</span>
              <span className={`fl-count-badge fl-cart-pill-count ${cartCount > 0 ? 'is-active' : ''}`}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Sub-Brand Tabs (Matches Photo 1 zepto/select/SuperMall strip) */}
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

      {/* Horizontal Category Strip (Matches Photo 1 & Photo 2 Second Row) */}
      <nav className="fl-header-cat-bar" aria-label="Category tabs">
        <div className="fl-header-cat-scroll">
          <button
            type="button"
            className={`fl-header-cat-tab ${!activeCategoryId ? 'is-active' : ''}`}
            onClick={() => onSelectCategory?.(null)}
          >
            <LayoutGrid size={15} />
            <span>All</span>
          </button>

          {BROWSE_CATEGORIES.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`fl-header-cat-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectCategory?.(cat.id)}
              >
                <img src={cat.image} alt="" className="fl-header-cat-icon" />
                <span>{cat.shortName}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
