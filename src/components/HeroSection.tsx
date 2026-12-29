import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ASSETS, COUPLES, WEDDING_META } from '@/src/data/weddingData';
import { CountdownTimer } from './CountdownTimer';
import { FloatingPetals } from './FloatingPetals';
import { OrnamentalDivider } from './OrnamentalDivider';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle compositor-only parallax on the watercolor floral arch
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const scrollToInvitation = () => {
    const el = document.getElementById('invitation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#FFFDF7] px-5 pb-14 pt-24 text-center sm:px-8 sm:pt-28"
    >
      {/* Watercolor floral arch & pillars backdrop with subtle parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: archY, scale: archScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={ASSETS.heroDesktop}
          alt=""
          referrerPolicy="no-referrer"
          className="hidden h-full w-full object-cover object-center md:block"
        />
        <img
          src={ASSETS.heroMobile}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center md:hidden"
        />
        {/* Airy translucent ivory wash in the center to protect typography contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.82)_0%,rgba(255,253,247,0.34)_56%,rgba(255,253,247,0.08)_100%)]" />
      </motion.div>

      <FloatingPetals petalCount={14} goldCount={16} />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
      >
        {/* Ganesh Ji Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={ASSETS.ganeshMotif}
            alt="Lord Ganesha wedding emblem"
            referrerPolicy="no-referrer"
            className="illustration-blend mx-auto h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-28 md:w-28"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-2 font-[var(--font-hindi-display)] text-sm tracking-wide text-[#702D40] sm:text-base"
        >
          {WEDDING_META.invocationHindi}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-[var(--font-hindi-display)] text-[clamp(2.35rem,5.4vw,4.15rem)] font-normal leading-tight text-[#702D40]"
        >
          {WEDDING_META.eventTitleHindi}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="mt-2 font-[var(--font-cormorant)] text-base italic tracking-wide text-[#6B5357] sm:text-xl"
        >
          {WEDDING_META.openingNoteEnglish}
        </motion.p>

        <OrnamentalDivider width="md" className="my-5 sm:my-6" />

        {/* Both Couples Names — Hero Focal Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8 md:gap-12"
        >
          <div className="flex flex-col items-center">
            <h2 className="font-[var(--font-hindi-display)] text-[clamp(1.85rem,4vw,3rem)] font-normal leading-snug text-[#3E272B]">
              {COUPLES[0].shortHindi}
            </h2>
            <p className="font-[var(--font-cormorant)] text-sm tracking-[0.14em] text-[#6B5357] sm:text-base">
              {COUPLES[0].shortEnglish}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-12 w-px bg-gradient-to-b from-transparent via-[#C5A46D] to-transparent sm:block"
          />
          <span
            aria-hidden="true"
            className="block font-[var(--font-cormorant)] text-base italic text-[#C5A46D] sm:hidden"
          >
            &amp;
          </span>

          <div className="flex flex-col items-center">
            <h2 className="font-[var(--font-hindi-display)] text-[clamp(1.85rem,4vw,3rem)] font-normal leading-snug text-[#3E272B]">
              {COUPLES[1].shortHindi}
            </h2>
            <p className="font-[var(--font-cormorant)] text-sm tracking-[0.14em] text-[#6B5357] sm:text-base">
              {COUPLES[1].shortEnglish}
            </p>
          </div>
        </motion.div>

        <OrnamentalDivider width="sm" className="my-5 sm:my-6" />

        {/* Wedding Date & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="space-y-1"
        >
          <p className="font-[var(--font-hindi-display)] text-xl text-[#702D40] sm:text-2xl">
            {WEDDING_META.dateShortHindi}
          </p>
          <p className="font-[var(--font-cormorant)] text-sm tracking-[0.12em] text-[#6B5357] sm:text-base">
            {WEDDING_META.dateEnglish}
          </p>
          <p className="pt-1 text-xs tracking-[0.08em] text-[#6C785E] sm:text-sm">
            {WEDDING_META.celebrationSubtitleEnglish}
          </p>
        </motion.div>

        {/* Live Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.74 }}
          className="mt-8 w-full sm:mt-10"
        >
          <CountdownTimer targetISO={WEDDING_META.countdownTargetISO} />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToInvitation}
        aria-label="Scroll to wedding invitation"
        className="animate-gentle-bounce absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[#702D40]/80 transition-colors hover:text-[#702D40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
      >
        <span className="font-[var(--font-cormorant)] text-[11px] tracking-[0.22em] uppercase">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 text-[#C5A46D]" strokeWidth={1.6} />
      </button>
    </section>
  );
}
