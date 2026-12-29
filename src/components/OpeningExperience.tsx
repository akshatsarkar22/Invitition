import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS, COUPLES, WEDDING_META } from '@/src/data/weddingData';
import { ScratchCard } from './ScratchCard';
import { EnvelopeAnimation, type EnvelopePhase } from './EnvelopeAnimation';
import { CornerOrnament, OrnamentalDivider } from './OrnamentalDivider';
import { FloatingPetals } from './FloatingPetals';

interface OpeningExperienceProps {
  onComplete: () => void;
}

type Stage = 'scratch' | 'opening' | 'unfolding' | 'exiting';

/**
 * Full-screen Section 01: Interactive Scratch-to-Reveal + 3D Envelope Opening Experience.
 * Reaching ~40% scratched triggers an automatic sequence:
 *   scratch -> envelope flap opens -> card unfolds -> smooth fade into homepage.
 */
export function OpeningExperience({ onComplete }: OpeningExperienceProps) {
  const [stage, setStage] = useState<Stage>('scratch');
  const [scratchPercent, setScratchPercent] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    // Lock background scroll while cover experience is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimers();
    };
  }, [clearTimers]);

  const startOpeningSequence = useCallback(() => {
    if (stage !== 'scratch') return;
    setScratchPercent(100);
    setStage('opening');

    const t1 = window.setTimeout(() => {
      setStage('unfolding');
    }, 950);

    const t2 = window.setTimeout(() => {
      setStage('exiting');
    }, 2250);

    const t3 = window.setTimeout(() => {
      onComplete();
    }, 2950);

    timersRef.current = [t1, t2, t3];
  }, [onComplete, stage]);

  const handleSkip = useCallback(() => {
    clearTimers();
    setStage('exiting');
    const t = window.setTimeout(() => {
      onComplete();
    }, 520);
    timersRef.current = [t];
  }, [clearTimers, onComplete]);

  const envelopePhase: EnvelopePhase =
    stage === 'scratch' ? 'closed' : stage === 'opening' ? 'opening' : 'unfolding';

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Wedding Invitation Opening Cover"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'exiting' ? 0 : 1, scale: stage === 'exiting' ? 1.03 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="paper-texture fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-6"
      >
        {/* Soft watercolor floral background framing the opening cover */}
        <img
          src={ASSETS.heroDesktop}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-55 md:block"
        />
        <img
          src={ASSETS.heroMobile}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 md:hidden"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/50 via-[#FFFDF7]/25 to-[#EDE3D5]/55"
          aria-hidden="true"
        />

        <FloatingPetals petalCount={10} goldCount={10} />

        {/* Subtle Skip Intro button */}
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-4 top-4 z-50 whitespace-nowrap border-b border-[#C5A46D]/70 px-2 py-1.5 text-xs font-medium tracking-wide text-[#702D40] transition-colors hover:border-[#702D40] hover:text-[#3E272B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] sm:right-7 sm:top-6 sm:text-[13px]"
        >
          Skip Intro
        </button>

        {/* Subtle top greeting */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mb-5 text-center sm:mb-7"
        >
          <p className="font-[var(--font-hindi-display)] text-sm text-[#702D40] sm:text-base">
            {WEDDING_META.invocationHindi}
          </p>
        </motion.div>

        {/* Centerpiece: Interactive Envelope + Scratch Card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[440px]"
        >
          <EnvelopeAnimation phase={envelopePhase}>
            <ScratchCard
              threshold={40}
              onProgress={setScratchPercent}
              onThresholdReached={startOpeningSequence}
              disabled={stage !== 'scratch'}
            >
              {/* Revealed Ivory Wedding Invitation Card Underneath */}
              <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#FFFDF7] px-5 py-7 text-center sm:px-7">
                <CornerOrnament position="top-left" />
                <CornerOrnament position="top-right" />
                <CornerOrnament position="bottom-left" />
                <CornerOrnament position="bottom-right" />

                <div className="pointer-events-none absolute inset-2.5 border border-[#C5A46D]/35" />

                <img
                  src={ASSETS.ganeshMotif}
                  alt="Ganesh Ji illustration"
                  referrerPolicy="no-referrer"
                  className="illustration-blend mx-auto mb-2 h-16 w-16 object-contain sm:h-20 sm:w-20"
                />

                <p className="font-[var(--font-hindi-body)] text-xs text-[#6B5357] sm:text-[13px]">
                  {WEDDING_META.invocationHindi}
                </p>

                <h1 className="mt-1 font-[var(--font-hindi-display)] text-[1.95rem] font-normal leading-tight text-[#702D40] sm:text-[2.3rem]">
                  {WEDDING_META.eventTitleHindi}
                </h1>

                <OrnamentalDivider width="sm" className="my-3" />

                <div className="space-y-1.5 font-[var(--font-hindi-display)] text-[1.28rem] leading-snug text-[#3E272B] sm:text-[1.45rem]">
                  <p>{COUPLES[0].shortHindi}</p>
                  <p className="font-[var(--font-cormorant)] text-xs italic tracking-[0.2em] text-[#B77B85]">
                    &amp;
                  </p>
                  <p>{COUPLES[1].shortHindi}</p>
                </div>

                <OrnamentalDivider width="sm" className="my-3" />

                <p className="font-[var(--font-hindi-body)] text-sm font-medium text-[#702D40] sm:text-[15px]">
                  {WEDDING_META.dateShortHindi}
                </p>
                <p className="mt-0.5 font-[var(--font-cormorant)] text-xs tracking-[0.14em] text-[#6B5357] sm:text-[13px]">
                  बिखरौन, धरमपुरी (धार)
                </p>
              </div>
            </ScratchCard>
          </EnvelopeAnimation>
        </motion.div>

        {/* Quiet progress guidance below the card */}
        <div className="relative z-10 mt-12 flex flex-col items-center text-center sm:mt-14">
          {stage === 'scratch' ? (
            <>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#EDE3D5]">
                <div
                  className="h-full bg-[#C5A46D] transition-all duration-200 ease-out"
                  style={{ width: `${Math.min(100, Math.round((scratchPercent / 40) * 100))}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs tracking-wide text-[#6B5357] tabular-nums">
                {scratchPercent > 0
                  ? `${scratchPercent}% revealed · keep scratching to open`
                  : 'Scratch the golden foil gently to open your invitation'}
              </p>
            </>
          ) : (
            <p className="font-[var(--font-hindi-body)] text-sm text-[#702D40]">
              {stage === 'opening' ? 'लिफाफा खुल रहा है…' : 'शुभ आमंत्रण में आपका स्वागत है'}
            </p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
