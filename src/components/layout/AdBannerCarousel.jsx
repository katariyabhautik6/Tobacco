import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Crown, Sparkles } from 'lucide-react';
import brandLogoImg from '../../assets/images/brand-logo.png';
import cigarRobustoImg from '../../assets/images/cigar-robusto.jpg';
import cigRedPhoto from '../../assets/images/cigarettes-red.jpg';
import pouchCanMintTealImg from '../../assets/images/pouch-can-mint-teal.jpg';
import vapeDevicesPhoto from '../../assets/images/vape-devices.jpg';
import { DEFAULT_THEME_ID, getThemePresetById } from '../../data/themePresets';
import './AdBannerCarousel.css';

const PROMO_SLIDES = [
  {
    id: 'slide-cigars',
    badgeTitle: 'FLAVOR & LEAF',
    badgeSub: 'EXPRESS RESERVE',
    headlineWhite: 'PREMIUM CIGARS.',
    headlineAccent: 'WHOLESALE EXCELLENCE.',
    subline: 'TOP BRANDS • COMPETITIVE PRICING • RELIABLE SERVICE',
    tags: 'PREMIUM CIGARS • CIGARILLOS • NICOTINE POUCHES & MORE',
    partnerLabel: 'YOUR TRUSTED EXPRESS PARTNER',
    ctaLabel: 'SHOP NOW',
    categoryId: 'cigars',
    image: cigarRobustoImg
  },
  {
    id: 'slide-pouches',
    badgeTitle: 'CLEAN MINT',
    badgeSub: 'TOBACCO-LEAF FREE',
    headlineWhite: 'ZYN, VELO & ON!',
    headlineAccent: 'FRESH POUCH DROPS.',
    subline: 'CRISP FLAVORS • 3MG TO 15MG • FAST DOORSTEP DISPATCH',
    tags: 'ZYN • ZYN ULTRA • VELO • ROGUE • FRE • ALP',
    partnerLabel: 'FRESHNESS SEALED VAULT',
    ctaLabel: 'SHOP POUCHES',
    categoryId: 'nicotine-pouches',
    image: pouchCanMintTealImg
  },
  {
    id: 'slide-cigarettes',
    badgeTitle: 'HERITAGE',
    badgeSub: 'US 20-CT BOXES',
    headlineWhite: 'CLASSIC BLENDS.',
    headlineAccent: 'ALL 59 US BRANDS.',
    subline: 'MARLBORO • CAMEL • NEWPORT • AMERICAN SPIRIT',
    tags: 'KING SIZE • MENTHOL • RYO SHAGS • ROLLING PAPERS',
    partnerLabel: '25-40 MIN US COURIER',
    ctaLabel: 'EXPLORE PACKS',
    categoryId: 'cigarettes',
    image: cigRedPhoto
  },
  {
    id: 'slide-vapes',
    badgeTitle: 'NEXT-GEN',
    badgeSub: 'PODS & DISPOSABLES',
    headlineWhite: 'VAPES & SHISHA.',
    headlineAccent: 'TOP SELLER DEALS.',
    subline: 'GEEK BAR • RAZ • VUSE • AL FAKHER • STARBUZZ',
    tags: 'DISPOSABLES • POD SYSTEMS • HOOKAH MOLASSES • WRAPS',
    partnerLabel: 'AUTHENTICITY GUARANTEED',
    ctaLabel: 'VIEW DEALS',
    categoryId: 'vapes',
    image: vapeDevicesPhoto
  }
];

export function AdBannerCarousel({ onSelectCategory, themeId = DEFAULT_THEME_ID }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeTheme = getThemePresetById(themeId);

  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-motion') === 'reduced');
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = PROMO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  };

  const slideBackground = `linear-gradient(112deg, ${activeTheme.canvas.orb1} 0%, transparent 48%, ${activeTheme.canvas.orb2} 100%), ${activeTheme.canvas.bg}`;

  return (
    <div className={`fl-top-promo-stack ${activeTheme.isLight ? 'is-light' : 'is-dark'}`}>
      {/* Top Announcement Strip */}
      <div className="fl-top-notice-strip" role="region" aria-label="Store Announcement">
        <div className="fl-top-notice-inner">
          <Sparkles size={13} className="fl-top-notice-icon" aria-hidden="true" />
          <span className="fl-top-notice-strong">21+ Verified Express</span>
          <span className="fl-top-notice-text">
            Season&apos;s greetings from Flavor &amp; Leaf — Free US courier on orders over $35!
          </span>
          <Sparkles size={13} className="fl-top-notice-icon" aria-hidden="true" />
        </div>
      </div>

      {/* Sliding Promotional Ads Carousel */}
      <section
        className="fl-ad-carousel"
        aria-label="Featured Store Promotions"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="fl-ad-slide"
          style={{ background: slideBackground }}
          key={currentSlide.id}
        >
          <div className="fl-ad-slide-inner">
            {/* Left Brand Promo Badge */}
            <div className="fl-ad-left-brand">
              <img src={brandLogoImg} alt="" className="fl-ad-brand-seal" />
              <div className="fl-ad-brand-meta">
                <strong>{currentSlide.badgeTitle}</strong>
                <span>{currentSlide.badgeSub}</span>
              </div>
            </div>

            {/* Center Promo Typography */}
            <div className="fl-ad-center-copy">
              <h2 className="fl-ad-headline">
                <span>{currentSlide.headlineWhite}</span>{' '}
                <span className="fl-ad-headline-accent">{currentSlide.headlineAccent}</span>
              </h2>
              <p className="fl-ad-subline">{currentSlide.subline}</p>
              <p className="fl-ad-tags">{currentSlide.tags}</p>
            </div>

            {/* Right Product Visual & CTA */}
            <div className="fl-ad-right-cta">
              <div className="fl-ad-product-thumb-wrap" aria-hidden="true">
                <img
                  src={currentSlide.image}
                  alt=""
                  className="fl-ad-product-thumb"
                />
              </div>
              <div className="fl-ad-partner-meta">
                <span className="fl-ad-partner-crown">
                  <Crown size={13} />
                </span>
                <span className="fl-ad-partner-label">{currentSlide.partnerLabel}</span>
              </div>
              <button
                type="button"
                className="fl-ad-shop-btn"
                onClick={() => onSelectCategory?.(currentSlide.categoryId)}
              >
                <span>{currentSlide.ctaLabel}</span>
                <ChevronRight size={14} strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="fl-ad-nav-arrow is-prev"
          aria-label="Previous promotional ad"
          onClick={handlePrev}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="fl-ad-nav-arrow is-next"
          aria-label="Next promotional ad"
          onClick={handleNext}
        >
          <ChevronRight size={18} />
        </button>

        <div className="fl-ad-dots" role="tablist" aria-label="Ad slides">
          {PROMO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View ad ${idx + 1}: ${slide.headlineWhite}`}
              className={`fl-ad-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
