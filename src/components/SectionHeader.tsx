"use client";

import { motion } from "framer-motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  alignment?: "left" | "center";
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  alignment = "center",
}: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${alignment === "center" ? "mx-auto text-center" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-eyebrow">{eyebrow}</span>
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="section-title mt-4"
      >
        {title}
      </motion.h2>
      
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="section-lede mt-5"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
