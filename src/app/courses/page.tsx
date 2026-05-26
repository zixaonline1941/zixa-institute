import type { Metadata } from "next";
import CoursesSection from "@/components/CoursesSection";
import SeoContentSection from "@/components/SeoContentSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accounting, GST, Tally and IT Courses in Chomu Jaipur",
  description:
    "Explore practical courses at ZIXA Accounting Institute in Chomu Jaipur: Tally Prime, GST, Taxation, Payroll, Advanced Excel, MSME Registration, and Digital Marketing.",
  alternates: {
    canonical: absoluteUrl("/courses"),
  },
};

export default function CoursesPage() {
  return (
    <>
      <div className="bg-primary pt-28 text-white">
        <div className="section-shell py-16">
          <span className="section-eyebrow">Courses</span>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Job-oriented accounting and IT courses in Chomu
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/75">
            Choose practical training for Tally Prime, GST, Taxation, Advanced
            Excel, Payroll, business registration, and Digital Marketing.
          </p>
        </div>
      </div>
      <CoursesSection />
      <SeoContentSection />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
