import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownTimerProps {
  targetISO: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeTimeRemaining(targetMs: number): TimeRemaining {
  const now = Date.now();
  const diff = targetMs - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isComplete: false };
}

function CountdownUnit({ value, labelHindi, labelEnglish }: { value: number; labelHindi: string; labelEnglish: string }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex min-w-[68px] flex-col items-center sm:min-w-[88px]">
      <div className="relative flex h-12 w-full items-center justify-center overflow-hidden border-b border-[#C5A46D]/60 sm:h-14">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-[var(--font-cormorant)] text-[2rem] font-semibold leading-none tracking-tight text-[#702D40] tabular-nums sm:text-[2.6rem]"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-[var(--font-hindi-body)] text-xs text-[#3E272B] sm:text-[13px]">
        {labelHindi}
      </span>
      <span className="font-[var(--font-sans)] text-[10px] tracking-[0.14em] text-[#6B5357] uppercase">
        {labelEnglish}
      </span>
    </div>
  );
}

export function CountdownTimer({ targetISO }: CountdownTimerProps) {
  const targetMs = new Date(targetISO).getTime();
  const [remaining, setRemaining] = useState<TimeRemaining>(() => computeTimeRemaining(targetMs));

  useEffect(() => {
    setRemaining(computeTimeRemaining(targetMs));
    const intervalId = window.setInterval(() => {
      setRemaining(computeTimeRemaining(targetMs));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  if (remaining.isComplete) {
    return (
      <div className="mx-auto max-w-md py-3 text-center">
        <p className="font-[var(--font-hindi-display)] text-lg text-[#702D40] sm:text-xl">
          शुभ विवाह उत्सव प्रारंभ हो चुका है
        </p>
        <p className="mt-1 font-[var(--font-cormorant)] text-sm italic text-[#6B5357]">
          The auspicious wedding celebration has begun
        </p>
      </div>
    );
  }

  return (
    <div
      className="mx-auto flex w-full max-w-[420px] items-center justify-center gap-3 sm:max-w-[500px] sm:gap-5"
      aria-label={`Countdown: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`}
    >
      <CountdownUnit value={remaining.days} labelHindi="दिन" labelEnglish="Days" />
      <span className="mb-7 font-[var(--font-cormorant)] text-xl text-[#C5A46D]" aria-hidden="true">
        ·
      </span>
      <CountdownUnit value={remaining.hours} labelHindi="घंटे" labelEnglish="Hours" />
      <span className="mb-7 font-[var(--font-cormorant)] text-xl text-[#C5A46D]" aria-hidden="true">
        ·
      </span>
      <CountdownUnit value={remaining.minutes} labelHindi="मिनट" labelEnglish="Minutes" />
      <span className="mb-7 font-[var(--font-cormorant)] text-xl text-[#C5A46D]" aria-hidden="true">
        ·
      </span>
      <CountdownUnit value={remaining.seconds} labelHindi="सेकंड" labelEnglish="Seconds" />
    </div>
  );
}
