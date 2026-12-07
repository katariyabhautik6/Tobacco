import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import { BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../data/catalogData';
import { CatalogueItemCard } from '../components/catalogue/CatalogueItemCard';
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
  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);

  const activeCategory = useMemo(
    () => BROWSE_CATEGORIES.find((cat) => cat.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_ITEMS.filter((item) => {
      if (selectedCategoryId && item.categoryId !== selectedCategoryId) {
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
      return [...list].sort((a, b) => parseUsdPrice(a.price) - parseUsdPrice(b.price));
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => parseUsdPrice(b.price) - parseUsdPrice(a.price));
    }
    if (sortMode === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategoryId, searchQuery, priceFilter, sortMode]);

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
    Boolean(activeCategory) || searchQuery.trim().length > 0 || priceFilter !== 'all';

  const handleOpenCategory = (catId) => {
    setPriceFilter('all');
    onSelectCategory(catId);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="section-catalogue"
      className="fl-browser-section"
      aria-label="Shop Categories and Products"
    >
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
            <button
              type="button"
              className="fl-back-pill"
              onClick={() => {
                onSearchChange('');
                setPriceFilter('all');
                setSortMode('featured');
                onSelectCategory(null);
              }}
            >
              <ArrowLeft size={14} />
              <span>All {BROWSE_CATEGORIES.length} Categories</span>
            </button>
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
                <h2 className="fl-cat-banner-title">{activeCategory.name}</h2>
                <p className="fl-cat-banner-reg">
                  <ShieldCheck size={13} />
                  <span>{activeCategory.regulatoryContext}</span>
                </p>
              </div>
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
                onClick={() => {
                  onSearchChange('');
                  setPriceFilter('all');
                  onSelectCategory(null);
                }}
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
    </section>
  );
}
