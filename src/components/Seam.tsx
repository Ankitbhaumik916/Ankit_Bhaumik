import { marquee } from '@/data/content';
import { useEffect, useRef, useState } from 'react';
import ScrollGradientReveal from '@/components/ui/scroll-gradient-reveal';

/**
 * Seams are the connective tissue between sections. Rather than butting
 * two full-screen designs against each other, each boundary gets an
 * explicit transition: a scroll-linked keyword band, a one-line bridge,
 * or a gradient reveal where the page moves between the dark spine and
 * the light work section.
 */

/**
 * Oversized outlined keywords that slide with the scroll (not on a timer).
 * The word nearest the middle of the screen fills in, so the band reads
 * one idea at a time. `direction` alternates between uses.
 */
export function KeywordSeam({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Twice through the list so the track is always wider than the screen.
  const words = [...marquee, ...marquee];

  useEffect(() => {
    const band = bandRef.current;
    const track = trackRef.current;
    if (!band || !track) return;
    const items = Array.from(track.querySelectorAll<HTMLElement>('.kw-word'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = false;
    let lit = -1;
    let centers: number[] = [];

    // Word positions within the track; only change with size or fonts.
    const measure = () => {
      const left = track.getBoundingClientRect().left;
      centers = items.map((el) => {
        const r = el.getBoundingClientRect();
        return r.left - left + r.width / 2;
      });
      kick();
    };

    const update = () => {
      raf = 0;
      const rect = band.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // 0 as the band enters at the bottom, 1 as it leaves at the top.
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const travel = vw * 0.45;
      const x = reduced
        ? 0
        : (direction === 'left' ? -p * travel : -(1 - p) * travel) - vw * 0.15;
      track.style.transform = `translate3d(${x}px, 0, 0)`;

      // Light the word closest to the centre of the screen.
      let best = -1;
      let bestDist = Infinity;
      centers.forEach((center, i) => {
        const d = Math.abs(center + x - vw / 2);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best !== lit) {
        items[lit]?.classList.remove('is-lit');
        items[best]?.classList.add('is-lit');
        lit = best;
      }
    };
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(band);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    measure();
    update();

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [direction]);

  return (
    <div className="kw-band" ref={bandRef} aria-hidden="true">
      <div className="kw-track" ref={trackRef}>
        {words.map((word, i) => (
          <span className="kw-item" key={`${word}-${i}`}>
            <span className="kw-word">{word}</span>
            <span className="kw-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Tonal dissolve. `to` names the surface being entered. */
export function ToneSeam({ to }: { to: 'light' | 'dark' }) {
  return <div className={`seam-tone seam-tone-${to}`} aria-hidden="true" />;
}

/** A short labelled rule that carries a thought from one section to the
 *  next, so consecutive sections read as consecutive paragraphs. */
export function BridgeSeam({ note }: { note: string }) {
  return (
    <div className="seam-bridge" data-reveal>
      <span className="seam-bridge-rule" aria-hidden="true" />
      <p>{note}</p>
      <span className="seam-bridge-rule" aria-hidden="true" />
    </div>
  );
}

/* The reveal paints in WebGL, which needs concrete colours rather than
   CSS variables, so the accents are read from the live tokens. */
const INK = '#07090D';
const INK_RAISED = '#11151E';
const PAPER = '#F1F1EA';

/** Blend two #rrggbb colours; t = 0 gives a, 1 gives b. */
function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (shift: number) =>
    Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

function readAccents() {
  const css = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => {
    const v = css.getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
  };
  const accent = get('--accent', '#C8FF52');
  return {
    accent,
    accent2: get('--accent-2', accent),
    accent3: get('--accent-3', accent),
    ink: get('--accent-ink', '#445C12'),
  };
}

function useAccents() {
  const [accents] = useState(readAccents);
  return accents;
}

/**
 * Scroll-driven gradient hand-off between the dark spine and the light
 * work section: the screen pins, and a lime-edged hill of the next surface
 * rises from below until it fills the view.
 */
export function GradientSeam({
  to,
  before,
  after,
}: {
  to: 'light' | 'dark';
  before: [string, string];
  after: [string, string];
}) {
  const intoLight = to === 'light';
  const { accent, accent2, accent3, ink } = useAccents();
  const pale = mix(accent2, PAPER, 0.55);
  const onDark = { a: '#F5F6F1', b: 'rgba(245, 246, 241, 0.48)' };
  const onLight = { a: '#0C0E0D', b: 'rgba(12, 14, 13, 0.42)' };
  const beforeInk = intoLight ? onDark : onLight;
  const afterInk = intoLight ? onLight : onDark;

  return (
    <ScrollGradientReveal
      label={`Transition to ${after[0]}`}
      beforeColor={intoLight ? INK : PAPER}
      afterColor={intoLight ? PAPER : INK}
      gradient={
        intoLight
          ? [INK_RAISED, ink, accent, accent2, accent3, pale]
          : [pale, accent3, accent2, accent, ink, INK_RAISED]
      }
      scrollLength={1.8}
      waveHeight={0.55}
      waveWidth={0.28}
      wavePosition={intoLight ? 0.62 : 0.38}
      softness={0.4}
      grain={5}
      smoothness={0.15}
      beforeText={before[0]}
      beforeText2={before[1]}
      beforeTextColor={beforeInk.a}
      beforeTextColor2={beforeInk.b}
      afterText={after[0]}
      afterText2={after[1]}
      afterTextColor={afterInk.a}
      afterTextColor2={afterInk.b}
      fontFamily="var(--font-display)"
      fontSize={64}
      tabletFontSize={52}
      phoneFontSize={36}
      fontWeight={600}
      letterSpacing="-0.04em"
    />
  );
}
