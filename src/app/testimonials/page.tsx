import { Metadata } from "next";
import PageHero from "@/components/PageHero";

import CTASection from "@/components/CTASection";
import { absoluteUrl, images, testimonials } from "@/lib/site";
import { Star, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Reviews & Testimonials | ZIXA Accounting Institute",
  description:
    "Read success stories and reviews from our students who have built successful careers after training at ZIXA Accounting Institute.",
  alternates: {
    canonical: absoluteUrl("/testimonials"),
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Success Stories"
        description="Don't just take our word for it. Hear what our successful students and clients have to say about their experience with ZIXA."
        imageSrc={images.classroom}
        breadcrumbs={[{ label: "Testimonials" }]}
        eyebrow="Student Reviews"
      />
      
      {/* Grid of all testimonials */}
      <section className="section-padding bg-surface">
        <div className="section-shell">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between p-8 bg-white rounded-2xl shadow-sm border border-outline-variant mb-16">
            <div>
              <h2 className="text-2xl font-black text-primary">Google Reviews</h2>
              <p className="text-on-surface-variant mt-1">See what people say about us on Google</p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-4xl font-black text-primary">4.9</p>
                <div className="flex text-[#FFB800] mt-1 justify-center">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              
              <a 
                href="https://g.page/r/YOUR_GOOGLE_REVIEW_LINK" // Need real link
                target="_blank"
                rel="noreferrer"
                className="btn-gold !px-6"
              >
                Write a Review
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="premium-card h-full flex flex-col p-8 relative group">
                <Quote size={40} className="absolute top-6 right-6 text-gold/20 group-hover:text-gold/40 transition-colors" />
                
                <div className="flex gap-1 text-[#FFB800] mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-base leading-relaxed text-on-surface flex-grow font-medium">
                  &quot;{testimonial.text}&quot;
                </p>
                
                <div className="mt-8 flex items-center gap-4 border-t border-outline-variant pt-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-sm font-black text-white shadow-md">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-black text-primary">{testimonial.name}</p>
                    <p className="text-sm font-bold text-on-surface-variant">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
