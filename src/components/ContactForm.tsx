"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { courses, businessServices } from "@/lib/site";
import { submitEnquiryToGoogleSheet } from "@/lib/google-sheet";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    const fullName = (fd.get("name") || "").toString().trim();
    const phoneNumber = (fd.get("mobile") || "").toString().trim();
    const location = (fd.get("location") || "").toString().trim();
    const interest = (fd.get("interest") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();
    const isBusinessLead = businessServices.some(
      (service) => service.title === interest
    );

    const seoKeywords = [
      interest,
      isBusinessLead ? "business services" : "accounting courses",
      "ZIXA services",
      "GST training",
    ]
      .filter(Boolean)
      .join(", ");

    try {
      await submitEnquiryToGoogleSheet({
        leadType: isBusinessLead ? "business" : "academic",
        fullName,
        phoneNumber,
        courseInterested: interest,
        message: message || `Interested in ${interest}`,
        city: location || "Chomu",
        source: isBusinessLead ? "Business Contact Form" : "Academic Contact Form",
        seoKeywords,
      });

      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gtag?.("event", "contact_form_submit", {
          event_category: "engagement",
          event_label: interest || "contact",
        });
      } catch { }

      setIsSuccess(true);
      form.reset();
    } catch (err) {
      // Could show a toast here — for now we log and fall back to simulated UI
      console.error("Submission error:", err);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 3000);
    }
  };

  return (
    <div className="premium-card p-6 sm:p-10 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 p-32 bg-gold/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10">
        <h3 className="text-2xl font-black text-primary mb-6">Send us a Message</h3>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in duration-300">
            <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h4 className="text-2xl font-black text-primary mb-2">Message Sent!</h4>
            <p className="text-on-surface-variant">
              Thank you for contacting us. Our team will get back to you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-300">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-primary">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="mobile" className="text-sm font-bold text-primary">Mobile Number</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  required
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="location" className="text-sm font-bold text-primary">City / Village / Landmark</label>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Enter your city, village, area or nearby landmark"
                className="w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="interest" className="text-sm font-bold text-primary">I am interested in</label>
              <select
                id="interest"
                name="interest"
                required
                defaultValue=""
                className="w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>Select a course or service...</option>
                <optgroup label="Courses">
                  {courses.map(c => (
                    <option key={c.slug} value={c.title}>{c.title}</option>
                  ))}
                </optgroup>
                <optgroup label="Business Services">
                  {businessServices.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-primary">Your Message (Optional)</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Any specific questions?"
                className="w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full min-h-14! text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} className="ml-1" />
                </>
              )}
            </button>
            <p className="text-xs text-center text-on-surface-variant pt-2">
              By submitting this form, you agree to our <a href="/privacy-policy" className="underline hover:text-gold">Privacy Policy</a>.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
