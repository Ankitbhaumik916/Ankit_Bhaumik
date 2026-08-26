import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import './terranova.css';

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260816_125506_3a597378-ec85-4ebd-bd22-03b45508ac62.mp4';

function Terranova() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!section || !video || !card || !canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    let frame = 0;
    const syncFrame = () => {
      const rect = card.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.clientHeight;
      const container = card.querySelector<HTMLElement>('.terranova-dup-container');
      if (container) { container.style.left = `${-rect.left}px`; container.style.top = `${-rect.top}px`; container.style.width = `${width}px`; container.style.height = `${height}px`; }
      if (rect.width && rect.height && video.videoWidth && video.videoHeight) {
        if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
        const cover = Math.max(width / video.videoWidth, height / video.videoHeight);
        const sw = width / cover;
        const sh = height / cover;
        const sx = (video.videoWidth - sw) / 2;
        const sy = (video.videoHeight - sh) / 2;
        try { context.drawImage(video, sx, sy, sw, sh, 0, 0, width, height); } catch { /* video frame not decodable yet */ }
      }
      frame = requestAnimationFrame(syncFrame);
    };
    section.dataset.ready = 'true';
    frame = requestAnimationFrame(syncFrame);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <section ref={sectionRef} className="terranova-screen" id="terranova">
      <video ref={videoRef} id="bg-video" className="terranova-background portfolio-parallax-video" aria-hidden="true" autoPlay muted loop playsInline preload="auto" src={VIDEO_URL} />
      <svg className="terranova-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><filter id="liquid-glass-refraction" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.015" numOctaves="3" result="noise" /><feColorMatrix in="SourceAlpha" type="matrix" result="boosted_alpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 100 0" /><feGaussianBlur in="boosted_alpha" stdDeviation="45" result="blurred_alpha" /><feComponentTransfer in="blurred_alpha" result="edge_mask"><feFuncA type="linear" slope="-1.3" intercept="1" /></feComponentTransfer><feComposite in="noise" in2="edge_mask" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="masked_noise" /><feDisplacementMap in="SourceGraphic" in2="masked_noise" scale="65" xChannelSelector="R" yChannelSelector="G" result="red_displaced" /><feColorMatrix in="red_displaced" type="matrix" result="red" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" /><feDisplacementMap in="SourceGraphic" in2="masked_noise" scale="56" xChannelSelector="R" yChannelSelector="G" result="green_displaced" /><feColorMatrix in="green_displaced" type="matrix" result="green" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" /><feDisplacementMap in="SourceGraphic" in2="masked_noise" scale="47" xChannelSelector="R" yChannelSelector="G" result="blue_displaced" /><feColorMatrix in="blue_displaced" type="matrix" result="blue" values="0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0 0 1 0" /><feBlend in="red" in2="green" mode="screen" result="rg" /><feBlend in="rg" in2="blue" mode="screen" result="chromatic_dispersion" /></filter></defs></svg>
      <main className="terranova-hero">
        {[0, 1].map((side) => <div className={`terranova-rule terranova-rule--${side ? 'right' : 'left'}`} aria-hidden="true" key={side}><span className="terranova-rule-seg terranova-rule-end" /><span className="terranova-rule-plus">+</span><span className="terranova-rule-seg terranova-rule-mid" /><span className="terranova-rule-plus">+</span><span className="terranova-rule-seg terranova-rule-end" /></div>)}
        <nav className="terranova-nav"><button className="terranova-nav-item" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-controls="terranova-menu"><Menu className="terranova-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><span className="terranova-nav-label terranova-nav-label--menu">Menu</span></button><a className="terranova-nav-item" href="#contact"><span className="terranova-nav-dot" /><span className="terranova-nav-label">Book a call</span></a></nav>
        <div className="terranova-bottom"><div className="terranova-lede"><h1 className="terranova-lede-title">Signals from<br />the Deep Green</h1><p className="terranova-lede-body">An open research collective mapping, decoding, and archiving the silent vibrations that bind our planet's ecological networks.</p><a className="terranova-chamfer" href="#listen"><span className="terranova-chamfer-glass" aria-hidden="true" /><svg className="terranova-chamfer-outline" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true"><polygon points="14,0 260,0 260,34 246,48 0,48 0,14" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg><span className="terranova-chamfer-label">Start listening</span><ArrowRight className="terranova-icon" width="16" height="16" /></a></div><aside ref={cardRef} className="terranova-card group" data-glass-card><div className="terranova-dup-container"><canvas ref={canvasRef} id="dup-image" className="terranova-dup-canvas" /></div><div className="terranova-card-frost" aria-hidden="true" /><div className="terranova-card-head"><h2 className="terranova-card-title">Latest findings</h2><span className="terranova-card-index">//02</span></div><div className="terranova-card-body"><div><h3 className="terranova-finding-title">Canopy Pulse Analysis 09.17</h3><p className="terranova-finding-text">Identified harmonic oscillation links between root mycelia networks and surrounding atmospheric moisture.</p></div><div><h3 className="terranova-finding-title">Watershed Harmonic Index 11.06</h3><p className="terranova-finding-text">Forecasting framework for ecosystem regeneration spanning six continents using over 2,400 sensor arrays.</p></div></div><svg className="terranova-card-wave" viewBox="0 0 220 50" fill="none" aria-hidden="true"><path d="M0 30 C10 30 12 45 18 45 C24 45 26 10 34 10 C42 10 44 40 52 40 C60 40 62 5 70 5 C78 5 80 42 88 42 C96 42 98 15 106 15 C114 15 116 38 124 38 C132 38 134 20 142 20 C150 20 152 35 160 35 C168 35 170 22 178 22 C186 22 188 32 196 32 C204 32 210 28 220 28" stroke="black" strokeWidth="1.8" strokeLinecap="round" /></svg></aside></div>
      </main>
      <div className={`terranova-menu ${menuOpen ? 'open' : ''}`} id="terranova-menu"><div className="terranova-menu-backdrop" onClick={() => setMenuOpen(false)} /><div className="terranova-menu-panel"><button className="terranova-menu-close" onClick={() => setMenuOpen(false)}><X width="20" height="20" />Close</button><nav className="terranova-menu-nav">{['About', 'Research', 'Projects', 'Journal', 'Contact'].map((item) => <a className="terranova-menu-link" href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}><span className="terranova-menu-link-text">{item}</span><ArrowRight className="terranova-menu-arrow" width="16" height="16" /></a>)}</nav><div className="terranova-menu-foot"><span className="terranova-menu-foot-label">Get in touch</span><a className="terranova-menu-mail" href="mailto:hello@terranova.earth">hello@terranova.earth</a></div></div></div>
    </section>
  );
}

export default Terranova;
