import { ArrowUpRight, Check } from 'lucide-react';
import { ALL_INDIA_BRANDING_URL, SERVICE_PILLARS } from '../data/taarruniData';
import { Link, useRouter } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

interface ServicesPageProps {
  pillarId?: string;
}

const QUOTE_SERVICE_MAP: Record<string, string> = {
  marketing: 'Digital Marketing & SEO / SEM',
  'it-solutions': 'Web Application & Application Development',
};

export default function ServicesPage({ pillarId }: ServicesPageProps) {
  const { location } = useRouter();
  const activeSubParam = location.search.get('sub') || '';

  const activePillar = pillarId
    ? SERVICE_PILLARS.find((p) => p.id === pillarId) ?? null
    : null;

  if (activePillar) {
    const quoteService = QUOTE_SERVICE_MAP[activePillar.id] ?? 'Website Designing';
    const accentHex = activePillar.id === 'marketing' ? '#2E6F56' : '#234E70';

    return (
      <div className="bg-white">
        <PageBanner
          eyebrow={`Service ${activePillar.index}`}
          title={activePillar.title}
          subtitle={activePillar.description}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Services', to: '/services' },
            { label: activePillar.title },
          ]}
          rightSlot={
            <Link
              to={`/contact?service=${encodeURIComponent(quoteService)}`}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors shadow-xs"
            >
              Request Quote for {activePillar.title}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Service Switcher Tabs */}
        <div className="bg-[#FAF9F6] border-b border-[#1F2421]/10">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px] py-4 flex flex-wrap items-center gap-2.5">
            <Link
              to="/services"
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white border border-[#1F2421]/12 text-[#5A605D] hover:text-[#1F2421] transition-colors"
            >
              All Pillars
            </Link>
            {SERVICE_PILLARS.map((pillar) => {
              const isCurrent = pillar.id === activePillar.id;
              return (
                <Link
                  key={pillar.id}
                  to={`/services/${pillar.id}`}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    isCurrent
                      ? 'bg-[#2E6F56] text-white border-[#2E6F56]'
                      : 'bg-white text-[#5A605D] border-[#1F2421]/12 hover:text-[#1F2421]'
                  }`}
                >
                  {pillar.index}. {pillar.title}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sub-service Breakdown Cards */}
        <section className="py-16 md:py-24">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
            <div className="flex flex-wrap gap-2 mb-10">
              {activePillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#FAF9F6] border border-[#1F2421]/12 text-[#1F2421]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {activePillar.subServices.map((sub, idx) => {
                const isHighlighted = activeSubParam === sub.title;
                return (
                  <RevealOnScroll key={sub.title} delay={idx * 0.08}>
                    <div
                      className={`h-full rounded-3xl p-8 md:p-10 border transition-all flex flex-col justify-between gap-6 ${
                        isHighlighted
                          ? 'bg-[#EBF3EF]/55 border-[#2E6F56] shadow-sm'
                          : 'bg-[#FAF9F6] border-[#1F2421]/10'
                      }`}
                    >
                      <div>
                        <span
                          className="inline-block font-mono text-xs font-bold tracking-widest uppercase mb-3"
                          style={{ color: accentHex }}
                        >
                          Capability 0{idx + 1}
                        </span>
                        <h2 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421] mb-3">
                          {sub.title}
                        </h2>
                        <p className="text-base text-[#5A605D] leading-relaxed mb-6">
                          {sub.summary}
                        </p>

                        <ul className="space-y-3 pt-5 border-t border-[#1F2421]/10">
                          {sub.details.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm md:text-base text-[#1F2421]/90"
                            >
                              <span className="w-5 h-5 rounded-full bg-white border border-[#2E6F56]/25 flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3.5 h-3.5 text-[#2E6F56]" aria-hidden="true" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/contact?service=${encodeURIComponent(quoteService)}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors"
                        >
                          Start This Service
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <Link
                          to="/portfolio"
                          className="text-sm font-medium text-[#1F2421] hover:text-[#2E6F56] transition-colors"
                        >
                          View Related Work →
                        </Link>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Overview (/services)
  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Our Services"
        title="Marketing Solutions &"
        accentWord="IT Solutions."
        subtitle="Explore our two focused service divisions—Marketing Solutions and IT Solutions—designed to help businesses start strong, grow reach, and scale to enterprise level."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        rightSlot={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors shadow-xs"
          >
            Request Custom Quote
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Interactive Abox-Style Sweep Rows */}
      <section className="py-12 md:py-16">
        <div className="border-b border-[#234E70]/35">
          {SERVICE_PILLARS.map((pillar) => {
            const isGreen = pillar.accent === 'green';
            const borderColor = isGreen ? 'border-t-[#2E6F56]/45' : 'border-t-[#234E70]/45';
            const bgSweepColor = isGreen ? 'bg-[#2E6F56]' : 'bg-[#234E70]';

            return (
              <div
                key={pillar.id}
                className={`abox-service-row group border-t ${borderColor} bg-white`}
              >
                <div className={`abox-service-bg ${bgSweepColor}`} aria-hidden="true" />

                <Link
                  to={`/services/${pillar.id}`}
                  className="relative z-10 w-full text-left max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px] py-10 md:py-14 flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-6 lg:gap-8"
                >
                  <div className="lg:col-span-7 flex items-baseline gap-4 md:gap-8 min-w-0">
                    <span className="abox-service-index font-mono tabular-nums text-sm md:text-base text-[#5A605D] shrink-0">
                      {pillar.index}
                    </span>
                    <h2
                      className="abox-service-title font-display font-medium text-[#1F2421] leading-[1.06] tracking-[-0.025em]"
                      style={{ fontSize: 'clamp(1.85rem, 3.6vw, 4.25rem)' }}
                    >
                      {pillar.title}
                    </h2>
                  </div>

                  <div className="abox-service-meta lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5">
                    <div className="flex flex-wrap lg:justify-end gap-2">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[#1F2421]/18 text-[#1F2421] group-hover:border-white/45 group-hover:text-white transition-colors whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm md:text-base text-[#5A605D] group-hover:text-white/95 lg:text-right max-w-md transition-colors">
                      {pillar.tagline} — Open Pillar
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete Pillar Cards Matrix */}
      <section className="bg-[#FAF9F6] py-20 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <RevealOnScroll key={pillar.id} delay={idx * 0.06}>
                <div className="h-full rounded-3xl bg-white border border-[#1F2421]/10 p-8 md:p-10 flex flex-col justify-between gap-6 shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-mono text-sm font-semibold text-[#2E6F56]">
                        {pillar.index}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-[#FAF9F6] text-[11px] font-medium text-[#5A605D]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#5A605D] leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-[#1F2421]/10">
                      {pillar.subServices.map((sub) => (
                        <Link
                          key={sub.title}
                          to={`/services/${pillar.id}?sub=${encodeURIComponent(sub.title)}`}
                          className="flex items-center justify-between gap-3 py-2 text-sm font-medium text-[#1F2421] hover:text-[#2E6F56] transition-colors"
                        >
                          <span>{sub.title}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1F2421]/10 flex items-center justify-between">
                    <Link
                      to={`/services/${pillar.id}`}
                      className="text-sm font-semibold text-[#2E6F56] hover:underline"
                    >
                      Explore Full Breakdown →
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(
                        QUOTE_SERVICE_MAP[pillar.id] ?? 'Website Designing'
                      )}`}
                      className="px-5 py-2.5 rounded-full bg-[#FAF9F6] hover:bg-[#2E6F56] hover:text-white text-xs font-semibold text-[#1F2421] transition-colors"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-white border border-[#1F2421]/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#5A605D]">
              Looking for pan-India signage, hoardings, or dedicated Branding Solutions?
            </p>
            <a
              href={ALL_INDIA_BRANDING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C84B3B] hover:underline whitespace-nowrap"
            >
              Visit All India Branding (allindiabranding.com)
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
