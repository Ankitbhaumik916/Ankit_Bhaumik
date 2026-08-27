import { profile, mailHref } from '@/data/content';
import { Kicker } from './Primitives';

const links = [
  { label: 'Email', value: profile.email, href: mailHref, external: true },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, external: false },
  { label: 'GitHub', value: profile.githubHandle, href: profile.github, external: true },
  { label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin, external: true },
];

export default function Contact() {
  return (
    <footer className="section section-contact" id="contact">
      <div className="shell">
        <div data-reveal>
          <Kicker index="06">Contact</Kicker>
        </div>

        <a
          className="contact-headline"
          href={mailHref}
          target="_blank"
          rel="noreferrer noopener"
          data-reveal
          data-reveal-delay="70"
        >
          <span>Let’s build something</span>
          <em>that explains itself.</em>
          <svg className="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 19L19 5M19 5H8M19 5v11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <p className="contact-note" data-reveal data-reveal-delay="120">
          Open to research collaborations, ML engineering roles, and fractional technical leadership.
        </p>

        <ul className="contact-links" data-reveal data-reveal-delay="160">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer noopener' } : null)}
              >
                <span className="contact-link-label">{l.label}</span>
                <span className="contact-link-value">{l.value}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="contact-foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
          <a href={profile.resume} download>
            Resume ↓
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
