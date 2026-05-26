import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import {
  directionsUrl,
  institute,
  phoneHref,
  socialLinks,
  mapEmbedSrc,
} from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Testimonials", href: "/testimonials" },
];

const courseLinks = [
  { label: "Accounting & GST", href: "/institute-services" },
  { label: "Tally Prime Course", href: "/tally-course-chomu" },
  { label: "Tax Filing Training", href: "/gst-course-chomu" },
  { label: "Digital Marketing", href: "/digital-marketing-course-chomu" },
  { label: "Web Development", href: "/web-development-course-chomu" },
  { label: "Advanced Excel", href: "/courses" },
];


export default function Footer() {
  return (
    <footer className="bg-surface-deep text-white relative overflow-hidden">
      {/* Decorative top border gradient */}
      <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-primary via-gold to-primary" />



      <div className="section-shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand & Map */}
        <div className="lg:col-span-4 grid gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-xl font-black text-white"
          >
            <div className="relative h-12 w-12 shrink-0 lg:h-14 lg:w-14">
              <Image
                src={institute.logo}
                alt={institute.name}
                fill
                sizes="(max-width: 1024px) 48px, 56px"
                className="object-contain"
              />
            </div>
            <span className="leading-tight">
              {institute.shortName} <br />
              <span className="text-sm text-gold font-bold tracking-wide uppercase">Institute</span>
            </span>
          </Link>
          <p className="text-sm leading-7 text-white/70">
            Practical accounting and IT education in Chomu, Jaipur, Rajasthan
            for students, job seekers, and business professionals.
          </p>

          <div className="h-32 w-full max-w-70 rounded-lg overflow-hidden border border-white/20 opacity-80 hover:opacity-100 transition-opacity">
            <iframe
              title="ZIXA Accounting Institute Map"
              src={mapEmbedSrc}
              className="map-frame"
              loading="lazy"
            />
          </div>

          <div className="flex gap-3">
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-[#1877F2] hover:text-white"><FacebookIcon size={18} /></a>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-[#E4405F] hover:text-white"><InstagramIcon size={18} /></a>
            <a href={socialLinks.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-[#FF0000] hover:text-white"><YoutubeIcon size={18} /></a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="lg:col-span-2">
          <h3 className="text-base font-black text-gold uppercase tracking-wider">Quick Links</h3>
          <ul className="mt-6 grid gap-4 text-sm font-bold text-white/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="h-0.5 w-0 bg-gold transition-all group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-base font-black text-gold uppercase tracking-wider">Our Courses</h3>
          <ul className="mt-6 grid gap-4 text-sm font-bold text-white/70">
            {courseLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="h-0.5 w-0 bg-gold transition-all group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3">
          <h3 className="text-base font-black text-gold uppercase tracking-wider">Contact Info</h3>
          <div className="mt-6 grid gap-5 text-sm font-bold text-white/70">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 hover:text-white transition-colors group"
            >
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 group-hover:bg-gold group-hover:text-primary transition-colors">
                <MapPin size={16} aria-hidden="true" />
              </div>
              <span className="leading-relaxed">
                {institute.addressLine1}
                <br />
                {institute.addressLine2}
              </span>
            </a>
            <a
              href={phoneHref(institute.phonePrimary)}
              className="flex items-center gap-4 hover:text-white transition-colors group"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 group-hover:bg-gold group-hover:text-primary transition-colors">
                <Phone size={16} aria-hidden="true" />
              </div>
              +91 {institute.phonePrimary}
            </a>
            <a
              href="mailto:zixainstitute@gmail.com"
              className="flex items-center gap-4 hover:text-white transition-colors group"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 group-hover:bg-gold group-hover:text-primary transition-colors">
                <Mail size={16} aria-hidden="true" />
              </div>
              zixainstitute@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="section-shell py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {institute.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
