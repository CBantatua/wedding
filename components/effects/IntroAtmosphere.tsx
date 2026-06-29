"use client";

import { useMemo, type CSSProperties } from "react";
import { FallingPetals } from "./FallingPetals";

interface Mote {
  id: number;
  left: number; // %
  top: number; // %
  size: number; // px
  dur: number; // s
  delay: number; // s
  drift: number; // px horizontal
  opacity: number;
}

function makeMotes(count: number): Mote[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 1.5 + Math.random() * 3,
    dur: 6 + Math.random() * 7,
    delay: Math.random() * 6,
    drift: (Math.random() - 0.5) * 40,
    opacity: 0.25 + Math.random() * 0.4,
  }));
}

/**
 * Ambient backdrop for the envelope intro: a warm cinematic key light, a depth
 * vignette, slow-floating gold dust motes, and a few drifting flower petals
 * (reusing the site's FallingPetals so the accent tint stays theme-aware).
 * Purely decorative — pointer-transparent and aria-hidden.
 */
export function IntroAtmosphere() {
  const motes = useMemo(() => makeMotes(24), []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* warm cinematic key light, top-center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 48% at 50% 34%, color-mix(in srgb, var(--theme-accent) 16%, transparent), transparent 70%)",
        }}
      />
      {/* depth vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 105% at 50% 48%, transparent 52%, rgba(0,0,0,0.50))",
        }}
      />
      {/* floating gold dust */}
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute rounded-full bg-accent"
          style={
            {
              left: `${m.left}%`,
              top: `${m.top}%`,
              width: m.size,
              height: m.size,
              filter: "blur(0.5px)",
              willChange: "transform, opacity",
              "--dust-x": `${m.drift}px`,
              "--dust-op": m.opacity,
              animation: `intro-dust ${m.dur}s ease-in-out ${m.delay}s infinite`,
            } as CSSProperties
          }
        />
      ))}
      <FallingPetals count={10} />
    </div>
  );
}
