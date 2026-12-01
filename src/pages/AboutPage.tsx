import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Globe2, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { assetPath, OFFICES, TAARRUNI_ABOUT } from '../data/taarruniData';
import { Link } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

const ADVANTAGE_CARDS = [
  {
    icon: Sparkles,
    title: 'Bespoke Craftsmanship',
    description:
      'Run-of-the-mill templates have no place in our work. Every web platform, brochure, signage system, or campus interior is tailored to your brand.',
  },
  {
    icon: ShieldCheck,
    title: 'Cost-Effective Precision',
    description:
      'By keeping overheads low and margins disciplined, our rates remain highly competitive without compromising international quality benchmarks.',
  },
  {
    icon: Globe2,
    title: 'Pan-India & Global Reach',
    description:
      'Executing seamlessly across Bangalore, Kolkata, pan-India regional partner networks, and clients in USA, UAE, Muscat, Russia & UK.',
  },
];

export default function AboutPage() {
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="About Taarruni"
        title="Two decades of trust,"
        accentWord="built since 2005."
        subtitle={TAARRUNI_ABOUT.lead}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        rightSlot={
          <div className="bg-white rounded-2xl border border-[#1F2421]/10 px-7 py-5 shadow-xs">
            <p className="text-xs uppercase tracking-widest text-[#5A605D] mb-1">
              Incorporated in Bangalore
            </p>
            <p className="font-display text-4xl font-semibold text-[#2E6F56] tabular-nums">
              20+ Years
            </p>
          </div>
        }
      />

      {/* Core Narrative + Accordions */}
      <section className="py-20 md:py-28">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <RevealOnScroll>
                <div className="bg-[#FAF9F6] p-3 rounded-3xl border border-[#1F2421]/10 shadow-xs">
                  <div className="overflow-hidden rounded-2xl aspect-[4/3]">
                    <img
                      src={assetPath('images/taarruni_studio_showcase_1796106280748.jpg')}
                      alt="Taarruni Design Solutions Bangalore team and studio"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {TAARRUNI_ABOUT.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#FAF9F6] border border-[#1F2421]/10 p-5"
                    >
                      <p className="font-display text-2xl md:text-3xl font-semibold text-[#1F2421] tabular-nums mb-1">
                        {item.value}
                      </p>
                      <p className="text-xs sm:text-sm text-[#5A605D]">{item.label}</p>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <RevealOnScroll delay={0.08}>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1F2421] leading-tight">
                  360° IT, Digital Marketing, All India Branding & Turnkey Architectural Partner
                </h2>

                <div className="space-y-4 text-base md:text-lg text-[#5A605D] leading-[1.7] mt-5">
                  {TAARRUNI_ABOUT.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#1F2421]/10 bg-[#FAF9F6] px-6 divide-y divide-[#1F2421]/10">
                  {TAARRUNI_ABOUT.accordions.map((item, idx) => {
                    const isOpen = openAccordion === idx;
                    return (
                      <div key={item.title} className="py-3.5">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-4 py-1.5 text-left font-display text-lg font-medium text-[#1F2421] hover:text-[#2E6F56] transition-colors cursor-pointer"
                        >
                          <span>{item.title}</span>
                          <ChevronDown
                            className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#2E6F56]' : 'text-[#5A605D]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <p className="pt-2 pb-3 text-sm md:text-base text-[#5A605D] leading-relaxed">
                                {item.body}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Why TDS Pillars */}
      <section className="bg-[#F5F2EC] py-20 md:py-24 border-y border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
              <div className="lg:col-span-8">
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.05] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(2rem, 4.2vw, 4.25rem)' }}
                >
                  One Vendor. Uniform Execution. Pan-India & Global.
                </h2>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#1F2421]/15 text-sm font-medium text-[#1F2421] hover:bg-[#2E6F56] hover:border-[#2E6F56] hover:text-white transition-colors"
                >
                  See Our 5-Step Process
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADVANTAGE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <RevealOnScroll key={card.title} delay={idx * 0.08}>
                  <div className="h-full bg-white rounded-2xl border border-[#1F2421]/10 p-8 shadow-2xs">
                    <div className="w-11 h-11 rounded-full bg-[#EBF3EF] text-[#2E6F56] flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1F2421] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#5A605D] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Offices Band */}
      <section className="bg-white py-20 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#2E6F56] mb-2">
                  Our Presence
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1F2421]">
                  Bangalore, Kolkata & California
                </h2>
              </div>
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C84B3B] hover:underline"
              >
                Explore Career Openings
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICES.map((office) => (
              <div
                key={office.label}
                className="rounded-2xl bg-[#FAF9F6] border border-[#1F2421]/10 p-7 space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2E6F56]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{office.label}</span>
                </div>
                <p className="text-sm text-[#1F2421]/85 leading-relaxed">{office.address}</p>
                <div className="pt-2 flex flex-wrap gap-3 text-sm text-[#5A605D]">
                  {office.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-[#2E6F56]">
                      {p}
                    </a>
                  ))}
                  <a href={`mailto:${office.email}`} className="text-[#2E6F56] hover:underline">
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
