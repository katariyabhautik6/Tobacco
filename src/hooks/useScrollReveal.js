import { useEffect } from 'react';

/**
 * Lightweight single-observer hook that toggles `.is-revealed` on `[data-reveal]`
 * elements inside `rootRef` as they enter the viewport using GPU transforms only.
 */
export function useScrollReveal(rootRef, triggerKey = '') {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root) return undefined;

    const nodes = Array.from(root.querySelectorAll('[data-reveal]'));
    if (nodes.length === 0) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      ((window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
        document.documentElement.getAttribute('data-motion') === 'reduced');

    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );

    nodes.forEach((node) => {
      if (!node.classList.contains('is-revealed')) {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [rootRef, triggerKey]);
}
