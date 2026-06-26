"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Petal {
  id: number;
  left: number; // start position, % of width
  size: number; // px
  duration: number; // s
  delay: number; // s
  drift: number; // px horizontal sway
  rotate: number; // deg
  opacity: number;
}

function makePetals(count: number): Petal[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 8 + Math.random() * 12,
    duration: 9 + Math.random() * 8,
    delay: Math.random() * 10,
    drift: (Math.random() - 0.5) * 120,
    rotate: 180 + Math.random() * 360,
    opacity: 0.15 + Math.random() * 0.25,
  }));
}

interface FallingPetalsProps {
  count?: number;
}

/**
 * Subtle falling-petal layer. Petals are tinted with the active theme accent
 * (bg-accent -> --theme-accent) so they blend with the selected palette.
 * Renders nothing when the user prefers reduced motion.
 */
export function FallingPetals({ count = 18 }: FallingPetalsProps) {
  const reduced = useReducedMotion();
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate on the client only — Math.random() during SSR causes a
    // hydration mismatch.
    setPetals(makePetals(count));
  }, [count]);

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block bg-accent"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            borderRadius: "150% 0 150% 0",
            opacity: p.opacity,
            filter: "blur(0.3px)",
          }}
          initial={{ y: "-15vh", x: 0, rotate: 0 }}
          animate={{ y: "115vh", x: p.drift, rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
