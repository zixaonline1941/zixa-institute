import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import AdmissionForm from "@/components/AdmissionForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  absoluteUrl,
  courses,
  directionsUrl,
  images,
  institute,
  landingPages,
  localBusinessSchema,
  phoneHref,
  toJsonLd,
  whatsappHref,
} from "@/lib/site";

type LandingKey = keyof typeof landingPages;

export default function CourseLanding({ pageKey }: { pageKey: LandingKey }) {
  const page = landingPages[pageKey];
  const course =
    courses.find((item) => item.slug === page.courseSlug) ?? courses[0];

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: page.title,
    description: page.description,
    url: absoluteUrl(page.path),
    provider: {
      "@type": "EducationalOrganization",
      name: institute.name,
      url: absoluteUrl("/"),
      telephone: `+91${institute.phonePrimary}`,
    },
    areaServed: ["Chomu", "Jaipur", "Rajasthan"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(courseSchema) }}
      />

      <article>
        <section className="relative min-h-[72vh] overflow-hidden bg-primary pt-28 text-white">
          <Image
            src={images.hero}
            alt={`${page.title} at ZIXA Accounting Institute Chomu Jaipur`}
            fill
            sizes="100vw"
            className="object-cover opacity-[0.34]"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-primary/80" />
          <div className="section-shell relative z-10 grid min-h-[calc(72vh-7rem)] content-center py-16">
            <div className="max-w-4xl">
              <span className="section-eyebrow">
                <ShieldCheck size={16} aria-hidden="true" />
                {page.keyword}
              </span>
              <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 md:text-lg">
                {page.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/#inquiry" className="btn-gold">
                  Enroll Now
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a href={phoneHref(institute.phonePrimary)} className="btn-outline">
                  <Phone size={18} aria-hidden="true" />
                  Call +91 {institute.phonePrimary}
                </a>
                <a
                  href={whatsappHref(`Hello ZIXA, I want details for ${page.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-black text-[#053b27] shadow-lg shadow-[#25D366]/20 transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon size={19} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface">
          <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.86fr]">
            <div className="premium-card p-6 md:p-8">
              <span className="section-eyebrow">Course Details</span>
              <h2 className="mt-4 text-3xl font-black leading-tight text-primary md:text-4xl">
                Practical training at ZIXA Chomu Jaipur
              </h2>
              <p className="mt-4 text-base leading-8 text-on-surface-variant">
                This program is designed for students, job seekers, and business
                professionals who want practical skills for accounting, taxation,
                IT, and local business support in Chomu and Jaipur.
              </p>
              <div className="mt-7 grid gap-3">
                {course.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex gap-3 rounded-lg border border-outline bg-white p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-emerald"
                      size={20}
                      aria-hidden="true"
                    />
                    <p className="text-sm font-bold leading-6 text-on-surface">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="premium-card p-6 md:p-8">
              <BookOpenCheck className="text-gold" size={36} aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-black text-primary">
                {course.title}
              </h2>
              <div className="mt-5 grid gap-3 text-sm font-extrabold text-primary">
                <p className="rounded-lg bg-surface p-3">
                  Duration: {course.duration}
                </p>
                <p className="rounded-lg bg-surface p-3">
                  Level: {course.level}
                </p>
                <p className="rounded-lg bg-surface p-3">
                  Location: Chomu, Jaipur, Rajasthan
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a href={phoneHref(institute.phonePrimary)} className="btn-primary">
                  <Phone size={18} aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-outline bg-white px-5 font-extrabold text-primary transition-colors hover:border-gold"
                >
                  <MapPin size={18} aria-hidden="true" />
                  Visit Center
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-start">
            <div>
              <span className="section-eyebrow">Admission Help</span>
              <h2 className="section-title mt-4">
                Talk to a counselor today
              </h2>
              <p className="section-lede mt-5">
                Book free counseling for {page.title}. Our team will help you
                choose the right course, batch timing, and practical learning
                path.
              </p>
            </div>
            <div className="premium-card p-5 md:p-8">
              <AdmissionForm />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
