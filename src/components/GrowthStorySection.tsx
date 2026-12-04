import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { GROWTH_STORY_STAGES } from '../data/taarruniData';
import RevealOnScroll from './RevealOnScroll';

interface GrowthStorySectionProps {
  className?: string;
}

function StageBotanicalIcon({ step }: { step: string }) {
  if (step === '01') {
    // Stage 01: Seed & initial sprout
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
        <ellipse cx="40" cy="64" rx="26" ry="5" fill="#2E6F56" fillOpacity="0.12" />
        <path d="M18 62 Q40 55 62 62" fill="none" stroke="#6E5D4B" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="40" cy="57" rx="8" ry="5.5" fill="#8C6D46" />
        <path
          d="M40 53 C40 44, 42 36, 40 29"
          fill="none"
          stroke="#2E6F56"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M40 36 C33 30, 26 32, 24 37 C29 41, 36 40, 40 36 Z"
          fill="#5FB187"
        />
        <path
          d="M40 32 C47 26, 54 28, 56 33 C51 37, 44 36, 40 32 Z"
          fill="#2E6F56"
        />
      </svg>
    );
  }

  if (step === '02') {
    // Stage 02: Healthy growing plant
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
        <ellipse cx="40" cy="66" rx="26" ry="5" fill="#234E70" fillOpacity="0.1" />
        <path d="M18 64 Q40 58 62 64" fill="none" stroke="#6E5D4B" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M40 62 C39 48, 41 36, 40 22"
          fill="none"
          stroke="#2E6F56"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M40 50 Q31 44 25 39" fill="none" stroke="#2E6F56" strokeWidth="2" strokeLinecap="round" />
        <path d="M40 45 Q49 39 55 34" fill="none" stroke="#2E6F56" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 39 C18 35, 14 40, 17 45 C22 47, 25 43, 26 39 Z" fill="#438E6D" />
        <path d="M54 34 C62 30, 66 35, 63 40 C58 42, 55 38, 54 34 Z" fill="#5FB187" />
        <path d="M40 26 C32 18, 34 10, 40 8 C46 10, 48 18, 40 26 Z" fill="#2E6F56" />
      </svg>
    );
  }

  // Stage 03: Mature enterprise tree
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      <ellipse cx="40" cy="68" rx="28" ry="5" fill="#2E6F56" fillOpacity="0.14" />
      <path d="M16 66 Q40 60 64 66" fill="none" stroke="#6E5D4B" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 64 L40 36" fill="none" stroke="#5B493A" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M40 46 L29 37 M40 43 L51 35" fill="none" stroke="#5B493A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="27" cy="34" r="12" fill="#1E523F" />
      <circle cx="53" cy="34" r="12" fill="#1E523F" />
      <circle cx="40" cy="22" r="15" fill="#2E6F56" />
      <circle cx="33" cy="29" r="11" fill="#438E6D" />
      <circle cx="47" cy="29" r="11" fill="#5FB187" />
      <circle cx="36" cy="20" r="2" fill="#C84B3B" />
      <circle cx="49" cy="30" r="1.8" fill="#C84B3B" />
    </svg>
  );
}

/**
 * Dedicated transparent-background Business Growth Story section illustrating
 * the seed-to-tree progression across Start, Grow, and Enterprise stages.
 */
export default function GrowthStorySection({ className = '' }: GrowthStorySectionProps) {
  return (
    <section
      aria-label="Business Growth Journey"
      className={`bg-transparent py-16 md:py-24 ${className}`}
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
        <RevealOnScroll>
          <div className="max-w-3xl mb-12 md:mb-16">
            <p className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#2E6F56] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C84B3B]" aria-hidden="true" />
              Growth Journey
            </p>
            <h2
              className="font-display font-medium text-[#1F2421] leading-[1.1] tracking-[-0.025em] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.75rem)' }}
            >
              We help businesses grow from the starting stage to enterprise level.
            </h2>
          </div>
        </RevealOnScroll>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Subtle horizontal journey connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-14 left-12 right-12 h-px bg-gradient-to-r from-[#2E6F56]/25 via-[#234E70]/25 to-[#C84B3B]/30 z-0"
          />

          {GROWTH_STORY_STAGES.map((stage, idx) => {
            const accentHex =
              idx === 0 ? '#2E6F56' : idx === 1 ? '#234E70' : '#C84B3B';

            return (
              <RevealOnScroll key={stage.step} delay={idx * 0.08}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 h-full rounded-3xl bg-white/85 backdrop-blur-sm border border-[#1F2421]/12 hover:border-[#2E6F56]/35 p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-2xs hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border bg-white"
                        style={{ color: accentHex, borderColor: `${accentHex}33` }}
                      >
                        Stage {stage.step}
                      </span>

                      <div className="w-16 h-16 rounded-2xl bg-[#FAF9F6] border border-[#1F2421]/8 flex items-center justify-center">
                        <StageBotanicalIcon step={stage.step} />
                      </div>
                    </div>

                    <h3 className="font-display text-2xl md:text-[26px] font-medium text-[#1F2421] leading-snug mb-3">
                      {stage.step} – {stage.stageTitle}
                    </h3>

                    <p className="text-base text-[#5A605D] leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#1F2421]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {stage.focusAreas.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#1F2421]/10 text-xs font-medium text-[#1F2421]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {idx < GROWTH_STORY_STAGES.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block w-4 h-4 shrink-0"
                        style={{ color: accentHex }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </motion.article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
