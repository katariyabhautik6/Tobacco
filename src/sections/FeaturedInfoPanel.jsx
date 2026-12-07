import React from 'react';
import { FileText, MapPin, ShieldCheck, ShoppingBag, Truck, User } from 'lucide-react';
import { BRAND_INFO, BROWSE_CATEGORIES, LOWER_INFO_PANEL } from '../data/catalogData';
import brandLogoImg from '../assets/images/brand-logo.png';
import './FeaturedInfoPanel.css';

const EXPRESS_ZIPS = [
  { zip: '10001', city: 'New York' },
  { zip: '90001', city: 'Los Angeles' },
  { zip: '60601', city: 'Chicago' },
  { zip: '33101', city: 'Miami' },
  { zip: '75201', city: 'Dallas' }
];

export function FeaturedInfoPanel({
  onOpenCompliance,
  onSelectCategory,
  onOpenProfile,
  onOpenCart,
  deliveryZip = '10001',
  onChangeZip
}) {
  const leafCategories = BROWSE_CATEGORIES.slice(0, 5);
  const modernCategories = BROWSE_CATEGORIES.slice(5);

  return (
    <footer
      id="section-regulatory"
      className="fl-lower-panel"
      aria-label="Storefront Delivery Guarantee, Navigation Footer & US Compliance"
    >
      {/* 1. Express Promise Strip */}
      <div className="fl-footer-strip" data-reveal="soft">
        <div className="fl-footer-strip-copy">
          <span className="fl-footer-kicker">{LOWER_INFO_PANEL.badge}</span>
          <h2 className="fl-lower-title">{LOWER_INFO_PANEL.title}</h2>
          <p className="fl-lower-desc">{LOWER_INFO_PANEL.description}</p>
        </div>

        <div className="fl-footer-strip-actions">
          <div className="fl-lower-badges">
            <span className="fl-lower-trust-item">
              <ShieldCheck size={14} />
              <span>{LOWER_INFO_PANEL.badges[0].label}</span>
            </span>
            <span className="fl-lower-trust-item">
              <Truck size={14} />
              <span>{LOWER_INFO_PANEL.badges[1].label}</span>
            </span>
          </div>
          <button
            type="button"
            className="outline-gold-btn"
            onClick={onOpenCompliance}
          >
            <FileText size={13} />
            <span>{LOWER_INFO_PANEL.ctaLabel}</span>
          </button>
        </div>
      </div>

      {/* 2. Full Multi-Column Luxury Storefront Footer */}
      <div className="fl-footer-columns" data-reveal="soft">
        {/* Brand & US Metro Zones */}
        <div className="fl-footer-brand-col">
          <div className="fl-footer-brand-row">
            <img src={brandLogoImg} alt="Flavor & Leaf ESTD 1881" className="fl-footer-seal" />
            <div>
              <strong className="fl-footer-brand-name">{BRAND_INFO.name}</strong>
              <span className="fl-footer-brand-sub">{BRAND_INFO.tagline}</span>
            </div>
          </div>
          <p className="fl-footer-brand-copy">
            Curated US tobacco, artisan long-filler cigars, oral pouches, and next-gen vaporizers
            dispatched within minutes from regional climate-controlled vaults.
          </p>

          <div className="fl-footer-zip-row">
            <span className="fl-footer-zip-label">
              <MapPin size={12} /> Active Express Metro:
            </span>
            <div className="fl-footer-zip-chips">
              {EXPRESS_ZIPS.map((loc) => (
                <button
                  key={loc.zip}
                  type="button"
                  className={`fl-footer-zip-btn ${deliveryZip === loc.zip ? 'is-active' : ''}`}
                  onClick={() => onChangeZip?.(loc.zip)}
                >
                  {loc.city} ({loc.zip})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Classic Leaf & Cigars */}
        <div className="fl-footer-link-col">
          <h4>Classic &amp; Hand-Rolled</h4>
          <ul>
            {leafCategories.map((cat) => (
              <li key={cat.id}>
                <button type="button" onClick={() => onSelectCategory?.(cat.id)}>
                  <span>{cat.name}</span>
                  <em>{cat.count}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Smoke-Free & Modern */}
        <div className="fl-footer-link-col">
          <h4>Smoke-Free &amp; Specialty</h4>
          <ul>
            {modernCategories.map((cat) => (
              <li key={cat.id}>
                <button type="button" onClick={() => onSelectCategory?.(cat.id)}>
                  <span>{cat.name}</span>
                  <em>{cat.count}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Account & Concierge */}
        <div className="fl-footer-link-col">
          <h4>Account &amp; Express Bag</h4>
          <ul>
            <li>
              <button type="button" onClick={onOpenProfile}>
                <span>
                  <User size={12} /> Orders &amp; Wallet Hub
                </span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCart}>
                <span>
                  <ShoppingBag size={12} /> Express Shopping Bag
                </span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenProfile}>
                <span>Saved US Addresses</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenProfile}>
                <span>24/7 Concierge Support</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCompliance}>
                <span>Store Policies &amp; Compliance</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
