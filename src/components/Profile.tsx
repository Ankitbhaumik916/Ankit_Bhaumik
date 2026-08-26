import { profile, pillars, education } from '@/data/content';
import { SectionHeading, TagRow, Chamfer } from './Primitives';

/* The Vantage hero video, kept but demoted: it now plays inside a framed
   panel instead of taking a second full screen. */
const PANEL_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_064556_051587f1-74a1-4336-8c05-4dde3594ed05.mp4';

export default function Profile() {
  return (
    <section className="section section-profile" id="profile">
      <div className="shell">
        <SectionHeading
          index="01"
          kicker="Profile"
          title="Three roles,"
          accent="one throughline."
          lede={profile.intro}
        />

        <div className="profile-body">
          <div className="profile-panel" data-reveal>
            <video
              className="profile-panel-video"
              src={PANEL_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div className="profile-panel-shade" aria-hidden="true" />
            <div className="profile-panel-content">
              <p className="profile-panel-quote">
                “A model that can’t justify its recommendation has no business making one.”
              </p>
              <div className="profile-panel-foot">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <ol className="pillars">
            {pillars.map((p, i) => (
              <li className="pillar" key={p.id} data-reveal data-reveal-delay={80 * i}>
                <span className="pillar-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="pillar-main">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <TagRow items={p.tags} />
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="education" data-reveal>
          <h3 className="sub-head">Education</h3>
          <div className="education-rows">
            {education.map((e) => (
              <div className="education-row" key={e.school}>
                <div className="education-when">{e.period}</div>
                <div className="education-what">
                  <strong>{e.school}</strong>
                  <span>{e.qualification}</span>
                </div>
                <div className="education-result">
                  <b>{e.result}</b>
                  <span>{e.note}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="education-cta">
            <Chamfer href="#experience" tone="ghost">
              Where that went to work
            </Chamfer>
          </div>
        </div>
      </div>
    </section>
  );
}
