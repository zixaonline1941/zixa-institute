"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function TestimonialsSection() {
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

  return (
    <section className="section-padding bg-surface relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[400px] w-full max-w-[800px] rounded-[100%] bg-gold/10 blur-3xl pointer-events-none" />

      <div className="section-shell relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Testimonials</span>
            <h2 className="section-title mt-4">What Our Students Say</h2>
            <p className="section-lede mt-3">
              Hear from our successful students and clients who have trusted ZIXA for their career and business growth.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <div className="flex text-[#FFB800] mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm font-bold text-primary">
                4.9/5 Rating on Google
              </p>
            </div>
            
            <div className="hidden sm:flex gap-2">
              <button suppressHydrationWarning ref={setPrevEl} className="h-12 w-12 rounded-full border border-outline flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-colors hover:border-gold">
                &larr;
              </button>
              <button suppressHydrationWarning ref={setNextEl} className="h-12 w-12 rounded-full border border-outline flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-colors hover:border-gold">
                &rarr;
              </button>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl,
            nextEl,
          }}
          onBeforeInit={(swiper) => {
            // @ts-expect-error Types for navigation are sometimes incomplete
            swiper.params.navigation.prevEl = prevEl;
            // @ts-expect-error Types for navigation are sometimes incomplete
            swiper.params.navigation.nextEl = nextEl;
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-16"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="h-auto">
              <div className="premium-card h-full flex flex-col p-8 relative">
                <Quote size={40} className="absolute top-6 right-6 text-gold/20" />
                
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
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
