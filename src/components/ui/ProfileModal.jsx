import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Gift,
  Headset,
  MapPin,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  User,
  Wallet,
  X
} from 'lucide-react';
import { BRAND_INFO, BROWSE_CATEGORIES, CATALOGUE_ITEMS } from '../../data/catalogData';
import './ProfileModal.css';

const SIDEBAR_TABS = [
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'support', label: 'Customer Support', icon: Headset },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'profile', label: 'Profile', icon: User }
];

const SUPPORT_TOPICS = [
  'Order status & Express ETA',
  'Missing or damaged item',
  'Account verification help',
  'Wallet & refund inquiry'
];

export function ProfileModal({
  isOpen,
  initialSection = 'orders',
  onClose,
  profile,
  walletBalance,
  orders,
  addresses,
  tickets,
  onAddWalletFunds,
  onRedeemGiftCard,
  onUpdateProfile,
  onOrderAgain,
  onAddAddress,
  onSelectDefaultAddress,
  onRemoveAddress,
  onSubmitTicket,
  onResolveTicket,
  onResetDemo,
  preferences,
  onUpdatePreferences,
  onOpenCompliance
}) {
  const [activeSection, setActiveSection] = useState(initialSection || 'orders');
  const [walletDrawerOpen, setWalletDrawerOpen] = useState(false);
  const [customTopUp, setCustomTopUp] = useState('25');
  const [giftCode, setGiftCode] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  // Saved Addresses form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCityState, setAddrCityState] = useState('');
  const [addrZip, setAddrZip] = useState('');

  // Customer Support form state
  const [supportTopic, setSupportTopic] = useState(SUPPORT_TOPICS[0]);
  const [supportOrderRef, setSupportOrderRef] = useState('');
  const [supportMessage, setSupportMessage] = useState('');

  // Editable Profile fields
  const [editName, setEditName] = useState(profile.name);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editEmail, setEditEmail] = useState(profile.email);

  useEffect(() => {
    setEditName(profile.name);
    setEditPhone(profile.phone);
    setEditEmail(profile.email);
  }, [profile]);

  useEffect(() => {
    if (isOpen && initialSection) {
      setActiveSection(initialSection);
      setWalletDrawerOpen(initialSection === 'wallet');
    }
  }, [isOpen, initialSection]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentHeading =
    activeSection === 'wallet'
      ? 'Flavor & Leaf Cash & Gift Card'
      : SIDEBAR_TABS.find((t) => t.id === activeSection)?.label || 'Orders';

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile({
      name: editName,
      phone: editPhone,
      email: editEmail
    });
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    const ok = onAddAddress({
      label: addrLabel,
      street: addrStreet,
      cityState: addrCityState,
      zip: addrZip
    });
    if (ok) {
      setAddrStreet('');
      setAddrCityState('');
      setAddrZip('');
      setShowAddressForm(false);
    }
  };

  const handleSendSupport = (e) => {
    e.preventDefault();
    const ok = onSubmitTicket({
      topic: supportTopic,
      orderId: supportOrderRef || (orders[0]?.id ?? 'General'),
      message: supportMessage
    });
    if (ok) {
      setSupportMessage('');
    }
  };

  return (
    <section
      className="fl-account-page"
      aria-label="Account, Orders & Profile Hub"
    >
      <div className="fl-account-page-topbar">
        <button
          type="button"
          className="fl-account-back-store-btn"
          onClick={onClose}
        >
          <ArrowLeft size={16} />
          <span>Back to Store</span>
        </button>

        <div className="fl-account-breadcrumb">
          <span>Storefront</span>
          <ChevronRight size={13} />
          <strong>My Account • {currentHeading}</strong>
        </div>
      </div>

      <div className="fl-account-shell">
        {/* Left Navigation & Wallet Column (Matches Zepto Photo 1) */}
        <aside className="fl-account-sidebar">
          <div className="fl-account-user-row">
            <div className="fl-account-avatar" aria-hidden="true">
              <User size={24} />
            </div>
            <div className="fl-account-user-meta">
              <strong className="fl-account-user-name">{profile.name}</strong>
              <span className="fl-account-user-phone">{profile.phone}</span>
            </div>
          </div>

          {/* Wallet & Gift Card Summary Box */}
          <div className="fl-account-wallet-box">
            <button
              type="button"
              className="fl-account-wallet-top"
              onClick={() => {
                setActiveSection('wallet');
                setWalletDrawerOpen((prev) => !prev);
              }}
            >
              <span className="fl-wallet-label-wrap">
                <span className="fl-wallet-icon-badge">
                  <Wallet size={14} />
                </span>
                <span>Flavor &amp; Leaf Cash &amp; Gift Card</span>
              </span>
              <ChevronRight size={16} />
            </button>

            <div className="fl-account-wallet-bottom">
              <div className="fl-wallet-balance-text">
                <span>Available Balance:</span>
                <strong>${walletBalance.toFixed(2)}</strong>
              </div>
              <button
                type="button"
                className="fl-add-balance-btn"
                onClick={() => {
                  setActiveSection('wallet');
                  setWalletDrawerOpen(true);
                }}
              >
                Add Balance
              </button>
            </div>
          </div>

          {/* Sidebar Nav Menu */}
          <nav className="fl-account-nav" aria-label="Account sections">
            {SIDEBAR_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`fl-account-nav-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveSection(tab.id);
                    if (tab.id !== 'wallet') setWalletDrawerOpen(false);
                  }}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                  {tab.id === 'orders' && orders.length > 0 && (
                    <span className="fl-account-nav-count">{orders.length}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Interactive Workspace */}
        <section className="fl-account-main">
          <header className="fl-account-main-head">
            <button
              type="button"
              className="fl-account-back-heading"
              onClick={() => {
                if (activeSection !== 'orders') setActiveSection('orders');
                else onClose();
              }}
            >
              <ArrowLeft size={16} />
              <h2>{currentHeading}</h2>
            </button>

            <button
              type="button"
              className="fl-account-close-btn"
              aria-label="Close Account Hub"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </header>

          <div className="fl-account-content">
            {/* 1. ORDERS TAB */}
            {activeSection === 'orders' && (
              <div className="fl-orders-list">
                {orders.length === 0 ? (
                  <div className="fl-account-empty">
                    <p>No completed orders yet. Add items to Cart to place an Express order.</p>
                    <button type="button" className="fl-primary-action-btn" onClick={onClose}>
                      Browse Storefront
                    </button>
                  </div>
                ) : (
                  orders.map((order) => {
                    const isExpanded = expandedOrderId === order.id;
                    return (
                      <article key={order.id} className="fl-order-card">
                        <button
                          type="button"
                          className="fl-order-card-top"
                          onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                        >
                          <div className="fl-order-status-block">
                            <div className="fl-order-status-row">
                              <strong>{order.status}</strong>
                              <CheckCircle2 size={15} className="fl-delivered-check" />
                            </div>
                            <span className="fl-order-timestamp">
                              Placed at {order.placedAt} • #{order.id}
                            </span>
                          </div>

                          <div className="fl-order-price-chevron">
                            <strong>${Number(order.total || 0).toFixed(2)}</strong>
                            <ChevronRight
                              size={15}
                              className={isExpanded ? 'is-rotated' : ''}
                            />
                          </div>
                        </button>

                        {/* Thumbnail Strip */}
                        <div className="fl-order-thumb-strip">
                          {order.items.map((item, idx) => (
                            <div key={`${order.id}-${item.id}-${idx}`} className="fl-order-thumb">
                              <img src={item.image} alt={item.name} title={`${item.name} × ${item.qty}`} />
                              {item.qty > 1 && <span className="fl-order-thumb-qty">×{item.qty}</span>}
                            </div>
                          ))}
                        </div>

                        {/* Expanded Receipt Details */}
                        {isExpanded && (
                          <div className="fl-order-expanded-details">
                            <ul>
                              {order.items.map((item, idx) => (
                                <li key={`${order.id}-line-${idx}`}>
                                  <span>
                                    {item.name} × {item.qty}
                                  </span>
                                  <span>${Number(item.lineTotal || 0).toFixed(2)}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="fl-order-meta-foot">
                              <span>US ZIP {order.zip || '10001'}</span>
                              <span>{order.paymentMethod || 'Express Pay'}</span>
                            </div>
                          </div>
                        )}

                        <button
                          type="button"
                          className="fl-order-again-btn"
                          onClick={() => onOrderAgain(order)}
                        >
                          Order Again
                        </button>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* 2. WALLET & GIFT CARD TAB */}
            {(activeSection === 'wallet' || walletDrawerOpen) && activeSection === 'wallet' && (
              <div className="fl-wallet-panel">
                <div className="fl-wallet-hero-card">
                  <div>
                    <span>Flavor &amp; Leaf Wallet Balance</span>
                    <h3>${walletBalance.toFixed(2)}</h3>
                  </div>
                  <CreditCard size={28} />
                </div>

                <div className="fl-wallet-section">
                  <h4>Quick Add Balance</h4>
                  <div className="fl-quick-amount-row">
                    {[10, 25, 50, 100].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="fl-amount-chip"
                        onClick={() => onAddWalletFunds(amt, 'Instant Card Top-Up')}
                      >
                        +${amt}
                      </button>
                    ))}
                  </div>

                  <div className="fl-custom-topup-row">
                    <input
                      type="number"
                      min="1"
                      max="1000"
                      step="1"
                      value={customTopUp}
                      onChange={(e) => setCustomTopUp(e.target.value)}
                      placeholder="Custom USD amount"
                      aria-label="Custom wallet top up amount"
                    />
                    <button
                      type="button"
                      className="fl-primary-action-btn"
                      onClick={() => onAddWalletFunds(customTopUp, 'Custom Wallet Add')}
                    >
                      Add to Wallet
                    </button>
                  </div>
                </div>

                <div className="fl-wallet-section">
                  <h4>
                    <Gift size={15} /> Redeem Gift Card Code
                  </h4>
                  <div className="fl-custom-topup-row">
                    <input
                      type="text"
                      value={giftCode}
                      onChange={(e) => setGiftCode(e.target.value)}
                      placeholder="Try LEAF25 or LEAF50"
                      aria-label="Gift card code"
                    />
                    <button
                      type="button"
                      className="fl-secondary-action-btn"
                      onClick={() => {
                        if (onRedeemGiftCard(giftCode)) setGiftCode('');
                      }}
                    >
                      Redeem
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. CUSTOMER SUPPORT TAB */}
            {activeSection === 'support' && (
              <div className="fl-support-panel">
                <div className="fl-support-banner">
                  <Headset size={18} />
                  <div>
                    <strong>US 24/7 Express Concierge</strong>
                    <span>Average response time under 4 minutes for express orders</span>
                  </div>
                </div>

                <form className="fl-support-form" onSubmit={handleSendSupport}>
                  <label className="fl-form-field">
                    <span>Select Topic</span>
                    <div className="fl-topic-chips">
                      {SUPPORT_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          className={`fl-topic-chip ${supportTopic === topic ? 'is-selected' : ''}`}
                          onClick={() => setSupportTopic(topic)}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label className="fl-form-field">
                    <span>Related Order</span>
                    <select
                      value={supportOrderRef}
                      onChange={(e) => setSupportOrderRef(e.target.value)}
                    >
                      <option value="">General Store Inquiry</option>
                      {orders.map((o) => (
                        <option key={o.id} value={o.id}>
                          #{o.id} — ${Number(o.total).toFixed(2)} ({o.placedAt})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="fl-form-field">
                    <span>How can we help?</span>
                    <textarea
                      rows={3}
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      placeholder="Describe your question, delivery update, or product request..."
                      required
                    />
                  </label>

                  <button type="submit" className="fl-primary-action-btn">
                    Send Support Request
                  </button>
                </form>

                {tickets.length > 0 && (
                  <div className="fl-tickets-list">
                    <h4>Recent Support Tickets</h4>
                    {tickets.map((t) => (
                      <div key={t.id} className="fl-ticket-card">
                        <div className="fl-ticket-top">
                          <strong>
                            {t.id} • {t.topic}
                          </strong>
                          <span className={t.status === 'Resolved' ? 'is-resolved' : ''}>
                            {t.status}
                          </span>
                        </div>
                        <p>{t.message}</p>
                        {t.status !== 'Resolved' && (
                          <button
                            type="button"
                            className="fl-ticket-resolve-btn"
                            onClick={() => onResolveTicket(t.id)}
                          >
                            Mark Resolved
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. SAVED ADDRESSES TAB */}
            {activeSection === 'addresses' && (
              <div className="fl-addresses-panel">
                <div className="fl-addresses-top-bar">
                  <span>{addresses.length} Saved US Addresses</span>
                  <button
                    type="button"
                    className="fl-primary-action-btn"
                    onClick={() => setShowAddressForm((prev) => !prev)}
                  >
                    <Plus size={14} />
                    <span>{showAddressForm ? 'Cancel' : 'Add New Address'}</span>
                  </button>
                </div>

                {showAddressForm && (
                  <form className="fl-address-form" onSubmit={handleSaveAddress}>
                    <div className="fl-address-label-pills">
                      {['Home', 'Office', 'Lounge'].map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          className={`fl-topic-chip ${addrLabel === lbl ? 'is-selected' : ''}`}
                          onClick={() => setAddrLabel(lbl)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={addrStreet}
                      onChange={(e) => setAddrStreet(e.target.value)}
                      placeholder="Street & Apt / Suite"
                      required
                    />
                    <div className="fl-address-two-col">
                      <input
                        type="text"
                        value={addrCityState}
                        onChange={(e) => setAddrCityState(e.target.value)}
                        placeholder="City, State (e.g. Austin, TX)"
                        required
                      />
                      <input
                        type="text"
                        value={addrZip}
                        onChange={(e) => setAddrZip(e.target.value)}
                        placeholder="ZIP (e.g. 78701)"
                        maxLength={5}
                        required
                      />
                    </div>
                    <button type="submit" className="fl-primary-action-btn">
                      Save &amp; Set Active
                    </button>
                  </form>
                )}

                <div className="fl-addresses-list">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`fl-address-card ${addr.isDefault ? 'is-default' : ''}`}
                    >
                      <div className="fl-address-card-main">
                        <div className="fl-address-tag-row">
                          <span className="fl-address-tag">{addr.label}</span>
                          {addr.isDefault && <span className="fl-default-pill">Default</span>}
                        </div>
                        <strong>{addr.street}</strong>
                        <span>
                          {addr.cityState} • ZIP {addr.zip}
                        </span>
                      </div>

                      <div className="fl-address-actions">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            className="fl-secondary-action-btn"
                            onClick={() => onSelectDefaultAddress(addr.id)}
                          >
                            Deliver Here
                          </button>
                        )}
                        <button
                          type="button"
                          className="fl-icon-danger-btn"
                          aria-label={`Remove ${addr.label} address`}
                          onClick={() => onRemoveAddress(addr.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. PROFILE SETTINGS TAB */}
            {activeSection === 'profile' && (
              <div className="fl-profile-settings-panel">
                <form className="fl-profile-form" onSubmit={handleSaveProfile}>
                  <label className="fl-form-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      required
                    />
                  </label>
                  <label className="fl-form-field">
                    <span>US Phone Number</span>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      required
                    />
                  </label>
                  <label className="fl-form-field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      required
                    />
                  </label>
                  <button type="submit" className="fl-primary-action-btn">
                    Save Changes
                  </button>
                </form>

                <div className="fl-profile-extra-card">
                  <div className="fl-age-verified-row">
                    <ShieldCheck size={17} />
                    <div>
                      <strong>{profile.ageLabel}</strong>
                      <span>{BRAND_INFO.ageNotice}</span>
                    </div>
                  </div>

                  <label className="fl-pref-toggle-row">
                    <div>
                      <strong>Reduce Motion &amp; Ambient Effects</strong>
                      <span>Minimize smooth scroll &amp; backdrop motion</span>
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

                  <div className="fl-profile-footer-btns">
                    <button
                      type="button"
                      className="fl-secondary-action-btn"
                      onClick={() => {
                        onClose();
                        onOpenCompliance?.();
                      }}
                    >
                      Store Compliance Info ({BROWSE_CATEGORIES.length} Categories /{' '}
                      {CATALOGUE_ITEMS.length} Products)
                    </button>
                    <button
                      type="button"
                      className="fl-reset-demo-btn"
                      onClick={onResetDemo}
                    >
                      <RotateCcw size={13} />
                      <span>Reset Account Demo</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
