"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Coffee, Utensils, Music, Wine, Camera, PartyPopper } from "lucide-react";

const TIMELINE_EVENTS = [
  { time: "4:00 PM", title: "Arrival", icon: Coffee, desc: "Welcome drinks and finding your seats." },
  { time: "4:30 PM", title: "Ceremony", icon: Camera, desc: "The exchange of vows and rings." },
  { time: "5:30 PM", title: "Cocktail Hour", icon: Wine, desc: "Canapés, drinks, and mingling." },
  { time: "7:00 PM", title: "Dinner", icon: Utensils, desc: "A four-course culinary experience." },
  { time: "8:30 PM", title: "First Dance", icon: Music, desc: "Followed by the dance floor opening." },
  { time: "10:30 PM", title: "After Party", icon: PartyPopper, desc: "Late-night snacks and DJ set." },
];

export function EventTimeline() {
  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <SectionTitle title="Timeline" subtitle="Schedule of Events" />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TIMELINE_EVENTS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col items-center text-center hover:border-accent/40 transition-colors duration-300">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center border border-accent/30 mb-6">
                  <item.icon className="text-accent" size={28} />
                </div>
                <span className="font-heading text-accent text-xl tracking-widest mb-2">
                  {item.time}
                </span>
                <h3 className="font-heading text-2xl text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {item.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
