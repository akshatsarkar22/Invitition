import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { OpeningExperience } from './components/OpeningExperience';
import { NavigationBar } from './components/NavigationBar';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { SnehaBhojSection } from './components/SnehaBhojSection';
import { CoupleCards } from './components/CoupleCards';
import { VenueSection } from './components/VenueSection';
import { ThankYouSection } from './components/ThankYouSection';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
    // Ensure visitor starts cleanly at the top Hero section once unveiled
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFDF7] text-[#3E272B]">
        {/* Section 01: Full-screen Scratch + 3D Envelope Opening Experience */}
        {!introComplete && <OpeningExperience onComplete={handleIntroComplete} />}

        {/* Minimal Sticky Navigation (accessible once invitation opens) */}
        <NavigationBar visible={introComplete} />

        {/* Single-Page Scrolling Wedding Website */}
        <main>
          {/* Section 02: Hero / Home */}
          <HeroSection ready={introComplete} />

          {/* Section 03: Traditional Wedding Invitation */}
          <InvitationSection />

          {/* Section 04: Sneha Bhoj Details */}
          <SnehaBhojSection />

          {/* Section 05: Both Couples Introduction */}
          <CoupleCards />

          {/* Section 05: Venue & Location */}
          <VenueSection />

          {/* Section 06: Final Thank You (last section) */}
          <ThankYouSection />
        </main>

        {/* Optional Floating Background Music Player */}
        <MusicPlayer visible={introComplete} />
      </div>
    </MotionConfig>
  );
}
