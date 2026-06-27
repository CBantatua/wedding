"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Span = "normal" | "wide" | "tall" | "big";

interface GalleryItem {
  src: string;
  span: Span;
}

// span drives the bento layout: big = hero tile, tall = portrait, wide = landscape.
const GALLERY_IMAGES: GalleryItem[] = [
  { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop", span: "big" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop", span: "normal" },
  { src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800&auto=format&fit=crop", span: "tall" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop", span: "normal" },
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1200&auto=format&fit=crop", span: "wide" },
  { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop", span: "normal" },
  { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop", span: "tall" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop", span: "normal" },
  { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop", span: "wide" },
];

// Literal class strings so Tailwind's JIT keeps them.
const SPAN_CLASS: Record<Span, string> = {
  normal: "col-span-1 row-span-1",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  big: "col-span-2 row-span-2",
};

const SPAN_SIZES: Record<Span, string> = {
  normal: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  wide: "(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 50vw",
  tall: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  big: "(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 50vw",
};

export function GalleryGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? GALLERY_IMAGES.length - 1 : selectedIndex - 1);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <SectionTitle title="Gallery" subtitle="Moments Captured" />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[180px] lg:auto-rows-[200px] gap-3 md:gap-4 grid-flow-dense">
          {GALLERY_IMAGES.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${SPAN_CLASS[item.span]}`}
              onClick={() => setSelectedIndex(index)}
            >
              <Image
                src={item.src}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={SPAN_SIZES[item.span]}
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-accent tracking-widest border border-white/50 px-6 py-2 rounded-full">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={32} />
            </button>

            <button
              className="absolute left-4 md:left-10 text-white/70 hover:text-white transition-colors z-50 p-2"
              onClick={handlePrev}
            >
              <ChevronLeft size={48} />
            </button>

            <button
              className="absolute right-4 md:right-10 text-white/70 hover:text-white transition-colors z-50 p-2"
              onClick={handleNext}
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full h-full max-w-6xl max-h-[85vh] rounded-lg overflow-hidden flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_IMAGES[selectedIndex].src}
                alt="Selected full screen"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
