import { motion } from 'framer-motion';
import { ASSETS, WEDDING_META } from '@/src/data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

export type EnvelopePhase = 'closed' | 'opening' | 'unfolding';

interface EnvelopeAnimationProps {
  phase: EnvelopePhase;
  children: React.ReactNode;
}

/**
 * Interactive 3D perspective wedding envelope composition.
 * When `phase` shifts from `closed` -> `opening` -> `unfolding`:
 * 1) The antique-gold triangular top flap rotates open smoothly in 3D.
 * 2) The ivory wedding invitation card rises out from inside the pocket.
 * 3) The card unfolds and scales toward the viewer for a cinematic reveal.
 */
export function EnvelopeAnimation({ phase, children }: EnvelopeAnimationProps) {
  const isOpening = phase === 'opening' || phase === 'unfolding';
  const isUnfolding = phase === 'unfolding';

  return (
    <div className="perspective-1400 relative mx-auto w-full max-w-[420px] sm:max-w-[460px]">
      <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
        {/* Back interior of the envelope */}
        <div
          className="absolute inset-0 rounded-[4px] border border-[#C5A46D]/60 bg-gradient-to-b from-[#EDE3D5] via-[#F7F1E7] to-[#E9D9D0] shadow-[0_28px_70px_-24px_rgba(112,45,64,0.28)]"
          aria-hidden="true"
        >
          {/* Inner floral watermark wash inside envelope flap */}
          <div className="absolute inset-3 border border-[#C5A46D]/30" />
        </div>

        {/* Invitation Card rising out & unfolding (z-30 during closed so scratch foil is fully unobstructed) */}
        <motion.div
          className={`absolute inset-x-3 bottom-3 top-4 origin-center rounded-[2px] border border-[#C5A46D]/70 bg-[#FFFDF7] shadow-[0_14px_40px_-16px_rgba(62,39,43,0.28)] sm:inset-x-4 sm:top-5 ${
            isOpening ? 'z-20' : 'z-30'
          }`}
          animate={
            isUnfolding
              ? { y: '-18%', scale: 1.07, opacity: 1 }
              : isOpening
                ? { y: '-14%', scale: 1.01, opacity: 1 }
                : { y: '0%', scale: 1, opacity: 1 }
          }
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}

          {/* Subtle golden unfold shimmer veil when revealing */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#FFFDF7]/45 to-[#C5A46D]/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: isUnfolding ? [0, 0.85, 0] : 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Bottom envelope front pocket framing the lower edges */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[4px]"
          animate={
            isUnfolding
              ? { opacity: 0, y: 34 }
              : isOpening
                ? { opacity: 0.65, y: 12 }
                : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 480"
            preserveAspectRatio="none"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5ECE2" />
                <stop offset="100%" stopColor="#E6D5C7" />
              </linearGradient>
              <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3E9DE" />
                <stop offset="100%" stopColor="#E3CFC2" />
              </linearGradient>
              <linearGradient id="envBottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E8D8C8" />
                <stop offset="100%" stopColor="#FBF6EE" />
              </linearGradient>
            </defs>
            {/* Left envelope fold */}
            <polygon points="0,330 200,480 0,480" fill="url(#envLeft)" stroke="#C5A46D" strokeWidth="0.8" strokeOpacity="0.45" />
            {/* Right envelope fold */}
            <polygon points="400,330 200,480 400,480" fill="url(#envRight)" stroke="#C5A46D" strokeWidth="0.8" strokeOpacity="0.45" />
            {/* Subtle bottom collar flap */}
            <polygon points="0,480 200,408 400,480" fill="url(#envBottom)" stroke="#C5A46D" strokeWidth="1" strokeOpacity="0.55" />
          </svg>
        </motion.div>

        {/* Top 3D Envelope Flap — lifts open dramatically once scratch threshold is reached */}
        <motion.div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-10 origin-top"
          style={{ height: '38%' }}
          animate={
            isOpening
              ? { rotateX: -172, opacity: isUnfolding ? 0 : 0.96 }
              : { rotateX: -24, opacity: 0.92 }
          }
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
        >
          {/* Front face of top flap */}
          <div className="backface-hidden absolute inset-0">
            <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_6px_12px_rgba(112,45,64,0.12)]">
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5ECE1" />
                  <stop offset="100%" stopColor="#EBD8D4" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L400,0 L400,40 L200,174 L0,40 Z"
                fill="url(#flapGrad)"
                stroke="#C5A46D"
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
            </svg>
          </div>
          {/* Inside face of top flap when opened */}
          <div
            className="backface-hidden absolute inset-0"
            style={{ transform: 'rotateX(180deg)' }}
          >
            <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0,0 L400,0 L400,40 L200,174 L0,40 Z"
                fill="#EFE5D8"
                stroke="#C5A46D"
                strokeWidth="1"
                strokeOpacity="0.6"
              />
            </svg>
          </div>
        </motion.div>

        {/* Wax seal crown resting cleanly at the top center rim of the card */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 z-40 -translate-x-1/2 -translate-y-1/2 sm:top-3"
          animate={
            isOpening
              ? { scale: 0.72, opacity: 0, y: -28 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A46D]/90 bg-[#702D40] shadow-[0_6px_16px_rgba(112,45,64,0.34)]">
            <img
              src={ASSETS.ganeshMotif}
              alt=""
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded-full bg-[#FFFDF7]/95 object-contain p-0.5"
            />
          </div>
        </motion.div>

        {/* Subtle label tucked at bottom of envelope before opening */}
        {!isUnfolding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-x-0 -bottom-9 text-center"
          >
            <OrnamentalDivider width="sm" className="mb-1.5" />
            <p className="font-[var(--font-cormorant)] text-xs tracking-[0.22em] text-[#6B5357] uppercase">
              {WEDDING_META.dateEnglish}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
