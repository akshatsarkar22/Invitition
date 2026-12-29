import { motion } from 'framer-motion';
import { COUPLES, type CoupleInfo } from '@/src/data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';
import { FloatingPetals } from './FloatingPetals';

const COUPLE_CARD_BACKGROUND =
  '/assets/aistudio/beautiful_royal_invitation_card_fdc93185.jpeg';

function CouplePortraitCard({ couple, index }: { couple: CoupleInfo; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mx-auto w-full max-w-[490px] overflow-hidden border border-[#C5A46D]/55 bg-[#F7EFE2] shadow-[0_24px_60px_-28px_rgba(112,45,64,0.22),0_4px_16px_-6px_rgba(197,164,109,0.18)]"
    >
      {/* Full reference royal invitation card (arch, hanging bells, lotuses, diyas, seated couple) */}
      <div className="relative aspect-[735/1041] w-full">
        <img
          src={COUPLE_CARD_BACKGROUND}
          alt={`Royal wedding archway framing ${couple.titleEnglish}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />

        {/* Centered text placed strictly in the empty archway space ABOVE the couple photo */}
        <div className="absolute inset-x-[15%] bottom-[35%] top-[23%] flex flex-col items-center justify-center text-center">
          <h3 className="font-[var(--font-hindi-display)] text-[clamp(1.35rem,4.8vw,2.15rem)] font-normal leading-snug text-[#702D40] lg:text-[clamp(1.5rem,2.3vw,2.2rem)]">
            {couple.groom.hindiName}{' '}
            <span className="mx-0.5 text-[#B77B85]" aria-label="and">
              ❤️
            </span>{' '}
            {couple.bride.hindiName}
          </h3>

          <p className="mt-0.5 font-[var(--font-cormorant)] text-[clamp(0.85rem,2.8vw,1.15rem)] italic tracking-wide text-[#6B5357] lg:text-[1.1rem]">
            {couple.titleEnglish}
          </p>

          <OrnamentalDivider width="sm" className="my-2.5 w-full max-w-[140px] sm:my-3.5" />

          <p className="font-[var(--font-hindi-display)] text-[clamp(1.05rem,3.6vw,1.5rem)] font-normal text-[#702D40] lg:text-[1.45rem]">
            ॥ शुभ लग्न ॥
          </p>
          <p className="mt-0.5 font-[var(--font-hindi-body)] text-[clamp(0.8rem,2.7vw,1.05rem)] font-medium text-[#3E272B] lg:text-[1rem]">
            {couple.lagnaDateHindi}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function CoupleCards() {
  return (
    <section
      id="couples"
      className="relative overflow-hidden bg-[#F7EFE2] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Full-bleed existing Couples background image covering complete section */}
      <img
        src={COUPLE_CARD_BACKGROUND}
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.48)_0%,rgba(247,239,226,0.34)_65%,rgba(247,239,226,0.28)_100%)]"
      />

      <FloatingPetals petalCount={8} goldCount={8} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="font-[var(--font-cormorant)] text-xs tracking-[0.24em] text-[#9A7B47] uppercase">
            Two Hearts · Two Unions
          </p>
          <h2 className="mt-2 font-[var(--font-hindi-display)] text-[clamp(2rem,4vw,2.9rem)] font-normal text-[#702D40]">
            वर एवं वधू परिचय
          </h2>
          <p className="mt-2 font-[var(--font-cormorant)] text-base italic text-[#6B5357] sm:text-lg">
            Celebrating both couples together with the love and blessings of our family
          </p>
          <OrnamentalDivider width="md" className="mt-5" />
        </motion.div>

        {/* Side-by-side equal visual weight on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {COUPLES.map((couple, index) => (
            <CouplePortraitCard key={couple.id} couple={couple} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
