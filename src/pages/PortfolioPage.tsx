import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import {
  ALL_INDIA_BRANDING_URL,
  FEATURED_PORTFOLIO,
  FULL_PORTFOLIO_DIRECTORY,
  HISTORICAL_PRINT_ARCHIVE,
  type FeaturedPortfolioCategory,
  type PortfolioItem,
} from '../data/taarruniData';
import { Link, useRouter } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

type FilterCategory = 'Show All' | FeaturedPortfolioCategory;

const FILTER_TABS: FilterCategory[] = [
  'Show All',
  'Website Designing',
  'SEO / Digital Marketing',
  'Application Development',
];

export default function PortfolioPage() {
  const { location } = useRouter();
  const initialCategory = location.search.get('category') as FilterCategory | null;

  const [activeFilter, setActiveFilter] = useState<FilterCategory>(
    initialCategory && FILTER_TABS.includes(initialCategory) ? initialCategory : 'Show All'
  );
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const param = location.search.get('category') as FilterCategory | null;
    setActiveFilter(param && FILTER_TABS.includes(param) ? param : 'Show All');
  }, [location.search]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Show All') return FEATURED_PORTFOLIO;
    return FEATURED_PORTFOLIO.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const filteredDirectory = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    const groups =
      activeFilter === 'Show All'
        ? FULL_PORTFOLIO_DIRECTORY
        : FULL_PORTFOLIO_DIRECTORY.filter((g) => g.category === activeFilter);

    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (i) => i.name.toLowerCase().includes(q) || i.detail.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [activeFilter, directoryQuery]);

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Our Portfolio"
        title="We let our work"
        accentWord="speak for itself."
        subtitle="Explore featured Website Designing, SEO / Digital Marketing, and Application Development work delivered since 2005."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
        rightSlot={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C84B3B] hover:bg-[#b03c2e] text-white text-sm font-medium transition-colors shadow-xs"
          >
            Start a Similar Project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Featured Case Studies Grid */}
      <section className="bg-[#F5F2EC] py-16 md:py-24 border-b border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="flex flex-wrap items-center gap-2.5 pb-10"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#2E6F56] text-white border-[#2E6F56] shadow-xs'
                      : 'bg-white text-[#5A605D] border-[#1F2421]/12 hover:text-[#1F2421]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-14 lg:gap-y-20">
            {filteredItems.map((item, idx) => {
              const isWideRow = item.isWide && activeFilter === 'Show All';
              const isRightStaggeredColumn =
                activeFilter === 'Show All' && !item.isWide && (idx - 1) % 2 === 1;

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col ${
                    isWideRow ? 'md:col-span-2' : ''
                  } ${isRightStaggeredColumn ? 'md:mt-16 lg:mt-24' : ''}`}
                >
                  <RevealOnScroll delay={Math.min(idx * 0.06, 0.24)}>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="w-full text-left cursor-pointer"
                    >
                      <div className="bg-white p-2.5 sm:p-3.5 rounded-3xl border border-[#1F2421]/10 shadow-xs group-hover:shadow-md group-hover:border-[#2E6F56]/30 transition-all duration-300">
                        <div
                          className={`w-full overflow-hidden rounded-2xl bg-[#FAF9F6] ${
                            isWideRow ? 'aspect-[16/9] max-h-[680px]' : 'aspect-[4/3]'
                          }`}
                        >
                          {!failedImages[item.id] ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center p-8 bg-[#FAF9F6]">
                              <span className="font-display text-2xl text-[#1F2421]">
                                {item.title}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mt-7 mb-3.5">
                        <span className="text-sm font-semibold uppercase tracking-wider text-[#2E6F56] whitespace-nowrap">
                          {item.category}
                        </span>
                        <span className="h-px w-20 bg-[#1F2421]/20 shrink-0" aria-hidden="true" />
                        <span className="text-xs sm:text-sm text-[#5A605D] truncate">
                          {item.subtitle}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl md:text-3xl xl:text-4xl font-medium text-[#1F2421] leading-snug mb-2.5 group-hover:text-[#2E6F56] transition-colors">
                        {item.title}
                      </h2>

                      <p className="text-base md:text-lg text-[#5A605D] leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </button>
                  </RevealOnScroll>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inline Searchable Complete Work Directory */}
      <section className="bg-white py-20 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E6F56] mb-2">
                Complete Archive
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1F2421]">
                Full Work Directory
              </h2>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5A605D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={directoryQuery}
                onChange={(e) => setDirectoryQuery(e.target.value)}
                placeholder="Search project or domain..."
                aria-label="Search portfolio directory"
                className="h-11 pl-10 pr-8 rounded-full border border-[#1F2421]/18 bg-[#FAF9F6] text-sm text-[#1F2421] placeholder:text-[#5A605D] focus:outline-none focus:border-[#2E6F56] w-64 sm:w-72"
              />
              {directoryQuery && (
                <button
                  type="button"
                  onClick={() => setDirectoryQuery('')}
                  aria-label="Clear directory search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A605D] hover:text-[#1F2421] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-12">
            {filteredDirectory.map((group) => (
              <div key={group.category}>
                <h3 className="font-display text-xl font-semibold text-[#2E6F56] mb-5 pb-3 border-b border-[#1F2421]/10">
                  {group.category} ({group.items.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {group.items.map((entry) => (
                    <div
                      key={entry.name}
                      className="p-4 rounded-2xl border border-[#1F2421]/10 bg-[#FAF9F6] hover:border-[#2E6F56]/35 hover:bg-white transition-colors"
                    >
                      {entry.url ? (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2421] hover:text-[#2E6F56] transition-colors"
                        >
                          <span>{entry.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-55 group-hover/link:opacity-100" />
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-[#1F2421]">{entry.name}</p>
                      )}
                      <p className="text-xs text-[#5A605D] truncate mt-0.5">{entry.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {filteredDirectory.length === 0 && (
              <p className="text-sm text-[#5A605D] py-8 text-center">
                No portfolio projects matched “{directoryQuery}”.
              </p>
            )}
          </div>

          {activeFilter === 'Show All' && !directoryQuery.trim() && (
            <div className="mt-14 pt-10 border-t border-[#1F2421]/10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#5A605D] mb-1">
                    Historical Collateral
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#1F2421]">
                    Selected Print Media Archive
                  </h3>
                </div>
                <a
                  href={ALL_INDIA_BRANDING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C84B3B] hover:underline"
                >
                  Dedicated Branding Website: allindiabranding.com
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {HISTORICAL_PRINT_ARCHIVE.map((entry) => (
                  <div
                    key={entry.name}
                    className="p-4 rounded-xl border border-[#1F2421]/10 bg-[#FAF9F6]"
                  >
                    <p className="text-sm font-medium text-[#1F2421]">{entry.name}</p>
                    <p className="text-xs text-[#5A605D] mt-0.5">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Light Project Preview Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="portfolio-item-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-item-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#1F2421]/25 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.24 } }}
              exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.18 } }}
              className="w-full max-w-3xl bg-white text-[#1F2421] rounded-2xl border border-[#1F2421]/12 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[16/9] w-full bg-[#FAF9F6] overflow-hidden">
                {!failedImages[selectedItem.id] ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <p className="font-display text-2xl">{selectedItem.title}</p>
                  </div>
                )}
              </div>
              <div className="p-6 md:p-10">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-sm text-[#2E6F56] font-semibold">
                    {selectedItem.category} · {selectedItem.subtitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    aria-label="Close project preview"
                    className="w-9 h-9 rounded-full border border-[#1F2421]/15 flex items-center justify-center hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3
                  id="portfolio-item-title"
                  className="font-display text-2xl md:text-3xl font-medium text-[#1F2421] mb-3"
                >
                  {selectedItem.title}
                </h3>
                <p className="text-base text-[#5A605D] leading-relaxed mb-6">
                  {selectedItem.description}
                </p>
                <div className="flex flex-wrap items-center justify-end gap-4 pt-5 border-t border-[#1F2421]/10">
                  <Link
                    to="/contact"
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E6F56] text-white text-sm font-medium hover:bg-[#235743] transition-colors"
                  >
                    Start a Similar Project
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
