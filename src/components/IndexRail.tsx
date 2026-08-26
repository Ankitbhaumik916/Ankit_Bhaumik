import { sections } from '@/data/content';

/**
 * A fixed vertical index down the left edge. It is the strongest of the
 * continuity devices: a single spine that persists across every section,
 * so the page reads as one numbered document instead of separate screens.
 * Hidden below large viewports, where the nav carries the same signal.
 *
 * It floats over whatever section is behind it, so `surface` tells it
 * which palette to use — the work section is the page's one light band.
 */
export default function IndexRail({ active, surface }: { active: string; surface: 'dark' | 'light' }) {
  return (
    <aside className="rail" data-surface={surface} aria-hidden="true">
      <span className="rail-line" />
      <ol className="rail-list">
        {sections.map((s) => (
          <li key={s.id} className={active === s.id ? 'is-active' : ''}>
            <a href={`#${s.id}`} tabIndex={-1}>
              <span className="rail-num">{s.index}</span>
              <span className="rail-label">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
