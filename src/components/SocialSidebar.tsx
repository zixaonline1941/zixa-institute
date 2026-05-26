"use client";

import { useEffect, useState } from "react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { socialLinks } from "@/lib/site";

export default function SocialSidebar() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed left-0 top-1/2 z-[60] flex -translate-y-1/2 flex-col gap-2 sm:gap-3 rounded-r-2xl bg-[#1e2a44]/90 p-2 sm:p-3 shadow-2xl backdrop-blur-xl border border-white/10 border-l-0">
      <a
        href={socialLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#1877F2] text-white transition-transform hover:translate-x-1 hover:shadow-lg"
        aria-label="Facebook"
      >
        <FacebookIcon size={24} className="sm:scale-110" />
      </a>
      
      <a
        href={socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white transition-transform hover:translate-x-1 hover:shadow-lg"
        aria-label="Instagram"
      >
        <InstagramIcon size={24} className="sm:scale-110" />
      </a>

      <a
        href={socialLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#25D366] text-white transition-transform hover:translate-x-1 hover:shadow-lg"
        aria-label="WhatsApp"
      >
        <WhatsAppIcon size={24} variant="mono" className="sm:scale-110" />
      </a>

      <a
        href={socialLinks.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#FF0000] text-white transition-transform hover:translate-x-1 hover:shadow-lg"
        aria-label="YouTube"
      >
        <YoutubeIcon size={24} className="sm:scale-110" />
      </a>
    </div>
  );
}
