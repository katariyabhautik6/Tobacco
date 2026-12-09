import { useEffect } from 'react';

/**
 * Reliable GPU scroll-reveal hook that observes both initially mounted `[data-reveal]`
 * elements and dynamically re-rendered nodes (when switching tabs, categories, or
 * returning from the Account Page) so sections never remain stuck at opacity 0.
 */
export function useScrollReveal(rootRef, triggerKey = '') {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      ((window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
        document.documentElement.getAttribute('data-motion') === 'reduced');

    const revealNode = (node) => {
      node.classList.add('is-revealed');
    };

    if (reduced || typeof IntersectionObserver === 'undefined') {
      root.querySelectorAll('[data-reveal]').forEach(revealNode);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealNode(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.02 }
    );

    const scanAndObserve = () => {
      const vh = window.innerHeight || 900;
      root.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          revealNode(node);
        } else {
          observer.observe(node);
        }
      });
    };

    scanAndObserve();

    let mutationObs;
    if (typeof MutationObserver !== 'undefined') {
      mutationObs = new MutationObserver(() => {
        scanAndObserve();
      });
      mutationObs.observe(root, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObs?.disconnect();
    };
  }, [rootRef, triggerKey]);
}
