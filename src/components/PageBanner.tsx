import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  rightSlot?: ReactNode;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

/**
 * Luminous light-minimalist editorial page header used across inner pages.
 */
export default function PageBanner({
  eyebrow,
  title,
  accentWord,
  subtitle,
  breadcrumbs,
  rightSlot,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6] to-white border-b border-[#1F2421]/10 pt-10 pb-14 md:pt-16 md:pb-20">
      {/* Subtle luminous pastel radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#EBF3EF]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-[340px] h-[340px] rounded-full bg-[#FBEEEC]/70 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
        {/* Breadcrumb trail */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5A605D] mb-8">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 && <ArrowRight className="w-3 h-3 opacity-50" aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#2E6F56] transition-colors font-medium">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#1F2421] font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[#2E6F56]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#2E6F56]">
                {eyebrow}
              </span>
            </motion.div>

            <h1
              className="font-display font-medium text-[#1F2421] leading-[1.06] tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 5.25rem)' }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL, delay: 0.05 }}
                  className="block"
                >
                  {title}{' '}
                  {accentWord && <span className="text-[#2E6F56]">{accentWord}</span>}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL, delay: 0.16 }}
              className="mt-5 text-base sm:text-lg md:text-xl text-[#5A605D] leading-[1.6] max-w-3xl text-balance"
            >
              {subtitle}
            </motion.p>
          </div>

          {rightSlot && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL, delay: 0.22 }}
              className="lg:col-span-4 flex lg:justify-end"
            >
              {rightSlot}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
