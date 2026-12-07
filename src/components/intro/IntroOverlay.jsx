import React, { useEffect, useRef } from 'react';
import heroLeavesImg from '../../assets/images/hero-leaves.jpg';
import brandLogoImg from '../../assets/images/brand-logo.png';
import { DEFAULT_THEME_ID, getThemePresetById } from '../../data/themePresets';
import './IntroOverlay.css';

export function IntroOverlay({ isCovered = false, themeId = DEFAULT_THEME_ID }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const theme = getThemePresetById(themeId);

  const accentPrimary = theme.vars['--gold-primary'] || '#d4af5a';
  const accentBright = theme.vars['--gold-bright'] || '#ecd086';
  const textPrimary = theme.vars['--text-primary'] || '#f6efe2';
  const particlePalette = theme.canvas.particles || ['212, 175, 90'];

  useEffect(() => {
    if (isCovered) return undefined;
    const el = sectionRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      ((window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
        document.documentElement.getAttribute('data-motion') === 'reduced');

    if (prefersReduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const rect = el.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    handleResize();

    const particles = Array.from({ length: 34 }).map((_, idx) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 800),
      r: 1.6 + Math.random() * 2.4,
      vy: -(0.35 + Math.random() * 0.55),
      vx: (Math.random() - 0.5) * 0.24,
      phase: Math.random() * Math.PI * 2,
      rgb: particlePalette[idx % particlePalette.length],
      alpha: theme.isLight ? 0.32 + Math.random() * 0.42 : 0.36 + Math.random() * 0.5
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    let lastTick = 0;
    const render = (now = 0) => {
      if (isVisible && !document.hidden && now - lastTick >= 24) {
        lastTick = now;
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.0014;

        for (const p of particles) {
          p.x += p.vx + Math.sin(t + p.phase) * 0.26;
          p.y += p.vy;
          if (p.y < -16) {
            p.y = height + 16;
            p.x = Math.random() * width;
          }
          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;

          const glowRadius = p.r * 3.4;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
          grad.addColorStop(0, `rgba(${p.rgb}, ${Math.min(0.95, p.alpha * 1.2).toFixed(2)})`);
          grad.addColorStop(0.45, `rgba(${p.rgb}, ${(p.alpha * 0.5).toFixed(2)})`);
          grad.addColorStop(1, `rgba(${p.rgb}, 0)`);

          ctx.beginPath();
          ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(2)})`;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isCovered, themeId, particlePalette, theme.isLight]);

  const handleScrollToShop = () => {
    const shell = document.getElementById('storefront-shell');
    if (shell) {
      shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="section-opening"
      className={`fl-intro-overlay ${theme.isLight ? 'is-light' : ''} ${isCovered ? 'is-hidden' : ''}`}
      style={{ background: theme.canvas.bg }}
      aria-label="Flavor & Leaf Opening Stage"
      aria-hidden={isCovered}
    >
      <img
        src={heroLeavesImg}
        alt=""
        className="fl-intro-leaf-bg"
        aria-hidden="true"
        decoding="async"
      />
      <div
        className="fl-intro-vignette"
        aria-hidden="true"
        style={{
          background: theme.isLight
            ? `radial-gradient(circle at center, rgba(255,255,255,0.18) 0%, ${theme.canvas.orb1} 52%, rgba(244,247,252,0.88) 100%)`
            : `radial-gradient(circle at center, rgba(6,8,12,0.18) 0%, rgba(5,7,11,0.72) 64%, rgba(3,4,8,0.92) 100%)`
        }}
      />
      <div
        className="fl-intro-glow"
        aria-hidden="true"
        style={{
          background: `radial-gradient(closest-side, ${theme.canvas.orb1} 0%, ${theme.canvas.orb2} 48%, transparent 100%)`
        }}
      />
      <canvas ref={canvasRef} className="fl-intro-particles" aria-hidden="true" />

      <img
        src={brandLogoImg}
        alt="Trademark ESTD 1881 Heritage Seal"
        className="fl-intro-corner-logo"
        decoding="async"
      />

      {/* Theme-Synced Floating Botanical Leaf Silhouettes */}
      <svg
        className="fl-intro-leaf-float fl-intro-leaf-left"
        style={{ color: accentPrimary }}
        viewBox="0 0 120 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 170C60 170 14 126 14 72C14 34 40 10 60 10C80 10 106 34 106 72C106 126 60 170 60 170Z"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          fill={theme.canvas.orb1}
          fillOpacity="0.35"
        />
        <path
          d="M60 165V18M60 64L34 48M60 94L26 76M60 124L34 108M60 64L86 48M60 94L94 76M60 124L86 108"
          stroke="currentColor"
          strokeOpacity="0.48"
          strokeWidth="1.1"
        />
      </svg>

      <svg
        className="fl-intro-leaf-float fl-intro-leaf-right"
        style={{ color: accentBright }}
        viewBox="0 0 120 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 170C60 170 14 126 14 72C14 34 40 10 60 10C80 10 106 34 106 72C106 126 60 170 60 170Z"
          stroke="currentColor"
          strokeOpacity="0.58"
          strokeWidth="1.4"
          fill={theme.canvas.orb2}
          fillOpacity="0.32"
        />
        <path
          d="M60 165V18M60 72L32 54M60 106L30 88M60 72L88 54M60 106L90 88"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.1"
        />
      </svg>

      <div className="fl-intro-center">
        <svg
          className="fl-intro-crest"
          style={{ color: accentBright }}
          viewBox="0 0 64 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 25C32 25 24 17 24 9.5C24 5 27.5 2 32 2C36.5 2 40 5 40 9.5C40 17 32 25 32 25Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M32 25C26.5 20.5 17 18.5 8 20.5C13.5 14.5 22 15.5 32 25Z"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <path
            d="M32 25C37.5 20.5 47 18.5 56 20.5C50.5 14.5 42 15.5 32 25Z"
            stroke="currentColor"
            strokeWidth="1.45"
          />
        </svg>

        <h1 className="fl-intro-title" style={{ color: textPrimary }}>
          FLAVOR &amp; LEAF
        </h1>
        <div
          className="fl-intro-rule"
          style={{ background: `linear-gradient(90deg, transparent, ${accentPrimary}, transparent)` }}
          aria-hidden="true"
        />
        <p className="fl-intro-sub" style={{ color: accentBright }}>
          US 21+ Express Tobacco Storefront
        </p>
      </div>

      <button
        type="button"
        className="fl-intro-scroll-hint"
        onClick={handleScrollToShop}
      >
        Scroll to Explore ↓
      </button>
    </section>
  );
}
