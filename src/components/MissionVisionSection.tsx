"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Compass } from "lucide-react";
import { images } from "@/lib/site";

export default function MissionVisionSection() {
  return (
    <section className="section-padding bg-surface-deep text-white relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay"
        style={{ backgroundImage: `url(${images.hero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      
      <div className="section-shell relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-eyebrow !border-gold/30 !bg-gold/10 !text-gold">Our Core Purpose</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-4">Mission, Vision & Values</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-8 flex flex-col items-center text-center group"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-primary transition-all duration-300">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4">Our Mission</h3>
            <p className="text-white/80 leading-relaxed">
              To provide high-quality, practical skill-based education that bridges the gap between academic learning and industry requirements, empowering students to secure meaningful employment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-dark p-8 flex flex-col items-center text-center group"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 text-secondary mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
              <Lightbulb size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4">Our Vision</h3>
            <p className="text-white/80 leading-relaxed">
              To be the most trusted and preferred institution in Rajasthan for accounting, taxation, and IT education, recognized for producing job-ready professionals who drive business success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-dark p-8 flex flex-col items-center text-center group"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 mb-6 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
              <Compass size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4">Our Core Values</h3>
            <ul className="text-white/80 leading-relaxed space-y-2 text-left">
              <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Practical Excellence</li>
              <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Student First Approach</li>
              <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Integrity in Business</li>
              <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Continuous Learning</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
