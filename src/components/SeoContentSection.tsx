import { CheckCircle2 } from "lucide-react";

const learningItems = [
  "Tally Prime with GST",
  "Income Tax & GST Filing",
  "Payroll & HR Management",
  "Advanced Excel",
  "Digital Marketing",
  "MSME & Company Registration",
];

export default function SeoContentSection() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <span className="section-eyebrow">SEO Focus</span>
          <h2 className="section-title mt-4">
            Best Accounting Classes in Chomu Jaipur
          </h2>
        </div>
        <div className="section-lede">
          <p className="font-bold text-primary">
            Looking for the best accounting institute in Chomu Jaipur?
          </p>
          <p className="mt-4">
            ZIXA Accounting Institute provides industry-oriented accounting and
            IT training programs with practical learning, live projects, and
            expert faculty support.
          </p>
          <p className="mt-4">
            Our mission is to provide career-focused training for students and
            working professionals in Chomu and nearby Jaipur areas.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {learningItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-outline bg-surface p-3 text-sm font-extrabold text-primary"
              >
                <CheckCircle2 className="text-emerald" size={19} aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
