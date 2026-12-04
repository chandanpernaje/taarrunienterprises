import PageBanner from '../components/PageBanner';

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Legal & Privacy"
        title="Privacy"
        accentWord="Policy."
        subtitle="Taarruni Design Solutions (TDS) respects your privacy and safeguards every business detail shared with our teams."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-10 xl:px-[100px]">
          <div className="max-w-3xl space-y-6 text-base md:text-lg text-[#5A605D] leading-relaxed">
            <p>
              Contact details submitted through our Quick Contact or Request Quote forms (such as
              name, email address, phone number, service selection, and project requirements) are
              used strictly to communicate with you regarding your requested services and estimates.
            </p>
            <p>
              We do not sell, rent, or distribute client contact records to third parties. Project
              briefs, technical specifications, and brand assets shared during consultation are held
              in confidence.
            </p>
            <p>
              For any privacy inquiry or record update request, please contact{' '}
              <a
                href="mailto:info@taarruni.com"
                className="text-[#2E6F56] font-medium underline underline-offset-4"
              >
                info@taarruni.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
