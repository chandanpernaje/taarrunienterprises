import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, Building2, Layers, MapPin } from 'lucide-react';
import { TAARRUNI_ABOUT } from '../data/taarruniData';

interface HighlightsShowcaseProps {
  variant?: 'wide' | 'compact';
}

interface HighlightVisualMeta {
  index: string;
  target: number;
  startFrom?: number;
  suffix: string;
  formatComma?: boolean;
  accentHex: string;
  softBg: string;
  borderTint: string;
  icon: typeof Building2;
}

const HIGHLIGHT_VISUALS: readonly HighlightVisualMeta[] = [
  {
    index: '01',
    target: 2005,
    startFrom: 1980,
    suffix: '',
    accentHex: '#2E6F56',
    softBg: '#EDF6F1',
    borderTint: 'rgba(46, 111, 86, 0.24)',
    icon: Building2,
  },
  {
    index: '02',
    target: 50,
    suffix: '+',
    accentHex: '#C84B3B',
    softBg: '#FDF1EE',
    borderTint: 'rgba(200, 75, 59, 0.24)',
    icon: Award,
  },
  {
    index: '03',
    target: 100,
    suffix: '+',
    accentHex: '#234E70',
    softBg: '#EEF4FA',
    borderTint: 'rgba(35, 78, 112, 0.24)',
    icon: MapPin,
  },
  {
    index: '04',
    target: 20000,
    suffix: ' sq ft',
    formatComma: true,
    accentHex: '#2E6F56',
    softBg: '#F4F1EA',
    borderTint: 'rgba(46, 111, 86, 0.24)',
    icon: Layers,
  },
];

const EASE_CARD = [0.16, 1, 0.3, 1] as const;

function AnimatedStatValue({
  meta,
  fallbackText,
  active,
}: {
  meta: HighlightVisualMeta;
  fallbackText: string;
  active: boolean;
}) {
  const start = meta.startFrom ?? 0;
  const [displayNum, setDisplayNum] = useState<number>(start);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!active || hasAnimated) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayNum(meta.target);
      setHasAnimated(true);
      return;
    }

    setHasAnimated(true);
    let rafId = 0;
    const duration = 1150;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quartic for brisk start and gentle landing
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(start + (meta.target - start) * eased);
      setDisplayNum(current);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, hasAnimated, meta.target, start]);

  if (!hasAnimated && !active) {
    return <span>{fallbackText}</span>;
  }

  const formatted = meta.formatComma ? displayNum.toLocaleString('en-US') : String(displayNum);
  return (
    <span>
      {formatted}
      {meta.suffix}
    </span>
  );
}

/**
 * Interactive animated milestone highlight cards used on Home and About pages.
 */
export default function HighlightsShowcase({ variant = 'wide' }: HighlightsShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const gridClass =
    variant === 'compact'
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5';

  return (
    <div ref={containerRef} className={gridClass}>
      {TAARRUNI_ABOUT.highlights.map((item, idx) => {
        const meta = HIGHLIGHT_VISUALS[idx] ?? HIGHLIGHT_VISUALS[0];
        const Icon = meta.icon;
        const isCompact = variant === 'compact';

        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55, ease: EASE_CARD, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            style={{ borderColor: meta.borderTint }}
            className={`group relative overflow-hidden rounded-2xl bg-white border shadow-2xs hover:shadow-lg transition-shadow duration-300 ${
              isCompact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
            }`}
          >
            {/* Subtle tinted gradient wash revealed on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-55 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `linear-gradient(145deg, ${meta.softBg} 0%, rgba(255,255,255,0.94) 68%)`,
              }}
            />

            {/* Soft corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-30 group-hover:opacity-65 transition-opacity duration-500"
              style={{ backgroundColor: meta.accentHex }}
            />

            {/* Top corporate accent progress line */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-[0.28] group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ backgroundColor: meta.accentHex }}
            />

            <div className="relative z-10 flex flex-col justify-between h-full gap-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono text-xs font-bold tracking-widest"
                  style={{ color: meta.accentHex }}
                >
                  {meta.index}
                </span>

                <span
                  className="w-10 h-10 rounded-xl bg-white/90 border border-[#1F2421]/10 flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ color: meta.accentHex }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div>
                <p
                  className={`font-display font-semibold tabular-nums tracking-tight leading-none mb-2.5 transition-transform duration-300 group-hover:translate-x-0.5 ${
                    isCompact ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'
                  }`}
                  style={{ color: meta.accentHex }}
                >
                  <AnimatedStatValue
                    meta={meta}
                    fallbackText={item.value}
                    active={isInView}
                  />
                </p>

                <p className="text-sm font-medium text-[#3F4642] leading-snug">
                  {item.label}
                </p>
              </div>

              {/* Subtle bottom indicator */}
              <div className="h-[2px] w-full bg-[#1F2421]/8 rounded-full overflow-hidden">
                <div
                  className="h-full w-8 group-hover:w-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ backgroundColor: meta.accentHex }}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
