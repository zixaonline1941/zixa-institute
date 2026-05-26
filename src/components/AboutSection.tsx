"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2, GraduationCap, UsersRound } from "lucide-react";
import { images } from "@/lib/site";

const pillars = [
  {
    icon: GraduationCap,
    title: "Real Industry Skills",
    text: "Practical accounting, taxation, business, and IT training for students, job seekers, and professionals.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career-Oriented Learning",
    text: "Live projects, client-style assignments, and interview preparation for job-ready confidence.",
  },
  {
    icon: UsersRound,
    title: "Small Batch Focus",
    text: "Personal attention, doubt solving, and guided practice for learners from Chomu and Jaipur areas.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-surface">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative min-h-[340px] overflow-hidden rounded-lg"
        >
          <Image
            src={images.classroom}
            alt="Practical accounting classroom at ZIXA Accounting Institute Chomu Jaipur"
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-primary/88 p-5 text-white">
            <p className="flex items-center gap-2 text-sm font-extrabold text-gold">
              <CheckCircle2 size={18} aria-hidden="true" />
              Practical training with certification
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <span className="section-eyebrow">About ZIXA</span>
          <h2 className="section-title mt-4">
            Best Accounting Institute in Chomu Jaipur
          </h2>
          <div className="mt-6 space-y-4 section-lede">
            <p>
              ZIXA Accounting Institute provides practical Accounting, Taxation,
              Business, and IT training programs designed for students, job
              seekers, and business professionals.
            </p>
            <p>
              Our courses focus on real-world industry skills with practical
              training, live projects, and career-oriented learning to help
              students become job-ready in Chomu, Jaipur, and Rajasthan.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="premium-card p-4">
                <pillar.icon className="mb-4 text-gold" size={28} aria-hidden="true" />
                <h3 className="text-base font-black text-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
