import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Project } from '@/data/content';

/** Degrees around the axis between one card and the next. */
const TURN = 64;
/** Screens of scrolling spent on each card. */
const SCREENS_PER_CARD = 0.7;
/** How quickly the helix catches up with the scroll (0–1 per 60fps frame). */
const FOLLOW = 0.14;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Slows the helix as each card reaches the front, so it can be read. */
function dwell(s: number) {
  const base = Math.floor(s);
  const f = s - base;
  return base + f * f * f * (f * (f * 6 - 15) + 10);
}

/**
 * Projects wound around a vertical axis. The stage pins while scrolling
 * turns the helix: each card climbs from the lower right, pauses at the
 * front, and leaves over the upper left. Ghost titles behind and the
 * footage inside each card move at their own rates for parallax.
 */
export default function ProjectSpiral({
  projects,
  renderCard,
}: {
  projects: Project[];
  renderCard: (project: Project, index: number, active: boolean) => ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = track.offsetHeight - stage.offsetHeight;
    window.scrollTo({ top: top + (index / (count - 1)) * range, behavior: 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const items = Array.from(stage.querySelectorAll<HTMLElement>('.spiral-item'));
    const videos = items.map((el) => el.querySelector('video'));
    const ghosts = Array.from(stage.querySelectorAll<HTMLElement>('.spiral-ghost'));
    const bar = stage.querySelector<HTMLElement>('.spiral-bar-fill');

    let raf = 0;
    let last = 0;
    let visible = false;
    let shown = -1;
    let front = 0;

    const target = () => {
      const range = track.offsetHeight - stage.offsetHeight;
      const p = range > 0 ? clamp(-track.getBoundingClientRect().top / range, 0, 1) : 0;
      return p * (count - 1);
    };

    const draw = () => {
      const s = dwell(shown);
      const size = items[0].offsetWidth;
      const height = items[0].offsetHeight;
      const radius = size * 1.15;
      const step = height * 0.46;

      items.forEach((el, i) => {
        const d = i - s;
        const angle = (d * TURN * Math.PI) / 180;
        const x = Math.sin(angle) * radius;
        const z = (Math.cos(angle) - 1) * radius;
        // Tilts with the curve but never past 40°, so no card is mirrored.
        const tilt = Math.sin(angle) * 40;
        const away = Math.abs(d);
        el.style.transform =
          `translate3d(${x}px, ${d * step}px, ${z}px) rotateY(${tilt}deg) rotateZ(${clamp(d, -2, 2) * 3}deg)`;
        // Stacked by order, not true 3D depth, so wide cards on a phone
        // pass over each other instead of slicing through.
        el.style.zIndex = String(100 - Math.round(away * 10));
        el.style.visibility = away > 2.8 ? 'hidden' : 'visible';
        el.style.setProperty('--fog', String(clamp((away - 0.15) * 0.42, 0, 0.88)));
        el.style.setProperty('--shift', `${clamp(d, -2, 2) * -5}%`);

        // Only decode footage that is near the front.
        const video = videos[i];
        if (video) {
          const play = visible && away < 1.4;
          if (play && video.paused) video.play().catch(() => {});
          else if (!play && !video.paused) video.pause();
        }
      });

      ghosts.forEach((el, i) => {
        const d = i - s;
        el.style.transform = `translate3d(${-50 - d * 38}%, ${-50 + d * 30}%, 0)`;
        el.style.opacity = String(clamp(1 - Math.abs(d) * 1.5, 0, 1));
      });
      if (bar) bar.style.transform = `scaleX(${(shown + 1) / count})`;

      const next = Math.round(s);
      if (next !== front) {
        front = next;
        setActive(next);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const goal = target();
      const frames = last ? Math.min(4, (now - last) / 16.67) : 1;
      last = now;
      const diff = goal - shown;
      shown = Math.abs(diff) < 0.001 ? goal : shown + diff * (1 - (1 - FOLLOW) ** frames);
      draw();
      if (shown !== goal && visible) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
      else videos.forEach((v) => v?.pause());
    });
    io.observe(track);
    const ro = new ResizeObserver(() => draw());

    shown = target();
    draw();
    ro.observe(stage);
    window.addEventListener('scroll', kick, { passive: true });

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  return (
    <div
      className="spiral"
      ref={trackRef}
      style={{ height: `${((count - 1) * SCREENS_PER_CARD + 1) * 100}vh` }}
    >
      <div className="spiral-stage" ref={stageRef}>
        <div className="spiral-ghosts" aria-hidden="true">
          {projects.map((p) => (
            <span className="spiral-ghost" key={p.id}>
              {p.title}
            </span>
          ))}
        </div>

        <div className="spiral-helix">
          {projects.map((project, i) => (
            <div
              className={`spiral-item ${i === active ? 'is-front' : ''}`}
              key={project.id}
              // A card that isn't at the front comes forward when clicked;
              // only the front card follows its link.
              onClickCapture={(e) => {
                if (i === active) return;
                e.preventDefault();
                scrollToCard(i);
              }}
              onFocus={(e) => {
                if (i !== active && e.target.matches(':focus-visible')) scrollToCard(i);
              }}
            >
              {renderCard(project, i, i === active)}
              <div className="spiral-fog" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="spiral-bar" aria-hidden="true">
          <span>{String(active + 1).padStart(2, '0')}</span>
          <span className="spiral-bar-track">
            <span className="spiral-bar-fill" />
          </span>
          <span>{String(count).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}
