"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { teamMembers } from "@/lib/site";

export default function TeamSection() {
  const team = teamMembers.slice(1); // Exclude director

  return (
    <section className="section-padding bg-surface border-t border-outline-variant">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Expert Faculty"
          title="Learn from Industry Professionals"
          description="Our trainers aren't just teachers; they are experienced professionals who understand real business workflows and accounting standards."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="premium-card group overflow-hidden"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-surface-muted">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              
              <div className="p-6 text-center">
                <h3 className="text-xl font-black text-primary">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-gold">{member.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-on-surface-variant line-clamp-3">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
