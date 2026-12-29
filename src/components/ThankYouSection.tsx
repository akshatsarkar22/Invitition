import { motion } from 'framer-motion';
import { COUPLES, INVITATION_COPY, THANK_YOU_COPY } from '@/src/data/weddingData';
import { FloatingPetals } from './FloatingPetals';
import { OrnamentalDivider } from './OrnamentalDivider';

const THANK_YOU_BACKGROUND = '/assets/aistudio/__a00f1f93.jpeg';

/**
 * Final Thank You Section.
 * Strictly the concluding section of the single-page wedding website.
 */
export function ThankYouSection() {
  return (
    <section
      id="thank-you"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#EEF2EA] px-6 py-24 text-center sm:px-10 sm:py-32"
    >
      {/* Attached sage-green watercolor botanical background */}
      <img
        src={THANK_YOU_BACKGROUND}
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Gentle center parchment wash for crisp Devanagari legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.45)_0%,rgba(255,253,247,0.16)_58%,rgba(255,253,247,0)_100%)]"
      />

      <FloatingPetals petalCount={10} goldCount={12} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-2 sm:px-6"
      >
        <p className="font-[var(--font-hindi-display)] text-[clamp(1.25rem,4vw,1.65rem)] leading-[1.7] text-[#702D40]">
          {THANK_YOU_COPY.quoteLine1}
        </p>
        <p className="mt-2 font-[var(--font-hindi-body)] text-[clamp(1rem,3vw,1.15rem)] leading-relaxed text-[#3E272B]">
          {THANK_YOU_COPY.quoteLine2}
        </p>

        <OrnamentalDivider width="md" className="my-7 sm:my-8" />

        <p className="font-[var(--font-cormorant)] text-base italic tracking-[0.12em] text-[#9A7B47] sm:text-lg">
          {THANK_YOU_COPY.loveLabel}
        </p>

        <div className="mt-4 space-y-2.5 font-[var(--font-hindi-display)] text-[clamp(1.9rem,5vw,2.45rem)] font-semibold leading-snug text-[#3E272B]">
          <p>
            {COUPLES[0].groom.hindiName}{' '}
            <span className="mx-1 text-[#B77B85]" aria-label="and">
              ❤️
            </span>{' '}
            {COUPLES[0].bride.hindiName}
          </p>
          <p>
            {COUPLES[1].groom.hindiName}{' '}
            <span className="mx-1 text-[#B77B85]" aria-label="and">
              ❤️
            </span>{' '}
            {COUPLES[1].bride.hindiName}
          </p>
        </div>

        <OrnamentalDivider width="sm" className="my-7" />

        <motion.p
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-[var(--font-hindi-display)] text-[clamp(2.5rem,6vw,3.6rem)] font-semibold leading-tight text-[#702D40]"
        >
          {THANK_YOU_COPY.closingWord}
        </motion.p>

        <p className="mt-3 font-[var(--font-cormorant)] text-base tracking-[0.1em] text-[#4E3B3E] sm:text-lg">
          {THANK_YOU_COPY.closingEnglish}
        </p>

        {/* प्रतिष्ठान */}
        <div className="mt-10 w-full max-w-md border-t border-[#C5A46D]/45 pt-6 text-center">
          <h3 className="font-[var(--font-hindi-display)] text-lg font-semibold tracking-wide text-[#702D40] sm:text-xl">
            {INVITATION_COPY.establishmentsTitle}
          </h3>
          <div className="mt-3 space-y-1.5 font-[var(--font-hindi-body)] text-sm leading-relaxed text-[#3E272B] sm:text-[15px]">
            {INVITATION_COPY.establishments.map((est) => (
              <p key={est}>{est}</p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
