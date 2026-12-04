import { ArrowUpRight } from 'lucide-react';
import { ALL_INDIA_BRANDING_URL, assetPath } from '../data/taarruniData';
import { Link } from '../router';
import RevealOnScroll from './RevealOnScroll';
import { StaggeredRollingLabel } from './RollingText';

interface FooterProps {
  showLeadBanner?: boolean;
}

export default function Footer({ showLeadBanner = true }: FooterProps) {
  return (
    <>
      {showLeadBanner && (
        <section className="bg-white py-20 md:py-24 border-t border-[#1F2421]/10">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
            <RevealOnScroll>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-9">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#2E6F56] mb-4">
                    Start a Conversation
                  </p>
                  <p
                    className="font-display font-normal text-[#1F2421] leading-[1.12] tracking-[-0.025em] text-balance"
                    style={{ fontSize: 'clamp(2rem, 4.4vw, 4.5rem)' }}
                  >
                    Share your contact detail{' '}
                    <span className="text-[#5A605D]/65">
                      for Website Designing, Digital Marketing, SEO / SEM, or Custom Web & Software
                      Development.
                    </span>
                  </p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <Link
                    to="/contact"
                    aria-label="Request a Quote"
                    className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm xl:text-base font-medium transition-colors whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <StaggeredRollingLabel text="Request a Quote" revealColor="#ffffff" />
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* Light Grey Corporate Footer (#EAECEF) */}
      <footer className="bg-[#EAECEF] text-[#1F2421] py-16 md:py-20 border-t border-[#1F2421]/10">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#1F2421]/12">
            {/* Brand + Corporate Emblem */}
            <div className="md:col-span-4 flex flex-col justify-between gap-8">
              <div>
                <Link
                  to="/"
                  className="inline-block bg-white rounded-xl border border-[#1F2421]/10 px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56]"
                >
                  <img
                    src={assetPath('images/taarruni_logo.png')}
                    alt="Taarruni Design Solutions"
                    className="h-9 w-auto object-contain"
                  />
                </Link>
                <p className="mt-5 text-sm text-[#4A504D] leading-relaxed max-w-sm">
                  Taarruni Design Solutions (TDS) is a focused Marketing Solutions and IT Solutions
                  company incorporated in 2005 at Bangalore, helping businesses establish, grow,
                  and scale worldwide.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href="http://discovery.ariba.com/profile/AN01045665902"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#1F2421]/12 text-[11px] font-medium text-[#1F2421] hover:border-[#2E6F56] hover:text-[#2E6F56] transition-colors"
                  >
                    Ariba Discovery Verified
                  </a>
                  <a
                    href="https://www.nsrcel.org/start-up/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#1F2421]/12 text-[11px] font-medium text-[#1F2421] hover:border-[#C84B3B] hover:text-[#C84B3B] transition-colors"
                  >
                    NSRCEL · IIM Bangalore
                  </a>
                </div>
              </div>

              <svg
                aria-hidden="true"
                width="84"
                height="112"
                viewBox="0 0 180 240"
                fill="none"
                className="opacity-15 hidden md:block"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 0H60V60H0V0ZM120 120V60H60V120H0V180H60V120H120ZM180 180V120H120V180V240H180V180Z"
                  fill="#1F2421"
                />
              </svg>
            </div>

            {/* Services Links */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C84B3B] mb-5">
                Services
              </p>
              <ul className="space-y-3 text-sm text-[#1F2421]/85">
                <li>
                  <Link
                    to="/services/marketing"
                    className="hover:text-[#2E6F56] transition-colors"
                  >
                    Marketing Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/it-solutions"
                    className="hover:text-[#2E6F56] transition-colors"
                  >
                    IT Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/marketing?sub=Digital%20Marketing%20%26%20Website%20Designing"
                    className="hover:text-[#2E6F56] transition-colors"
                  >
                    Website Designing & SEO
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/it-solutions?sub=Web%20Application%20%26%20Application%20Development"
                    className="hover:text-[#2E6F56] transition-colors"
                  >
                    Web & App Development
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="font-medium text-[#2E6F56] hover:underline">
                    All Services →
                  </Link>
                </li>
                <li className="pt-1">
                  <a
                    href={ALL_INDIA_BRANDING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#C84B3B] hover:underline"
                  >
                    All India Branding
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E6F56] mb-5">
                Quick Links
              </p>
              <ul className="space-y-3 text-sm text-[#1F2421]/85">
                <li>
                  <Link to="/" className="hover:text-[#2E6F56] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#2E6F56] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-[#2E6F56] transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className="hover:text-[#2E6F56] transition-colors">
                    Clients
                  </Link>
                </li>
                <li>
                  <Link to="/process" className="hover:text-[#2E6F56] transition-colors">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="hover:text-[#2E6F56] transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#2E6F56] transition-colors">
                    Blog & Insights
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#2E6F56] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#2E6F56] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Head Office & USA Office */}
            <div className="md:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C84B3B]">
                Contact Us
              </p>
              <div className="text-sm text-[#4A504D] space-y-3">
                <p>
                  <strong className="text-[#1F2421] font-medium">Head Office:</strong> Taarruni
                  Design Solutions, No. 67/1-1, “PRAVARA”, H.B. Samaja Road, Basavanagudi,
                  Bangalore – 560004
                </p>
                <p>
                  <strong className="text-[#1F2421] font-medium">USA Office:</strong> Taarruni,
                  C/o. Izen Ai Inc, 4556 Fernandez Street, Union City, CA 94587, USA
                </p>
                <p className="tabular-nums">
                  <strong className="text-[#1F2421] font-medium">Phone:</strong>{' '}
                  <a href="tel:+918026561646" className="hover:text-[#2E6F56] transition-colors">
                    +91 80 26561646
                  </a>
                  ,{' '}
                  <a href="tel:+919880477344" className="hover:text-[#2E6F56] transition-colors">
                    +91 98804 77344
                  </a>
                </p>
                <p>
                  <strong className="text-[#1F2421] font-medium">Email:</strong>{' '}
                  <a
                    href="mailto:info@taarruni.com"
                    className="text-[#1F2421] hover:text-[#2E6F56] transition-colors underline underline-offset-4"
                  >
                    info@taarruni.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A504D]">
            <p>Copyright © 2026 Taarruni Design Solutions. All rights reserved.</p>
            <p>Bangalore · Kolkata · California</p>
          </div>
        </div>
      </footer>
    </>
  );
}
