"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { FallingPetals } from "@/components/effects/FallingPetals";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_bg.png"
          alt="Hero Background"
          fill
          className="object-cover object-center opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/50 to-primary" />
      </div>

      {/* Falling petals (theme-tinted, reduced-motion aware) */}
      <FallingPetals />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-body tracking-[0.3em] uppercase text-sm md:text-base text-accent mb-6"
        >
          Together with their families
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl text-white mb-4 leading-tight text-glow"
        >
          Mateo <br className="md:hidden" />
          <span className="font-accent text-accent text-5xl md:text-7xl lg:text-8xl mx-4 lowercase">&amp;</span> <br className="md:hidden" />
          Sofia
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-body tracking-[0.2em] text-white/80 uppercase text-sm md:text-lg mt-8 mb-12"
        >
          Invite you to celebrate their wedding
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col md:flex-row items-center gap-6"
        >
          <div className="flex items-center gap-6 text-white font-heading text-xl md:text-2xl tracking-widest">
            <span>SATURDAY</span>
            <span className="h-12 w-px bg-accent/50" />
            <div className="flex flex-col items-center text-accent leading-none">
              <span className="text-4xl md:text-5xl font-light">10</span>
              <span className="text-sm font-body uppercase tracking-[0.2em] mt-1">Dec 2026</span>
            </div>
            <span className="h-12 w-px bg-accent/50" />
            <span>TAGAYTAY, PH</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16"
        >
          <Button variant="outline" size="lg" className="rounded-full px-12 tracking-widest uppercase">
            RSVP Now
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-[0.2em] uppercase text-white/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-accent/70" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
