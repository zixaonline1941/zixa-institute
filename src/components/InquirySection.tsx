import AdmissionForm from "@/components/AdmissionForm";
import {
  directionsUrl,
  institute,
  mapEmbedSrc,
  phoneHref,
  whatsappHref,
} from "@/lib/site";
import { MapPin, Phone, Route, Cpu, Monitor, Users } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function InquirySection() {
  return (
    <section id="inquiry" className="section-padding bg-surface">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="premium-card p-5 md:p-8">
          <span className="section-eyebrow">Admission Form</span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-primary md:text-4xl">
            Book Now — Free Demo Class
          </h2>
          <p className="mt-4 text-base leading-7 text-on-surface-variant">
            Share your details and the ZIXA team will guide you on the best
            Tally, GST, Accounting, Excel, Payroll, or Digital Marketing course
            in Chomu Jaipur.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft text-primary">
                <Cpu size={18} aria-hidden="true" />
              </div>
              <div>
                <div className="font-black">Digital Lab</div>
                <div className="text-xs text-on-surface-variant">Fully equipped computers for hands-on practice</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft text-primary">
                <Monitor size={18} aria-hidden="true" />
              </div>
              <div>
                <div className="font-black">Digital Classrooms</div>
                <div className="text-xs text-on-surface-variant">Modern projectors and smart teaching setup</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft text-primary">
                <Users size={18} aria-hidden="true" />
              </div>
              <div>
                <div className="font-black">Experienced Mentors</div>
                <div className="text-xs text-on-surface-variant">Industry-trained faculty for practical learning</div>
              </div>
            </div>
          </div>
          <div className="mt-7">
            <AdmissionForm />
          </div>
        </div>

        <div id="contact" className="grid gap-5">
          <div className="premium-card p-5 md:p-8">
            <span className="section-eyebrow">Location</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-primary md:text-4xl">
              Accounting Institute Near Me in Chomu
            </h2>
            <p className="mt-4 text-base leading-8 text-on-surface-variant">
              ZIXA Accounting Institute is located near Orchid Mall, Tara
              Colony, Khadi Bagh, Chomu Jaipur, making it easy for students from
              Chomu and nearby areas to access professional accounting and IT
              education.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-outline bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-soft text-primary">
                  <MapPin size={22} aria-hidden="true" />
                </div>
                <h3 className="font-black text-primary">Address</h3>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  {institute.addressLine1}
                  <br />
                  {institute.addressLine2}
                </p>
              </div>

              <div className="rounded-lg border border-outline bg-white p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-soft text-primary">
                  <Phone size={22} aria-hidden="true" />
                </div>
                <h3 className="font-black text-primary">Call Us</h3>
                <div className="mt-2 grid gap-1 text-sm font-bold text-on-surface-variant">
                  <a href={phoneHref(institute.phonePrimary)}>
                    +91 {institute.phonePrimary}
                  </a>
                  <a href={phoneHref(institute.phoneSecondary)}>
                    +91 {institute.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={phoneHref(institute.phonePrimary)} className="btn-primary">
                <Phone size={18} aria-hidden="true" />
                Call Now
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
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-outline bg-white px-5 font-extrabold text-primary transition-colors hover:border-gold"
              >
                <Route size={18} aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>

          <div className="h-[360px] overflow-hidden rounded-lg border border-outline bg-white shadow-lg md:h-[450px]">
            <iframe
              title="Google Map for ZIXA Accounting Institute in Chomu Rajasthan"
              src={mapEmbedSrc}
              className="map-frame"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
