"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { MapPin, CalendarPlus } from "lucide-react";
import Image from "next/image";

export function VenueCard() {
  return (
    <section id="wedding-details" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="The Venue" subtitle="Where We Say I Do" />
        
        <div className="mt-16 max-w-6xl mx-auto flex flex-col lg:flex-row gap-0 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative z-10"
          >
            <GlassCard variant="accent" className="p-8 md:p-12">
              <h3 className="font-heading text-3xl md:text-4xl text-white mb-2">
                Antonio's Tagaytay
              </h3>
              <p className="text-accent font-accent text-2xl mb-8">
                Tagaytay City, Philippines
              </p>
              
              <div className="space-y-6 text-white/80">
                <div className="flex items-start gap-4">
                  <MapPin className="text-accent shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-semibold text-white tracking-widest uppercase text-sm mb-1">Address</p>
                    <p>Purok 138, Barangay Neogan</p>
                    <p>Tagaytay City, Cavite 4120</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CalendarPlus className="text-accent shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-semibold text-white tracking-widest uppercase text-sm mb-1">Date & Time</p>
                    <p>Saturday, December 10, 2026</p>
                    <p>Ceremony begins at 4:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button className="w-full sm:w-auto tracking-widest uppercase text-xs">
                  Get Directions
                </Button>
                <Button variant="outline" className="w-full sm:w-auto tracking-widest uppercase text-xs">
                  Add to Calendar
                </Button>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative mt-8 lg:mt-0 lg:-ml-12 z-0"
          >
            <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop"
                alt="The Venue"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
