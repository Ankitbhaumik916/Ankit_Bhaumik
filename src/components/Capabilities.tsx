import { skillGroups, achievements, certifications, interests } from '@/data/content';
import { SectionHeading } from './Primitives';

export default function Capabilities() {
  return (
    <section className="section section-capabilities" id="capabilities">
      <div className="shell">
        <SectionHeading
          index="05"
          kicker="Toolkit"
          title="What I reach for"
          accent="and what it's won."
          lede="The stack behind the research and the products, plus the record it has picked up along the way."
        />

        <div className="cap-grid">
          <div className="skills">
            {skillGroups.map((group, i) => (
              <div className="skill-group" key={group.label} data-reveal data-reveal-delay={50 * i}>
                <h3 className="skill-label">
                  <span className="skill-label-index">{String(i + 1).padStart(2, '0')}</span>
                  {group.label}
                </h3>
                <ul className="skill-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <aside className="cap-side">
            <div className="awards" data-reveal>
              <h3 className="sub-head">Recognition</h3>
              <ul className="award-list">
                {achievements.map((a) => (
                  <li key={a.title}>
                    <span className="award-title">{a.title}</span>
                    <span className="award-meta">
                      {a.org}
                      {a.year ? ` · ${a.year}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="certs" data-reveal data-reveal-delay="80">
              <h3 className="sub-head">Certifications</h3>
              <ul className="cert-list">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <b>{c.org}</b>
                  </li>
                ))}
              </ul>
            </div>

            <div className="langs" data-reveal data-reveal-delay="140">
              <h3 className="sub-head">Languages</h3>
              <p className="langs-line">{interests.languages.join(' · ')}</p>
              <h3 className="sub-head">Off the clock</h3>
              <p className="langs-line">{interests.pursuits.join(' · ')}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
