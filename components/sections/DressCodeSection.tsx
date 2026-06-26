"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { CheckCircle2, XCircle } from "lucide-react";

export function DressCodeSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionTitle title="Dress Code" subtitle="Formal Attire" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-12">
            We request that our guests join us in wearing Formal attire. 
            We would love to see you in our color palette, but any formal evening wear is perfectly fine.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <GlassCard variant="accent" className="flex flex-col items-center">
              <h3 className="font-heading text-2xl text-white mb-6">Preferred Colors</h3>
              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#081B3A] border border-white/20 shadow-lg" />
                  <span className="text-xs tracking-widest uppercase text-white/70">Navy</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#102B5C] border border-white/20 shadow-lg" />
                  <span className="text-xs tracking-widest uppercase text-white/70">Midnight</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] border border-white/20 shadow-lg" />
                  <span className="text-xs tracking-widest uppercase text-white/70">Gold</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#F5E6CE] border border-white/20 shadow-lg" />
                  <span className="text-xs tracking-widest uppercase text-white/70">Champagne</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col justify-center">
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-accent mt-0.5 shrink-0" size={20} />
                  <p className="text-sm text-white/80">Floor-length gowns, formal cocktail dresses, elegant pantsuits.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-accent mt-0.5 shrink-0" size={20} />
                  <p className="text-sm text-white/80">Dark suits with a tie or bowtie, or tuxedos if you prefer.</p>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="text-red-400 mt-0.5 shrink-0" size={20} />
                  <p className="text-sm text-white/80">Please refrain from wearing white, ivory, or casual attire.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
