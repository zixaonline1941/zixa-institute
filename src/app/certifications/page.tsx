import { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { absoluteUrl, certificationsList, images } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Certifications | ZIXA Accounting Institute",
  description:
    "Earn industry-recognized certificates in Tally, GST, Advanced Excel, and Digital Marketing from ZIXA Accounting Institute.",
  alternates: {
    canonical: absoluteUrl("/certifications"),
  },
};

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        title="Our Certifications"
        description="Industry-recognized credentials that validate your skills and help you stand out to employers."
        imageSrc={images.certificate}
        breadcrumbs={[{ label: "Certifications" }]}
        eyebrow="Valuable Credentials"
      />
      
      <section className="section-padding bg-surface">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Certificate Programs"
            title="Get Certified by Experts"
            description="Our certificates are awarded upon successful completion of the course and practical assessments."
          />
          
          <div className="mt-16 grid md:grid-cols-2 gap-10">
            {certificationsList.map((cert) => (
              <div key={cert.id} className="premium-card flex flex-col sm:flex-row overflow-hidden group">
                <div className="relative w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-gray-100 border-r border-outline-variant">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover p-2"
                  />
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-gold/10 text-gold rounded-full text-xs font-black mb-3 w-fit">
                    {cert.issuer}
                  </span>
                  <h3 className="text-xl font-black text-primary mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-outline-variant relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
        
        <div className="section-shell relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-eyebrow">Why Certify?</span>
              <h2 className="section-title mt-4">Benefits of Our Certifications</h2>
              <p className="section-lede mt-5 mb-8">
                A certificate from ZIXA is more than just paper; it represents practical hours spent mastering real-world tasks.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Validates your practical skills to potential employers",
                  "Demonstrates your commitment to professional development",
                  "Increases your earning potential in the job market",
                  "Provides a competitive edge over uncertified candidates",
                  "Includes verifiable certificate ID for employer background checks"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={24} className="text-emerald shrink-0" />
                    <span className="text-on-surface font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-gold rounded-2xl rotate-3 scale-105 opacity-20" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <Image
                  src={images.certificate}
                  alt="Students receiving certificates"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-outline hidden sm:flex items-center gap-4">
                <div className="h-16 w-16 bg-gradient-gold rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface-variant">Trusted by</p>
                  <p className="text-2xl font-black text-primary">200+ Firms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
