import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Megaphone,
} from 'lucide-react';
import {
  assetPath,
  CLIENT_ROSTER,
  FEATURED_PORTFOLIO,
  HERO_SPECIALTIES,
  SERVICE_PILLARS,
  TAARRUNI_ABOUT,
  TESTIMONIALS,
} from '../data/taarruniData';
import { Link, useRouter } from '../router';
import GrowthStorySection from '../components/GrowthStorySection';
import Hero3DStage, { type HeroThemeConfig } from '../components/Hero3DStage';
import ParticleCanvas from '../components/ParticleCanvas';
import RevealOnScroll from '../components/RevealOnScroll';
import { StaggeredRollingLabel } from '../components/RollingText';

const EASE_HERO = [0.16, 1, 0.3, 1] as const;

const HERO_THEMES: readonly (HeroThemeConfig & { bgGradient: string })[] = [
  {
    id: 'marketing',
    title: HERO_SPECIALTIES[0],
    bgGradient: 'linear-gradient(155deg, #EAF6F0 0%, #F7FCF9 52%, #FAF9F6 100%)',
    accentHex: '#2E6F56',
    accentHoverHex: '#235743',
    caretHex: '#C84B3B',
    tintSoft: 'rgba(235, 243, 239, 0.78)',
    glowPrimary: 'rgba(46, 111, 86, 0.22)',
    glowSecondary: 'rgba(200, 75, 59, 0.12)',
    ringHex: 'rgba(46, 111, 86, 0.34)',
    badgeLabel: 'Marketing Solutions',
    badgeSub: 'Web Design · SEO / SEM · Print',
    particleColors: ['rgba(46,111,86,0.32)', 'rgba(200,75,59,0.20)', 'rgba(31,36,33,0.14)'],
  },
  {
    id: 'it-solutions',
    title: HERO_SPECIALTIES[1],
    bgGradient: 'linear-gradient(155deg, #EBF2FA 0%, #F5F9FE 52%, #FAF9F6 100%)',
    accentHex: '#234E70',
    accentHoverHex: '#1A3B56',
    caretHex: '#2E6F56',
    tintSoft: 'rgba(235, 242, 250, 0.82)',
    glowPrimary: 'rgba(35, 78, 112, 0.20)',
    glowSecondary: 'rgba(46, 111, 86, 0.14)',
    ringHex: 'rgba(35, 78, 112, 0.34)',
    badgeLabel: 'IT Solutions',
    badgeSub: 'Web Apps · CMS · E-Commerce',
    particleColors: ['rgba(35,78,112,0.32)', 'rgba(46,111,86,0.20)', 'rgba(31,36,33,0.14)'],
  },
];

const TESTIMONIAL_SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 56 : -56 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -56 : 56 }),
};

