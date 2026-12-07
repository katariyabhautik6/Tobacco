import React, { useMemo } from 'react';
import { getThemePresetById } from '../../data/themePresets';
import './AmbientBackground.css';

/**
 * Pure GPU-composited animated ambient backdrop synced to the active theme preset.
 * Uses a zero-height sticky anchor inside #storefront-shell so drifting orbs and
 * floating theme particles stay visible across the storefront with zero scroll lag.
 */
export function AmbientBackground({ themeId }) {
  const theme = getThemePresetById(themeId);

  const particles = useMemo(() => {
    const palette = theme.canvas.particles || ['212, 175, 90'];
    return Array.from({ length: 18 }, (_, idx) => {
      const rgb = palette[idx % palette.length];
      const size = 4 + (idx % 4) * 2;
      const left = ((idx * 17 + 7) % 94) + 3;
      const top = ((idx * 23 + 11) % 88) + 6;
      const duration = 11 + (idx % 6) * 2.4;
      const delay = -(idx * 1.15);
      const opacity = theme.isLight ? 0.34 + (idx % 3) * 0.14 : 0.42 + (idx % 3) * 0.16;

      return {
        id: idx,
        rgb,
        size,
        left: `${left}%`,
        top: `${top}%`,
        duration: `${duration.toFixed(1)}s`,
        delay: `${delay.toFixed(2)}s`,
        opacity
      };
    });
  }, [theme]);

  return (
    <div className="fl-ambient-anchor" aria-hidden="true">
      <div className="fl-ambient-viewport" style={{ background: theme.canvas.bg }}>
        <div
          className="fl-ambient-orb is-one"
          style={{
            background: `radial-gradient(closest-side, ${theme.canvas.orb1} 0%, transparent 100%)`
          }}
        />
        <div
          className="fl-ambient-orb is-two"
          style={{
            background: `radial-gradient(closest-side, ${theme.canvas.orb2} 0%, transparent 100%)`
          }}
        />
        <div
          className="fl-ambient-orb is-three"
          style={{
            background: `radial-gradient(closest-side, ${theme.canvas.orb3} 0%, transparent 100%)`
          }}
        />

        <div className="fl-ambient-grid" style={{ borderColor: theme.canvas.gridTint }} />

        <div className="fl-ambient-particles">
          {particles.map((p) => (
            <span
              key={p.id}
              className="fl-ambient-particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: p.left,
                top: p.top,
                opacity: p.opacity,
                background: `rgb(${p.rgb})`,
                boxShadow: `0 0 ${p.size * 3}px rgba(${p.rgb}, 0.72)`,
                animationDuration: p.duration,
                animationDelay: p.delay
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
