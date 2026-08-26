import { useState } from 'react';
import { projects, type Project } from '@/data/content';
import { SectionHeading } from './Primitives';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [playing, setPlaying] = useState(false);

  // Cards with a live deployment become real links; the rest stay as
  // articles so nothing advertises a destination that doesn't exist.
  const isLink = Boolean(project.href);
  const Tag = isLink ? 'a' : 'article';
  const linkProps = isLink
    ? { href: project.href, target: '_blank', rel: 'noreferrer noopener' }
    : { tabIndex: 0 };

  return (
    <Tag
      className={`work-card work-card-${project.tone} ${isLink ? 'is-live' : ''}`}
      data-reveal
      data-reveal-delay={(index % 3) * 90}
      onMouseEnter={() => setPlaying(true)}
      onMouseLeave={() => setPlaying(false)}
      onFocus={() => setPlaying(true)}
      onBlur={() => setPlaying(false)}
      {...linkProps}
    >
      <video
        className="work-card-video"
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="work-card-shade" aria-hidden="true" />

      <div className="work-card-content">
        <div className="work-card-top">
          <span className="work-card-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="work-card-eyebrow">{project.eyebrow}</span>
          <span className="work-card-year">{project.year}</span>
        </div>

        {isLink ? (
          <span className="work-card-live">
            <span className="work-card-live-dot" aria-hidden="true" />
            Live
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path
                d="M4 12L12 4M12 4H5.5M12 4v6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        ) : null}

        <div className="work-card-bottom">
          <h3 className="work-card-title">{project.title}</h3>
          <p className={`work-card-desc ${playing ? 'is-open' : ''}`}>{project.description}</p>
          <p className="work-card-detail">{project.detail}</p>
          <ul className="work-card-tech">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </Tag>
  );
}

export default function Work() {
  const liveCount = projects.filter((p) => p.href).length;

  return (
    <section className="section section-work" id="work">
      <div className="shell">
        <SectionHeading
          index="04"
          kicker="Selected work"
          title="Six systems,"
          accent="all of them shipped."
          lede="Health AI, forensic tooling, market intelligence, computer vision, and operations analytics. Research prototypes taken through to working products."
          aside={
            <p className="work-live-note">
              <span className="work-card-live-dot" aria-hidden="true" />
              {liveCount} are live. Open them from the card.
            </p>
          }
        />

        <div className="work-grid">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
