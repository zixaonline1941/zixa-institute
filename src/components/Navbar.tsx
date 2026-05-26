"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import { institute, phoneHref, socialLinks } from "@/lib/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/institute-services" },
  { label: "Business Services", href: "/business-services" },
  { label: "Certifications", href: "/certifications" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* Top Bar for Socials & Contact (Hidden on scroll/mobile) */}
      <div className={`hidden lg:block w-full bg-primary text-white border-b border-white/10 transition-all duration-300 ${scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-10 opacity-100'}`}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8 text-xs font-bold">
          <div className="flex items-center gap-6">
            <a href={`mailto:zixainstitute@gmail.com`} className="hover:text-gold transition-colors">
              zixainstitute@gmail.com
            </a>
            <div className="flex items-center gap-3">
              <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-gold transition-colors"><FacebookIcon size={14} /></a>
              <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors"><InstagramIcon size={14} /></a>
              <a href={socialLinks.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-gold transition-colors"><YoutubeIcon size={14} /></a>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[#d7a43a]">
            <span>Mon - Sat: 8:00 AM - 7:00 PM</span>
            {currentTime && (
              <>
                <span className="hidden sm:inline opacity-50">|</span>
                <span className="hidden sm:inline w-[180px] text-right font-mono tracking-tighter">{currentTime}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div
        className={`w-full transition-all duration-300 ${scrolled
          ? "border-b border-outline bg-white/94 shadow-lg backdrop-blur-xl"
          : "bg-primary/95 backdrop-blur-xl border-b border-white/10"
          }`}
      >
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link
            href="/"
            className={`flex min-w-0 items-center gap-3 font-heading text-lg font-black tracking-normal ${scrolled ? "text-primary" : "text-white"
              }`}
            aria-label="ZIXA Accounting Institute homepage"
          >
            <div className="relative h-10 w-10 shrink-0 lg:h-12 lg:w-12">
              <Image
                src={institute.logo}
                alt={institute.name}
                fill
                sizes="(max-width: 1024px) 40px, 48px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col justify-center leading-none tracking-tight">
              <span className="text-lg sm:text-xl">{institute.shortName}</span>
              <span className={`text-[0.65rem] sm:text-xs mt-0.5 font-bold tracking-[0.15em] uppercase ${scrolled ? 'text-secondary' : 'text-gold'}`}>
                Institute
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative text-sm font-extrabold transition-colors ${scrolled
                    ? isActive ? "text-secondary" : "text-primary hover:text-secondary"
                    : isActive ? "text-gold" : "text-white/90 hover:text-gold"
                    }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-[2px] rounded-full transition-all duration-300 ${scrolled ? "bg-secondary" : "bg-gold"
                    } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 sm:flex mt-1">
            <a
              href={phoneHref(institute.phonePrimary)}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-black shadow-lg transition-transform hover:-translate-y-0.5 ${scrolled
                ? "bg-secondary text-white shadow-secondary/25"
                : "bg-gold text-primary shadow-gold/20"
                }`}
            >
              <Phone size={18} aria-hidden="true" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
          </div>

          <button
            type="button"
            className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${scrolled
              ? "border-outline text-primary bg-surface"
              : "border-white/30 text-white bg-white/10"
              } mt-1`}
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-x-0 top-[64px] h-[calc(100dvh-64px)] bg-white transition-transform duration-300 ease-in-out lg:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="h-full overflow-y-auto px-4 pb-24 pt-4 shadow-xl">
          <div className="mx-auto grid max-w-md gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-3.5 text-base font-extrabold transition-colors ${isActive
                    ? "bg-primary/5 text-primary"
                    : "text-on-surface hover:bg-surface-muted"
                    }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-6 border-t border-outline pt-6">
              <p className="px-4 mb-3 text-xs font-black uppercase tracking-wider text-on-surface-variant">Connect with us</p>
              <div className="grid grid-cols-1 gap-3 px-2">
                <a
                  href={phoneHref(institute.phonePrimary)}
                  className="btn-primary !min-h-12 !px-3 text-sm shadow-none w-full"
                >
                  <Phone size={18} aria-hidden="true" />
                  Call Us
                </a>
              </div>
              <div className="mt-6 flex justify-center gap-6 text-primary">
                <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="hover:text-secondary"><FacebookIcon size={24} /></a>
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-secondary"><InstagramIcon size={24} /></a>
                <a href={socialLinks.youtube} target="_blank" rel="noreferrer" className="hover:text-secondary"><YoutubeIcon size={24} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
