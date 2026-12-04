import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/taarruniData';
import { Link } from '../router';
import PageBanner from '../components/PageBanner';
import RevealOnScroll from '../components/RevealOnScroll';

export default function ProcessPage() {
  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Our Process"
        title="Structured execution,"
        accentWord="fault-free delivery."
        subtitle="Taarruni Design Solutions follows a disciplined 5-stage workflow across website designing, digital marketing, web application development, and custom software."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]}
        rightSlot={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors shadow-xs"
          >
            Start Your Project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="space-y-6">
            {PROCESS_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 0.06}>
                <div className="rounded-3xl border border-[#1F2421]/10 bg-[#FAF9F6] hover:bg-white hover:border-[#2E6F56]/35 hover:shadow-sm transition-all p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-center">
                  <div className="lg:col-span-2 flex items-center gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-white border border-[#1F2421]/12 font-mono text-base font-bold text-[#C84B3B] flex items-center justify-center shadow-2xs">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#5A605D] lg:hidden">
                      Stage {item.step}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <h2 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421]">
                      {item.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="text-base text-[#5A605D] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={0.15}>
            <div className="mt-14 rounded-3xl bg-[#EBF3EF] border border-[#2E6F56]/20 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2E6F56]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Single Point of Contact</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1F2421]">
                  Ready to move from discovery to launch?
                </h3>
                <p className="text-sm md:text-base text-[#5A605D]">
                  Share your requirements and receive a structured timeline and estimate from our
                  Bangalore marketing & software engineering teams.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E6F56] hover:bg-[#235743] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                Request Project Proposal
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
