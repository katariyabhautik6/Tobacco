import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  BellRing,
  Check,
  Headset,
  Instagram,
  Mail,
  MapPin,
  Phone
} from 'lucide-react';
import { BRAND_INFO, BROWSE_CATEGORIES } from '../data/catalogData';
import brandLogoImg from '../assets/images/brand-logo.png';
import './FeaturedInfoPanel.css';

const EXPRESS_ZIPS = [
  { zip: '10001', city: 'New York' },
  { zip: '90001', city: 'Los Angeles' },
  { zip: '60601', city: 'Chicago' },
  { zip: '33101', city: 'Miami' }
];

export function FeaturedInfoPanel({
  onOpenCompliance,
  onSelectCategory,
  onBrowseAll,
  onOpenProfile,
  onOpenCart,
  onNotify,
  deliveryZip = '10001',
  onChangeZip
}) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const emailFieldRef = useRef(null);

  const countOf = (catId) =>
    BROWSE_CATEGORIES.find((c) => c.id === catId)?.count ?? '';

  const handleSubscribe = (e) => {
    e.preventDefault();
    const clean = emailInput.trim();
    if (!clean || !clean.includes('@')) {
      onNotify?.('Please enter a valid email address to subscribe.');
      emailFieldRef.current?.focus();
      return;
    }
    setSubscribedEmail(clean);
    setEmailInput('');
    onNotify?.(`Subscribed! Express restock updates enabled for ${clean}.`);
  };

  const handleCopyContact = (text, label) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    onNotify?.(`${label}: ${text}`);
  };

  const handleScrollTop = () => {
    const shell = document.getElementById('storefront-shell');
    if (shell) {
      shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="section-regulatory"
      className="fl-ref-footer"
      aria-label="Storefront Navigation Footer, Newsletter & Support"
      data-reveal="soft"
    >
      {/* Oversized Ghost Brand Watermark */}
      <div className="fl-ref-watermark" aria-hidden="true">
        <span className="fl-ref-wm-solid">FLAVOR &amp;</span>
        <span className="fl-ref-wm-outline">LEAF STORE</span>
      </div>

      {/* Top Row: Brand Identity + Newsletter Loop */}
      <div className="fl-ref-top-row">
        <div className="fl-ref-brand-block">
          <div className="fl-ref-brand-lockup">
            <img
              src={brandLogoImg}
              alt="Flavor & Leaf Seal"
              className="fl-ref-brand-seal"
            />
            <div>
              <strong className="fl-ref-brand-title">{BRAND_INFO.name}</strong>
              <span className="fl-ref-brand-sub">US EXPRESS COLLECTION</span>
            </div>
          </div>
          <p className="fl-ref-brand-copy">
            Curated US tobacco, artisan hand-rolled cigars, oral pouches &amp; vaporizers dispatched across regional vaults.
          </p>
        </div>

        <div className="fl-ref-newsletter-wrap">
          <span className="fl-ref-loop-label">STAY IN THE LOOP</span>
          <form className="fl-ref-newsletter-form" onSubmit={handleSubscribe}>
            <input
              ref={emailFieldRef}
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder={subscribedEmail ? `Subscribed: ${subscribedEmail}` : 'your@email.com'}
              aria-label="Email address for express storefront updates"
            />
            <button type="submit" className="fl-ref-subscribe-btn">
              {subscribedEmail ? (
                <>
                  <Check size={14} />
                  <span>Joined</span>
                </>
              ) : (
                <span>Subscribe</span>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="fl-ref-divider" aria-hidden="true" />

      {/* Middle 5-Column Directory Wired to Live UI Features */}
      <div className="fl-ref-columns">
        {/* 1. Company */}
        <div className="fl-ref-col">
          <h4>COMPANY</h4>
          <ul>
            <li>
              <button type="button" onClick={onOpenCompliance}>
                About Us &amp; Heritage
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCompliance}>
                Express Vault Standards
              </button>
            </li>
            <li>
              <button type="button" onClick={onBrowseAll}>
                All 328 Brands
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('cigars')}>
                Artisan Cigars ({countOf('cigars')})
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCompliance}>
                Store Policies &amp; Compliance
              </button>
            </li>
          </ul>
        </div>

        {/* 2. Shop Collections */}
        <div className="fl-ref-col">
          <h4>COLLECTIONS</h4>
          <ul>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('cigarettes')}>
                Cigarettes ({countOf('cigarettes')})
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('nicotine-pouches')}>
                Oral Pouches ({countOf('nicotine-pouches')})
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('vapes')}>
                Vapes &amp; Hardware ({countOf('vapes')})
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('pipe-tobacco')}>
                Pipe Tobacco &amp; RYO
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onSelectCategory?.('hookah-shisha')}>
                Shisha, Cigarillos &amp; Wraps
              </button>
            </li>
          </ul>
        </div>

        {/* 3. Support */}
        <div className="fl-ref-col">
          <h4>SUPPORT</h4>
          <ul>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('support')}>
                24/7 Concierge Support
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('orders')}>
                Orders &amp; Delivery Status
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCompliance}>
                Regulatory Notices
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCart}>
                Express Shopping Bag
              </button>
            </li>
          </ul>
        </div>

        {/* 4. Account */}
        <div className="fl-ref-col">
          <h4>ACCOUNT</h4>
          <ul>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('profile')}>
                My Account Profile
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('wallet')}>
                Wallet &amp; Gift Card
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('addresses')}>
                Saved US Addresses
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenProfile?.('orders')}>
                Order Again &amp; Receipts
              </button>
            </li>
          </ul>
        </div>

        {/* 5. Contact Us */}
        <div className="fl-ref-col fl-ref-contact-col">
          <h4>CONTACT US</h4>
          <button
            type="button"
            className="fl-ref-phone"
            onClick={() => handleCopyContact('+1 (212) 555-0194', 'Concierge Phone')}
          >
            <Phone size={13} />
            <span>+1 (212) 555-0194</span>
          </button>

          <button
            type="button"
            className="fl-ref-contact-line"
            onClick={() => handleCopyContact('concierge@flavorandleaf.us', 'Support Email')}
          >
            <Mail size={12} />
            <span>concierge@flavorandleaf.us</span>
          </button>

          <span className="fl-ref-hours">Mon–Sun, 8:00am–11:00pm EST</span>
          <span className="fl-ref-address">
            <MapPin size={12} /> 350 5th Ave, New York, NY {deliveryZip}
          </span>

          <div className="fl-ref-zip-chips">
            {EXPRESS_ZIPS.map((loc) => (
              <button
                key={loc.zip}
                type="button"
                className={`fl-ref-zip-chip ${deliveryZip === loc.zip ? 'is-active' : ''}`}
                onClick={() => onChangeZip?.(loc.zip)}
              >
                {loc.city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Copyright + Outlined Pills + Scroll To Top */}
      <div className="fl-ref-bottom-bar">
        <span className="fl-ref-copyright">
          © 2026 FLAVOR &amp; LEAF. ALL RIGHTS RESERVED.
        </span>

        <div className="fl-ref-bottom-actions">
          <button
            type="button"
            className="fl-ref-social-pill"
            onClick={() => onNotify?.('Follow @flavorandleafus on Instagram for new releases.')}
          >
            <span className="fl-ref-social-icon">
              <Instagram size={14} />
            </span>
            <span>Follow on Instagram</span>
          </button>

          <button
            type="button"
            className="fl-ref-social-pill"
            onClick={() => emailFieldRef.current?.focus()}
          >
            <span className="fl-ref-social-icon">
              <BellRing size={14} />
            </span>
            <span>Subscribe Drop Alerts</span>
          </button>

          <button
            type="button"
            className="fl-ref-social-pill"
            onClick={() => onOpenProfile?.('support')}
          >
            <span className="fl-ref-social-icon">
              <Headset size={14} />
            </span>
            <span>Concierge Support</span>
          </button>

          <button
            type="button"
            className="fl-ref-scroll-top-btn"
            aria-label="Scroll back to top"
            onClick={handleScrollTop}
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
