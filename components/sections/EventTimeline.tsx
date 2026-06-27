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

        <div className="mt-16 relative max-w-2xl mx-auto">
          {/* Spine */}
          <div className="absolute top-3 bottom-3 left-7 w-px bg-gradient-to-b from-accent/10 via-accent/40 to-accent/10" />

          <div className="space-y-8">
            {TIMELINE_EVENTS.map((item, i) => {
              const isLast = i === TIMELINE_EVENTS.length - 1;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative flex items-start gap-5"
                >
                  {/* Node on the spine */}
                  <div
                    className={`relative z-10 shrink-0 w-14 h-14 rounded-full flex items-center justify-center border transition-colors ${
                      isLast
                        ? "bg-accent border-accent text-primary shadow-[0_0_18px_rgba(212,175,55,0.5)]"
                        : "bg-primary border-accent/30 text-accent"
                    }`}
                  >
                    <item.icon size={24} />
                  </div>

                  {/* Content */}
                  <GlassCard
                    variant={isLast ? "accent" : "default"}
                    className="flex-1 hover:border-accent/40 transition-colors duration-300"
                  >
                    <div className="flex items-baseline justify-between gap-3 flex-wrap mb-2">
                      <h3 className="font-heading text-xl md:text-2xl text-white">
                        {item.title}
                      </h3>
                      <span className="font-heading text-accent text-base md:text-lg tracking-[0.2em] whitespace-nowrap">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
