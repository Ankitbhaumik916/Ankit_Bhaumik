import { profile, metrics } from '@/data/content';
import { Chamfer } from './Primitives';

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260813_092641_de52eb87-daf2-41db-92cb-7a56eae012a5.mp4';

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
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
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
