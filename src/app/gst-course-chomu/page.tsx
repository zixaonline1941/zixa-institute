import type { Metadata } from "next";
import CourseLanding from "@/components/CourseLanding";
import { absoluteUrl, landingPages } from "@/lib/site";

const page = landingPages.gst;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: {
    canonical: absoluteUrl(page.path),
  },
  openGraph: {
    title: page.metaTitle,
    description: page.description,
    url: absoluteUrl(page.path),
    type: "website",
  },
};

export default function GstCourseChomuPage() {
  return <CourseLanding pageKey="gst" />;
}
