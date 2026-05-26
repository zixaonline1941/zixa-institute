import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { institute, phoneHref, whatsappHref } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="bg-primary py-16 text-white">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <span className="section-eyebrow">Limited Seats Available</span>
          <h2 className="mt-5 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
            Start your accounting career with practical training in Chomu Jaipur
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
            Join ZIXA Accounting Institute for job-oriented Tally, GST,
            Taxation, Advanced Excel, Payroll, and Digital Marketing courses.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href="/#inquiry" className="btn-gold">
            Enroll Now
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={phoneHref(institute.phonePrimary)} className="btn-outline">
            <Phone size={18} aria-hidden="true" />
            Call +91 {institute.phonePrimary}
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-black text-[#053b27] shadow-lg shadow-[#25D366]/20 transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon size={19} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
