"use client";

import { useCountdown } from "@/hooks/useCountdown";
import { motion } from "framer-motion";

const TARGET_DATE = "2026-12-10T00:00:00";

// Classic heart path on a 32 x 29.6 viewBox — scales with the SVG.
const HEART_PATH =
  "M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z";

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isWeddingDay, isPast } = useCountdown(TARGET_DATE);

  const renderCard = (value: number, label: string) => (
    <div className="flex flex-col items-center group">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 32 29.6"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 w-full h-full drop-shadow-lg"
        >
          <path
            d={HEART_PATH}
            fill="var(--theme-accent)"
            fillOpacity="0.12"
            stroke="var(--theme-accent)"
            strokeOpacity="0.5"
            strokeWidth="0.7"
          />
        </svg>
        {/* Nudged up to sit in the heart's wider upper half */}
        <span className="relative -translate-y-[10%] text-2xl sm:text-3xl md:text-4xl font-heading text-accent">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs md:text-sm tracking-[0.2em] uppercase text-white/70 mt-2">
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 justify-items-center max-w-xs sm:max-w-none mx-auto">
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
