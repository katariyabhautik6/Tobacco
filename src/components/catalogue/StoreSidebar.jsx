import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp, Eye, Search, X } from 'lucide-react';
import { BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../../data/catalogData';
import './StoreSidebar.css';

export function StoreSidebar({
  selectedCategoryId,
  onSelectCategory,
  selectedSubType = '',
  onSelectSubType,
  selectedBrand = '',
  onSelectBrand,
  searchQuery = '',
  onInspectItem,
  onResetAll,
  isMobileOpen = false,
  onCloseMobile
}) {
  const [expandedCatIds, setExpandedCatIds] = useState(() =>
    new Set(selectedCategoryId ? [selectedCategoryId] : ['cigarettes'])
  );
  const [expandedSubKeys, setExpandedSubKeys] = useState(() => new Set());
  const [brandsOpen, setBrandsOpen] = useState(true);
  const [brandQuery, setBrandQuery] = useState('');

  useEffect(() => {
    if (selectedCategoryId) {
      setExpandedCatIds((prev) => new Set(prev).add(selectedCategoryId));
    }
  }, [selectedCategoryId]);

  useEffect(() => {
    if (selectedCategoryId && selectedSubType) {
      setExpandedSubKeys((prev) => new Set(prev).add(`${selectedCategoryId}::${selectedSubType}`));
    }
  }, [selectedCategoryId, selectedSubType]);

  // 3-Level Hierarchy: Category -> Sub-Types (Strength/Line) -> Brand Products inside it
  const categoryTree = useMemo(() => {
    const map = {};
    for (const cat of BROWSE_CATEGORIES) {
      const catItems = CATALOGUE_ITEMS.filter((i) => i.categoryId === cat.id);
      const subMap = new Map();
      for (const item of catItems) {
        const subLabel = item.strength || 'Signature';
        if (!subMap.has(subLabel)) {
          subMap.set(subLabel, []);
        }
        subMap.get(subLabel).push(item);
      }
      map[cat.id] = Array.from(subMap.entries()).map(([label, items]) => ({
        key: `${cat.id}::${label}`,
        label,
        count: items.length,
        items: [...items].sort((a, b) => a.name.localeCompare(b.name))
      }));
    }
    return map;
  }, []);

  // Context-Aware Brands List (scopes to active Category and active Sub-Type when selected)
  const scopedBrandEntries = useMemo(() => {
    const sourceItems = CATALOGUE_ITEMS.filter((item) => {
      if (selectedCategoryId && item.categoryId !== selectedCategoryId) return false;
      if (selectedSubType && (item.strength || '') !== selectedSubType) return false;
      return true;
    });

    const seen = new Map();
    for (const item of sourceItems) {
      const key = item.name.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, {
          id: item.id,
          name: item.name,
          categoryId: item.categoryId,
          categoryLabel: item.categoryLabel,
          price: item.price,
          image: item.image,
          count: 1,
          item
        });
      } else {
        seen.get(key).count += 1;
      }
    }
    return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedCategoryId, selectedSubType]);

  const visibleBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return scopedBrandEntries;
    return scopedBrandEntries.filter((b) => b.name.toLowerCase().includes(q));
  }, [scopedBrandEntries, brandQuery]);

  const activeCategoryObj = useMemo(
    () => BROWSE_CATEGORIES.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  const toggleExpandCategory = (catId) => {
    setExpandedCatIds((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  };

  const toggleExpandSubType = (subKey) => {
    setExpandedSubKeys((prev) => {
      const next = new Set(prev);
      if (next.has(subKey)) next.delete(subKey);
      else next.add(subKey);
      return next;
    });
  };

  const handlePickCategory = (catId) => {
    setExpandedCatIds((prev) => new Set(prev).add(catId));
    onSelectSubType?.('');
    onSelectBrand?.('');
    onSelectCategory?.(catId);
    onCloseMobile?.();
  };

  const handlePickSubType = (catId, subLabel) => {
    const subKey = `${catId}::${subLabel}`;
    setExpandedCatIds((prev) => new Set(prev).add(catId));
    setExpandedSubKeys((prev) => new Set(prev).add(subKey));
    onSelectCategory?.(catId);
    onSelectBrand?.('');
    onSelectSubType?.(subLabel);
  };

  const handlePickLevel3Product = (catId, subLabel, item) => {
    onSelectCategory?.(catId);
    onSelectSubType?.(subLabel);
    onSelectBrand?.(item.name);
    onCloseMobile?.();
  };

  const handlePickBrand = (brandEntry) => {
    const isSame = selectedBrand.trim().toLowerCase() === brandEntry.name.toLowerCase();
    if (isSame) {
      onSelectBrand?.('');
    } else {
      if (!selectedCategoryId && brandEntry.count === 1) {
        onSelectCategory?.(brandEntry.categoryId);
      }
      onSelectBrand?.(brandEntry.name);
    }
    onCloseMobile?.();
  };

  const hasActiveFilter = Boolean(selectedCategoryId || selectedSubType || selectedBrand || searchQuery);

  const sidebarContent = (
    <aside className="fl-store-sidebar" aria-label="Categories, Sub-Types and Brands Navigation">
      {/* Multi-level Breadcrumb: Home - Category - SubType / Brand */}
      <div className="fl-sb-breadcrumb">
        <div className="fl-sb-crumb-trail">
          <button
            type="button"
            className="fl-sb-crumb-home"
            onClick={() => {
              onResetAll?.();
              onCloseMobile?.();
            }}
          >
            Home
          </button>

          {activeCategoryObj && (
            <>
              <span className="fl-sb-crumb-sep" aria-hidden="true">-</span>
              <button
                type="button"
                className={`fl-sb-crumb-node ${!selectedSubType && !selectedBrand ? 'is-current' : ''}`}
                onClick={() => handlePickCategory(activeCategoryObj.id)}
              >
                {activeCategoryObj.shortName || activeCategoryObj.name}
              </button>
            </>
          )}

          {selectedSubType && (
            <>
              <span className="fl-sb-crumb-sep" aria-hidden="true">-</span>
              <button
                type="button"
                className={`fl-sb-crumb-node ${!selectedBrand ? 'is-current' : ''}`}
                onClick={() => {
                  onSelectBrand?.('');
                }}
              >
                {selectedSubType}
              </button>
            </>
          )}

          {(selectedBrand || (!activeCategoryObj && !searchQuery)) && (
            <>
              <span className="fl-sb-crumb-sep" aria-hidden="true">-</span>
              <span className="fl-sb-crumb-current">
                {selectedBrand || 'All Store'}
              </span>
            </>
          )}

          {!selectedBrand && searchQuery && (
            <>
              <span className="fl-sb-crumb-sep" aria-hidden="true">-</span>
              <span className="fl-sb-crumb-current">&ldquo;{searchQuery}&rdquo;</span>
            </>
          )}
        </div>

        {onCloseMobile && (
          <button
            type="button"
            className="fl-sb-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close Sidebar"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Level 1 -> Level 2 -> Level 3 Nested Tree */}
      <div className="fl-sb-section">
        <div className="fl-sb-section-head">
          <h3>Categories</h3>
          {hasActiveFilter && (
            <button
              type="button"
              className="fl-sb-clear-link"
              onClick={() => {
                onResetAll?.();
                onCloseMobile?.();
              }}
            >
              Reset
            </button>
          )}
        </div>

        <div className="fl-sb-scroll-list fl-sb-categories-list" role="tree">
          {BROWSE_CATEGORIES.map((cat) => {
            const isExpanded = expandedCatIds.has(cat.id);
            const isSelectedCat = selectedCategoryId === cat.id && !selectedSubType && !selectedBrand;
            const subGroups = categoryTree[cat.id] || [];

            return (
              <div key={cat.id} className={`fl-sb-cat-group ${isExpanded ? 'is-expanded' : ''}`}>
                <div className={`fl-sb-cat-row ${isSelectedCat ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    className="fl-sb-cat-main-btn"
                    onClick={() => handlePickCategory(cat.id)}
                  >
                    <span className="fl-sb-cat-name">{cat.name}</span>
                    <span className="fl-sb-count-circle">{cat.count}</span>
                  </button>

                  <button
                    type="button"
                    className="fl-sb-expand-btn"
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${cat.name}`}
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpandCategory(cat.id)}
                  >
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronRight size={15} />}
                  </button>
                </div>

                {isExpanded && subGroups.length > 0 && (
                  <div className="fl-sb-sub-list" role="group">
                    {subGroups.map((sub) => {
                      const isSubExpanded = expandedSubKeys.has(sub.key);
                      const isSubActive =
                        selectedCategoryId === cat.id && selectedSubType === sub.label;

                      return (
                        <div key={sub.key} className="fl-sb-sub-group">
                          <div className={`fl-sb-sub-row ${isSubActive ? 'is-active' : ''}`}>
                            <button
                              type="button"
                              className="fl-sb-sub-main-btn"
                              onClick={() => handlePickSubType(cat.id, sub.label)}
                            >
                              <span className="fl-sb-sub-label">{sub.label}</span>
                              <span className="fl-sb-sub-count">({sub.count})</span>
                            </button>

                            <button
                              type="button"
                              className="fl-sb-expand-btn"
                              aria-label={`${isSubExpanded ? 'Hide' : 'Show'} brands inside ${sub.label}`}
                              aria-expanded={isSubExpanded}
                              onClick={() => toggleExpandSubType(sub.key)}
                            >
                              {isSubExpanded ? <ChevronUp size={14} /> : <ChevronRight size={14} />}
                            </button>
                          </div>

                          {/* Level 3: Actual Brand Products inside this Sub-Category */}
                          {isSubExpanded && (
                            <div className="fl-sb-product-list">
                              {sub.items.map((item) => {
                                const isProdActive =
                                  selectedCategoryId === cat.id &&
                                  selectedBrand.toLowerCase() === item.name.toLowerCase();
                                return (
                                  <div
                                    key={item.id}
                                    className={`fl-sb-product-leaf ${isProdActive ? 'is-active' : ''}`}
                                  >
                                    <button
                                      type="button"
                                      className="fl-sb-product-pick"
                                      onClick={() => handlePickLevel3Product(cat.id, sub.label, item)}
                                      title={`Filter ${item.name} (${item.price})`}
                                    >
                                      <img
                                        src={item.image}
                                        alt=""
                                        width={18}
                                        height={18}
                                        loading="lazy"
                                        decoding="async"
                                      />
                                      <span className="fl-sb-product-name">{item.name}</span>
                                      <span className="fl-sb-product-price">{item.price}</span>
                                    </button>
                                    <button
                                      type="button"
                                      className="fl-sb-product-eye"
                                      aria-label={`Quick view ${item.name}`}
                                      onClick={() => onInspectItem?.(item)}
                                    >
                                      <Eye size={12} />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Scoped Brands Section: Automatically shows Brands inside active Category/SubType */}
      <div className="fl-sb-section fl-sb-brands-section">
        <button
          type="button"
          className="fl-sb-section-head fl-sb-section-toggle"
          onClick={() => setBrandsOpen((prev) => !prev)}
          aria-expanded={brandsOpen}
        >
          <h3>
            {activeCategoryObj
              ? `${activeCategoryObj.shortName || activeCategoryObj.name} Brands`
              : 'All Brands'}{' '}
            <span className="fl-sb-brands-total">({scopedBrandEntries.length})</span>
          </h3>
          {brandsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {brandsOpen && (
          <>
            <div className="fl-sb-brand-search">
              <Search size={14} className="fl-sb-brand-search-icon" />
              <input
                type="text"
                value={brandQuery}
                onChange={(e) => setBrandQuery(e.target.value)}
                placeholder={
                  activeCategoryObj
                    ? `Search ${activeCategoryObj.name.toLowerCase()} brands...`
                    : 'Search brands...'
                }
                aria-label="Search brands"
              />
              {brandQuery && (
                <button
                  type="button"
                  className="fl-sb-brand-clear"
                  onClick={() => setBrandQuery('')}
                  aria-label="Clear brand search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="fl-sb-scroll-list fl-sb-brands-list" role="list">
              {visibleBrands.length === 0 ? (
                <div className="fl-sb-empty-brands">No matching brands in this view</div>
              ) : (
                visibleBrands.map((brand) => {
                  const isBrandActive =
                    selectedBrand.trim().toLowerCase() === brand.name.toLowerCase();
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      role="listitem"
                      className={`fl-sb-brand-item ${isBrandActive ? 'is-active' : ''}`}
                      onClick={() => handlePickBrand(brand)}
                    >
                      <img
                        src={brand.image}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        decoding="async"
                        className="fl-sb-brand-thumb"
                      />
                      <span className="fl-sb-brand-name">{brand.name}</span>
                      <span className="fl-sb-brand-price">
                        {brand.count > 1 ? `${brand.count} SKUs` : brand.price}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
    </aside>
  );

  if (isMobileOpen) {
    return (
      <div
        className="fl-sb-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Filter Categories and Brands"
        onClick={onCloseMobile}
      >
        <div className="fl-sb-drawer-panel" onClick={(e) => e.stopPropagation()}>
          {sidebarContent}
        </div>
      </div>
    );
  }

  return <div className="fl-sb-desktop-wrap">{sidebarContent}</div>;
}
