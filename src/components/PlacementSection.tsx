"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, CheckCircle2, TrendingUp } from "lucide-react";

export default function PlacementSection() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 h-[500px] w-[500px] rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute left-0 bottom-0 translate-y-1/4 -translate-x-1/4 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-3xl" />

      <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Career Support</span>
          <h2 className="section-title mt-4">Dedicated Placement Assistance</h2>
          <p className="section-lede mt-5">
            Our responsibility doesn&apos;t end with training. We actively help our students find the right career opportunities in Chomu, Jaipur, and beyond.
          </p>

          <div className="mt-8 grid gap-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-soft text-primary shadow-sm">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black text-primary">Resume Building</h3>
                <p className="mt-1 text-sm text-on-surface-variant">We help you craft a professional resume highlighting your practical skills.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-soft text-primary shadow-sm">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black text-primary">Interview Preparation</h3>
                <p className="mt-1 text-sm text-on-surface-variant">Mock interviews and technical question banks to boost your confidence.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-soft text-primary shadow-sm">
                <Building2 size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black text-primary">Direct Employer Tie-ups</h3>
                <p className="mt-1 text-sm text-on-surface-variant">We share your profiles directly with our network of CA firms and businesses.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl bg-gradient-primary p-8 shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp size={120} />
          </div>
          
          <div className="relative z-10 text-white">
            <h3 className="text-2xl font-black text-gold">Placement Statistics</h3>
            <p className="mt-2 text-white/80 text-sm">Our track record speaks for itself</p>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="border-l-4 border-gold pl-4">
                <p className="text-4xl font-black">500+</p>
                <p className="text-sm font-bold text-white/70 mt-1">Students Placed</p>
              </div>
              <div className="border-l-4 border-emerald pl-4">
                <p className="text-4xl font-black">85%</p>
                <p className="text-sm font-bold text-white/70 mt-1">Placement Rate</p>
              </div>
              <div className="border-l-4 border-secondary pl-4">
                <p className="text-4xl font-black">200+</p>
                <p className="text-sm font-bold text-white/70 mt-1">Hiring Partners</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <p className="text-4xl font-black">3.5L</p>
                <p className="text-sm font-bold text-white/70 mt-1">Avg Starting Package</p>
              </div>
            </div>

            <div className="mt-10 rounded-lg bg-white/10 backdrop-blur-sm p-4 border border-white/20">
              <p className="text-sm italic text-white/90">
                &quot;ZIXA&apos;s interview preparation sessions gave me the exact confidence I needed to clear my technical round at a leading CA firm in Jaipur.&quot;
              </p>
              <p className="mt-2 text-xs font-bold text-gold">- Recent Batch Graduate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
