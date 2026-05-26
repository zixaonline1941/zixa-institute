"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

type PageHeroProps = {
  title: string;
  description: string;
  eyebrow?: string;
  imageSrc: string;
  breadcrumbs: { label: string; href?: string }[];
};

export default function PageHero({
  title,
  description,
  eyebrow,
  imageSrc,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center pt-20 overflow-hidden bg-primary text-white">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority
          className="object-cover opacity-[0.25]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
      </div>

      <div className="section-shell relative z-10 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {/* Breadcrumbs */}
          <nav className="mb-6 flex items-center flex-wrap gap-2 text-sm font-bold text-white/60">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <ChevronRight size={14} />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gold transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          {eyebrow && (
            <span className="section-eyebrow mb-4 !border-gold/30 !bg-gold/10 !text-gold backdrop-blur-sm">
              {eyebrow}
            </span>
          )}

          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-6 text-base font-medium leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade to match section below */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}
