"use client";

import { motion } from "framer-motion";
import { Flag, Award, Building2, Users } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const milestones = [
  {
    year: "2019",
    title: "The Beginning",
    description: "ZIXA Accounting Institute was founded with a vision to provide practical accounting training to local youth.",
    icon: Flag,
  },
  {
    year: "2021",
    title: "Expansion of Courses",
    description: "Introduced advanced IT, Digital Marketing, and Web Design courses to meet growing digital demands.",
    icon: Award,
  },
  {
    year: "2022",
    title: "Business Services Launch",
    description: "Started providing GST, ITR, and accounting services directly to businesses in Chomu and Jaipur.",
    icon: Building2,
  },
  {
    year: "2023",
    title: "Milestone Achieved",
    description: "Successfully trained over 1000+ students and facilitated 300+ direct placements in reputable firms.",
    icon: Users,
  },
];

export default function TimelineSection() {
  return (
    <section className="section-padding bg-surface overflow-hidden">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Our Journey"
          title="The Story of ZIXA"
          description="From a small classroom to a leading educational and business service provider."
        />

        <div className="mt-20 relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-gold via-primary/20 to-gold -translate-x-1/2 rounded-full" />

          {milestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            const Icon = milestone.icon;

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center mb-16 md:mb-24 last:mb-0 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-12 h-12 -translate-x-1/2 rounded-full bg-white border-4 border-gold flex items-center justify-center shadow-lg z-10">
                  <Icon size={20} className="text-primary" />
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? "md:pl-16" : "md:pr-16 text-left md:text-right"}`}>
                  <div className="premium-card p-6 relative">
                    {/* Arrow */}
                    <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white border-t border-r border-outline-variant transform rotate-45 ${
                      isEven ? "-left-2 -border-l -border-b border-t-0 border-r-0" : "-right-2 border-t border-r border-b-0 border-l-0"
                    }`} />
                    
                    <span className="inline-block py-1 px-3 rounded-full bg-gold/10 text-gold font-black text-sm mb-3">
                      {milestone.year}
                    </span>
                    <h3 className="text-xl font-black text-primary">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
