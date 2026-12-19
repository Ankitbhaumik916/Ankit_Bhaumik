import { useState } from 'react';
import { projects, type Project } from '@/data/content';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { SectionHeading } from './Primitives';
import ProjectSpiral from './ProjectSpiral';

/** The spiral needs motion and some height; otherwise the cards are a grid. */
const SPIRAL_QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 520px)';

function ProjectCard({
  project,
  index,
  open = false,
}: {
  project: Project;
  index: number;
  /** In the spiral: description always expanded, and the spiral decides
      when the footage plays. */
  open?: boolean;
}) {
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
      onMouseEnter={() => setPlaying(true)}
      onMouseLeave={() => setPlaying(false)}
      onFocus={() => setPlaying(true)}
      onBlur={() => setPlaying(false)}
      {...linkProps}
    >
      <video
        className="work-card-video"
        src={project.video}
        poster={project.poster}
        autoPlay={!open}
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
          <p className={`work-card-desc ${playing || open ? 'is-open' : ''}`}>{project.description}</p>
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

const renderSpiralCard = (project: Project, i: number) => (
  <ProjectCard project={project} index={i} open />
);

export default function Work() {
  const spiral = useMediaQuery(SPIRAL_QUERY);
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

        {!spiral && (
          <div className="work-grid">
            {projects.map((project, i) => (
              <ProjectCard project={project} index={i} key={project.id} />
            ))}
          </div>
        )}
      </div>

      {spiral && (
        <ProjectSpiral
          projects={projects}
          renderCard={renderSpiralCard}
        />
      )}
    </section>
  );
}
