import React, { useState } from 'react';
import { Eye, Heart, ImageOff, Minus, Plus, Zap } from 'lucide-react';
import './CatalogueItemCard.css';

export function CatalogueItemCard({
  item,
  onInspect,
  qty = 0,
  isFavourite = false,
  onAddToCart,
  onUpdateCartQty,
  onToggleFavourite,
  variant = 'grid'
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const packLine = item.packSize || item.formatSpec || item.categoryLabel;
  const subLine = item.strength ? `${packLine} • ${item.strength}` : packLine;
  const isFastExpress = item.deliveryTag === '20m Express';

  return (
    <article
      className={`fl-cat-item-card ${variant === 'rail' ? 'is-rail' : ''} ${
        qty > 0 ? 'has-in-cart' : ''
      }`}
    >
      <div
        className="fl-cat-item-media"
        role="button"
        tabIndex={0}
        aria-label={`View ${item.name} details`}
        onClick={() => onInspect(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onInspect(item);
          }
        }}
      >
        {imgFailed ? (
          <div className="fl-img-fallback" role="img" aria-label={`${item.name} preview`}>
            <ImageOff size={20} />
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            width={320}
            height={320}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        )}

        {/* Top-Left Express Speed / Strength Badge */}
        <span className={`fl-card-badge ${isFastExpress ? 'is-express' : ''}`}>
          {isFastExpress ? <Zap size={10} fill="currentColor" /> : null}
          <span>{item.deliveryTag || '25m Express'}</span>
        </span>

        {/* Hover Quick View Indicator */}
        <span className="fl-card-quick-view" aria-hidden="true">
          <Eye size={11} />
          <span>Quick View</span>
        </span>

        {onToggleFavourite && (
          <button
            type="button"
            className={`fl-fav-icon-btn ${isFavourite ? 'is-saved' : ''}`}
            aria-label={
              isFavourite
                ? `Remove ${item.name} from Favourites`
                : `Save ${item.name} to Favourites`
            }
            aria-pressed={isFavourite}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavourite(item);
            }}
            title={isFavourite ? 'Saved' : 'Save'}
          >
            <Heart size={13} fill={isFavourite ? 'currentColor' : 'none'} />
          </button>
        )}

        {/* Interactive '+' / Morphing Stepper */}
        {onAddToCart && (
          <div
            className="fl-card-corner-add"
            onClick={(e) => e.stopPropagation()}
          >
            {qty > 0 && onUpdateCartQty ? (
              <div className="fl-zepto-stepper" aria-label={`Quantity controls for ${item.name}`}>
                <button
                  type="button"
                  className="fl-stepper-btn"
                  aria-label={`Decrease ${item.name} quantity`}
                  onClick={() => onUpdateCartQty(item.id, -1)}
                >
                  <Minus size={13} strokeWidth={2.6} />
                </button>
                <span className="fl-stepper-count">{qty}</span>
                <button
                  type="button"
                  className="fl-stepper-btn"
                  aria-label={`Increase ${item.name} quantity`}
                  onClick={() => onUpdateCartQty(item.id, 1)}
                >
                  <Plus size={13} strokeWidth={2.6} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="fl-zepto-plus-square"
                aria-label={`Add ${item.name} to Cart`}
                onClick={() => onAddToCart(item)}
              >
                <Plus size={17} strokeWidth={2.5} />
              </button>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className="fl-cat-item-body"
        onClick={() => onInspect(item)}
      >
        <div className="fl-zepto-price-row">
          <span className="fl-zepto-price-pill">{item.price || '$0.00'}</span>
          {item.origin && <span className="fl-zepto-eta-tiny">{item.origin.split(',')[0]}</span>}
        </div>
        <h4 className="fl-cat-item-name">{item.name}</h4>
        <p className="fl-cat-item-spec">{subLine}</p>
        {item.flavorNotes && <p className="fl-cat-item-flavor">{item.flavorNotes}</p>}
      </button>
    </article>
  );
}
