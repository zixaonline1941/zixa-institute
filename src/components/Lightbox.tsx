"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryItem } from "@/lib/site";

type LightboxProps = {
  items: GalleryItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
};

export default function Lightbox({ items, initialIndex, isOpen, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setCurrentIndex(initialIndex), 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialIndex]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, goToNext, goToPrev]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentItem = items[currentIndex];
  const isVideo = currentItem.type === "video" && (currentItem.youtubeId || currentItem.localVideo);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/96 backdrop-blur-sm"
        >
          {/* Top Bar */}
          <div className="absolute top-0 inset-x-0 flex justify-between items-center p-4 z-10 bg-gradient-to-b from-black/80 to-transparent">
            <div className="flex items-center gap-3 ml-2">
              {isVideo && (
                <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  <Play size={10} fill="currentColor" /> VIDEO
                </span>
              )}
              <p className="text-white/80 font-bold text-sm">
                {currentIndex + 1} / {items.length}
              </p>
              {currentItem.title && (
                <p className="text-white/60 text-sm hidden sm:block">— {currentItem.title}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation Controls */}
          {items.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20 z-10"
                aria-label="Previous"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goToNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20 z-10"
                aria-label="Next"
              >
                <ChevronRight size={32} />
              </button>
            </>
          )}

          {/* Main Content */}
          <div
            className="relative w-full h-full flex items-center justify-center p-4 md:p-16 cursor-pointer"
            onClick={onClose}
          >
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {isVideo ? (
                /* Video Player - YouTube or Local */
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black">
                  {currentItem.youtubeId ? (
                    /* YouTube Embed */
                    <iframe
                      src={`https://www.youtube.com/embed/${currentItem.youtubeId}?autoplay=1&rel=0`}
                      title={currentItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  ) : (
                    /* Local Video Player */
                    <video
                      src={currentItem.localVideo}
                      controls
                      autoPlay
                      className="absolute inset-0 w-full h-full"
                    />
                  )}
                </div>
              ) : (
                /* Image */
                <div className="relative w-full h-[80vh]">
                  <Image
                    src={currentItem.src}
                    alt={currentItem.title || "Gallery image"}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    quality={100}
                    priority
                  />
                </div>
              )}

              {currentItem.title && (
                <div className="mt-4 text-center">
                  <span className="inline-block bg-black/70 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold shadow-xl border border-white/10 text-sm">
                    {currentItem.title}
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Thumbnail Strip */}
          {items.length > 1 && (
            <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex justify-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                {items.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${idx === currentIndex ? "border-gold scale-105" : "border-white/20 opacity-60 hover:opacity-100"
                      }`}
                    aria-label={`Go to ${item.title || `item ${idx + 1}`}`}
                  >
                    {item.type === "video" && item.thumbnail ? (
                      <>
                        <Image src={item.thumbnail} alt="" fill className="object-cover" sizes="80px" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <Play size={14} fill="white" className="text-white" />
                        </div>
                      </>
                    ) : item.src ? (
                      <Image src={item.src} alt="" fill className="object-cover" sizes="80px" />
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
