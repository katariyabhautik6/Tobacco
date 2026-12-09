import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Heart,
  Minus,
  Plus,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  Wallet,
  X
} from 'lucide-react';
import { BRAND_INFO } from '../../data/catalogData';
import './CollectionDrawer.css';

export function CollectionDrawer({
  activeView,
  onSwitchView,
  onClose,
  cartItems,
  cartCount,
  favouriteItems,
  walletBalance = 0,
  deliveryZip = '10001',
  onUpdateQty,
  onRemoveCart,
  onClearCart,
  onToggleFavourite,
  onClearFavourites,
  onAddToCart,
  onInspectItem,
  onBrowseCategories,
  onCheckoutOrder
}) {
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [zipCode, setZipCode] = useState(deliveryZip);
  const [paymentMethod, setPaymentMethod] = useState('Express Card');

  useEffect(() => {
    setZipCode(deliveryZip || '10001');
  }, [deliveryZip]);

  useEffect(() => {
    if (!activeView) {
      setOrderReceipt(null);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeView, onClose]);

  if (!activeView) return null;

  const isCart = activeView === 'cart';
  const cartIdSet = new Set(cartItems.map((i) => i.id));

  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const freeShippingThreshold = 35;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 3.99;
  const taxRate = 0.0825;
  const estimatedTax = subtotal * taxRate;
  const grandTotal = subtotal + shippingFee + estimatedTax;

  const handleBackToCatalogue = () => {
    setOrderReceipt(null);
    onClose();
    onBrowseCategories();
  };

  const handleBuyNow = () => {
    if (cartItems.length === 0) return;
    if (paymentMethod === 'Flavor & Leaf Wallet' && walletBalance < grandTotal) return;
    const orderId = `FL-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot = cartItems.map((i) => ({
      id: i.id,
      name: i.name,
      image: i.image,
      price: i.price,
      qty: i.qty,
      lineTotal: i.lineTotal
    }));
    onCheckoutOrder?.(orderId, snapshot, grandTotal.toFixed(2), zipCode || '10001', paymentMethod);
    setOrderReceipt({
      orderId,
      itemCount: cartCount,
      zip: zipCode || '10001',
      paymentMethod,
      total: grandTotal.toFixed(2),
      items: snapshot.map((i) => ({ name: i.name, qty: i.qty, total: i.lineTotal.toFixed(2) }))
    });
    onClearCart(true);
  };

  return (
    <div
      className="fl-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isCart ? 'Shopping Bag & Express Checkout Bill' : 'Saved Favourites'}
      onClick={onClose}
    >
      <div
        className={`fl-drawer-panel ${isCart ? 'is-bill-panel' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fl-drawer-head">
          <div className="fl-drawer-title-group">
            <button
              type="button"
              className="fl-drawer-back-btn"
              onClick={handleBackToCatalogue}
            >
              <ArrowLeft size={14} />
              <span>Storefront</span>
            </button>
            <div className="fl-drawer-title-row">
              {isCart ? <ReceiptText size={18} /> : <Heart size={18} />}
              <h3>
                {isCart
                  ? `Order Bill (${cartCount})`
                  : `Saved Favourites (${favouriteItems.length})`}
              </h3>
            </div>
          </div>

          <div className="fl-drawer-head-actions">
            {onSwitchView && (
              <div className="fl-drawer-view-switch" role="tablist" aria-label="Switch drawer view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isCart}
                  className={isCart ? 'is-active' : ''}
                  onClick={() => onSwitchView('cart')}
                >
                  Bag ({cartCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isCart}
                  className={!isCart ? 'is-active' : ''}
                  onClick={() => onSwitchView('favourites')}
                >
                  Saved ({favouriteItems.length})
                </button>
              </div>
            )}
            {isCart && cartItems.length > 0 && !orderReceipt && (
              <button
                type="button"
                className="fl-drawer-clear-btn"
                onClick={() => onClearCart(false)}
              >
                <Trash2 size={13} />
                <span>Clear</span>
              </button>
            )}
            {!isCart && favouriteItems.length > 0 && (
              <button
                type="button"
                className="fl-drawer-clear-btn"
                onClick={onClearFavourites}
              >
                <Trash2 size={13} />
                <span>Clear</span>
              </button>
            )}
            <button
              type="button"
              className="fl-drawer-close"
              aria-label="Close drawer"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="fl-drawer-body">
          {isCart ? (
            orderReceipt ? (
              <div className="fl-order-success-card">
                <div className="fl-order-success-ring">
                  <CheckCircle2 size={34} />
                </div>
                <span className="fl-order-ribbon">EXPRESS ORDER CONFIRMED</span>
                <h4>Bill #{orderReceipt.orderId}</h4>
                <p>
                  Dispatched to US ZIP <strong>{orderReceipt.zip}</strong> (ETA 25–40 mins) •{' '}
                  {orderReceipt.paymentMethod} • Total Paid <strong>${orderReceipt.total}</strong>
                </p>

                <div className="fl-receipt-mini-lines">
                  {orderReceipt.items.map((line) => (
                    <div key={line.name} className="fl-receipt-mini-row">
                      <span>
                        {line.name} × {line.qty}
                      </span>
                      <span>${line.total}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="gold-pill-btn fl-buy-btn"
                  onClick={handleBackToCatalogue}
                >
                  Continue Shopping
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="fl-drawer-empty">
                <ShoppingBag size={28} />
                <h4>Your bag is empty</h4>
                <p>
                  Tap <strong>+ ADD</strong> on any Cigar, Cigarette box, or tobacco pouch to
                  check out in seconds.
                </p>
                <button
                  type="button"
                  className="gold-pill-btn"
                  onClick={handleBackToCatalogue}
                >
                  Shop Cigars &amp; More
                </button>
              </div>
            ) : (
              <div className="fl-bill-sheet">
                {/* US Express Delivery Banner */}
                <div className="fl-express-eta-strip">
                  <div className="fl-express-eta-left">
                    <Truck size={15} />
                    <div>
                      <strong>US Express • 25–40 Min</strong>
                      <span>
                        {remainingForFreeShipping === 0
                          ? 'Free express shipping unlocked!'
                          : `Add $${remainingForFreeShipping.toFixed(2)} for FREE express delivery`}
                      </span>
                    </div>
                  </div>
                  <div className="fl-express-zip-box">
                    <label htmlFor="fl-checkout-zip">ZIP</label>
                    <input
                      id="fl-checkout-zip"
                      type="text"
                      maxLength={10}
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      aria-label="US Delivery ZIP code"
                    />
                  </div>
                </div>

                {/* Boutique Invoice Header */}
                <div className="fl-bill-header-strip">
                  <div>
                    <span className="fl-bill-brand">FLAVOR &amp; LEAF US</span>
                    <span className="fl-bill-meta">Express Invoice • Verified Dispatch</span>
                  </div>
                  <span className="fl-bill-ref">INV-{cartItems.length}026</span>
                </div>

                {/* Itemized Product Lines */}
                <div className="fl-bill-items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="fl-bill-item-row">
                      <img src={item.image} alt={item.name} className="fl-bill-thumb" />

                      <div className="fl-bill-item-info">
                        <button
                          type="button"
                          className="fl-bill-item-name"
                          onClick={() => onInspectItem(item)}
                        >
                          {item.name}
                        </button>
                        <span className="fl-bill-item-unit">
                          {item.packSize || item.categoryLabel} • {item.price}
                        </span>
                      </div>

                      <div className="fl-bill-qty-controls">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => onUpdateQty(item.id, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => onUpdateQty(item.id, 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="fl-bill-line-right">
                        <strong>${item.lineTotal.toFixed(2)}</strong>
                        <button
                          type="button"
                          className="fl-bill-remove"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => onRemoveCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="fl-bill-divider" aria-hidden="true" />

                <dl className="fl-bill-totals">
                  <div>
                    <dt>Subtotal ({cartCount} items)</dt>
                    <dd>${subtotal.toFixed(2)}</dd>
                  </div>
                  <div>
                    <dt>US Express Courier</dt>
                    <dd style={shippingFee === 0 ? { color: '#79d8be', fontWeight: 700 } : undefined}>
                      {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                    </dd>
                  </div>
                  <div>
                    <dt>Estimated US Tax (8.25%)</dt>
                    <dd>${estimatedTax.toFixed(2)}</dd>
                  </div>
                  <div className="fl-bill-grand-row">
                    <dt>Grand Total</dt>
                    <dd>${grandTotal.toFixed(2)}</dd>
                  </div>
                </dl>

                <div className="fl-bill-pay-selector" role="radiogroup" aria-label="Payment method">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'Express Card'}
                    className={`fl-bill-pay-option ${paymentMethod === 'Express Card' ? 'is-active' : ''}`}
                    onClick={() => setPaymentMethod('Express Card')}
                  >
                    <CreditCard size={14} />
                    <span>Express Card</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'Flavor & Leaf Wallet'}
                    disabled={walletBalance < grandTotal}
                    className={`fl-bill-pay-option ${paymentMethod === 'Flavor & Leaf Wallet' ? 'is-active' : ''}`}
                    onClick={() => setPaymentMethod('Flavor & Leaf Wallet')}
                  >
                    <Wallet size={14} />
                    <span>
                      Wallet (${walletBalance.toFixed(2)}
                      {walletBalance < grandTotal ? ' • Low' : ''})
                    </span>
                  </button>
                </div>

                <div className="fl-bill-age-check">
                  <ShieldCheck size={14} />
                  <span>Adult signature verified upon doorstep arrival</span>
                </div>

                <button
                  type="button"
                  className="gold-pill-btn fl-buy-btn"
                  disabled={paymentMethod === 'Flavor & Leaf Wallet' && walletBalance < grandTotal}
                  onClick={handleBuyNow}
                >
                  Buy Now ({paymentMethod === 'Flavor & Leaf Wallet' ? 'Wallet' : 'Card'}) — $
                  {grandTotal.toFixed(2)}
                </button>
              </div>
            )
          ) : favouriteItems.length === 0 ? (
            <div className="fl-drawer-empty">
              <Heart size={28} />
              <h4>No saved favourites yet</h4>
              <p>Tap the heart icon on any product to save it for quick reordering.</p>
              <button
                type="button"
                className="gold-pill-btn"
                onClick={handleBackToCatalogue}
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="fl-fav-grid">
              {favouriteItems.map((item) => {
                const inCart = cartIdSet.has(item.id);
                return (
                  <article key={item.id} className="fl-fav-card">
                    <img src={item.image} alt={item.name} className="fl-fav-thumb" />
                    <div className="fl-fav-info">
                      <span className="fl-fav-cat">
                        {item.categoryLabel || item.category} • {item.price}
                      </span>
                      <h4>{item.name}</h4>
                      <div className="fl-fav-actions">
                        <button
                          type="button"
                          className="outline-gold-btn"
                          onClick={() => onInspectItem(item)}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          className={`fl-fav-comp-btn ${inCart ? 'is-active' : ''}`}
                          onClick={() =>
                            inCart ? onRemoveCart(item.id) : onAddToCart(item)
                          }
                        >
                          <span>{inCart ? 'Added' : 'ADD'}</span>
                        </button>
                        <button
                          type="button"
                          className="fl-fav-remove-btn"
                          onClick={() => onToggleFavourite(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p className="fl-drawer-notice">{BRAND_INFO.regulatoryNotice}</p>
        </div>
      </div>
    </div>
  );
}
