import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CLIENT_ROSTER, TESTIMONIALS } from '../data/taarruniData';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

export default function ClientsPage() {
  const [clientQuery, setClientQuery] = useState('');
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [expandedQuotes, setExpandedQuotes] = useState<Record<string, boolean>>({});

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    if (!q) return CLIENT_ROSTER;
    return CLIENT_ROSTER.filter((c) => c.name.toLowerCase().includes(q));
  }, [clientQuery]);

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Our Clients"
        title="77+ enterprises &"
        accentWord="global brands."
        subtitle="A journey started over two decades ago with a mountain load of trust acquired across IT, industrial manufacturing, banking, retail, healthcare, and education."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Clients' }]}
        rightSlot={
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#5A605D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={clientQuery}
              onChange={(e) => setClientQuery(e.target.value)}
              placeholder={`Search all ${CLIENT_ROSTER.length} clients...`}
              aria-label="Filter client logos"
              className="h-12 pl-11 pr-9 rounded-full border border-[#1F2421]/18 bg-white text-sm text-[#1F2421] placeholder:text-[#5A605D] focus:outline-none focus:border-[#2E6F56] w-64 sm:w-72 shadow-2xs"
            />
            {clientQuery && (
              <button
                type="button"
                onClick={() => setClientQuery('')}
                aria-label="Clear client search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A605D] hover:text-[#1F2421] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        }
      />

      {/* Full 77 Client Logo Grid */}
      <section className="py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="rounded-2xl border border-[#1F2421]/10 overflow-hidden bg-white">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 -mr-px -mb-px">
                {filteredClients.map((client) => (
                  <div
                    key={client.name}
                    className="group relative border-r border-b border-[#1F2421]/10 bg-white p-4 sm:p-5 flex flex-col items-center justify-between gap-2.5 min-h-[128px] sm:min-h-[144px] hover:bg-[#FAF9F6] transition-colors"
                  >
                    <div className="w-full h-16 sm:h-20 flex items-center justify-center px-2">
                      {!failedLogos[client.name] ? (
                        <img
                          src={client.logo}
                          alt={`${client.name} logo`}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedLogos((prev) => ({ ...prev, [client.name]: true }))
                          }
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                        />
                      ) : (
                        <span className="font-display text-sm font-semibold text-[#1F2421] text-center">
                          {client.name}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium tracking-wide text-[#5A605D] group-hover:text-[#2E6F56] transition-colors text-center truncate w-full">
                      {client.name}
                    </span>
                  </div>
                ))}
              </div>

              {filteredClients.length === 0 && (
                <div className="p-10 text-center text-sm text-[#5A605D]">
                  No clients found matching “{clientQuery}”.
                </div>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Complete Testimonials Grid */}
      <section
        id="testimonials"
        className="bg-[#F5F1EA] text-[#1F2421] py-20 md:py-28 border-t border-[#1F2421]/10 scroll-mt-20 xl:scroll-mt-24"
      >
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="mb-12 md:mb-16">
              <p className="inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-[#C84B3B] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#C84B3B]" aria-hidden="true" />
                Client Speak
              </p>
              <h2
                className="font-display font-medium text-[#1F2421] leading-[1.05] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4.75rem)' }}
              >
                Words of appreciation
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((item, idx) => {
              const isLong = item.quote.length > 260;
              const isExpanded = !!expandedQuotes[item.name];
              const displayQuote =
                isLong && !isExpanded ? `${item.quote.slice(0, 250).trim()}...` : item.quote;

              return (
                <RevealOnScroll key={item.name} delay={Math.min(idx * 0.04, 0.2)}>
                  <blockquote className="abox-testimonial-card h-full p-8 md:p-10 min-h-[320px] flex flex-col justify-between shadow-2xs">
                    <div className="pr-8">
                      <span
                        aria-hidden="true"
                        className="block w-8 h-1 rounded-full bg-[#C84B3B] mb-5"
                      />
                      <p className="text-base md:text-lg leading-[1.65] font-normal text-[#1F2421]">
                        “{displayQuote}”
                      </p>
                      {isLong && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedQuotes((prev) => ({
                              ...prev,
                              [item.name]: !prev[item.name],
                            }))
                          }
                          className="mt-3 text-sm font-semibold text-[#2E6F56] hover:text-[#C84B3B] hover:underline cursor-pointer bg-transparent border-0 p-0 transition-colors"
                        >
                          {isExpanded ? 'Read less' : 'Read full review'}
                        </button>
                      )}
                    </div>

                    <div className="mt-8">
                      <div className="abox-testimonial-line w-40 h-[2px] bg-[#C84B3B]/65 mb-5" />
                      <footer className="flex flex-col gap-0.5">
                        <cite className="not-italic font-display text-base md:text-lg font-bold tracking-wider uppercase text-[#1F2421]">
                          {item.name}
                        </cite>
                        <span className="abox-testimonial-muted text-sm md:text-base text-[#2E6F56] font-medium">
                          {item.designation}
                        </span>
                      </footer>
                    </div>
                  </blockquote>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
