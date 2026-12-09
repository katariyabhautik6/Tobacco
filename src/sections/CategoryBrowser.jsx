import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, PanelLeft, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import { BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../data/catalogData';
import { CatalogueItemCard } from '../components/catalogue/CatalogueItemCard';
import { StoreSidebar } from '../components/catalogue/StoreSidebar';
import './CategoryBrowser.css';

const FILTER_MODES = [
  { id: 'all', label: 'All Items' },
  { id: 'express20', label: '20m Express' },
  { id: 'under12', label: 'Under $12' },
  { id: 'mid', label: '$12 – $20' },
  { id: 'reserve', label: '$20+ Reserve' }
];

function parseUsdPrice(priceStr) {
  return Number.parseFloat(String(priceStr || '0').replace(/[^0-9.]/g, '')) || 0;
}

export function CategoryBrowser({
  selectedCategoryId,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onInspectItem,
  cartQtyById = {},
  favouriteIds = [],
  onAddToCart,
  onUpdateCartQty,
  onToggleFavourite
}) {
  const sectionRef = useRef(null);
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortMode, setSortMode] = useState('featured');
  const [selectedSubType, setSelectedSubType] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);

  const activeCategory = useMemo(
    () => BROWSE_CATEGORIES.find((cat) => cat.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  // Sub-types (strength/flavor lines) available in the currently active category
  const activeCategorySubTypes = useMemo(() => {
    if (!selectedCategoryId) return [];
    const counts = new Map();
    for (const item of CATALOGUE_ITEMS) {
      if (item.categoryId !== selectedCategoryId) continue;
      const key = item.strength || 'Signature';
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([label, count]) => ({ label, count }));
  }, [selectedCategoryId]);

  // Keep sub-type and brand filters valid if category changes from Header or Footer
  useEffect(() => {
    if (!selectedCategoryId) return;
    if (selectedSubType && !activeCategorySubTypes.some((s) => s.label === selectedSubType)) {
      setSelectedSubType('');
    }
    if (selectedBrand) {
      const bLower = selectedBrand.toLowerCase();
      const existsInCat = CATALOGUE_ITEMS.some(
        (i) => i.categoryId === selectedCategoryId && i.name.toLowerCase() === bLower
      );
      if (!existsInCat) setSelectedBrand('');
    }
  }, [selectedCategoryId, selectedSubType, selectedBrand, activeCategorySubTypes]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const b = selectedBrand.trim().toLowerCase();
    const list = CATALOGUE_ITEMS.filter((item) => {
      if (selectedCategoryId && item.categoryId !== selectedCategoryId) {
        return false;
      }
      if (selectedSubType && (item.strength || '') !== selectedSubType) {
        return false;
      }
      if (b && item.name.toLowerCase() !== b) {
        return false;
      }
      if (q) {
        const haystack = [
          item.name,
          item.categoryLabel,
          item.classification,
          item.shortDesc,
          item.formatSpec,
          item.flavorNotes,
          item.strength
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      const num = parseUsdPrice(item.price);
      if (priceFilter === 'express20') return item.deliveryTag === '20m Express';
      if (priceFilter === 'under12') return num < 12;
      if (priceFilter === 'mid') return num >= 12 && num <= 20;
      if (priceFilter === 'reserve') return num > 20;
      return true;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, bItem) => parseUsdPrice(a.price) - parseUsdPrice(bItem.price));
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, bItem) => parseUsdPrice(bItem.price) - parseUsdPrice(a.price));
    }
    if (sortMode === 'az') {
      return [...list].sort((a, bItem) => a.name.localeCompare(bItem.name));
    }
    return list;
  }, [selectedCategoryId, selectedSubType, selectedBrand, searchQuery, priceFilter, sortMode]);

  // Curated horizontal shelves covering all 10 categories cleanly
  const shelves = useMemo(
    () => [
      {
        id: 'cigarettes',
        targetCategoryId: 'cigarettes',
        title: 'Cigarettes',
        subtitle: '59 US & heritage packs — Marlboro, Newport, Camel, American Spirit & more',
        items: CATALOGUE_ITEMS.filter((i) => i.categoryId === 'cigarettes').slice(0, 12)
      },
      {
        id: 'cigars',
        targetCategoryId: 'cigars',
        title: 'Cigars',
        subtitle: '62 iconic hand-rolled & machine cigar houses — Cohiba, Davidoff, Padron & Backwoods',
        items: CATALOGUE_ITEMS.filter((i) => i.categoryId === 'cigars').slice(0, 12)
      },
      {
        id: 'nicotine-pouches',
        targetCategoryId: 'nicotine-pouches',
        title: 'Pouches & Pipe Tobacco',
        subtitle: 'ZYN, ZYN ULTRA, on!, VELO, Rogue + Captain Black, Peterson & Dunhill tins',
        items: [
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'nicotine-pouches').slice(0, 6),
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'pipe-tobacco').slice(0, 6)
        ]
      },
      {
        id: 'cigarillos-smokeless',
        targetCategoryId: 'cigarillos',
        title: 'Cigarillos, Smokeless & RYO',
        subtitle: 'Swisher Sweets, Backwoods, Copenhagen, Grizzly, Bugler & Drum',
        items: [
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'cigarillos').slice(0, 4),
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'smokeless-tobacco').slice(0, 4),
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'rolling-tobacco').slice(0, 4)
        ]
      },
      {
        id: 'shisha-vapes-wraps',
        targetCategoryId: 'hookah-shisha',
        title: 'Shisha, Vapes & Wraps',
        subtitle: 'Al Fakher, Starbuzz, Geek Bar, RAZ, Vuse, Loose Leaf & Fronto Wraps',
        items: [
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'hookah-shisha').slice(0, 4),
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'vapes').slice(0, 4),
          ...CATALOGUE_ITEMS.filter((i) => i.categoryId === 'other-tobacco').slice(0, 4)
        ]
      }
    ],
    []
  );

  const showFilteredGrid =
    Boolean(activeCategory) ||
    Boolean(selectedSubType) ||
    Boolean(selectedBrand) ||
    searchQuery.trim().length > 0 ||
    priceFilter !== 'all';

  const handleOpenCategory = (catId) => {
    setPriceFilter('all');
    setSelectedSubType('');
    setSelectedBrand('');
    onSelectCategory(catId);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetAll = () => {
    onSearchChange('');
    setSelectedSubType('');
    setSelectedBrand('');
    setPriceFilter('all');
    setSortMode('featured');
    onSelectCategory(null);
  };

  return (
    <section
      ref={sectionRef}
      id="section-catalogue"
      className="fl-browser-section"
      aria-label="Shop Categories and Products"
    >
      {/* Mobile Sidebar Trigger Strip (< 960px) */}
      <div className="fl-mobile-sidebar-bar">
        <button
          type="button"
          className="fl-mobile-sidebar-trigger"
          onClick={() => setMobileSidebarOpen(true)}
        >
          <PanelLeft size={15} />
          <span>Categories &amp; Brands</span>
        </button>
        {(activeCategory || selectedSubType || selectedBrand || searchQuery) && (
          <button
            type="button"
            className="fl-mobile-sidebar-reset"
            onClick={handleResetAll}
          >
            Reset Filter
          </button>
        )}
      </div>

      {mobileSidebarOpen && (
        <StoreSidebar
          isMobileOpen={true}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(catId) => {
            setPriceFilter('all');
            onSelectCategory(catId);
          }}
          selectedSubType={selectedSubType}
          onSelectSubType={setSelectedSubType}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          searchQuery={searchQuery}
          onInspectItem={onInspectItem}
          onResetAll={handleResetAll}
        />
      )}

      <div className="fl-browser-layout">
        <StoreSidebar
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(catId) => {
            setPriceFilter('all');
            onSelectCategory(catId);
          }}
          selectedSubType={selectedSubType}
          onSelectSubType={setSelectedSubType}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          searchQuery={searchQuery}
          onInspectItem={onInspectItem}
          onResetAll={handleResetAll}
        />

        <div className="fl-browser-main">
          {!showFilteredGrid ? (
        <>
          {/* Shop by Category Square Icon Grid */}
          <div className="fl-cat-grid-block">
            <div className="section-header-row">
              <h2 className="section-title">Shop by Category</h2>
              <button
                type="button"
                className="section-link-btn"
                onClick={() => handleOpenCategory('cigars')}
              >
                <span>See All {CATALOGUE_ITEMS.length} Items</span>
                <ChevronRight size={15} />
              </button>
            </div>

            <div className="fl-zepto-cat-tiles" role="list" aria-label={`${BROWSE_CATEGORIES.length} Store Categories`}>
              {BROWSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="listitem"
                  className="fl-zepto-cat-tile"
                  onClick={() => handleOpenCategory(cat.id)}
                >
                  <div className="fl-zepto-cat-img-wrap">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      width={140}
                      height={140}
                      decoding="async"
                    />
                    <span className="fl-zepto-cat-count">{cat.count}</span>
                  </div>
                  <span className="fl-zepto-cat-label">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Express Quick Filter Bar */}
          <div className="fl-quick-filter-bar" aria-label="Filter storefront items">
            <span className="fl-quick-filter-label">
              <SlidersHorizontal size={13} />
              <span>Quick Filter:</span>
            </span>
            <div className="fl-quick-filter-pills">
              {FILTER_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`fl-filter-pill ${priceFilter === m.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setPriceFilter(m.id);
                    if (m.id !== 'all') {
                      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {m.id === 'express20' && <Zap size={11} />}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Curated Horizontal Shelves */}
          {shelves.map((shelf) => (
            <div key={shelf.id} className="fl-shelf-block" data-reveal="soft">
              <div className="section-header-row">
                <div>
                  <h3 className="section-title">{shelf.title}</h3>
                  {shelf.subtitle && <p className="fl-shelf-subtitle">{shelf.subtitle}</p>}
                </div>
                <button
                  type="button"
                  className="section-link-btn"
                  onClick={() => handleOpenCategory(shelf.targetCategoryId)}
                >
                  <span>See All</span>
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="fl-horizontal-rail" role="list">
                {shelf.items.map((item) => (
                  <CatalogueItemCard
                    key={item.id}
                    item={item}
                    variant="rail"
                    onInspect={onInspectItem}
                    qty={cartQtyById[item.id] || 0}
                    isFavourite={favouriteSet.has(item.id)}
                    onAddToCart={onAddToCart}
                    onUpdateCartQty={onUpdateCartQty}
                    onToggleFavourite={onToggleFavourite}
                  />
                ))}
              </div>
            </div>
          ))}
        </>
      ) : (
        <div className="fl-filtered-view">
          <div className="fl-filtered-head">
            <div className="fl-filtered-crumbs">
              <button
                type="button"
                className="fl-back-pill"
                onClick={handleResetAll}
              >
                <ArrowLeft size={14} />
                <span>All {BROWSE_CATEGORIES.length} Categories</span>
              </button>

              {activeCategory && (
                <button
                  type="button"
                  className="fl-crumb-chip"
                  onClick={() => {
                    setSelectedSubType('');
                    setSelectedBrand('');
                  }}
                >
                  {activeCategory.name}
                </button>
              )}

              {selectedSubType && (
                <button
                  type="button"
                  className="fl-crumb-chip is-accent"
                  onClick={() => setSelectedBrand('')}
                >
                  {selectedSubType}
                </button>
              )}

              {selectedBrand && (
                <button
                  type="button"
                  className="fl-crumb-chip is-brand"
                  onClick={() => setSelectedBrand('')}
                >
                  Brand: {selectedBrand} ×
                </button>
              )}
            </div>
            <span className="fl-browser-count">{filteredItems.length} unique products</span>
          </div>

          {activeCategory && (
            <div className="fl-cat-banner">
              <img
                src={activeCategory.image}
                alt={activeCategory.name}
                width={320}
                height={180}
                decoding="async"
                className="fl-cat-banner-img"
              />
              <div className="fl-cat-banner-scrim" aria-hidden="true" />
              <div className="fl-cat-banner-content">
                <span className="fl-cat-banner-tag">{activeCategory.count} Unique Products Ready</span>
                <h2 className="fl-cat-banner-title">
                  {activeCategory.name}
                  {selectedSubType ? ` • ${selectedSubType}` : ''}
                </h2>
                <p className="fl-cat-banner-reg">
                  <ShieldCheck size={13} />
                  <span>{activeCategory.regulatoryContext}</span>
                </p>
              </div>
            </div>
          )}

          {/* Synced Sub-Types inside the active Category */}
          {activeCategorySubTypes.length > 0 && (
            <div className="fl-sub-type-ribbon" aria-label={`Sub-types inside ${activeCategory?.name || 'category'}`}>
              <button
                type="button"
                className={`fl-sub-ribbon-pill ${!selectedSubType ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedSubType('');
                  setSelectedBrand('');
                }}
              >
                All Lines ({activeCategory?.count})
              </button>
              {activeCategorySubTypes.map((sub) => (
                <button
                  key={sub.label}
                  type="button"
                  className={`fl-sub-ribbon-pill ${selectedSubType === sub.label ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedBrand('');
                    setSelectedSubType(selectedSubType === sub.label ? '' : sub.label);
                  }}
                >
                  {sub.label} ({sub.count})
                </button>
              ))}
            </div>
          )}

          {/* Filter & Sort Controls inside Category Grid */}
          <div className="fl-filtered-toolbar">
            <div className="fl-quick-filter-pills">
              {FILTER_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`fl-filter-pill ${priceFilter === m.id ? 'is-active' : ''}`}
                  onClick={() => setPriceFilter(m.id)}
                >
                  {m.id === 'express20' && <Zap size={11} />}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <label className="fl-sort-select-wrap">
              <span>Sort:</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="az">Name: A → Z</option>
              </select>
            </label>
          </div>

          {filteredItems.length === 0 ? (
            <div className="fl-empty-catalogue">
              <p>
                No products match your current filter
                {searchQuery ? ` "${searchQuery}"` : ''}
                {activeCategory ? ` in ${activeCategory.name}` : ''}.
              </p>
              <button
                type="button"
                className="gold-pill-btn"
                onClick={handleResetAll}
              >
                Reset &amp; View All Categories
              </button>
            </div>
          ) : (
            <div className="fl-catalogue-grid">
              {filteredItems.map((item) => (
                <CatalogueItemCard
                  key={item.id}
                  item={item}
                  onInspect={onInspectItem}
                  qty={cartQtyById[item.id] || 0}
                  isFavourite={favouriteSet.has(item.id)}
                  onAddToCart={onAddToCart}
                  onUpdateCartQty={onUpdateCartQty}
                  onToggleFavourite={onToggleFavourite}
                />
              ))}
            </div>
          )}
        </div>
      )}
        </div>
      </div>
    </section>
  );
}
