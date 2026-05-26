"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Search, X } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { instituteCertifications } from "@/lib/site";

export default function InstituteCertifications() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!instituteCertifications || instituteCertifications.length === 0) return null;

  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Our Accreditations"
          title="Institute Certifications"
          description="We are recognized by leading authorities for our commitment to quality education and practical training."
          alignment="center"
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {instituteCertifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <div 
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-surface-muted"
                onClick={() => setSelectedImage(cert.image)}
              >
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                  <div className="rounded-full bg-white/20 p-3 backdrop-blur-sm text-white">
                    <Search size={24} />
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Award size={24} />
                </div>
                <h3 className="text-xl font-black text-on-surface">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-primary">
                  {cert.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute right-4 top-4 z-[101] rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              aria-label="Close image"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-h-full max-w-5xl w-full aspect-auto rounded-lg overflow-hidden flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt="Certificate full view"
                className="max-h-[90vh] max-w-full object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
