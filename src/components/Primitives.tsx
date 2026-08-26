import type { CSSProperties, ReactNode } from 'react';

/**
 * Shared building blocks. Every section composes its heading, tags, and
 * meters from these, which is what keeps the page reading as one document
 * rather than a stack of separate designs.
 */

export function Kicker({ index, children }: { index: string; children: ReactNode }) {
  return (
    <span className="kicker">
      <span className="kicker-index">{index}</span>
      <span className="kicker-slash" aria-hidden="true">
        /
      </span>
      <span className="kicker-label">{children}</span>
    </span>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  accent,
  lede,
  aside,
}: {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  lede?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="section-head">
      <div className="section-head-main">
        <div data-reveal>
          <Kicker index={index}>{kicker}</Kicker>
        </div>
        <h2 className="section-title" data-reveal data-reveal-delay="70">
          {title}
          {accent ? (
            <>
              <br />
              <em>{accent}</em>
            </>
          ) : null}
        </h2>
      </div>
      {lede || aside ? (
        <div className="section-head-side" data-reveal data-reveal-delay="140">
          {lede ? <p className="section-lede">{lede}</p> : null}
          {aside}
        </div>
      ) : null}
    </header>
  );
}

export function TagRow({ items, tone = 'dark' }: { items: readonly string[]; tone?: 'dark' | 'light' }) {
  return (
    <ul className={`tag-row tag-row-${tone}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Horizontal meter used on the research board. Purely decorative — the
 *  numeric value is always printed alongside it. */
export function Meter({ fill, delay = 0 }: { fill: number; delay?: number }) {
  return (
    <div className="meter" aria-hidden="true">
      <span
        className="meter-fill"
        style={{ '--fill': `${Math.round(fill * 100)}%`, animationDelay: `${delay}ms` } as CSSProperties}
      />
    </div>
  );
}

/** Chamfered CTA, carried over from the original Terranova panel and
 *  promoted to the page-wide button style. */
export function Chamfer({
  href,
  children,
  tone = 'accent',
  download,
  external,
}: {
  href: string;
  children: ReactNode;
  tone?: 'accent' | 'ghost' | 'dark';
  download?: boolean;
  external?: boolean;
}) {
  return (
    <a
      className={`chamfer chamfer-${tone}`}
      href={href}
      {...(download ? { download: '' } : null)}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : null)}
    >
      <span className="chamfer-label">{children}</span>
      <svg className="chamfer-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path
          d="M4 12L12 4M12 4H5.5M12 4v6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
