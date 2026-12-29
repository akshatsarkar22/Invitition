import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { VENUE_INFO } from '@/src/data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

export function VenueSection() {
  const encodedQuery = encodeURIComponent(VENUE_INFO.mapQuery);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FFFDF7] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Attached Green Sage Background Image */}
      <img
        src="/assets/aistudio/Green_sage_background__23688222.jpeg"
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.32)_0%,rgba(255,253,247,0.12)_70%,rgba(255,253,247,0)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mx-auto mb-5 max-w-2xl text-center"
        >
          <p className="font-[var(--font-cormorant)] text-xs tracking-[0.24em] text-[#9A7B47] uppercase">
            {VENUE_INFO.headingEnglish}
          </p>
          <OrnamentalDivider width="md" className="mt-3" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-xl"
        >
          {/* Venue Details */}
          <div className="relative flex flex-col items-center justify-center px-4 py-2 text-center sm:px-6 sm:py-3">
            {/* Decorative royal pavilion & location emblem */}
            <svg
              width="68"
              height="68"
              viewBox="0 0 68 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mb-4 text-[#C5A46D]"
            >
              <circle cx="34" cy="34" r="30" fill="#F9EFEA" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
              <path
                d="M34 14C34 18 23 23 20 30H48C45 23 34 18 34 14Z"
                fill="#EBC9CE"
                fillOpacity="0.55"
                stroke="#702D40"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path d="M23 30V48M45 30V48M29 30V48M39 30V48" stroke="#9A7B47" strokeWidth="1.1" />
              <path d="M18 48H50" stroke="#702D40" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="34" cy="11.5" r="1.8" fill="#C5A46D" />
            </svg>

            <h3 className="font-[var(--font-hindi-display)] text-2xl font-normal text-[#702D40] sm:text-[1.7rem]">
              {VENUE_INFO.nameHindi}
            </h3>
            <p className="mt-1 font-[var(--font-cormorant)] text-base italic text-[#6B5357]">
              {VENUE_INFO.nameEnglish}
            </p>

            <OrnamentalDivider width="sm" className="my-5" />

            <div className="space-y-3 text-sm text-[#3E272B]">
              <div className="flex items-start justify-center gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B47]" strokeWidth={1.6} />
                <div className="text-left sm:text-center">
                  <p className="font-[var(--font-hindi-body)] leading-relaxed">
                    {VENUE_INFO.addressLineHindi}
                  </p>
                  <p className="text-xs text-[#6B5357]">{VENUE_INFO.addressLineEnglish}</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-[#9A7B47]" strokeWidth={1.6} />
                <span className="font-[var(--font-hindi-body)]">{VENUE_INFO.dateHindi}</span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#9A7B47]" strokeWidth={1.6} />
                <span className="font-[var(--font-hindi-body)]">{VENUE_INFO.timeHindi}</span>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap bg-[#702D40] px-7 py-3 text-xs font-medium tracking-[0.1em] text-[#FFFDF7] uppercase transition-colors duration-200 hover:bg-[#5B2232] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
            </a>

            <p className="mt-3 text-[11px] text-[#6B5357]">
              Opens location search in Google Maps
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
