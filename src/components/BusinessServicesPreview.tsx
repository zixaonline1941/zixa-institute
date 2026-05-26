"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Receipt, FileCheck, Badge, Building } from "lucide-react";
import { businessServices } from "@/lib/site";

const iconMap: Record<string, React.ElementType> = {
  "receipt": Receipt,
  "file-check": FileCheck,
  "badge": Badge,
  "building": Building,
};

export default function BusinessServicesPreview() {
  // Show only top 4 services
  const previewServices = businessServices.slice(0, 4);

  return (
    <section className="section-padding bg-surface">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Expert Solutions</span>
          <h2 className="section-title mt-4">Professional Business Services</h2>
          <p className="section-lede mt-5">
            Beyond education, ZIXA provides reliable accounting, taxation, and business registration services for companies in Chomu and Jaipur.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Receipt;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card flex flex-col p-6 transition-all hover:-translate-y-2 hover:shadow-xl group"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gold-soft to-white text-primary shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-black text-primary group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                
                <p className="mt-3 text-sm leading-6 text-on-surface-variant flex-grow">
                  {service.description}
                </p>
                
                <Link
                  href="/business-services"
                  className="mt-6 flex items-center gap-2 text-sm font-bold text-secondary group-hover:text-primary transition-colors w-fit"
                >
                  Learn more
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-10 flex justify-center">
          <Link href="/business-services" className="btn-outline-primary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
