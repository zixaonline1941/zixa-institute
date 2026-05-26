"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Receipt, FileCheck, Badge, Building, Calculator, Users, PieChart, Briefcase, MessageCircle, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  "receipt": Receipt,
  "file-check": FileCheck,
  "badge": Badge,
  "building": Building,
  "calculator": Calculator,
  "users": Users,
  "pie-chart": PieChart,
  "briefcase": Briefcase,
};

type BusinessServiceCardProps = {
  id: string;
  title: string;
  description: string;
  icon: string;
  index: number;
};

export default function BusinessServiceCard({ id, title, description, icon, index }: BusinessServiceCardProps) {
  const Icon = iconMap[icon] || Receipt;
  
  const whatsappMessage = encodeURIComponent(`Hello ZIXA, I want to inquire about your ${title} services.`);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="premium-card flex flex-col p-8 group hover:-translate-y-2 transition-all duration-300"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-gold text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
        <Icon size={32} />
      </div>
      
      <h3 className="text-2xl font-black text-primary mb-3">
        {title}
      </h3>
      
      <p className="text-base leading-relaxed text-on-surface-variant flex-grow mb-8">
        {description}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3 mt-auto">
        <Link
          href={`/contact?service=${id}`}
          className="btn-primary w-full text-sm !px-4"
        >
          Inquire Now
          <ArrowRight size={16} />
        </Link>
        <a
          href={`https://wa.me/918440841941?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] text-[#25D366] px-4 py-2 text-sm font-bold transition-all hover:bg-[#25D366] hover:text-white w-full"
        >
          <MessageCircle size={16} />
          WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
