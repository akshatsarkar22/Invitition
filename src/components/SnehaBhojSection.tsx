import { motion } from 'framer-motion';
import { INVITATION_COPY } from '@/src/data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';
import { FloatingPetals } from './FloatingPetals';

const SNEHA_BHOJ_BACKGROUND = '/assets/aistudio/Sage_green_and_Gold__5a668e11.jpeg';

export function SnehaBhojSection() {
  return (
    <section
      id="sneha-bhoj"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#FBFBF5] px-6 py-24 text-center sm:px-10 sm:py-28"
    >
      {/* Full-bleed Sage green and gold floral arch background covering complete section */}
      <img
        src={SNEHA_BHOJ_BACKGROUND}
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.42)_0%,rgba(255,253,247,0.16)_65%,rgba(255,253,247,0)_100%)]"
      />

      <FloatingPetals petalCount={8} goldCount={10} />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center text-center"
      >
        <div className="space-y-2.5 sm:space-y-3.5">
          <h2 className="font-[var(--font-hindi-display)] text-[clamp(1.65rem,6vw,2.4rem)] font-normal leading-tight text-[#702D40]">
            ❖ {INVITATION_COPY.snehaBhojTitle} ❖
          </h2>

          <p className="font-[var(--font-hindi-body)] text-[clamp(1rem,3.6vw,1.3rem)] font-semibold text-[#3E272B]">
            {INVITATION_COPY.snehaBhojDate}
          </p>

          <p className="font-[var(--font-hindi-body)] text-[clamp(0.9rem,3.1vw,1.08rem)] text-[#6B5357]">
            {INVITATION_COPY.snehaBhojTime}
          </p>

          <p className="pt-1 font-[var(--font-hindi-body)] text-[clamp(0.92rem,3.2vw,1.1rem)] font-semibold leading-relaxed text-[#702D40]">
            स्थान — {INVITATION_COPY.snehaBhojVenue}
          </p>
        </div>

        <OrnamentalDivider width="sm" className="my-6 w-full max-w-[180px] sm:my-8" />

        <div className="space-y-2 sm:space-y-2.5">
          <p className="font-[var(--font-hindi-display)] text-[clamp(1.05rem,3.5vw,1.25rem)] tracking-wide text-[#702D40]">
            {INVITATION_COPY.sendersTitle} :
          </p>
          <div className="space-y-1 font-[var(--font-hindi-body)] text-[clamp(0.88rem,3vw,1.02rem)] leading-relaxed text-[#3E272B]">
            {INVITATION_COPY.senders.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-0.5 text-[#6B5357]">{INVITATION_COPY.sendersAddress}</p>
            <p className="font-[var(--font-sans)] text-[clamp(0.76rem,2.6vw,0.88rem)] text-[#6B5357] tabular-nums">
              मो. {INVITATION_COPY.sendersPhone}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
