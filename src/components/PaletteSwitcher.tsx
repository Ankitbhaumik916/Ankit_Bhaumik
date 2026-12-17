import { useEffect, useState } from 'react';

/** Candidate accents; swatches show [UI accent, italic accent, details]. */
export const PALETTES = [
  { id: 'lime', label: 'Lime', swatch: ['#C8FF52'] },
  { id: 'ember', label: 'Ember', swatch: ['#FF7A45'] },
  { id: 'solar', label: 'Solar', swatch: ['#FFB547'] },
  { id: 'tide', label: 'Tide', swatch: ['#6EE7D2'] },
  { id: 'lilac', label: 'Lilac', swatch: ['#B4A7FF'] },
  { id: 'rose', label: 'Rose', swatch: ['#FF8FAB'] },
  { id: 'ice', label: 'Ice', swatch: ['#9AD8FF'] },
  { id: 'crimson', label: 'Crimson', swatch: ['#FF5A5F'] },
  { id: 'sand', label: 'Sand', swatch: ['#F3D9A4'] },
  { id: 'dusk', label: 'Dusk', swatch: ['#FF7A45', '#B4A7FF'] },
  { id: 'shoreline', label: 'Shoreline', swatch: ['#FFB547', '#6EE7D2'] },
  { id: 'afterglow', label: 'Afterglow', swatch: ['#8AB4FF', '#FFA987'] },
  { id: 'riptide', label: 'Riptide', swatch: ['#FF7A45', '#6EE7D2'] },
  { id: 'goldenhour', label: 'Golden hour', swatch: ['#FFD166', '#FF8FAB'] },
  { id: 'twilight', label: 'Twilight', swatch: ['#B4A7FF', '#FFA987'] },
  { id: 'aurora', label: 'Aurora', swatch: ['#9AD8FF', '#B4A7FF'] },
  { id: 'lagoon', label: 'Lagoon', swatch: ['#6EE7D2', '#FF8FAB'] },
  { id: 'hearth', label: 'Hearth', swatch: ['#FF5A5F', '#F4E9D8'] },
  { id: 'coastline', label: 'Coastline', swatch: ['#9AD8FF', '#F3D9A4'] },
  { id: 'blossom', label: 'Blossom', swatch: ['#FF8FAB', '#B4A7FF'] },
  { id: 'signal', label: 'Signal', swatch: ['#C8FF52', '#FF5A5F', '#9AD8FF'] },
  { id: 'signal-ice', label: 'Signal / ice', swatch: ['#9AD8FF', '#C8FF52', '#FF5A5F'] },
  { id: 'signal-crimson', label: 'Signal / crimson', swatch: ['#FF5A5F', '#9AD8FF', '#C8FF52'] },
] as const;

const initial = () =>
  new URLSearchParams(window.location.search).get('palette') ?? 'lime';

/**
 * Preview tool for choosing the accent: shown in dev, or on any build
 * opened with ?palette=… . Remove once a palette is chosen.
 */
export default function PaletteSwitcher() {
  const [palette, setPalette] = useState(initial);
  const visible =
    import.meta.env.DEV || new URLSearchParams(window.location.search).has('palette');

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    if (palette === 'lime') root.removeAttribute('data-palette');
    else root.setAttribute('data-palette', palette);
    const url = new URL(window.location.href);
    url.searchParams.set('palette', palette);
    window.history.replaceState(null, '', url);
  }, [palette, visible]);

  if (!visible) return null;

  return (
    <div className="palette-switcher" role="group" aria-label="Accent palette preview">
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={palette === p.id}
          onClick={() => setPalette(p.id)}
        >
          <i aria-hidden="true">
            {p.swatch.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </i>
          {p.label}
        </button>
      ))}
    </div>
  );
}
