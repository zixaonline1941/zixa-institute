"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Award, BookOpenCheck, BriefcaseBusiness, UsersRound } from "lucide-react";

const stats = [
  { icon: UsersRound, value: 1500, suffix: "+", label: "Students Trained" },
  { icon: BriefcaseBusiness, value: 500, suffix: "+", label: "Successful Placements" },
  { icon: BookOpenCheck, value: 200, suffix: "+", label: "Business Clients" },
  { icon: Award, value: 5, suffix: "+", label: "Years Experience" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-primary relative overflow-hidden py-16 text-white border-y border-white/10">
      <div className="absolute inset-0 bg-primary/20 pattern-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary" />
      
      <div className="section-shell relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors hover:bg-white/10 hover:border-gold/30"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-gold text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
              <stat.icon size={26} aria-hidden="true" />
            </div>
            <div>
              <p className="text-3xl font-black text-white">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-bold text-gold mt-1 uppercase tracking-wider">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
