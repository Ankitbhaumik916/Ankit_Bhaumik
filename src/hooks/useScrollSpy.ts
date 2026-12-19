import { useEffect, useRef, useState } from 'react';

/**
 * Tracks which section owns the viewport and how far down the page we are.
 *
 * The nav, the index rail, and the progress hairline all read from this
 * single source, so they can never disagree about where the reader is.
 *
 * Progress changes on every scroll frame, so it is written straight to the
 * hairline through `progressRef` instead of re-rendering the page.
 */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    let max = 0;
    let viewport = 0;
    let tops: { id: string; top: number }[] = [];

    // Layout is only read when the page changes size, never mid-scroll.
    const layout = () => {
      const doc = document.documentElement;
      viewport = doc.clientHeight;
      max = doc.scrollHeight - viewport;
      tops = ids.flatMap((id) => {
        const el = document.getElementById(id);
        return el ? [{ id, top: el.offsetTop }] : [];
      });
      onScroll();
    };

    const measure = () => {
      frame = 0;
      const y = window.scrollY;

      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setScrolled(y > 40);

      // The section whose top has most recently crossed the upper third
      // of the viewport is the one being read.
      const line = y + viewport * 0.34;
      let current = ids[0];
      for (const { id, top } of tops) {
        if (top <= line) current = id;
      }

      // Pin the last section once the page bottoms out, otherwise a short
      // final section can never become active.
      if (max > 0 && max - y < 4) current = ids[ids.length - 1];
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', layout);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', layout);
      ro.disconnect();
    };
  }, [ids]);

  return { active, progressRef, scrolled };
}
