"use client";

import { useCountdown } from "@/hooks/useCountdown";
import { GlassCard } from "@/components/ui/GlassCard";
import { motion } from "framer-motion";

const TARGET_DATE = "2026-12-10T00:00:00";

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isWeddingDay, isPast } = useCountdown(TARGET_DATE);

  // Render flip card
  const renderCard = (value: number, label: string) => (
    <div className="flex flex-col items-center">
      <GlassCard variant="accent" className="w-20 h-24 md:w-28 md:h-32 flex items-center justify-center p-0 mb-3">
        <span className="text-4xl md:text-6xl font-heading text-accent">
          {value.toString().padStart(2, "0")}
        </span>
      </GlassCard>
      <span className="text-xs md:text-sm tracking-[0.2em] uppercase text-white/70">
        {label}
      </span>
    </div>
  );

  return (
    <section className="py-24 relative overflow-hidden bg-primary/80">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          {isWeddingDay ? (
            <h2 className="text-4xl md:text-6xl font-accent text-accent mb-6">
              Today is Our Wedding Day ❤️
            </h2>
          ) : isPast ? (
            <h2 className="text-4xl md:text-6xl font-accent text-accent mb-6">
              Thank you for celebrating with us.
            </h2>
          ) : (
            <>
              <h2 className="text-3xl tracking-widest uppercase md:text-4xl text-white mb-12">
                The Big Day
              </h2>
              <div className="flex gap-4 md:gap-8 justify-center">
                {renderCard(days, "Days")}
                {renderCard(hours, "Hours")}
                {renderCard(minutes, "Mins")}
                {renderCard(seconds, "Secs")}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
