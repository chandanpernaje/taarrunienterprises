import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ALL_INDIA_BRANDING_URL,
  assetPath,
  MEGA_MENU_COLUMNS,
} from '../data/taarruniData';
import { Link, useRouter } from '../router';
import { RollingNavText, StaggeredRollingLabel } from './RollingText';

interface NavItem {
  id: string;
  label: string;
  to: string;
  hasMenu?: boolean;
  badge?: string;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', to: '/services', hasMenu: true, badge: '02' },
  { id: 'portfolio', label: 'Portfolio', to: '/portfolio' },
  { id: 'clients', label: 'Clients', to: '/clients', badge: '77' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

const OFFICE_TAGS = ['Bangalore', 'Kolkata', 'California (USA)'];

const SOCIAL_LINKS = [
  { label: 'FB', name: 'Facebook', href: 'https://www.facebook.com/taarruni' },
  { label: 'X', name: 'Twitter / X', href: 'https://twitter.com/taarruni' },
  {
    label: 'LI',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/taarruni-design-solutions/',
  },
  {
    label: 'WA',
    name: 'WhatsApp',
    href: 'https://api.whatsapp.com/send?phone=919880477344&text=Yes%20I%20am%20Interested',
  },
];

const EASE_ABOX = [0.4, 0, 0.6, 1] as const;

function PlusToggleIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-2.5 h-2.5 shrink-0"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        className="transition-transform duration-300 ease-out"
        style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
      >
        <path
          d="M5.75 4.25H10V5.75H5.75V10H4.25V5.75H0V4.25H4.25V0H5.75V4.25Z"
          fill="#2E6F56"
        />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const { location, isActive } = useRouter();
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isDesktopMegaOpen = activeDesktopMenu === 'services';

  const closeAllMenus = () => {
    setActiveDesktopMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    closeAllMenus();
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const buildServiceUrl = (pillarId: string, subTitle?: string) =>
    subTitle
      ? `/services/${pillarId}?sub=${encodeURIComponent(subTitle)}`
      : `/services/${pillarId}`;

  return (
    <>
      {/* Desktop Frosted Backdrop */}
      <AnimatePresence>
        {isDesktopMegaOpen && (
          <motion.div
            key="mega-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.28, ease: EASE_ABOX } }}
            exit={{ opacity: 0, transition: { duration: 0.24, ease: EASE_ABOX } }}
            onClick={closeAllMenus}
            aria-hidden="true"
            className="fixed inset-0 z-40 hidden lg:block bg-white/60 backdrop-blur-[18px]"
          />
        )}
      </AnimatePresence>

      <header
        className={`sticky top-0 ${mobileOpen ? 'z-[70]' : 'z-50'} w-full bg-white/95 backdrop-blur-md border-b border-[#1F2421]/10`}
        onMouseLeave={() => setActiveDesktopMenu(null)}
      >
        <div className="relative z-50 w-full max-w-[1920px] mx-auto h-[64px] md:h-[76px] xl:h-[96px] flex items-stretch">
          {/* Left + Center Navigation Area */}
          <div className="flex flex-1 items-center min-w-0 pl-5 sm:pl-8 md:pl-10 xl:pl-[100px] pr-5 sm:pr-8 lg:pr-6 xl:pr-8">
            <Link
              to="/"
              onClick={closeAllMenus}
              aria-label="Taarruni Design Solutions Home"
              className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56]"
            >
              <img
                src={assetPath('images/taarruni_logo.png')}
                alt="Taarruni Design Solutions"
                className="h-9 sm:h-10 md:h-11 xl:h-12 w-auto object-contain shrink-0"
              />
            </Link>

            {/* Desktop Primary Links + Pill CTA */}
            <div className="hidden lg:flex items-center ml-auto gap-6 xl:gap-8">
              <nav aria-label="Primary Navigation" className="flex items-center gap-5 xl:gap-7">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = isActive(item.to);

                  if (item.hasMenu) {
                    return (
                      <div
                        key={item.id}
                        className="inline-flex items-start gap-1"
                        onMouseEnter={() => setActiveDesktopMenu('services')}
                      >
                        <Link
                          to={item.to}
                          onClick={closeAllMenus}
                          onFocus={() => setActiveDesktopMenu('services')}
                          className={`group inline-flex items-start text-[15px] xl:text-[17px] font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56] ${
                            active ? 'text-[#2E6F56]' : 'text-[#1F2421]'
                          }`}
                        >
                          <RollingNavText label={item.label} />
                          {item.badge && (
                            <span className="text-[11px] font-bold leading-none ml-1 text-[#2E6F56] mt-0.5">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                        <button
                          type="button"
                          aria-label={isDesktopMegaOpen ? 'Close services menu' : 'Open services menu'}
                          aria-expanded={isDesktopMegaOpen}
                          aria-haspopup="true"
                          onClick={() =>
                            setActiveDesktopMenu((prev) =>
                              prev === 'services' ? null : 'services'
                            )
                          }
                          className="p-1 mt-0.5 bg-transparent border-0 cursor-pointer inline-flex items-center justify-center rounded hover:bg-[#FAF9F6]"
                        >
                          <PlusToggleIcon open={isDesktopMegaOpen} />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onMouseEnter={() => setActiveDesktopMenu(null)}
                      onClick={closeAllMenus}
                      className={`group relative inline-flex items-start text-[15px] xl:text-[17px] font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56] ${
                        active ? 'text-[#2E6F56]' : 'text-[#1F2421]'
                      }`}
                    >
                      <RollingNavText label={item.label} />
                      {item.badge && (
                        <span className="text-[11px] font-bold leading-none ml-1 text-[#2E6F56] mt-0.5">
                          {item.badge}
                        </span>
                      )}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#2E6F56]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <Link
                to="/contact"
                aria-label="Request Quote"
                onMouseEnter={() => setActiveDesktopMenu(null)}
                onClick={closeAllMenus}
                className="group inline-flex items-center justify-center rounded-full h-11 xl:h-12 px-6 xl:px-7 bg-[#2E6F56] hover:bg-[#235743] text-white text-sm xl:text-[15px] font-medium transition-colors duration-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
              >
                <StaggeredRollingLabel text="Request Quote" revealColor="#ffffff" />
              </Link>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="lg:hidden ml-auto flex items-center gap-2.5">
              <Link
                to="/contact"
                onClick={closeAllMenus}
                className="hidden sm:inline-flex items-center justify-center rounded-full h-9 px-4 bg-[#2E6F56] hover:bg-[#235743] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Request Quote
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1F2421]/15 bg-white hover:bg-[#FAF9F6] transition-colors cursor-pointer"
              >
                <span className="flex flex-col justify-center gap-1.5 w-5" aria-hidden="true">
                  <span
                    className={`block w-full h-0.5 rounded-full bg-[#1F2421] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.6,1)] origin-center ${
                      mobileOpen ? 'translate-y-[4px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block w-full h-0.5 rounded-full bg-[#1F2421] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.6,1)] origin-center ${
                      mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right-Edge Full-Height Signature Coral-Terracotta Panel */}
          <Link
            to="/portfolio"
            onMouseEnter={() => setActiveDesktopMenu(null)}
            onClick={closeAllMenus}
            aria-label="Our Portfolio"
            className="group hidden lg:flex items-center justify-center gap-2.5 shrink-0 self-stretch bg-[#C84B3B] hover:bg-[#b03c2e] text-white px-8 xl:px-14 transition-colors duration-200 whitespace-nowrap"
          >
            <span className="font-display text-[15px] xl:text-[17px] font-medium tracking-tight">
              <RollingNavText label="Our Portfolio" hoverColor="#FAF9F6" />
            </span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Desktop 3-Column Mega-Menu */}
        <div className="hidden lg:block">
          <AnimatePresence>
            {isDesktopMegaOpen && (
              <motion.div
                key="desktop-mega-menu"
                initial={{ height: 0, opacity: 0.96 }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                  transition: { duration: 0.36, ease: EASE_ABOX },
                }}
                exit={{
                  height: 0,
                  opacity: 0.96,
                  transition: { duration: 0.28, ease: EASE_ABOX },
                }}
                className="absolute left-0 right-0 top-full z-50 overflow-hidden bg-[#FAF9F6] border-b border-[#1F2421]/10 shadow-lg"
                style={{ willChange: 'height' }}
              >
                <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px] pt-10 pb-10">
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#1F2421]/10">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#5A605D]">
                      Core Offerings · Marketing & IT Solutions
                    </p>
                    <Link
                      to="/services"
                      onClick={closeAllMenus}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#1F2421]/15 text-xs font-semibold text-[#1F2421] hover:border-[#2E6F56] hover:text-[#2E6F56] transition-colors"
                    >
                      View All Services Overview
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-12 xl:gap-24 max-w-5xl">
                    {MEGA_MENU_COLUMNS.map((col, colIdx) => (
                      <motion.div
                        key={col.title}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.32,
                            ease: EASE_ABOX,
                            delay: colIdx * 0.04 + 0.06,
                          },
                        }}
                      >
                        <p className="text-sm font-semibold uppercase tracking-widest text-[#1F2421]/50 mb-5 flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: col.accentColor }}
                            aria-hidden="true"
                          />
                          {col.title}
                        </p>

                        <ul className="flex flex-col gap-3.5">
                          {col.links.map((item, linkIdx) => (
                            <motion.li
                              key={item.label}
                              initial={{ opacity: 0, y: -4 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                transition: {
                                  duration: 0.28,
                                  ease: EASE_ABOX,
                                  delay: colIdx * 0.04 + linkIdx * 0.015 + 0.08,
                                },
                              }}
                            >
                              <Link
                                to={buildServiceUrl(item.pillarId, item.subTitle)}
                                onClick={closeAllMenus}
                                className="group inline-block text-xl xl:text-[25px] font-normal text-[#1F2421] leading-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56]"
                              >
                                <RollingNavText
                                  label={item.label}
                                  hoverColor={col.accentColor}
                                />
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mega-Menu Bottom Bar */}
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.32, ease: EASE_ABOX, delay: 0.16 },
                    }}
                    className="mt-10 pt-7 border-t border-[#1F2421]/10 flex flex-wrap items-center justify-between gap-6"
                  >
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5A605D]">
                      {OFFICE_TAGS.map((hub) => (
                        <span key={hub} className="font-medium">
                          {hub}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#1F2421]">
                      <Link to="/process" onClick={closeAllMenus} className="group">
                        <RollingNavText label="Our Process" />
                      </Link>
                      <Link to="/careers" onClick={closeAllMenus} className="group">
                        <RollingNavText label="Careers" />
                      </Link>
                      <Link to="/blog" onClick={closeAllMenus} className="group">
                        <RollingNavText label="Blog" />
                      </Link>
                      <Link to="/clients#testimonials" onClick={closeAllMenus} className="group">
                        <RollingNavText label="Testimonials" />
                      </Link>
                      <a
                        href={ALL_INDIA_BRANDING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeAllMenus}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#1F2421]/15 text-[#C84B3B] hover:border-[#C84B3B] transition-colors"
                      >
                        All India Branding
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>

                      <span className="h-4 w-px bg-[#1F2421]/15" aria-hidden="true" />

                      <div className="flex items-center gap-4">
                        {SOCIAL_LINKS.map((soc) => (
                          <a
                            key={soc.label}
                            href={soc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={soc.name}
                            title={soc.name}
                            className="group text-sm font-semibold text-[#1F2421]/80"
                          >
                            <RollingNavText label={soc.label} hoverColor="#C84B3B" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile & Tablet Full-Screen Clip-Path Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{
              clipPath: 'inset(0 0 0% 0)',
              transition: { duration: 0.44, ease: EASE_ABOX },
            }}
            exit={{
              clipPath: 'inset(0 0 100% 0)',
              transition: { duration: 0.34, ease: EASE_ABOX },
            }}
            className="lg:hidden fixed inset-x-0 top-[64px] md:top-[76px] bottom-0 z-[60] flex flex-col bg-[#FAF9F6] overflow-hidden"
            style={{ willChange: 'clip-path' }}
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 md:px-10 pt-5 pb-6"
            >
              <div className="divide-y divide-[#1F2421]/10">
                <div className="py-2">
                  <div className="flex items-center justify-between py-2">
                    <Link
                      to="/services"
                      onClick={closeAllMenus}
                      className="group/nav inline-flex items-start"
                    >
                      <span
                        className={`font-display text-[28px] md:text-[34px] font-medium leading-[1.15] ${
                          isActive('/services') ? 'text-[#2E6F56]' : 'text-[#1F2421]'
                        }`}
                      >
                        <RollingNavText label="Services" />
                      </span>
                      <span className="text-sm font-bold text-[#2E6F56] ml-2 mt-0.5">02</span>
                    </Link>

                    <button
                      type="button"
                      aria-label={mobileServicesOpen ? 'Collapse services list' : 'Expand services list'}
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="w-10 h-10 rounded-full border border-[#1F2421]/15 flex items-center justify-center bg-white cursor-pointer"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="transition-transform duration-300"
                        style={{
                          transform: mobileServicesOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        <path
                          d="M5.75 4.25H10V5.75H5.75V10H4.25V5.75H0V4.25H4.25V0H5.75V4.25Z"
                          fill="#2E6F56"
                        />
                      </svg>
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: { duration: 0.34, ease: EASE_ABOX },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: { duration: 0.25, ease: EASE_ABOX },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2 pb-5 pl-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {MEGA_MENU_COLUMNS.map((col) => (
                            <div key={col.title}>
                              <p className="text-xs font-semibold uppercase tracking-widest text-[#5A605D] mb-2">
                                {col.title}
                              </p>
                              <div className="flex flex-col gap-1.5">
                                {col.links.map((link) => (
                                  <Link
                                    key={link.label}
                                    to={buildServiceUrl(link.pillarId, link.subTitle)}
                                    onClick={closeAllMenus}
                                    className="py-1 text-[16px] text-[#1F2421] hover:text-[#2E6F56] transition-colors"
                                  >
                                    {link.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {PRIMARY_NAV_ITEMS.filter((i) => !i.hasMenu).map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={closeAllMenus}
                      className={`group/nav flex items-center py-4 ${
                        active ? 'text-[#2E6F56]' : 'text-[#1F2421]'
                      }`}
                    >
                      <span className="font-display text-[28px] md:text-[34px] font-medium leading-[1.15]">
                        <RollingNavText label={item.label} />
                      </span>
                      {item.badge && (
                        <span className="text-sm font-bold text-[#2E6F56] ml-2 -mt-3">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#1F2421]/10 flex flex-wrap gap-2.5">
                <Link
                  to="/process"
                  onClick={closeAllMenus}
                  className="px-4 py-2 rounded-full border border-[#1F2421]/15 bg-white text-sm font-medium text-[#1F2421]"
                >
                  Our Process
                </Link>
                <Link
                  to="/careers"
                  onClick={closeAllMenus}
                  className="px-4 py-2 rounded-full border border-[#1F2421]/15 bg-white text-sm font-medium text-[#1F2421]"
                >
                  Careers
                </Link>
                <Link
                  to="/blog"
                  onClick={closeAllMenus}
                  className="px-4 py-2 rounded-full border border-[#1F2421]/15 bg-white text-sm font-medium text-[#1F2421]"
                >
                  Blog
                </Link>
                <Link
                  to="/clients#testimonials"
                  onClick={closeAllMenus}
                  className="px-4 py-2 rounded-full border border-[#1F2421]/15 bg-white text-sm font-medium text-[#1F2421]"
                >
                  Testimonials
                </Link>
                <a
                  href={ALL_INDIA_BRANDING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C84B3B]/35 bg-white text-sm font-medium text-[#C84B3B]"
                >
                  All India Branding
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </nav>

            <div className="shrink-0 bg-white border-t border-[#1F2421]/10 px-5 sm:px-8 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/contact"
                  onClick={closeAllMenus}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors"
                >
                  Request Quote
                </Link>
                <Link
                  to="/portfolio"
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#C84B3B] hover:bg-[#b03c2e] text-white text-sm font-medium transition-colors"
                >
                  Our Portfolio
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold text-[#5A605D]">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="hover:text-[#2E6F56]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
