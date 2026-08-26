import { experience } from '@/data/content';
import { SectionHeading, TagRow } from './Primitives';

export default function Experience() {
  return (
    <section className="section section-experience" id="experience">
      <div className="shell">
        <SectionHeading
          index="02"
          kicker="Experience"
          title="Research bench"
          accent="to boardroom."
          lede="Four roles across a forensic-tech startup, a university research lab, an analytics consultancy, and an on-campus research group."
        />

        <ol className="timeline">
          {experience.map((role, i) => (
            <li className="tl-item" key={`${role.company}-${role.title}`} data-reveal data-reveal-delay={60 * i}>
              <div className="tl-marker" aria-hidden="true">
                <span className={`tl-dot ${role.status === 'current' ? 'is-live' : ''}`} />
              </div>

              <div className="tl-when">
                <span className="tl-period">{role.period}</span>
                {role.status === 'current' ? <span className="tl-badge">Active</span> : null}
              </div>

              <div className="tl-body">
                <div className="tl-head">
                  <h3 className="tl-title">{role.title}</h3>
                  <p className="tl-company">
                    {role.company}
                    {role.sub ? <span className="tl-sub">, {role.sub}</span> : null}
                  </p>
                </div>

                {role.context ? <p className="tl-context">{role.context}</p> : null}

                <ul className="tl-points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <TagRow items={role.stack} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
