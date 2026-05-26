"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
import {
  directionsUrl,
  heroSlides,
  institute,
  phoneHref,
} from "@/lib/site";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function HeroSection() {
  const openEnquiry = () => window.dispatchEvent(new Event("openEnquiryModal"));
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="home" className="relative w-full bg-primary pt-16 lg:pt-20">
      {/* Custom Navigation Arrows - Top Right (moved lower from header) */}
      <div className="absolute top-28 right-4 sm:top-32 sm:right-6 lg:top-36 lg:right-8 z-30 flex items-center gap-2">
        <button
          suppressHydrationWarning
          onClick={() => swiperRef.current?.slidePrev()}
          className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-gold hover:text-primary hover:border-gold"
          aria-label="Previous slide"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          suppressHydrationWarning
          onClick={() => swiperRef.current?.slideNext()}
          className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-gold hover:text-primary hover:border-gold"
          aria-label="Next slide"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        loop={true}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        className="h-[650px] w-full lg:h-[700px] xl:h-[750px] hero-swiper"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {({ isActive }) => (
              <>
                <div className="absolute inset-0">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    className={`object-cover transition-transform duration-[10000ms] ${isActive ? "scale-110" : "scale-100"
                      }`}
                  />
                  {/* Premium Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
                </div>

                <div className="section-shell relative z-10 flex h-full items-center pt-16 md:pt-20">
                  <div className="w-full max-w-3xl">
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <div className="mb-4">
                          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/90 shadow-sm backdrop-blur">
                            ISO 9001:2015 Certified & Udyam Registered Institute
                          </span>
                        </div>

                        <div className="mb-6 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft/90 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider text-primary shadow-lg backdrop-blur">
                            <ShieldCheck size={16} aria-hidden="true" />
                            {slide.subtitle}
                          </span>
                          <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/20"
                          >
                            <MapPin size={14} aria-hidden="true" className="sm:h-4 sm:w-4" />
                            <span>Khadi Bagh, Chomu</span>
                          </a>
                        </div>

                        <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                          {slide.title}
                        </h1>

                        <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-white/80 lg:text-xl">
                          {slide.description}
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                          <button onClick={openEnquiry} className="btn-gold !px-6 !py-3 sm:!px-8 sm:!py-4 text-sm sm:text-base w-full sm:w-auto">
                            Book Free Demo Class
                            <ArrowRight size={18} aria-hidden="true" className="sm:h-5 sm:w-5" />
                          </button>
                          <a
                            href={phoneHref(institute.phonePrimary)}
                            className="btn-outline !px-6 !py-3 sm:!px-8 sm:!py-4 text-sm sm:text-base w-full sm:w-auto"
                          >
                            <Phone size={18} aria-hidden="true" className="sm:h-5 sm:w-5" />
                            Contact Us
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Decorative bottom fade */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}
