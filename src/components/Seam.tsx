import { marquee } from '@/data/content';

/**
 * Seams are the connective tissue between sections. Rather than butting
 * two full-screen designs against each other, each boundary gets an
 * explicit transition: a scrolling keyword ribbon, or a tonal dissolve
 * where the page moves between the dark spine and the light work section.
 */

export function MarqueeSeam() {
  const strip = [...marquee, ...marquee];
  return (
    <div className="seam-marquee" aria-hidden="true">
      <div className="seam-marquee-track">
        {strip.map((word, i) => (
          <span className="seam-word" key={`${word}-${i}`}>
            {word}
            <b>/</b>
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
