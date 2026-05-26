import HeroSection from "@/components/HeroSection";
import BusinessServicesPreview from "@/components/BusinessServicesPreview";
import PlacementSection from "@/components/PlacementSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import CoursesSection from "@/components/CoursesSection";
import WhyChooseUs from "@/components/WhyChooseUs";

import StudentSuccessSection from "@/components/StudentSuccessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import InquirySection from "@/components/InquirySection";
import CTASection from "@/components/CTASection";
import { absoluteUrl, courses, localBusinessSchema, toJsonLd } from "@/lib/site";

const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: courses.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(course.href),
    name: course.title,
    description: course.description,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which is the best accounting institute in Chomu Jaipur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ZIXA Accounting Institute offers practical Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses for students and job seekers in Chomu Jaipur.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide Tally Prime with GST training?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The Tally Prime course includes GST billing, inventory, returns, payroll, and practical accounting reports.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(courseListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }}
      />
      <HeroSection />
      <StatsSection />
      <BusinessServicesPreview />
      <CoursesSection />
      <PlacementSection />
      <AboutSection />
      <WhyChooseUs />

      <StudentSuccessSection />
      <TestimonialsSection />
      <FAQSection />
      <InquirySection />
      <CTASection />
    </>
  );
}
