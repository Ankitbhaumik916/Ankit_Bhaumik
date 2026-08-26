import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

function Vantage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = section?.querySelector('.vantage-demo-card');
    if (!section || !card) return;

    section.classList.add('motion-pending');
    const fallback = window.setTimeout(() => section.classList.remove('motion-pending'), 3500);
    const finish = () => {
      section.classList.remove('motion-pending');
      window.clearTimeout(fallback);
    };
    card.addEventListener('animationend', finish, { once: true });
    return () => {
      window.clearTimeout(fallback);
      card.removeEventListener('animationend', finish);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <section ref={sectionRef} className="vantage-screen" aria-label="Ankit Bhaumik engineering portfolio">
      <video className="vantage-background portfolio-parallax-video" autoPlay muted loop playsInline disablePictureInPicture aria-hidden="true">
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_064556_051587f1-74a1-4336-8c05-4dde3594ed05.mp4" type="video/mp4" />
      </video>
      <header className={`vantage-header ${menuOpen ? 'menu-open' : ''}`}>
        <a className="vantage-brand" href="#vantage" aria-label="Ankit home"><span className="vantage-logo" aria-hidden="true">AB</span></a>
        <div className="vantage-header-actions" id="tablet-navigation">
            <nav className="vantage-nav" aria-label="Portfolio navigation">
            {['Home', 'Projects', 'Research', 'Contact'].map((item, index) => <a className={index === 0 ? 'active' : ''} href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}
          </nav>
          <div className="vantage-time-panel"><span>Based in</span><strong>Chennai, India</strong></div>
          <button className="vantage-sign-up">Resume</button>
        </div>
        <button className="vantage-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className="vantage-hero-content">
        <h1 className="vantage-title"><span className="vantage-line vantage-line-one"><span>Research into</span></span><span className="vantage-line vantage-line-two"><span>real systems.</span></span></h1>
        <p className="vantage-copy">AI research, product engineering, and technical strategy across health, intelligence, and automation.</p>
        <button className="vantage-primary-cta"><span>See my work</span><b aria-hidden="true">↗</b></button>
      </div>

      <article className="liquid-glass vantage-demo-card">
        <div className="vantage-demo-visual"><div className="vantage-smoke" aria-hidden="true" /><button className="vantage-play" aria-label="Play project reel">▶</button></div>
        <button className="vantage-watch-button">Project reel <span aria-hidden="true">↗</span></button>
      </article>

      <div className={`vantage-mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {['Home', 'Projects', 'Research', 'About', 'Contact'].map((item) => <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <div className="vantage-mobile-divider" />
        <button className="vantage-sign-up">Download resume</button>
      </div>
    </section>
  );
}

export default Vantage;