export default function HomePage() {
  const { navigate } = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_SPECIALTIES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [heroPointer, setHeroPointer] = useState({ x: 0, y: 0 });
  const [studioImgErr, setStudioImgErr] = useState(false);
  const [failedPortfolioImgs, setFailedPortfolioImgs] = useState<Record<string, boolean>>({});
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [[testimonialIdx, testimonialDir], setTestimonialSlide] = useState<[number, number]>([
    0, 1,
  ]);
  const [expandedQuotes, setExpandedQuotes] = useState<Record<string, boolean>>({});
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = HERO_SPECIALTIES[activeIdx];

    if (prefersReduced || isPausedByUser) {
      setTypedText(target);
      return;
    }

    let timeoutId: number;
    if (!isDeleting && typedText === target) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setActiveIdx((prev) => (prev + 1) % HERO_SPECIALTIES.length);
    } else {
      const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
      const delay = isDeleting ? 34 : 58;
      timeoutId = window.setTimeout(() => {
        setTypedText(target.slice(0, nextLength));
      }, delay);
    }
    return () => window.clearTimeout(timeoutId);
  }, [activeIdx, isDeleting, isPausedByUser, typedText]);

  const handleSelectTab = (idx: number) => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
    }
    setActiveIdx(idx);
    setTypedText(HERO_SPECIALTIES[idx]);
    setIsDeleting(false);
    setIsPausedByUser(true);
    pauseTimerRef.current = window.setTimeout(() => setIsPausedByUser(false), 4500);
  };

  const marqueeBrands = CLIENT_ROSTER.slice(0, 18);
  const featuredClients = CLIENT_ROSTER.slice(0, 22);
  const featuredPortfolioPreview = FEATURED_PORTFOLIO.slice(0, 3);
  const activeTestimonial = TESTIMONIALS[testimonialIdx];
  const isCurrentTestimonialExpanded = !!expandedQuotes[activeTestimonial.name];
  const isActiveTestimonialLong = activeTestimonial.quote.length > 260;
  const activeDisplayQuote =
    isActiveTestimonialLong && !isCurrentTestimonialExpanded
      ? `${activeTestimonial.quote.slice(0, 250).trim()}...`
      : activeTestimonial.quote;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isCurrentTestimonialExpanded) {
      return;
    }

    const timerId = window.setInterval(() => {
      setTestimonialSlide(([prev]) => [(prev + 1) % TESTIMONIALS.length, 1]);
    }, 5000);

    return () => window.clearInterval(timerId);
  }, [testimonialIdx, isCurrentTestimonialExpanded]);

  const goToTestimonial = (nextIndex: number, dir: number) => {
    const normalized =
      ((nextIndex % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;
    setTestimonialSlide([normalized, dir]);
  };

  const activeHeroTheme = HERO_THEMES[activeIdx] ?? HERO_THEMES[0];

  const handleHeroPointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setHeroPointer({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  return (
    <>
      {/* 1. Dynamic Light Corporate Hero with Specialty-Synced Color Shifts + 3D Interactive Stage */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={() => setHeroPointer({ x: 0, y: 0 })}
        className="relative bg-white pt-12 md:pt-16 xl:pt-24 pb-14 md:pb-20 xl:pb-24 overflow-hidden"
      >
        {/* Smooth crossfading light corporate background wash per specialty */}
        {HERO_THEMES.map((theme, idx) => (
          <div
            key={theme.id}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out z-0"
            style={{
              background: theme.bgGradient,
              opacity: activeIdx === idx ? 1 : 0,
            }}
          />
        ))}

        <ParticleCanvas palette={activeHeroTheme.particleColors} />

        {/* Dynamic luminous light ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-12 w-[500px] h-[500px] rounded-full blur-3xl z-0 transition-colors duration-700"
          style={{ backgroundColor: activeHeroTheme.glowPrimary }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full blur-3xl z-0 transition-colors duration-700"
          style={{ backgroundColor: activeHeroTheme.glowSecondary }}
        />

        {/* Subtle harmonizing architectural arcs behind the 3D stage */}
        <svg
          aria-hidden="true"
          viewBox="0 0 720 520"
          fill="none"
          className="pointer-events-none hidden lg:block absolute top-0 right-0 w-[680px] h-[520px] opacity-40 z-0"
        >
          <circle
            cx="470"
            cy="245"
            r="175"
            stroke={activeHeroTheme.ringHex}
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="470"
            cy="245"
            r="235"
            stroke={activeHeroTheme.ringHex}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M280 420 Q460 360 680 390"
            stroke={activeHeroTheme.ringHex}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
        </svg>

        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px] relative z-10 flex flex-col justify-between gap-10 md:gap-12 xl:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_HERO }}
            className="flex flex-wrap items-center gap-2 sm:gap-3 w-fit"
          >
            {HERO_SPECIALTIES.map((specialty, idx) => {
              const isActive = idx === activeIdx;
              const pillTheme = HERO_THEMES[idx];
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() => handleSelectTab(idx)}
                  style={
                    isActive
                      ? {
                          backgroundColor: pillTheme.accentHex,
                          borderColor: pillTheme.accentHex,
                        }
                      : undefined
                  }
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'text-white shadow-xs'
                      : 'bg-white/95 text-[#5A605D] border-[#1F2421]/15 hover:border-[#1F2421]/35 hover:text-[#1F2421]'
                  }`}
                >
                  0{idx + 1}. {specialty}
                </button>
              );
            })}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6 lg:gap-8 items-start">
              <h1
                className="font-display font-medium text-[#1F2421] tracking-[-0.03em] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 5.6rem)' }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.72, ease: EASE_HERO, delay: 0.08 }}
                    className="block min-h-[1.14em] transition-colors duration-500"
                    style={{ color: activeHeroTheme.accentHex }}
                  >
                    <span>{typedText || '\u00A0'}</span>
                    <span
                      className="typed-caret transition-colors duration-500"
                      style={{ backgroundColor: activeHeroTheme.caretHex }}
                      aria-hidden="true"
                    />
                  </motion.span>
                </span>

                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.72, ease: EASE_HERO, delay: 0.2 }}
                    className="block"
                  >
                    to establish, grow & scale.
                  </motion.span>
                </span>
              </h1>

              <div className="overflow-hidden max-w-[780px]">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.72, ease: EASE_HERO, delay: 0.34 }}
                  className="text-[clamp(1rem,1.4vw,1.42rem)] leading-[1.55] text-[#5A605D] text-balance"
                >
                  Taarruni Design Solutions (TDS) — Incorporated in 2005 at Bangalore, India.
                  Helping businesses establish their foundation, grow visibility, and scale through
                  focused Marketing and IT Solutions.
                </motion.p>
              </div>
            </div>

            <div className="lg:col-span-5 xl:col-span-4 flex items-center justify-center">
              <Hero3DStage
                activeIdx={activeIdx}
                theme={activeHeroTheme}
                pointerOffset={heroPointer}
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_HERO, delay: 0.44 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-2"
          >
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                to="/services"
                aria-label="Explore Services"
                style={{ backgroundColor: activeHeroTheme.accentHex }}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-white text-sm xl:text-base font-medium tracking-wide transition-colors duration-500 hover:opacity-90 whitespace-nowrap shrink-0 shadow-xs"
              >
                <StaggeredRollingLabel text="Explore Services" revealColor="#ffffff" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#1F2421]/18 bg-white/95 text-sm xl:text-base font-medium tracking-wide text-[#1F2421] hover:border-[#C84B3B] hover:text-[#C84B3B] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="w-6 h-6 rounded-full bg-[#FAF9F6] border border-[#1F2421]/10 flex items-center justify-center">
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                Our Portfolio
              </Link>
            </div>

            <Link
              to="/contact"
              className="group relative bg-white/95 backdrop-blur-sm text-[#1F2421] border border-[#1F2421]/12 hover:border-[#2E6F56]/45 px-7 py-6 rounded-2xl sm:min-w-[320px] text-left hover:bg-white transition-all duration-300 shrink-0 shadow-xs"
            >
              <span className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2">
                Share your contact detail
              </span>
              <span className="flex items-center justify-between gap-4 font-display text-2xl font-medium text-[#1F2421]">
                <span>Quick Contact</span>
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all duration-500 group-hover:scale-105"
                  style={{ backgroundColor: activeHeroTheme.caretHex }}
                >
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span
                className="block h-[2px] w-14 mt-3 transition-all duration-500 group-hover:w-36"
                style={{ backgroundColor: activeHeroTheme.accentHex }}
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Continuous Client Logo Marquee */}
      <section
        aria-label="Featured Client Logos"
        className="bg-[#FAF9F6] border-y border-[#1F2421]/10 py-5 overflow-hidden"
      >
        <div className="brand-marquee">
          <div className="brand-marquee-track items-center gap-6 px-3">
            {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
              <Link
                key={`${brand.name}-${idx}`}
                to="/clients"
                title={brand.name}
                className="shrink-0 h-14 w-36 bg-white rounded-xl border border-[#1F2421]/10 px-3 py-2 flex items-center justify-center hover:border-[#2E6F56] transition-colors shadow-2xs"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Light Minimalist Studio Showcase Band */}
      <section className="bg-[#F5F2EC] text-[#1F2421] border-b border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px] py-16 md:py-24">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium uppercase tracking-widest text-[#5A605D] mb-4">
                  Who We Are
                </p>
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.1] tracking-[-0.025em] text-balance"
                  style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.75rem)' }}
                >
                  Creative, cost-effective marketing and IT solutions built for Bangalore and
                  international markets.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-base font-medium text-[#2E6F56] hover:text-[#1F2421] transition-colors abox-link-underline"
                >
                  Know more about TDS
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="relative w-full aspect-video bg-white p-2 sm:p-3 rounded-3xl border border-[#1F2421]/10 shadow-sm overflow-hidden">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#FAF9F6]">
                {!studioImgErr ? (
                  <img
                    src={assetPath('images/taarruni_studio_showcase_1796106280748.jpg')}
                    alt="Taarruni Design Solutions Bangalore studio"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#FAF9F6] p-8 text-center">
                    <p className="font-display text-2xl text-[#1F2421]">
                      Taarruni Design Solutions — Bangalore · Kolkata · California
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 flex flex-wrap items-end justify-between gap-4">
                  <div className="bg-white/95 backdrop-blur-md border border-[#1F2421]/10 rounded-2xl px-5 py-3.5 shadow-sm">
                    <p className="text-[11px] uppercase tracking-widest text-[#2E6F56] font-semibold mb-0.5">
                      Taarruni Design Solutions (TDS)
                    </p>
                    <p className="font-display text-base sm:text-lg md:text-xl font-medium text-[#1F2421]">
                      Serving India, USA, UAE, Muscat, Russia & UK since 2005
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. Focused Two-Pillar Services Section: Marketing Solutions + IT Solutions */}
      <section className="bg-white py-20 md:py-28 border-b border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-sm font-medium uppercase tracking-widest text-[#5A605D]">
                    Services · 02 Core Divisions
                  </span>
                  <span className="h-px w-24 bg-[#1F2421]/15" aria-hidden="true" />
                </div>
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.08] tracking-[-0.025em] max-w-4xl text-balance"
                  style={{ fontSize: 'clamp(2rem, 4.2vw, 4.25rem)' }}
                >
                  Marketing Solutions & IT Solutions built to establish, grow, and scale.
                </h2>
              </div>

              <Link
                to="/services"
                aria-label="Explore All Services"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2E6F56] text-white text-[15px] font-medium hover:bg-[#235743] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <StaggeredRollingLabel text="Explore All Services" revealColor="#ffffff" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICE_PILLARS.map((pillar, idx) => {
              const isMarketing = pillar.id === 'marketing';
              const accentHex = isMarketing ? '#2E6F56' : '#234E70';
              const softSurface = isMarketing ? '#F3FAF6' : '#F2F6FB';
              const borderTint = isMarketing
                ? 'rgba(46, 111, 86, 0.22)'
                : 'rgba(35, 78, 112, 0.22)';
              const PillarIcon = isMarketing ? Megaphone : Code2;

              return (
                <RevealOnScroll key={pillar.id} delay={idx * 0.08}>
                  <article
                    style={{ backgroundColor: softSurface, borderColor: borderTint }}
                    className="h-full rounded-3xl border p-7 sm:p-10 flex flex-col justify-between gap-8 shadow-2xs hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="inline-flex items-center gap-3">
                          <span
                            className="w-12 h-12 rounded-2xl bg-white border flex items-center justify-center shadow-2xs"
                            style={{ borderColor: borderTint, color: accentHex }}
                          >
                            <PillarIcon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <span
                              className="block font-mono text-xs font-bold tracking-widest uppercase"
                              style={{ color: accentHex }}
                            >
                              Category {pillar.index}
                            </span>
                            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1F2421] leading-tight">
                              {pillar.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-base text-[#5A605D] leading-relaxed mb-7">
                        {pillar.description}
                      </p>

                      <div className="space-y-4">
                        {pillar.subServices.map((sub) => (
                          <div
                            key={sub.title}
                            className="rounded-2xl bg-white/95 border border-[#1F2421]/10 p-5"
                          >
                            <div className="flex items-center justify-between gap-3 mb-2.5">
                              <h4 className="font-display text-base sm:text-lg font-semibold text-[#1F2421]">
                                {sub.title}
                              </h4>
                              <Link
                                to={`/services/${pillar.id}?sub=${encodeURIComponent(sub.title)}`}
                                aria-label={`Explore ${sub.title}`}
                                className="text-xs font-semibold hover:underline shrink-0"
                                style={{ color: accentHex }}
                              >
                                Details →
                              </Link>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {sub.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[#4A504D]"
                                >
                                  <Check
                                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                    style={{ color: accentHex }}
                                    aria-hidden="true"
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#1F2421]/10 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/services/${pillar.id}`}
                        style={{ backgroundColor: accentHex }}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-white text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        Explore {pillar.title}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>

                      <Link
                        to="/contact"
                        className="text-sm font-semibold text-[#1F2421] hover:underline"
                      >
                        Request a Quote →
                      </Link>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4B. Business Growth Story Section (Transparent background adaptable wrapper) */}
      <div className="bg-gradient-to-b from-[#FAF9F6] to-white border-b border-[#1F2421]/10">
        <GrowthStorySection />
      </div>

      {/* 5. Approach, Orbital Hire Us & 1,000+ Approved Achievement Overview */}
      <section className="bg-white py-12 md:py-20">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-10 pb-20 border-b border-[#1F2421]/10">
              <div className="lg:col-span-8">
                <p
                  className="font-display font-normal text-[#1F2421] leading-[1.28] mb-10 text-balance max-w-4xl"
                  style={{ fontSize: 'clamp(1.65rem, 2.75vw, 2.6rem)' }}
                >
                  {TAARRUNI_ABOUT.lead}
                </p>

                <div className="flex items-center flex-wrap gap-y-2">
                  <Link
                    to="/services"
                    className="h-11 px-6 rounded-l-full bg-[#FBEEEC] text-[#C84B3B] text-sm md:text-base font-medium uppercase tracking-wider flex items-center gap-2 hover:bg-[#C84B3B]/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Services
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <div className="h-11 w-10 sm:w-20 bg-[#C84B3B]/25 ml-[3px]" aria-hidden="true" />
                  <div className="h-11 w-8 sm:w-16 bg-[#C84B3B]/45 ml-[3px]" aria-hidden="true" />
                  <div className="h-11 w-6 sm:w-11 bg-[#C84B3B]/70 ml-[3px]" aria-hidden="true" />
                  <div
                    className="h-11 w-11 rounded-r-full bg-[#C84B3B] ml-[3px] flex items-center justify-center text-white"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Link
                  to="/contact"
                  aria-label="Hire Taarruni Design Solutions"
                  className="group relative w-[200px] h-[200px] shrink-0 flex items-center justify-center"
                >
                  <svg
                    className="w-[200px] h-[200px] transition-transform duration-500 group-hover:rotate-12"
                    viewBox="0 0 200 200"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="100" cy="100" r="99" stroke="#1F2421" strokeOpacity="0.24" />
                    <ellipse cx="100" cy="100" rx="74" ry="99" stroke="#1F2421" strokeOpacity="0.18" />
                    <ellipse cx="100" cy="100" rx="45" ry="99" stroke="#1F2421" strokeOpacity="0.18" />
                    <ellipse
                      cx="100"
                      cy="100"
                      rx="99"
                      ry="29"
                      fill="#FAF9F6"
                      fillOpacity="0.85"
                      stroke="#1F2421"
                      strokeOpacity="0.28"
                    />
                    <path d="M1 18V1H18" stroke="#1F2421" strokeWidth="1.5" />
                    <path d="M182 1H199V18" stroke="#1F2421" strokeWidth="1.5" />
                    <path d="M1 182V199H18" stroke="#1F2421" strokeWidth="1.5" />
                    <path d="M182 199H199V182" stroke="#1F2421" strokeWidth="1.5" />
                  </svg>
                  <span className="absolute font-display text-[28px] font-normal text-[#1F2421] tracking-tight group-hover:text-[#2E6F56] transition-colors">
                    hire us
                  </span>
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <div className="relative py-20 md:py-24 overflow-hidden">
            <svg
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full opacity-40"
              viewBox="0 0 1440 480"
              fill="none"
              preserveAspectRatio="none"
            >
              <line x1="720" y1="0" x2="720" y2="480" stroke="#1F2421" strokeOpacity="0.14" />
              <line x1="0" y1="310" x2="1440" y2="310" stroke="#1F2421" strokeOpacity="0.14" />
              <path
                d="M440 310C440 160 565 40 720 40C910 40 1070 155 1135 310"
                stroke="#C84B3B"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
              <circle cx="1320" cy="215" r="44" stroke="#2E6F56" strokeWidth="1.5" strokeOpacity="0.55" />
              <rect x="1260" y="155" width="24" height="24" stroke="#2E6F56" strokeWidth="1.5" strokeOpacity="0.55" />
            </svg>

            <RevealOnScroll>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <p className="text-sm font-semibold uppercase tracking-widest text-[#2E6F56] mb-3">
                    Proven Global Track Record · Est. 2005
                  </p>
                  <h2
                    className="font-display font-medium text-[#1F2421] leading-[0.95] tracking-[-0.03em] tabular-nums"
                    style={{ fontSize: 'clamp(3.25rem, 5.5vw, 5.75rem)' }}
                  >
                    1,000<sup className="text-[#C84B3B]">+</sup>
                  </h2>
                  <p className="mt-3 text-lg sm:text-xl font-medium text-[#1F2421] max-w-md">
                    {TAARRUNI_ABOUT.approvedAchievement.label}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2.5">
                    <Link
                      to="/about"
                      className="px-5 py-2.5 rounded-full bg-[#2E6F56] text-white text-sm font-medium hover:bg-[#235743] transition-colors"
                    >
                      About Taarruni
                    </Link>
                    <Link
                      to="/process"
                      className="px-5 py-2.5 rounded-full border border-[#1F2421]/18 bg-white text-sm font-medium text-[#1F2421] hover:border-[#2E6F56] hover:text-[#2E6F56] transition-colors"
                    >
                      Our Process
                    </Link>
                    <Link
                      to="/careers"
                      className="px-5 py-2.5 rounded-full border border-[#1F2421]/18 bg-white text-sm font-medium text-[#1F2421] hover:border-[#C84B3B] hover:text-[#C84B3B] transition-colors"
                    >
                      Careers
                    </Link>
                    <Link
                      to="/blog"
                      className="px-5 py-2.5 rounded-full border border-[#1F2421]/18 bg-white text-sm font-medium text-[#1F2421] hover:border-[#2E6F56] hover:text-[#2E6F56] transition-colors"
                    >
                      Insights
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5 text-base md:text-lg text-[#5A605D] leading-[1.7]">
                  {TAARRUNI_ABOUT.paragraphs.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1F2421]/10 rounded-2xl overflow-hidden border border-[#1F2421]/10">
              {TAARRUNI_ABOUT.highlights.map((item, idx) => (
                <div key={item.label} className="bg-[#FAF9F6] p-6 sm:p-8">
                  <p
                    className={`font-display text-3xl md:text-4xl font-semibold tabular-nums mb-2 ${
                      idx === 0
                        ? 'text-[#2E6F56]'
                        : idx === 1
                          ? 'text-[#C84B3B]'
                          : idx === 2
                            ? 'text-[#234E70]'
                            : 'text-[#2E6F56]'
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="text-sm text-[#5A605D]">{item.label}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Featured Portfolio Preview (links to dedicated /portfolio page) */}
      <section className="bg-[#F5F2EC] text-[#1F2421] py-20 md:py-28 border-y border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#1F2421]/12 mb-12">
              <div className="max-w-3xl">
                <p className="text-sm font-medium uppercase tracking-widest text-[#5A605D] mb-4">
                  Our Portfolio
                </p>
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.06] tracking-[-0.025em] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4.75rem)' }}
                >
                  We let our work speak for itself.
                </h2>
              </div>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-[#1F2421]/18 text-sm font-medium text-[#1F2421] hover:bg-[#2E6F56] hover:border-[#2E6F56] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto shadow-2xs"
              >
                Explore Full Portfolio & Index
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-14 lg:gap-y-20">
            {featuredPortfolioPreview.map((item, idx) => {
              const isWideRow = !!item.isWide;
              const isRightStaggeredColumn = !item.isWide && (idx - 1) % 2 === 1;

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col ${
                    isWideRow ? 'md:col-span-2' : ''
                  } ${isRightStaggeredColumn ? 'md:mt-16 lg:mt-24' : ''}`}
                >
                  <RevealOnScroll delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => navigate(`/portfolio?category=${encodeURIComponent(item.category)}`)}
                      className="w-full text-left cursor-pointer"
                    >
                      <div className="bg-white p-2.5 sm:p-3.5 rounded-3xl border border-[#1F2421]/10 shadow-xs group-hover:shadow-md group-hover:border-[#2E6F56]/30 transition-all duration-300">
                        <div
                          className={`w-full overflow-hidden rounded-2xl bg-[#FAF9F6] ${
                            isWideRow ? 'aspect-[16/9] max-h-[660px]' : 'aspect-[4/3]'
                          }`}
                        >
                          {!failedPortfolioImgs[item.id] ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              onError={() =>
                                setFailedPortfolioImgs((prev) => ({ ...prev, [item.id]: true }))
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

                      <h3 className="font-display text-2xl md:text-3xl xl:text-4xl font-medium text-[#1F2421] leading-snug mb-2.5 group-hover:text-[#2E6F56] transition-colors">
                        {item.title}
                      </h3>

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

      {/* 7. Featured Client Logo Board (22 logos + CTA cell linking to /clients) */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium uppercase tracking-widest text-[#5A605D]">
                    Clients
                  </span>
                  <span className="h-px w-24 bg-[#1F2421]/15" aria-hidden="true" />
                </div>
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.12] tracking-[-0.025em] text-balance"
                  style={{ fontSize: 'clamp(1.75rem, 3.4vw, 3.5rem)' }}
                >
                  A journey started before two decades with a mountain load of trust acquired on the
                  way.
                </h2>
              </div>

              <Link
                to="/clients"
                className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[#1F2421]/18 bg-white text-sm font-medium text-[#1F2421] hover:bg-[#2E6F56] hover:border-[#2E6F56] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                View All {CLIENT_ROSTER.length} Clients
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <div className="rounded-2xl border border-[#1F2421]/10 overflow-hidden bg-white">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 -mr-px -mb-px">
                {featuredClients.map((client) => (
                  <div
                    key={client.name}
                    className="group relative border-r border-b border-[#1F2421]/10 bg-white p-4 sm:p-5 flex flex-col items-center justify-between gap-2.5 min-h-[124px] sm:min-h-[140px] hover:bg-[#FAF9F6] transition-colors"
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

                <div className="col-span-2 bg-[#2E6F56] text-white p-6 sm:p-7 flex flex-col justify-between gap-4 border-r border-b border-[#1F2421]/10">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/80 mb-1">
                      Trusted Across Industries
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">
                      {CLIENT_ROSTER.length}+ Brands We’ve Built
                    </h3>
                  </div>

                  <div>
                    <Link
                      to="/clients"
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white text-[#2E6F56] text-sm font-semibold hover:bg-[#FAF9F6] transition-colors"
                    >
                      <span>View All Logos</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. Client Speak Single-Slide Auto Carousel (5s interval) */}
      <section
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        className="bg-[#F5F1EA] text-[#1F2421] py-20 md:py-28 border-t border-[#1F2421]/10"
      >
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
              <div>
                <p className="inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-[#C84B3B] mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#C84B3B]" aria-hidden="true" />
                  Client Speak
                </p>
                <h2
                  className="font-display font-medium text-[#1F2421] leading-[1.04] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(2.25rem, 4.8vw, 5rem)' }}
                >
                  Words of appreciation
                </h2>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono tabular-nums text-sm text-[#5A605D] mr-2">
                  {String(testimonialIdx + 1).padStart(2, '0')} /{' '}
                  {String(TESTIMONIALS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => goToTestimonial(testimonialIdx - 1, -1)}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full border border-[#1F2421]/18 bg-white flex items-center justify-center text-[#1F2421] hover:bg-[#2E6F56] hover:border-[#2E6F56] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToTestimonial(testimonialIdx + 1, 1)}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full border border-[#1F2421]/18 bg-white flex items-center justify-center text-[#1F2421] hover:bg-[#2E6F56] hover:border-[#2E6F56] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </RevealOnScroll>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={testimonialDir}>
              <motion.blockquote
                key={activeTestimonial.name}
                custom={testimonialDir}
                variants={TESTIMONIAL_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: EASE_HERO }}
                className="abox-testimonial-card w-full p-8 md:p-12 lg:p-14 min-h-[320px] flex flex-col justify-between shadow-2xs"
              >
                <div className="pr-8 max-w-4xl">
                  <span
                    aria-hidden="true"
                    className="block w-10 h-1 rounded-full bg-[#C84B3B] mb-6"
                  />
                  <p className="text-lg md:text-[22px] leading-[1.6] font-normal text-[#1F2421]">
                    “{activeDisplayQuote}”
                  </p>
                  {isActiveTestimonialLong && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedQuotes((prev) => ({
                          ...prev,
                          [activeTestimonial.name]: !prev[activeTestimonial.name],
                        }))
                      }
                      className="mt-4 text-sm font-semibold text-[#2E6F56] hover:text-[#C84B3B] hover:underline cursor-pointer bg-transparent border-0 p-0 transition-colors"
                    >
                      {isCurrentTestimonialExpanded ? 'Read less' : 'Read full review'}
                    </button>
                  )}
                </div>

                <div className="mt-8">
                  <div className="abox-testimonial-line w-48 h-[2px] bg-[#C84B3B]/65 mb-6" />
                  <footer className="flex flex-col gap-1">
                    <cite className="not-italic font-display text-lg font-bold tracking-wider uppercase text-[#1F2421]">
                      {activeTestimonial.name}
                    </cite>
                    <span className="abox-testimonial-muted text-base text-[#2E6F56] font-medium">
                      {activeTestimonial.designation}
                    </span>
                  </footer>
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === testimonialIdx;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show testimonial ${idx + 1} by ${item.name}`}
                  onClick={() => goToTestimonial(idx, idx >= testimonialIdx ? 1 : -1)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-[#2E6F56]'
                      : 'w-2 bg-[#1F2421]/20 hover:bg-[#C84B3B]/60'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
