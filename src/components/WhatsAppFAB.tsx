"use client";

import { whatsappHref } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppFAB() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-5 z-50 hidden h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/30 transition-transform hover:-translate-y-1 md:flex md:bottom-8 md:right-8 animate-soft-pulse"
      aria-label="Chat with ZIXA Accounting Institute on WhatsApp"
    >
      <WhatsAppIcon size={34} variant="mono" />
    </a>
  );
}
