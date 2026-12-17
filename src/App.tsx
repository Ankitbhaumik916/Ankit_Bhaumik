import Nav from '@/components/Nav';
import IndexRail from '@/components/IndexRail';
import Hero from '@/components/Hero';
import Profile from '@/components/Profile';
import Experience from '@/components/Experience';
import Research from '@/components/Research';
import Work from '@/components/Work';
import Capabilities from '@/components/Capabilities';
import Contact from '@/components/Contact';
import { KeywordSeam, GradientSeam, BridgeSeam } from '@/components/Seam';
import Loader from '@/components/Loader';
import PaletteSwitcher from '@/components/PaletteSwitcher';
import { useReveal } from '@/hooks/useReveal';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { sections } from '@/data/content';

const ids = sections.map((s) => s.id);

export default function App() {
  const { active, progress, scrolled } = useScrollSpy(ids);
  useReveal();

  return (
    <div className="page">
      <Loader />
      <PaletteSwitcher />
      <Nav active={active} progress={progress} scrolled={scrolled} />
      <IndexRail active={active} surface={active === 'work' ? 'light' : 'dark'} />

      <main>
        <Hero />

        {/* Every boundary below is an explicit hand-off rather than a cut:
            a scroll-linked keyword band, a one-line bridge, or a scroll-driven
            gradient reveal where the page crosses between the dark spine
            and the light work section. */}
        <KeywordSeam direction="left" />

        <Profile />
        <BridgeSeam note="Where the work actually happens" />

        <Experience />
        <BridgeSeam note="The research that came out of it" />

        <Research />

        <GradientSeam
          to="light"
          before={['From the lab', 'to the real world.']}
          after={['Selected work', 'built and shipped.']}
        />
        <Work />
        <GradientSeam
          to="dark"
          before={['Behind every build,', 'a toolkit.']}
          after={['The toolkit', 'that ships it.']}
        />

        <Capabilities />
        <KeywordSeam direction="right" />

        <Contact />
      </main>
    </div>
  );
}
