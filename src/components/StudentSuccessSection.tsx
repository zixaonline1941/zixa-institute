import Image from "next/image";
import { ArrowRight, FileCheck2, Laptop, Target } from "lucide-react";
import { images } from "@/lib/site";

const steps = [
  {
    icon: Laptop,
    title: "Practice on Tools",
    text: "Students practice Tally Prime, GST portals, Excel sheets, and accounting reports.",
  },
  {
    icon: FileCheck2,
    title: "Build Work Samples",
    text: "Assignments and live projects create proof of practical skill for interviews.",
  },
  {
    icon: Target,
    title: "Prepare for Jobs",
    text: "Resume guidance and interview preparation help learners speak with confidence.",
  },
];

export default function StudentSuccessSection() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-center">
        <div>
          <span className="section-eyebrow">Student Success</span>
          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            From classroom practice to career confidence
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
            ZIXA helps students move beyond theory with real accounting entries,
            tax filing practice, Excel dashboarding, and guided career support
            for Chomu and Jaipur job markets.
          </p>
          <div className="mt-8 grid gap-4">
            {steps.map((step) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-lg border border-white/10 bg-white/[0.07] p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold text-primary">
                  <step.icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-black text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/70">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-lg">
          <Image
            src={images.mentoring}
            alt="Mentor guiding ZIXA Accounting Institute student in Chomu Jaipur"
            fill
            sizes="(max-width: 1024px) 100vw, 500px"
            className="object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 rounded-lg bg-white p-5 text-primary shadow-2xl">
            <p className="flex items-center gap-2 text-sm font-black text-secondary">
              Career-focused training
              <ArrowRight size={17} aria-hidden="true" />
            </p>
            <p className="mt-2 text-2xl font-black">
              Practical skill + certificate + interview support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
