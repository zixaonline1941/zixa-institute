"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  Boxes,
  Calculator,
  FileSpreadsheet,
  Megaphone,
  ReceiptText,
  UsersRound,
  Monitor,
  Code,
  Palette,
  Laptop,
  FileText,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { courses } from "@/lib/site";

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  receipt: ReceiptText,
  boxes: Boxes,
  users: UsersRound,
  badge: BadgeCheck,
  spreadsheet: FileSpreadsheet,
  megaphone: Megaphone,
  monitor: Monitor,
  code: Code,
  palette: Palette,
  laptop: Laptop,
  "file-text": FileText,
};

const categories = ["All", "Accounting", "IT", "Business"];

export default function CoursesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = activeCategory === "All" 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <section id="courses" className="section-padding bg-surface">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Job-Oriented Programs</span>
          <h2 className="section-title mt-4">Industry Ready Career Courses</h2>
          <p className="section-lede mt-5">
            Learn practical skills with real case studies. Choose from our specialized accounting, business, and IT courses.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              suppressHydrationWarning
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-on-surface-variant border border-outline hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => {
              const Icon = iconMap[course.icon] || Calculator;

              return (
                <motion.article
                  key={course.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="premium-card group flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold text-primary shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Icon size={28} aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-black text-primary border border-primary/10">
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-black leading-tight text-primary group-hover:text-gold transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-on-surface-variant line-clamp-2">
                    {course.description}
                  </p>

                  <div className="mt-5 space-y-2 flex-grow">
                    {course.highlights.slice(0, 2).map((highlight, idx) => (
                      <div key={idx} className="flex gap-2 items-start text-xs font-bold text-on-surface">
                        <CheckCircle2 size={14} className="text-emerald shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 pb-5 border-b border-outline">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-white">
                      {course.level}
                    </span>
                    <span className="rounded-full border border-outline px-3 py-1 text-xs font-extrabold text-primary">
                      Certificate
                    </span>
                  </div>

                  <div className="pt-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-on-surface-variant uppercase">Fees</p>
                      <p className="text-sm font-black text-primary">{course.fees}</p>
                    </div>
                    <Link
                      href={course.href}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md transition-transform hover:scale-110 group-hover:bg-gold group-hover:text-primary"
                      aria-label={`View details for ${course.shortTitle}`}
                    >
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-12 flex justify-center">
          <Link href="/institute-services" className="btn-primary">
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
