import { useEffect } from 'react';

/**
 * One reveal vocabulary for the whole page.
 *
 * Any element marked `data-reveal` gets `is-revealed` the first time it
 * enters the viewport; `data-reveal-delay` staggers siblings. Sections
 * therefore animate identically without each one shipping its own
 * observer, which is what made the original four parts feel unrelated.
 */
export function useReveal() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (reduced) {
      nodes.forEach((node) => node.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? 0);
          window.setTimeout(() => el.classList.add('is-revealed'), delay);
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
