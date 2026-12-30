import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { wedding } from './config/wedding';
import { jaal, valance, zari } from './lib/ornament';
import { InvitationIntro } from './sections/InvitationIntro';
import { Navigation } from './components/Navigation';
import { HeroSection } from './sections/HeroSection';
import { OurStory } from './sections/OurStory';
import { EventTimeline } from './sections/EventTimeline';
import { WeddingCountdown } from './sections/WeddingCountdown';
import { VenueSection } from './sections/VenueSection';
import { DressCode } from './sections/DressCode';
import { RSVPForm } from './sections/RSVPForm';
import { ClosingSection } from './sections/ClosingSection';
import { StudioMark } from './components/StudioMark';

const c = wedding.theme.colors;
const theme = {
  '--ivory': c.ivory, '--cream': c.cream, '--rose': c.rose, '--blush': c.blush, '--maroon': c.maroon,
  '--gold': c.gold, '--gold-muted': c.goldMuted, '--burgundy': c.burgundy, '--sage': c.sage,
  '--jaal-gold': jaal(c.gold), '--jaal-rose': jaal(c.rose), '--jaal-sage': jaal('#a0a786'),
  '--valance-yellow': valance('#edbd52', '#8a4a16'), '--valance-green': valance('#1c4538', c.goldMuted),
  '--valance-burgundy': valance(c.burgundy, c.goldMuted), '--valance-sage': valance('#8f9676', c.goldMuted), '--zari': zari(c.maroon, c.goldMuted),
} as CSSProperties;

export default function App() {
  const [sealed, setSealed] = useState(true);
  /** True once the envelope starts dissolving, so the hero reveals underneath it. */
  const [begun, setBegun] = useState(false);
  const begin = useCallback(() => setBegun(true), []);
  const finish = useCallback(() => { setBegun(true); setSealed(false); }, []);
  const replay = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setBegun(false); setSealed(true); };

  useEffect(() => {
    document.documentElement.classList.toggle('is-sealed', sealed);
    return () => document.documentElement.classList.remove('is-sealed');
  }, [sealed]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}>
      <div className="site" style={theme}>
        <div inert={sealed}>
          <Navigation visible={begun} />
          <main>
            <HeroSection play={begun} />
            <OurStory />
            <EventTimeline />
            <WeddingCountdown />
            <VenueSection />
            <DressCode />
            <RSVPForm />
          </main>
          <ClosingSection onReplay={replay} />
        </div>
        <AnimatePresence>{sealed && <InvitationIntro onBegin={begin} onDone={finish} />}</AnimatePresence>
        <StudioMark />
      </div>
    </MotionConfig>
  );
}
