import React, { useMemo } from 'react';
import { Award, Clock, Compass, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { CATALOGUE_ITEMS } from '../data/catalogData';
import { Product3DModel } from '../components/ui/Product3DModel';
import './EditorialShowcase.css';

const FLAVOR_DISCOVERY = [
  { label: 'Menthol & Ice', query: 'Menthol' },
  { label: 'Dark Maduro', query: 'Maduro' },
  { label: 'Espresso & Vanilla', query: 'Espresso' },
  { label: 'Organic Virginia', query: 'Virginia' },
  { label: 'Citrus & Honey', query: 'Honey' },
  { label: '6mg–12mg Pouches', query: 'mg' }
];

const CURATED_SPOTLIGHT_IDS = ['cigar-cohiba', 'cig-american-spirit', 'pouch-zyn', 'pipe-captain-black'];

export function EditorialShowcase({
  onInspectItem,
  onAddToCart,
  onQuickSearch,
  onSelectCategory,
  onOpenSupport
}) {
  const spotlightItems = useMemo(() => {
    const byId = new Map(CATALOGUE_ITEMS.map((item) => [item.id, item]));
    return CURATED_SPOTLIGHT_IDS.map((id) => byId.get(id)).filter(Boolean);
  }, []);

  return (
    <section className="fl-editorial-section" aria-label="Curated Vault & Flavor Discovery">
      {/* 1. Flavor & Strength Interactive Discovery Bar */}
      <div className="fl-flavor-explorer-card" data-reveal="soft">
        <div className="fl-flavor-explorer-head">
          <div>
            <span className="fl-ed-kicker">TASTING NOTES DISCOVERY</span>
            <h3 className="fl-ed-title">Explore by Leaf Profile &amp; Flavor</h3>
          </div>
          <Compass size={22} className="fl-ed-icon-accent" />
        </div>

        <div className="fl-flavor-chip-row">
          {FLAVOR_DISCOVERY.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className="fl-flavor-chip"
              onClick={() => onQuickSearch?.(chip.query)}
            >
              <Sparkles size={12} />
              <span>{chip.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Reserve Collector Picks (Interactive Highlight Cards) */}
      <div className="fl-spotlight-block" data-reveal="soft">
        <div className="section-header-row">
          <h3 className="section-title">Collector&apos;s Vault Spotlight</h3>
          <button
            type="button"
            className="section-link-btn"
            onClick={() => onSelectCategory?.('cigars')}
          >
            Browse Vault
          </button>
        </div>

        <div className="fl-spotlight-grid">
          {spotlightItems.map((item) => (
            <article key={item.id} className="fl-spotlight-card">
              <button
                type="button"
                className="fl-spotlight-media"
                onClick={() => onInspectItem?.(item)}
              >
                <Product3DModel image={item.image} name={item.name} size="spotlight" />
              </button>

              <div className="fl-spotlight-info">
                <span className="fl-spotlight-cat">{item.categoryLabel}</span>
                <button
                  type="button"
                  className="fl-spotlight-name"
                  onClick={() => onInspectItem?.(item)}
                >
                  {item.name}
                </button>
                <p className="fl-spotlight-desc">{item.flavorNotes} • {item.packSize}</p>
                <div className="fl-spotlight-foot">
                  <strong className="fl-spotlight-price">{item.price}</strong>
                  <button
                    type="button"
                    className="fl-spotlight-add"
                    onClick={() => onAddToCart?.(item)}
                  >
                    <Plus size={14} />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. 3-Column Express Concierge Promise Cards */}
      <div className="fl-promise-grid" data-reveal="soft">
        <div className="fl-promise-card">
          <Clock size={20} />
          <h4>20–35 Min Local Courier</h4>
          <p>Temperature-safe sealed bags dispatched across NYC, LA, Chicago, Miami &amp; Dallas.</p>
        </div>
        <div className="fl-promise-card">
          <Award size={20} />
          <h4>69% RH Humidor Vaults</h4>
          <p>Every hand-rolled cigar stores inside Spanish cedar vaults until express pickup.</p>
        </div>
        <button
          type="button"
          className="fl-promise-card is-interactive"
          onClick={onOpenSupport}
        >
          <ShieldCheck size={20} />
          <h4>Verified &amp; Live Support</h4>
          <p>Need custom pairing help or order tracking? Tap to reach our 24/7 concierge.</p>
        </button>
      </div>
    </section>
  );
}
