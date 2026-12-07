import React from 'react';
import { ChevronRight } from 'lucide-react';
import cigarRobustoImg from '../assets/images/cigar-robusto.jpg';
import cigRedPhoto from '../assets/images/cigarettes-red.jpg';
import nicotinePouchesPhoto from '../assets/images/nicotine-pouches.jpg';
import './HeroBanner.css';

export function HeroBanner({ onOrderNow }) {
  return (
    <section
      id="section-hero"
      className="fl-hero-wrap"
      aria-label="Tobacco and Smoke Essentials Showcase"
    >
      <div className="fl-corner-banner">
        <div className="fl-corner-banner-copy">
          <h1 className="fl-corner-banner-title">SMOKER&apos;S CORNER</h1>
          <p className="fl-corner-banner-sub">
            Get cigars, cigarettes, pouches &amp; smoke essentials delivered in minutes!
          </p>
          <button
            type="button"
            className="fl-corner-order-btn"
            onClick={onOrderNow}
          >
            <span>Order now</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="fl-corner-banner-visual" aria-hidden="true">
          <img
            src={cigRedPhoto}
            alt=""
            className="fl-banner-cutout is-back"
            decoding="async"
          />
          <img
            src={cigarRobustoImg}
            alt=""
            className="fl-banner-cutout is-mid"
            decoding="async"
          />
          <img
            src={nicotinePouchesPhoto}
            alt=""
            className="fl-banner-cutout is-front"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
