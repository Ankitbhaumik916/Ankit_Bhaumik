import { profile, metrics } from '@/data/content';
import { Chamfer } from './Primitives';

/* Sunset footage, encoded from a 1080p master (14 MB): VP9 for most
   browsers (~4.8 MB), H.264 for Safari (~6.2 MB), and a 720p cut for
   phones (~2.1 MB). The poster paints instantly while the video streams. */
const HERO = {
  poster: '/media/hero-poster.jpg',
  webm: '/media/hero-1080.webm',
  mp4: '/media/hero-1080.mp4',
  mobile: '/media/hero-720.mp4',
};

/**
 * The page's only full-bleed video moment. The other two videos that used
 * to open their own competing hero screens are demoted to framed accents
 * inside Profile and Research, so the eye has one entry point.
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <video
        className="hero-video"
        poster={HERO.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={HERO.mobile} type="video/mp4" media="(max-width: 760px)" />
        <source src={HERO.webm} type="video/webm" />
        <source src={HERO.mp4} type="video/mp4" />
      </video>
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="hero-body">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          {profile.roles.join('  ·  ')}
        </p>

        <h1 className="hero-title">
          <span className="hero-line">
            <span>Explainable AI,</span>
          </span>
          <span className="hero-line">
            <em>built to ship.</em>
          </span>
        </h1>

        <p className="hero-thesis">{profile.thesis}</p>

        <div className="hero-actions">
          <Chamfer href="#work" tone="accent">
            View selected work
          </Chamfer>
          <Chamfer href={profile.resume} tone="ghost" download>
            Download resume
          </Chamfer>
        </div>
      </div>

      <div className="hero-side">
        <div className="hero-side-block">
          <span className="hero-side-key">Based in</span>
          <strong>{profile.location}</strong>
        </div>
        <div className="hero-side-block">
          <span className="hero-side-key">Currently</span>
          <strong>Fractional CTO, ForensiLabs</strong>
        </div>
        <div className="hero-side-block">
          <span className="hero-side-key">Research</span>
          <strong>CMATER Lab, Jadavpur University</strong>
        </div>
      </div>

      {/* Metric strip. It sits on the hero's bottom edge and continues past
          it into the seam below, so the first scroll is a hand-off rather
          than a cut. */}
      <div className="hero-metrics">
        {metrics.map((m) => (
          <div className="hero-metric" key={m.label}>
            <p className="hero-metric-value">
              {m.value}
              <span>{m.unit}</span>
            </p>
            <p className="hero-metric-label">{m.label}</p>
            <p className="hero-metric-note">{m.note}</p>
          </div>
        ))}
      </div>

      <a className="hero-scroll" href="#profile" aria-label="Scroll to profile">
        <span className="hero-scroll-track" aria-hidden="true">
          <span className="hero-scroll-thumb" />
        </span>
        Scroll
      </a>
    </section>
  );
}
