// Pure particle generators for the EnvelopeIntro cinematic. No React/DOM here so
// the math stays testable and the component file stays lean. Each particle
// carries its final offset (endX/endY) from the burst origin; GSAP reads these
// off data-* attributes and tweens transform from 0,0 to the offset.

export interface IntroParticle {
  id: number;
  endX: number; // px from origin
  endY: number; // px from origin
  rot: number; // end rotation, deg
  size: number; // px
  delay: number; // s, stagger jitter
}

const rand = (min: number, max: number): number => min + Math.random() * (max - min);

/** Gold fragments flung off the wax seal when it cracks (full ring). */
export function makeShards(count = 14): IntroParticle[] {
  return Array.from({ length: count }, (_, id) => {
    const angle = (id / count) * Math.PI * 2 + rand(-0.22, 0.22);
    const dist = rand(34, 98);
    return {
      id,
      endX: Math.cos(angle) * dist,
      endY: Math.sin(angle) * dist,
      rot: rand(-240, 240),
      size: rand(4, 9),
      delay: rand(0, 0.06),
    };
  });
}

/** Fine gold dust escaping the seal — full ring, biased slightly upward. */
export function makeDust(count = 22): IntroParticle[] {
  return Array.from({ length: count }, (_, id) => {
    const angle = rand(0, Math.PI * 2);
    const dist = rand(40, 150);
    return {
      id,
      endX: Math.cos(angle) * dist,
      endY: Math.sin(angle) * dist - 22,
      rot: rand(-90, 90),
      size: rand(1.5, 3.5),
      delay: rand(0, 0.4),
    };
  });
}

/** Petals drifting out of the opened envelope — upper hemisphere (rise + spread). */
export function makePetalBurst(count = 14): IntroParticle[] {
  return Array.from({ length: count }, (_, id) => {
    const angle = rand(-Math.PI * 0.95, -Math.PI * 0.05); // upward fan
    const dist = rand(70, 205);
    return {
      id,
      endX: Math.cos(angle) * dist,
      endY: Math.sin(angle) * dist,
      rot: rand(-180, 180),
      size: rand(8, 16),
      delay: rand(0, 0.5),
    };
  });
}
