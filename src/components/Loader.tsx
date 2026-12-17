import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LiquidWaveSpinner from '@/components/ui/spinner-10';

const WORDS = ['Loading assets', 'Grading footage', 'Setting the type'];

/** The loader always plays for at least this long... */
const MIN_MS = 3000;
/** ...and never hold the page hostage on a slow connection. */
const MAX_MS = 9000;

/** Resolves once the hero video can play (it is the largest paint). */
function heroVideoReady(): Promise<void> {
  const video = document.querySelector<HTMLVideoElement>('.hero-video');
  if (!video || video.readyState >= 3) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    video.addEventListener('canplay', done, { once: true });
    video.addEventListener('error', done, { once: true });
  });
}

function windowLoaded(): Promise<void> {
  if (document.readyState === 'complete') return Promise.resolve();
  return new Promise((resolve) =>
    window.addEventListener('load', () => resolve(), { once: true }),
  );
}

/**
 * Full-screen cover shown until fonts, the page's own assets and the hero
 * video are ready, then dissolved away.
 */
export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const root = document.documentElement;
    root.style.overflow = 'hidden';

    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      windowLoaded(),
      heroVideoReady(),
      new Promise((r) => setTimeout(r, MIN_MS)),
    ]);
    const timeout = new Promise((r) => setTimeout(r, MAX_MS));

    Promise.race([ready, timeout]).then(() => {
      if (cancelled) return;
      setLoading(false);
      root.style.overflow = '';
    });

    return () => {
      cancelled = true;
      root.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          className="loader"
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <LiquidWaveSpinner
            size="md"
            words={WORDS}
            className="bg-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
