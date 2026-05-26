import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CoursesSection from "@/components/CoursesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { absoluteUrl, images } from "@/lib/site";

export const metadata: Metadata = {
  title: "Institute Courses & Training | ZIXA Accounting Chomu",
  description:
    "Explore our job-oriented courses in Tally Prime, GST, Taxation, Advanced Excel, Web Design, and Digital Marketing at ZIXA Accounting Institute.",
  alternates: {
    canonical: absoluteUrl("/institute-services"),
  },
};

export default function InstituteServicesPage() {
  return (
    <>
      <PageHero
        title="Institute Courses"
        description="Practical, industry-aligned training programs designed to make you job-ready from day one."
        imageSrc={images.lab}
        breadcrumbs={[{ label: "Institute Services" }]}
        eyebrow="Our Educational Offerings"
      />
      
      <div className="bg-surface py-16 border-b border-outline">
        <div className="section-shell">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="premium-card p-6 border-t-4 border-t-primary">
              <h3 className="text-xl font-black text-primary">100% Practical</h3>
              <p className="mt-2 text-on-surface-variant">Learn on live data with real-world case studies.</p>
            </div>
            <div className="premium-card p-6 border-t-4 border-t-gold">
              <h3 className="text-xl font-black text-primary">Expert Faculty</h3>
              <p className="mt-2 text-on-surface-variant">Training delivered by working industry professionals.</p>
            </div>
            <div className="premium-card p-6 border-t-4 border-t-secondary">
              <h3 className="text-xl font-black text-primary">Placement Support</h3>
              <p className="mt-2 text-on-surface-variant">Dedicated assistance for jobs and internships.</p>
            </div>
          </div>
        </div>
      </div>

      <CoursesSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
