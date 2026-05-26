import type { MetadataRoute } from "next";
import { absoluteUrl, courses } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Core pages
  const corePages = [
    "",
    "/about",
    "/contact",
    "/institute-services",
    "/business-services",
    "/certifications",
    "/testimonials"
  ].map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Course SEO pages
  const coursePages = courses.map((course) => ({
    url: absoluteUrl(course.href),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Remove duplicates based on URL (since multiple courses might point to same href placeholder initially)
  const uniqueCoursePages = Array.from(new Map(coursePages.map(item => [item.url, item])).values());

  return [...corePages, ...uniqueCoursePages];
}
