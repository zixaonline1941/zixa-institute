"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { teamMembers } from "@/lib/site";

export default function DirectorSection() {
  const director = teamMembers[0]; // Assuming first member is director

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/4 translate-x-1/4 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-[400px] mx-auto lg:mx-0 w-full"
        >
          <div className="absolute inset-0 bg-gradient-gold rounded-2xl rotate-3 scale-105 opacity-20" />
          <div className="absolute inset-0 bg-primary rounded-2xl -rotate-2 scale-105 opacity-10" />
          
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
            <Image
              src={director.image}
              alt={director.name}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="absolute -bottom-6 -right-6 rounded-xl bg-white p-4 shadow-xl border border-outline hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-primary font-black text-xl">
                10+
              </div>
              <div>
                <p className="text-sm font-black text-primary leading-tight">Years of<br/>Experience</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
        >
          <span className="section-eyebrow">Message from the Director</span>
          <h2 className="section-title mt-4">{director.name}</h2>
          <p className="text-xl font-bold text-gold mt-2">{director.role}</p>
          
          <div className="relative mt-8">
            <Quote className="absolute -left-6 -top-4 h-12 w-12 text-gold/20 -z-10" />
            <p className="text-lg leading-relaxed text-on-surface-variant font-medium italic">
              &quot;Our mission at ZIXA is to bridge the gap between academic knowledge and industry requirements. We don&apos;t just teach software; we teach practical workflows that businesses actually use. When our students walk into an interview, they walk in with the confidence of someone who has already done the work.&quot;
            </p>
          </div>
          
          <p className="mt-6 text-base leading-7 text-on-surface-variant">
            {director.bio}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
