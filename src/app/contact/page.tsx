import { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MapIcon } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  absoluteUrl,
  directionsUrl,
  institute,
  mapEmbedSrc,
  phoneHref,
  whatsappHref,
  images
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | ZIXA Accounting Institute Chomu Jaipur",
  description:
    "Contact ZIXA Accounting Institute in Chomu Jaipur for course admissions, business services, and free career counseling.",
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        description="We're here to help you with course admissions, business services, and career counseling."
        imageSrc={images.lab}
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Contact ZIXA"
      />

      <section className="section-padding bg-surface">
        <div className="section-shell">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <h2 className="text-3xl font-black text-primary mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary group-hover:bg-gold group-hover:text-white transition-colors shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-primary text-lg">Visit Our Institute</h3>
                    <p className="mt-2 text-on-surface-variant leading-relaxed">
                      {institute.addressLine1}
                      <br />
                      {institute.addressLine2}
                    </p>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-primary transition-colors"
                    >
                      <MapIcon size={16} />
                      Get Directions
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary group-hover:bg-gold group-hover:text-white transition-colors shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-primary text-lg">Call Us</h3>
                    <div className="mt-2 flex flex-col gap-1 text-on-surface-variant">
                      <a href={phoneHref(institute.phonePrimary)} className="hover:text-primary transition-colors">
                        +91 {institute.phonePrimary}
                      </a>
                      <a href={phoneHref(institute.phoneSecondary)} className="hover:text-primary transition-colors">
                        +91 {institute.phoneSecondary}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors shadow-sm">
                    <WhatsAppIcon size={24} variant="mono" />
                  </div>
                  <div>
                    <h3 className="font-black text-primary text-lg">WhatsApp</h3>
                    <p className="mt-1 text-on-surface-variant text-sm">Fastest way to get answers</p>
                    <a
                      href={whatsappHref()}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#25D366] hover:text-emerald-700 transition-colors"
                    >
                      Chat with us
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary group-hover:bg-gold group-hover:text-white transition-colors shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-primary text-lg">Email Address</h3>
                    <a href="mailto:info@zixaaccounting.com" className="mt-2 block text-on-surface-variant hover:text-primary transition-colors">
                      info@zixaaccounting.com
                    </a>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary group-hover:bg-gold group-hover:text-white transition-colors shadow-sm">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-primary text-lg">Operating Hours</h3>
                    <p className="mt-2 text-on-surface-variant">
                      Monday - Saturday<br />
                      8:00 AM - 7:00 PM
                    </p>
                    <p className="mt-1 text-sm text-red-500 font-bold">Sunday Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[50vh] min-h-[400px] w-full bg-surface-muted relative">
        <iframe
          title="ZIXA Accounting Institute Location"
          src={mapEmbedSrc}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          allowFullScreen
        />
        {/* Overlay gradient to blend map edges */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-surface to-transparent pointer-events-none" />
      </section>
    </>
  );
}
