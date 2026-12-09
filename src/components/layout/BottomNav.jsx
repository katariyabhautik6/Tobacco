import React from 'react';
import { Home, LayoutGrid, ShoppingBag } from 'lucide-react';
import './BottomNav.css';

export function BottomNav({
  activeTab,
  onGoHome,
  onBrowseCategories,
  onOpenOrders,
  onOpenCorner
}) {
  return (
    <nav className="fl-bottom-nav" aria-label="Primary bottom navigation">
      <button
        type="button"
        className={`fl-bnav-item ${activeTab === 'overview' ? 'is-active' : ''}`}
        onClick={onGoHome}
      >
        <Home size={19} strokeWidth={2} />
        <span>Home</span>
      </button>

      <button
        type="button"
        className={`fl-bnav-item ${activeTab === 'categories' ? 'is-active' : ''}`}
        onClick={onBrowseCategories}
      >
        <LayoutGrid size={19} strokeWidth={2} />
        <span>Categories</span>
      </button>

      <button
        type="button"
        className={`fl-bnav-item ${activeTab === 'orders' ? 'is-active' : ''}`}
        onClick={onOpenOrders}
      >
        <ShoppingBag size={19} strokeWidth={2} />
        <span>Buy Again</span>
      </button>

      <button
        type="button"
        className="fl-bnav-corner-badge"
        onClick={onOpenCorner}
      >
        <span>SMOKER&apos;S</span>
        <strong>CORNER</strong>
      </button>
    </nav>
  );
}
