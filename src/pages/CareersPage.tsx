import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, CheckCircle2, Mail, X } from 'lucide-react';
import { CAREER_OPENINGS, type CareerOpening } from '../data/taarruniData';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';
import { isValidEmail } from '../utils/inquiry';

interface SubmittedApplication {
  name: string;
  email: string;
  portfolio: string;
}

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPortfolio, setApplicantPortfolio] = useState('');
  const [applyError, setApplyError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<SubmittedApplication | null>(null);

  useEffect(() => {
    if (!selectedJob) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedJob(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedJob]);

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || applicantName.trim().length < 2) {
      setApplyError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(applicantEmail)) {
      setApplyError('Please enter a valid email address.');
      return;
    }
    setApplyError('');
    setSubmittedApp({
      name: applicantName.trim(),
      email: applicantEmail.trim(),
      portfolio: applicantPortfolio.trim(),
    });
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPortfolio('');
  };

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Careers at TDS"
        title="“None of Us is as Strong"
        accentWord="as All of Us.”"
        subtitle="Join our Bangalore team of UI engineers, full-stack developers, digital marketers, and multi-city production managers."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        rightSlot={
          <a
            href="mailto:careers@taarruni.com"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors shadow-xs"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            careers@taarruni.com
          </a>
        }
      />

      <section className="py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="mb-12 max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421] mb-3">
              Current Positions ({CAREER_OPENINGS.length} Roles)
            </h2>
            <p className="text-base text-[#5A605D] leading-relaxed">
              We encourage every team member to unleash their creative and technical potential in
              delivering standout results for enterprise and growth-stage clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREER_OPENINGS.map((job, idx) => (
              <RevealOnScroll key={job.role} delay={idx * 0.05}>
                <div className="h-full rounded-3xl border border-[#1F2421]/10 bg-[#FAF9F6] hover:bg-white hover:border-[#2E6F56]/35 hover:shadow-sm transition-all p-7 md:p-9 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2E6F56]">
                        <Briefcase className="w-4 h-4" aria-hidden="true" />
                        Bangalore
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#EBF3EF] text-[#2E6F56] text-xs font-semibold">
                        {job.positions} {job.positions === 1 ? 'Opening' : 'Openings'}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#1F2421] mb-3">
                      {job.role}
                    </h3>
                    <p className="text-sm md:text-base text-[#5A605D] leading-relaxed">
                      {job.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1F2421]/10 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedJob(job);
                        setApplyError('');
                        setSubmittedApp(null);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      Quick Apply
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={`mailto:careers@taarruni.com?subject=${encodeURIComponent(
                        job.emailSubject
                      )}`}
                      className="text-sm font-medium text-[#5A605D] hover:text-[#1F2421] transition-colors"
                    >
                      Email CV Directly →
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Apply Light Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            key="career-apply-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJob(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2421]/25 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white border border-[#1F2421]/12 p-7 md:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1F2421]/10 mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#2E6F56] mb-1">
                    Apply for Role
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#1F2421]">
                    {selectedJob.role}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close application form"
                  className="w-9 h-9 rounded-full border border-[#1F2421]/15 flex items-center justify-center hover:bg-[#FAF9F6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submittedApp ? (
                <div className="py-4 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#2E6F56] mx-auto" aria-hidden="true" />
                  <p className="font-display text-xl font-medium text-[#1F2421]">
                    Application Ready to Send
                  </p>
                  <p className="text-sm text-[#5A605D]">
                    Send your details and attach your updated CV directly to{' '}
                    <span className="font-medium text-[#1F2421]">careers@taarruni.com</span> with
                    subject “{selectedJob.emailSubject}”.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:careers@taarruni.com?subject=${encodeURIComponent(
                        selectedJob.emailSubject
                      )}&body=${encodeURIComponent(
                        `Role: ${selectedJob.role}\nName: ${submittedApp.name}\nEmail: ${submittedApp.email}${
                          submittedApp.portfolio ? `\nPortfolio/LinkedIn: ${submittedApp.portfolio}` : ''
                        }\n\nPlease find my CV attached.`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E6F56] text-white text-sm font-medium hover:bg-[#235743] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Email Application & CV
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} noValidate className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#5A605D] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => {
                        setApplicantName(e.target.value);
                        setApplyError('');
                      }}
                      placeholder="Your name"
                      className="w-full h-11 px-4 rounded-xl border border-[#1F2421]/15 bg-[#FAF9F6] text-sm focus:outline-none focus:bg-white focus:border-[#2E6F56]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#5A605D] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => {
                        setApplicantEmail(e.target.value);
                        setApplyError('');
                      }}
                      placeholder="you@example.com"
                      className="w-full h-11 px-4 rounded-xl border border-[#1F2421]/15 bg-[#FAF9F6] text-sm focus:outline-none focus:bg-white focus:border-[#2E6F56]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#5A605D] mb-1.5">
                      Portfolio / LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={applicantPortfolio}
                      onChange={(e) => setApplicantPortfolio(e.target.value)}
                      placeholder="https://..."
                      className="w-full h-11 px-4 rounded-xl border border-[#1F2421]/15 bg-[#FAF9F6] text-sm focus:outline-none focus:bg-white focus:border-[#2E6F56]"
                    />
                  </div>
                  {applyError && (
                    <p className="text-xs text-[#C84B3B] font-medium">{applyError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full h-11 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors cursor-pointer mt-2"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
