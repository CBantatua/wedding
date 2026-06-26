"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import Image from "next/image";

const STORY_EVENTS = [
  {
    year: "2018",
    title: "How We Met",
    description: "We crossed paths at a mutual friend's dinner party in BGC. A shared love for local indie music and late-night conversations sparked a connection that lasted until 2 AM.",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop",
  },
  {
    year: "2020",
    title: "The First Trip",
    description: "Our first getaway to the beautiful beaches of Boracay. Between watching the famous sunset and walking along the white sand, we realized this was forever.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop",
  },
  {
    year: "2025",
    title: "The Proposal",
    description: "Under a canopy of stars during a weekend retreat in Tagaytay. With the cool breeze and the view of Taal Lake, it was quiet, perfect, and the easiest 'yes' ever spoken.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
  }
];

export function OurStoryTimeline() {
  return (
    <section id="our-story" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle title="Our Story" subtitle="A Journey of Love" />
        
        <div className="mt-20 relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-accent/30 hidden md:block" />

          <div className="flex flex-col gap-16 md:gap-32">
            {STORY_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={event.year} className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 flex justify-center"
                  >
                    <div className="relative w-full max-w-sm aspect-[4/5] rounded-t-full overflow-hidden border-4 border-accent/20 p-2">
                      <div className="relative w-full h-full rounded-t-full overflow-hidden">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>

                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]" />

                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`w-full md:w-1/2 ${isEven ? 'md:text-right' : 'md:text-left'} text-center`}
                  >
                    <GlassCard>
                      <span className="font-accent text-3xl md:text-5xl text-accent mb-4 block">
                        {event.year}
                      </span>
                      <h3 className="font-heading text-2xl md:text-3xl text-white mb-4 tracking-wide">
                        {event.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-sm md:text-base">
                        {event.description}
                      </p>
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
