"use client";

import { motion } from "framer-motion";
import {
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  Presentation,
  UsersRound,
} from "lucide-react";

const features = [
  {
    icon: CheckCircle2,
    title: "100% Practical Training",
    desc: "Practice on real accounting workflows, GST cases, Excel reports, and business documents.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    desc: "Learn from trainers who understand accounting, taxation, IT, and local business needs.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Job-Oriented Courses",
    desc: "Course structure focuses on skills used in offices, CA firms, and Jaipur businesses.",
  },
  {
    icon: UsersRound,
    title: "Small Batch Size",
    desc: "Focused attention, guided practice, and regular doubt clearing for every student.",
  },
  {
    icon: ClipboardList,
    title: "Industry Relevant Syllabus",
    desc: "Updated content for Tally Prime, GST, taxation, payroll, Excel, and digital marketing.",
  },
  {
    icon: Presentation,
    title: "Live Project Work",
    desc: "Hands-on assignments help learners build practical confidence before interviews.",
  },
  {
    icon: Award,
    title: "Certificate Provided",
    desc: "Receive certification after course completion to strengthen your profile.",
  },
  {
    icon: Lightbulb,
    title: "Interview Preparation Support",
    desc: "Resume guidance, interview questions, and career counseling for admissions and jobs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-surface">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title mt-4">Built for Real Career Growth</h2>
          <p className="section-lede mt-5">
            ZIXA Accounting Institute combines practical teaching, small-batch
            attention, and career support for learners in Chomu, Jaipur, and
            nearby Rajasthan areas.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.38, delay: index * 0.035 }}
              className="premium-card p-5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-gold">
                <feature.icon size={25} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-black text-primary">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
