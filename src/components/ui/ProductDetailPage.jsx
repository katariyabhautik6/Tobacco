import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCw,
  Search,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { BRAND_INFO, BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../../data/catalogData';
import { Product3DModel } from './Product3DModel';
import './ProductDetailPage.css';

const ANGLE_PRESETS = [
  { x: 7, y: -22, label: '3D Left Angle' },
  { x: 3, y: 0, label: '3D Front View' },
  { x: 7, y: 22, label: '3D Right Angle' }
];

function parsePrice(priceStr) {
  const num = Number.parseFloat(String(priceStr || '0').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function buildSkuCode(id) {
  let hash = 17000;
  const str = String(id || 'item');
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 90000;
  }
  return `0${10000 + hash}`;
}

export function ProductDetailPage({
  item,
  onBack,
  onSelectCategory,
  onSelectItem,
  cartQty = 0,
  isFavourite = false,
  onAddToCart,
  onUpdateCartQty,
  onBuyNowItem,
  onToggleFavourite,
  onNotify
}) {
  const [selectedThumbIdx, setSelectedThumbIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [sizeFilter, setSizeFilter] = useState('');
  const [notifyActive, setNotifyActive] = useState(false);

  useEffect(() => {
    setSelectedThumbIdx(0);
    setIsZoomed(false);
    setSizeFilter('');
    setNotifyActive(false);
  }, [item?.id]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onBack?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  const categoryObj = useMemo(
    () => BROWSE_CATEGORIES.find((c) => c.id === item?.categoryId) || null,
    [item?.categoryId]
  );

  const galleryImages = useMemo(() => {
    if (!item) return [];
    const list = [item.image];
    if (categoryObj?.image && categoryObj.image !== item.image) {
      list.push(categoryObj.image);
    }
    const sibling = CATALOGUE_ITEMS.find(
      (entry) => entry.categoryId === item.categoryId && entry.image && entry.image !== item.image
    );
    if (sibling?.image && !list.includes(sibling.image)) {
      list.push(sibling.image);
    }
    return list.slice(0, 3);
  }, [item, categoryObj]);

  const relatedItems = useMemo(() => {
    if (!item?.categoryId) return [];
    return CATALOGUE_ITEMS.filter(
      (entry) => entry.categoryId === item.categoryId && entry.id !== item.id
    ).slice(0, 4);
  }, [item]);

  if (!item) return null;

  const basePrice = parsePrice(item.price);
  const comparePrice = basePrice > 0 ? (basePrice * 1.18).toFixed(2) : null;
  const skuCode = buildSkuCode(item.id);
  const upcCode = String(item.id || 'FL-ITEM')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 10);

  const primarySizeLabel = item.packSize || item.formatSpec || 'Standard Pack';
  const rows = [
    {
      id: item.id,
      size: primarySizeLabel,
      upc: upcCode,
      sku: skuCode,
      price: item.price || `$${basePrice.toFixed(2)}`,
      inStock: 12
    }
  ].filter((row) =>
    !sizeFilter.trim()
      ? true
      : row.size.toLowerCase().includes(sizeFilter.trim().toLowerCase()) ||
        row.sku.toLowerCase().includes(sizeFilter.trim().toLowerCase())
  );

  const highlightSpecs = [
    {
      label: item.formatSpec || item.packSize || 'Signature',
      sub: 'FORMAT'
    },
    {
      label: item.strength || 'Balanced',
      sub: 'STRENGTH'
    },
    {
      label: item.origin ? item.origin.split(',')[0] : 'USA Vault',
      sub: 'ORIGIN'
    },
    {
      label: item.deliveryTag || '25m Express',
      sub: 'DISPATCH'
    }
  ];

  const activeImage = galleryImages[selectedThumbIdx] || item.image;

  const handleQtyDelta = (delta) => {
    if (delta > 0 && cartQty === 0) {
      onAddToCart?.(item);
      return;
    }
    if (cartQty > 0) {
      onUpdateCartQty?.(item.id, delta);
    }
  };

  return (
    <section className="fl-pdp-page" aria-label={`${item.name} details`}>
      {/* Clean Top Breadcrumb Bar */}
      <div className="fl-pdp-topbar">
        <button type="button" className="fl-pdp-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>Back to Store</span>
        </button>

        <nav className="fl-pdp-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={onBack}>
            Home
          </button>
          <span>/</span>
          {item.categoryLabel && (
            <>
              <button
                type="button"
                onClick={() => onSelectCategory?.(item.categoryId)}
              >
                {item.categoryLabel}
              </button>
              <span>/</span>
            </>
          )}
          <span className="is-current">{item.name}</span>
        </nav>
      </div>

      {/* Main 2-Column Clean Product View */}
      <div className="fl-pdp-grid">
        {/* Left Column: Frameless 3D Showcase + Angle Thumbnails + Subtle Restock Notice */}
        <div className="fl-pdp-gallery-col">
          <div className="fl-pdp-stage">
            <Product3DModel
              image={activeImage}
              name={item.name}
              size="lg"
              interactive={true}
              zoomed={isZoomed}
              presetAngle={ANGLE_PRESETS[selectedThumbIdx % ANGLE_PRESETS.length]}
            />

            <span className="fl-pdp-3d-hint" aria-hidden="true">
              <RotateCw size={12} />
              <span>Drag to rotate 3D</span>
            </span>

            <button
              type="button"
              className="fl-pdp-zoom-btn"
              aria-label={isZoomed ? 'Reset zoom' : 'Zoom 3D product'}
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              {isZoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>
          </div>

          <div className="fl-pdp-thumbs" role="tablist" aria-label="3D Product Angles">
            {ANGLE_PRESETS.map((angle, idx) => {
              const src = galleryImages[idx % galleryImages.length] || item.image;
              return (
                <button
                  key={angle.label}
                  type="button"
                  role="tab"
                  aria-selected={selectedThumbIdx === idx}
                  aria-label={angle.label}
                  className={`fl-pdp-thumb ${selectedThumbIdx === idx ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedThumbIdx(idx);
                    setIsZoomed(false);
                  }}
                >
                  <Product3DModel
                    image={src}
                    name={item.name}
                    size="sm"
                    presetAngle={angle}
                  />
                </button>
              );
            })}
          </div>

          {/* Minimal Assurance / Stock Alert Card */}
          <div className="fl-pdp-notify-box">
            <div className="fl-pdp-notify-copy">
              <strong>Freshness &amp; Stock Alerts</strong>
              <span>{BRAND_INFO.representativeNotice}</span>
            </div>
            <button
              type="button"
              className={`fl-pdp-notify-btn ${notifyActive ? 'is-active' : ''}`}
              onClick={() => {
                setNotifyActive((prev) => {
                  const next = !prev;
                  onNotify?.(
                    next
                      ? `Stock & freshness alerts enabled for ${item.name}`
                      : `Alerts paused for ${item.name}`
                  );
                  return next;
                });
              }}
            >
              {notifyActive ? <Check size={14} /> : <Bell size={14} />}
              <span>{notifyActive ? 'Subscribed' : 'Notify Me'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Airy Details, Promo Card, 4 Feature Chips, Price & Pack Table */}
        <div className="fl-pdp-info-col">
          <div className="fl-pdp-title-block">
            <span className="fl-pdp-category-kicker">
              {(item.categoryLabel || 'Collection').toUpperCase()}
            </span>
            <h1 className="fl-pdp-title">{item.name.toUpperCase()}</h1>
          </div>

          {/* Sleek Promo Banner Card */}
          <div className="fl-pdp-promo-card">
            <div className="fl-pdp-promo-pill">
              {(item.deliveryTag || '25m Express').toUpperCase()} • {primarySizeLabel.toUpperCase()}
            </div>
            <div className="fl-pdp-promo-heading">
              {item.name} <span className="is-muted">Reserve Edition</span>
            </div>
            <div className="fl-pdp-promo-highlight">
              <strong>{item.price || '$0.00'}</strong>
              <span className="fl-pdp-promo-badge">21+ VERIFIED DISPATCH</span>
            </div>
            <p className="fl-pdp-promo-sub">
              {item.flavorNotes || item.shortDesc}
            </p>
          </div>

          {/* 4 Clean Highlight Boxes */}
          <div className="fl-pdp-highlights">
            {highlightSpecs.map((spec) => (
              <div key={spec.sub} className="fl-pdp-highlight-chip">
                <strong>{spec.label}</strong>
                <span>{spec.sub}</span>
              </div>
            ))}
          </div>

          {/* Short Description & SKU */}
          <div className="fl-pdp-meta-lines">
            <p className="fl-pdp-short-desc">
              {item.description || item.shortDesc}
            </p>
            <div className="fl-pdp-codes">
              <span>
                <strong>UPC:</strong> {upcCode}
              </span>
              <span>
                <strong>SKU:</strong> {skuCode}
              </span>
            </div>
          </div>

          {/* Wishlist Button */}
          <div>
            <button
              type="button"
              className={`fl-pdp-wishlist-btn ${isFavourite ? 'is-saved' : ''}`}
              onClick={() => onToggleFavourite?.(item)}
            >
              <Heart size={15} fill={isFavourite ? 'currentColor' : 'none'} />
              <span>{isFavourite ? 'Saved in Wishlist' : 'Wishlist'}</span>
            </button>
          </div>

          {/* Clean Price Row */}
          <div className="fl-pdp-price-block">
            <div className="fl-pdp-price-row">
              <strong className="fl-pdp-price-now">{item.price || '$0.00'}</strong>
              {comparePrice && <span className="fl-pdp-price-was">${comparePrice}</span>}
            </div>
            <span className="fl-pdp-savings-pill">15% OFF • IN STOCK</span>
          </div>

          {/* Clean Pack / Size Table */}
          <div className="fl-pdp-variants-wrap">
            <div className="fl-pdp-size-search">
              <Search size={14} className="fl-pdp-size-search-icon" aria-hidden="true" />
              <input
                type="text"
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                placeholder="Search pack or size..."
                aria-label="Filter product size"
              />
            </div>

            <div className="fl-pdp-table-card">
              <div className="fl-pdp-table-head">
                <span>Image</span>
                <span>Size</span>
                <span>SKU</span>
                <span>Qty</span>
                <span>Price</span>
              </div>

              {rows.length === 0 ? (
                <div className="fl-pdp-table-empty">No matching pack size found.</div>
              ) : (
                rows.map((row) => (
                  <div key={row.id} className="fl-pdp-table-row">
                    <div className="fl-pdp-row-thumb">
                      <Product3DModel image={item.image} name={item.name} size="xs" />
                    </div>
                    <div className="fl-pdp-row-size">
                      <strong>{row.size}</strong>
                      <span>UPC: {row.upc}</span>
                    </div>
                    <div className="fl-pdp-row-sku">{row.sku}</div>
                    <div className="fl-pdp-row-qty">
                      <div className="fl-pdp-qty-stepper">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => handleQtyDelta(-1)}
                          disabled={cartQty <= 0}
                        >
                          <Minus size={13} strokeWidth={2.5} />
                        </button>
                        <span>{cartQty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => handleQtyDelta(1)}
                        >
                          <Plus size={13} strokeWidth={2.5} />
                        </button>
                      </div>
                      <small>InStock: {row.inStock}</small>
                    </div>
                    <div className="fl-pdp-row-price">{row.price}</div>
                  </div>
                ))
              )}
            </div>

            <div className="fl-pdp-cta-row">
              <button
                type="button"
                className="fl-pdp-add-btn"
                onClick={() => onAddToCart?.(item)}
              >
                <Plus size={16} />
                <span>{cartQty > 0 ? `Add Another (${cartQty} in Cart)` : 'Add to Cart'}</span>
              </button>
              <button
                type="button"
                className="fl-pdp-buy-btn"
                onClick={() => onBuyNowItem?.(item)}
              >
                <span>Buy Now</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <p className="fl-pdp-legal-note">{BRAND_INFO.regulatoryNotice}</p>
        </div>
      </div>

      {/* Subtle Minimal Related Strip */}
      {relatedItems.length > 0 && (
        <div className="fl-pdp-related">
          <h2 className="fl-pdp-related-title">More in {item.categoryLabel}</h2>
          <div className="fl-pdp-related-grid">
            {relatedItems.map((rel) => (
              <button
                key={rel.id}
                type="button"
                className="fl-pdp-related-card"
                onClick={() => onSelectItem?.(rel)}
              >
                <div className="fl-pdp-related-3d">
                  <Product3DModel image={rel.image} name={rel.name} size="xs" />
                </div>
                <div className="fl-pdp-related-meta">
                  <strong>{rel.name}</strong>
                  <span>{rel.packSize || rel.formatSpec}</span>
                </div>
                <span className="fl-pdp-related-price">{rel.price}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
