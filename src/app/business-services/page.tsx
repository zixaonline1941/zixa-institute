import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BusinessServiceCard from "@/components/BusinessServiceCard";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { absoluteUrl, businessServices, images } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Accounting & Taxation Services | ZIXA Chomu",
  description:
    "Professional GST Registration, ITR Filing, MSME Registration, and Accounting services for businesses in Chomu and Jaipur.",
  alternates: {
    canonical: absoluteUrl("/business-services"),
  },
};

export default function BusinessServicesPage() {
  return (
    <>
      <PageHero
        title="Business Services"
        description="Reliable and accurate taxation, registration, and accounting solutions for your growing business."
        imageSrc={images.workshop}
        breadcrumbs={[{ label: "Business Services" }]}
        eyebrow="Expert Business Solutions"
      />
      
      <section className="section-padding bg-surface">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Our Expertise"
            title="Comprehensive Services for Your Business"
            description="We handle your compliance and accounting so you can focus on growing your business."
          />
          
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {businessServices.map((service, index) => (
              <BusinessServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary text-white border-y border-white/10 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay"
          style={{ backgroundImage: `url(${images.hero})` }}
        />
        <div className="section-shell relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black md:text-5xl text-white">Why Choose ZIXA for Your Business?</h2>
            <div className="mt-12 grid sm:grid-cols-3 gap-8 text-left">
              <div className="glass-dark p-6 border-t-4 border-t-gold">
                <h3 className="text-xl font-bold text-gold mb-3">Accuracy</h3>
                <p className="text-white/80">Precise accounting and error-free tax filing to keep you compliant.</p>
              </div>
              <div className="glass-dark p-6 border-t-4 border-t-secondary">
                <h3 className="text-xl font-bold text-secondary-container mb-3">Timeliness</h3>
                <p className="text-white/80">Never miss a deadline with our proactive approach to returns and filings.</p>
              </div>
              <div className="glass-dark p-6 border-t-4 border-t-emerald-400">
                <h3 className="text-xl font-bold text-emerald-400 mb-3">Confidentiality</h3>
                <p className="text-white/80">Your financial data is completely secure and treated with utmost privacy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
