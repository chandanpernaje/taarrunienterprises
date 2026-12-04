import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ALL_INDIA_BRANDING_URL, CONTACT_SERVICE_OPTIONS, OFFICES } from '../data/taarruniData';
import { useRouter } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';
import { StaggeredRollingLabel } from '../components/RollingText';
import {
  buildInquiryHandoffUrls,
  validateInquiry,
  type InquiryPayload,
} from '../utils/inquiry';

function resolveServiceOption(param: string | null): string {
  if (
    param &&
    (CONTACT_SERVICE_OPTIONS as readonly string[]).includes(param)
  ) {
    return param;
  }
  return CONTACT_SERVICE_OPTIONS[0];
}

export default function ContactPage() {
  const { location } = useRouter();
  const initialService = resolveServiceOption(location.search.get('service'));

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(initialService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryPayload | null>(null);

  useEffect(() => {
    const param = location.search.get('service');
    if (param) {
      setService(resolveServiceOption(param));
      setSubmittedInquiry(null);
    }
  }, [location.search]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payload: InquiryPayload = { name, email, phone, service, message };
    const nextErrors = validateInquiry(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedInquiry(payload);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const handoff = submittedInquiry ? buildInquiryHandoffUrls(submittedInquiry) : null;

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Contact & Request Quote"
        title="Let’s build something"
        accentWord="measurable together."
        subtitle="Share your contact detail for Website Designing, Digital Marketing, SEO / SEM, Web Applications, CMS, E-Commerce, or Custom Software."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-[#FAF9F6] py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column: Direct contacts & global offices */}
            <div className="lg:col-span-5 space-y-8">
              <RevealOnScroll>
                <div className="bg-white rounded-3xl border border-[#1F2421]/10 p-7 sm:p-9 space-y-6 shadow-2xs">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#2E6F56] mb-2">
                      Direct Channels
                    </p>
                    <h2 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421] mb-3">
                      Reach our leadership & offices
                    </h2>
                    <p className="text-sm md:text-base text-[#5A605D] leading-relaxed">
                      For project estimates or investment opportunities, reach out by phone, email,
                      or WhatsApp.
                    </p>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-[#1F2421]/10">
                    {OFFICES.map((office) => (
                      <div key={office.label} className="space-y-1.5">
                        <h3 className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-[#2E6F56]">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          <span>{office.label}</span>
                        </h3>
                        <p className="text-sm text-[#1F2421]/85 leading-relaxed">
                          {office.address}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#5A605D] pt-1">
                          {office.phones.map((p) => (
                            <a
                              key={p}
                              href={`tel:${p.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1.5 hover:text-[#2E6F56] transition-colors tabular-nums"
                            >
                              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                              {p}
                            </a>
                          ))}
                          <a
                            href={`mailto:${office.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#2E6F56] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            {office.email}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#1F2421]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A605D]">
                    <span>Need pan-India signage or offline branding?</span>
                    <a
                      href={ALL_INDIA_BRANDING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#C84B3B] hover:underline"
                    >
                      allindiabranding.com
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            {/* Right column: Full Request Quote Form */}
            <div className="lg:col-span-7">
              <RevealOnScroll delay={0.08}>
                <div className="bg-white rounded-3xl border border-[#1F2421]/10 p-7 sm:p-10 md:p-12 shadow-2xs">
                  {submittedInquiry && handoff ? (
                    <div className="py-8 space-y-5">
                      <div className="flex items-center gap-3 text-[#2E6F56]">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                        <span className="font-display text-2xl font-medium text-[#1F2421]">
                          Thank you — your inquiry is ready to send.
                        </span>
                      </div>
                      <p className="text-base text-[#5A605D] leading-relaxed">
                        Send your prepared inquiry for{' '}
                        <span className="text-[#1F2421] font-medium">{submittedInquiry.service}</span>{' '}
                        directly to our team via email or WhatsApp, or call our Bangalore head
                        office at <span className="tabular-nums text-[#1F2421]">+91 80 26561646</span>{' '}
                        or <span className="tabular-nums text-[#1F2421]">+91 98804 77344</span>.
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={handoff.mailtoUrl}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E6F56] text-white text-sm font-medium hover:bg-[#235743] transition-colors"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          Send via Email
                        </a>
                        <a
                          href={handoff.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white text-sm font-medium hover:bg-[#1fb658] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          Send via WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedInquiry(null)}
                          className="px-6 py-3 rounded-full border border-[#1F2421]/18 bg-white text-[#1F2421] text-sm font-medium hover:border-[#2E6F56] hover:text-[#2E6F56] transition-colors cursor-pointer"
                        >
                          Edit or Send Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <label
                            htmlFor="page-contact-name"
                            className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2"
                          >
                            Name *
                          </label>
                          <input
                            id="page-contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              setErrors((prev) => ({ ...prev, name: '' }));
                            }}
                            placeholder="Your full name"
                            className="w-full bg-transparent border-0 border-b border-[#1F2421]/20 pb-3 text-lg md:text-xl font-normal text-[#1F2421] placeholder:text-[#5A605D]/45 focus:border-[#2E6F56] focus:outline-none transition-colors"
                          />
                          {errors.name && (
                            <p className="mt-2 text-xs text-[#C84B3B] font-medium">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="page-contact-email"
                            className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2"
                          >
                            Email *
                          </label>
                          <input
                            id="page-contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setErrors((prev) => ({ ...prev, email: '' }));
                            }}
                            placeholder="you@company.com"
                            className="w-full bg-transparent border-0 border-b border-[#1F2421]/20 pb-3 text-lg md:text-xl font-normal text-[#1F2421] placeholder:text-[#5A605D]/45 focus:border-[#2E6F56] focus:outline-none transition-colors"
                          />
                          {errors.email && (
                            <p className="mt-2 text-xs text-[#C84B3B] font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <label
                            htmlFor="page-contact-phone"
                            className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2"
                          >
                            Phone *
                          </label>
                          <input
                            id="page-contact-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setErrors((prev) => ({ ...prev, phone: '' }));
                            }}
                            placeholder="+91 98804 77344"
                            className="w-full bg-transparent border-0 border-b border-[#1F2421]/20 pb-3 text-lg md:text-xl font-normal text-[#1F2421] placeholder:text-[#5A605D]/45 focus:border-[#2E6F56] focus:outline-none transition-colors tabular-nums"
                          />
                          {errors.phone && (
                            <p className="mt-2 text-xs text-[#C84B3B] font-medium">{errors.phone}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="page-contact-service"
                            className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2"
                          >
                            Services
                          </label>
                          <select
                            id="page-contact-service"
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className="w-full bg-white border-0 border-b border-[#1F2421]/20 pb-3 text-lg md:text-xl font-normal text-[#1F2421] focus:border-[#2E6F56] focus:outline-none transition-colors cursor-pointer"
                          >
                            {CONTACT_SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-white text-[#1F2421]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="page-contact-message"
                          className="block text-xs uppercase tracking-widest text-[#5A605D] mb-2"
                        >
                          Project Details *
                        </label>
                        <textarea
                          id="page-contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            setErrors((prev) => ({ ...prev, message: '' }));
                          }}
                          placeholder="Tell us about your project timeline, locations, or goals"
                          className="w-full bg-transparent border-0 border-b border-[#1F2421]/20 pb-3 text-lg md:text-xl font-normal text-[#1F2421] placeholder:text-[#5A605D]/45 focus:border-[#2E6F56] focus:outline-none transition-colors resize-none"
                        />
                        {errors.message && (
                          <p className="mt-2 text-xs text-[#C84B3B] font-medium">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          aria-label="Submit Request"
                          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2E6F56] text-white text-sm font-semibold uppercase tracking-wider hover:bg-[#235743] transition-colors duration-200 cursor-pointer shadow-xs"
                        >
                          <StaggeredRollingLabel text="Submit Request" revealColor="#ffffff" />
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
