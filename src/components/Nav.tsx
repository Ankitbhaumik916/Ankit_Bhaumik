import { useEffect, useState, type RefObject } from 'react';
import { Menu, X } from 'lucide-react';
import { profile, sections, mailHref } from '@/data/content';

const navItems = sections.filter((s) => s.nav);

/**
 * The site's only navigation. It replaces the three separate headers the
 * original sections each carried, and it knows which section is active so
 * the reader always has a fix on where they are.
 */
export default function Nav({
  active,
  progressRef,
  scrolled,
}: {
  active: string;
  progressRef: RefObject<HTMLSpanElement>;
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the drawer on Escape so the menu never traps a keyboard user.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
        <a className="nav-brand" href="#top" aria-label="Back to top">
          <svg width="24" height="24" viewBox="0 0 256 256" aria-hidden="true">
            <path
              fill="currentColor"
              d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z"
            />
          </svg>
          <span className="nav-wordmark">
            Ankit<span>Bhaumik</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-active' : ''}>
              <span className="nav-link-index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <span className="nav-status">
            <span className="nav-status-dot" aria-hidden="true" />
            Open to research &amp; ML roles
          </span>
          <a className="nav-resume" href={profile.resume} download>
            Resume
          </a>
          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Reading progress — the hairline that runs under the nav for the
            whole page, tying every section to one continuous scroll. */}
        <span className="nav-progress" ref={progressRef} style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      </header>

      <div className={`drawer ${open ? 'is-open' : ''}`} id="mobile-menu" aria-hidden={!open}>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <div className="drawer-panel">
          <nav className="drawer-nav">
            {navItems.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={active === item.id ? 'is-active' : ''}
                style={{ transitionDelay: open ? `${90 + i * 45}ms` : '0ms' }}
              >
                <span className="drawer-index">{item.index}</span>
                <span className="drawer-label">{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="drawer-foot">
            <a className="drawer-mail" href={mailHref} target="_blank" rel="noreferrer noopener">
              {profile.email}
            </a>
            <a className="nav-resume" href={profile.resume} download>
              Download resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
