import Nav from '@/components/Nav';
import IndexRail from '@/components/IndexRail';
import Hero from '@/components/Hero';
import Profile from '@/components/Profile';
import Experience from '@/components/Experience';
import Research from '@/components/Research';
import Work from '@/components/Work';
import Capabilities from '@/components/Capabilities';
import Contact from '@/components/Contact';
import { MarqueeSeam, ToneSeam, BridgeSeam } from '@/components/Seam';
import { useReveal } from '@/hooks/useReveal';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { sections } from '@/data/content';

const ids = sections.map((s) => s.id);

export default function App() {
  const { active, progress, scrolled } = useScrollSpy(ids);
  useReveal();

  return (
    <div className="page">
      <Nav active={active} progress={progress} scrolled={scrolled} />
      <IndexRail active={active} surface={active === 'work' ? 'light' : 'dark'} />

      <main>
        <Hero />

        {/* Every boundary below is an explicit hand-off rather than a cut:
            a keyword ribbon, a one-line bridge, or a tonal dissolve where
            the page crosses between the dark spine and the light work
            section. */}
        <MarqueeSeam />

        <Profile />
        <BridgeSeam note="Where the work actually happens" />

        <Experience />
        <BridgeSeam note="The research that came out of it" />

        <Research />

        <ToneSeam to="light" />
        <Work />
        <ToneSeam to="dark" />

        <Capabilities />
        <MarqueeSeam />

        <Contact />
      </main>
    </div>
  );
}
