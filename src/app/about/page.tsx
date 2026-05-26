import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutSection from "@/components/AboutSection";
import MissionVisionSection from "@/components/MissionVisionSection";
import DirectorSection from "@/components/DirectorSection";
import TimelineSection from "@/components/TimelineSection";
import TeamSection from "@/components/TeamSection";
import StatsSection from "@/components/StatsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import InstituteCertifications from "@/components/InstituteCertifications";
import StudentSuccessSection from "@/components/StudentSuccessSection";
import CTASection from "@/components/CTASection";
import { absoluteUrl, images } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | ZIXA Accounting Institute Chomu Jaipur",
  description:
    "Learn about ZIXA Accounting Institute, an ISO 9001:2015 Certified & Udyam Registered Institute, our mission, vision, expert faculty, and our journey in providing the best accounting and IT education in Chomu Jaipur.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ISO 9001:2015 Certified & Udyam Registered Institute"
        title="About ZIXA Institute"
        description="An ISO 9001:2015 Certified & Udyam Registered Institute empowering students and businesses in Chomu, Jaipur with practical skills and professional services since 2019."
        imageSrc={images.classroom}
        breadcrumbs={[{ label: "About Us" }]}
      />
      <AboutSection />
      <MissionVisionSection />
      <DirectorSection />
      <TimelineSection />
      <StatsSection />
      <TeamSection />
      <InstituteCertifications />
      <WhyChooseUs />
      <StudentSuccessSection />
      <CTASection />
    </>
  );
}
