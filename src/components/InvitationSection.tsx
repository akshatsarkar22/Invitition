import { motion } from 'framer-motion';
import { ASSETS, COUPLES, INVITATION_COPY, WEDDING_META } from '@/src/data/weddingData';
import { CornerOrnament, OrnamentalDivider } from './OrnamentalDivider';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function FamilyEntry({
  honorific,
  name,
  grandparentLabel,
  grandparentName,
  parentLabel,
  parentName,
  locality,
}: {
  honorific: string;
  name: string;
  grandparentLabel?: string;
  grandparentName?: string;
  parentLabel: string;
  parentName: string;
  locality?: string;
}) {
  return (
    <div className="space-y-1.5 text-center">
      <p className="font-[var(--font-hindi-display)] text-lg text-[#702D40] sm:text-xl">
        <span className="text-sm font-normal text-[#6B5357] sm:text-base">{honorific} </span>
        <span className="text-[1.6rem] font-normal sm:text-[1.85rem]">{name}</span>
      </p>
      {grandparentName && (
        <p className="font-[var(--font-hindi-body)] text-[15px] leading-relaxed text-[#3E272B] sm:text-base">
          {grandparentLabel} — {grandparentName}
        </p>
      )}
      <p className="font-[var(--font-hindi-body)] text-[15px] leading-relaxed text-[#3E272B] sm:text-base">
        {parentLabel} — {parentName}
        {locality ? `, ${locality}` : ''}
      </p>
    </div>
  );
}

export function InvitationSection() {
  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#FFFDF7] px-4 pb-20 pt-0 sm:px-6 sm:pb-28 sm:pt-0"
    >
      {/* Full-width Sage Green & Gold Watercolor Arch Background */}
      <img
        src="/assets/aistudio/Sage_green_and_Gold__5a668e11.jpeg"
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

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          variants={fadeUp}
          className="royal-border relative overflow-hidden px-6 py-12 text-center shadow-[0_24px_60px_-28px_rgba(108,120,94,0.28),0_4px_16px_-6px_rgba(197,164,109,0.2)] sm:px-12 sm:py-16 md:px-16"
        >

          <CornerOrnament position="top-left" />
          <CornerOrnament position="top-right" />
          <CornerOrnament position="bottom-left" />
          <CornerOrnament position="bottom-right" />

          <div className="relative z-10">

          {/* Header Invocation */}
          <img
            src={ASSETS.ganeshMotif}
            alt="Lord Ganesha motif"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="illustration-blend mx-auto mb-3 h-16 w-16 object-contain sm:h-20 sm:w-20"
          />

          <p className="font-[var(--font-hindi-display)] text-lg text-[#702D40] sm:text-xl">
            {WEDDING_META.invocationHindi}
          </p>

          <div className="mt-3 space-y-1 font-[var(--font-hindi-body)] text-sm leading-relaxed text-[#6B5357] sm:text-[15px]">
            {WEDDING_META.shlokaLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <OrnamentalDivider width="md" className="my-8" />

          {/* Traditional Salutation */}
          <div className="mx-auto max-w-xl space-y-3 text-center">
            <p className="font-[var(--font-hindi-display)] text-xl text-[#702D40] sm:text-2xl">
              {INVITATION_COPY.salutation}
            </p>
            <p className="font-[var(--font-hindi-body)] text-base leading-[1.9] text-[#3E272B] sm:text-[17px]">
              {INVITATION_COPY.openingLine}
            </p>
          </div>

          {/* Couple 1 Family Details */}
          <div className="mt-10 space-y-5">
            <FamilyEntry
              honorific={COUPLES[0].groom.hindiHonorific}
              name={COUPLES[0].groom.hindiName}
              grandparentLabel={COUPLES[0].groom.grandparentLabel}
              grandparentName={COUPLES[0].groom.grandparentName}
              parentLabel={COUPLES[0].groom.parentLabel}
              parentName={COUPLES[0].groom.parentName}
              locality={COUPLES[0].groom.locality}
            />

            <div className="flex items-center justify-center gap-3 text-[#B77B85]" aria-hidden="true">
              <span className="h-px w-10 bg-[#C5A46D]/60" />
              <span className="font-[var(--font-hindi-display)] text-base text-[#702D40]">संग</span>
              <span className="h-px w-10 bg-[#C5A46D]/60" />
            </div>

            <FamilyEntry
              honorific={COUPLES[0].bride.hindiHonorific}
              name={COUPLES[0].bride.hindiName}
              grandparentLabel={COUPLES[0].bride.grandparentLabel}
              grandparentName={COUPLES[0].bride.grandparentName}
              parentLabel={COUPLES[0].bride.parentLabel}
              parentName={COUPLES[0].bride.parentName}
              locality={COUPLES[0].bride.locality}
            />
          </div>

          <div className="my-9 flex items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#C5A46D]/70" />
            <span className="font-[var(--font-cormorant)] text-base italic tracking-[0.18em] text-[#9A7B47]">
              And
            </span>
            <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#C5A46D]/70" />
          </div>

          {/* Couple 2 Family Details */}
          <div className="space-y-5">
            <FamilyEntry
              honorific={COUPLES[1].groom.hindiHonorific}
              name={COUPLES[1].groom.hindiName}
              grandparentLabel={COUPLES[1].groom.grandparentLabel}
              grandparentName={COUPLES[1].groom.grandparentName}
              parentLabel={COUPLES[1].groom.parentLabel}
              parentName={COUPLES[1].groom.parentName}
              locality={COUPLES[1].groom.locality}
            />

            <div className="flex items-center justify-center gap-3 text-[#B77B85]" aria-hidden="true">
              <span className="h-px w-10 bg-[#C5A46D]/60" />
              <span className="font-[var(--font-hindi-display)] text-base text-[#702D40]">संग</span>
              <span className="h-px w-10 bg-[#C5A46D]/60" />
            </div>

            <FamilyEntry
              honorific={COUPLES[1].bride.hindiHonorific}
              name={COUPLES[1].bride.hindiName}
              grandparentLabel={COUPLES[1].bride.grandparentLabel}
              grandparentName={COUPLES[1].bride.grandparentName}
              parentLabel={COUPLES[1].bride.parentLabel}
              parentName={COUPLES[1].bride.parentName}
              locality={COUPLES[1].bride.locality}
            />
          </div>

          <p className="mx-auto mt-10 max-w-xl font-[var(--font-hindi-body)] text-base leading-[1.9] text-[#3E272B] sm:text-[17px]">
            {INVITATION_COPY.closingRequest}
          </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
