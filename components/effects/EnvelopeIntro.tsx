"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { gsap } from "gsap";
import { Heart } from "lucide-react";
import { IntroAtmosphere } from "./IntroAtmosphere";
import { makeShards, makeDust, makePetalBurst } from "./introParticles";

const FLAG = "introSeen";

/**
 * One-time, click-to-open envelope intro overlay.
 *
 * The envelope's *appearance* is unchanged — same navy body, gold-foil border,
 * primary flap, gold wax seal and white card. What's new is that it's now alive:
 *  - Idle: gentle float (intro-float), breathing shadow, a light sweep across the
 *    gold foil, floating dust + petals, warm cinematic lighting (IntroAtmosphere).
 *  - Mouse: spring-driven 3D tilt; the gold foil catches a cursor-following
 *    highlight; the resting shadow shifts for depth; a soft cursor glow.
 *  - Hover seal: warm glow + pulse + a ripple of light, with a clickable cursor.
 *  - Click seal: a GSAP cinematic — zoom, seal cracks into gold shards + dust,
 *    flap lifts, golden light + volumetric rays, petals drift, the card rises and
 *    rotates, text staggers in, a shimmer sweeps the lettering, then the whole
 *    overlay fades to reveal the site beneath.
 *
 * Plays once per browser session (sessionStorage); no-op for reduced motion.
 * The real page renders underneath the whole time (SEO / a11y intact).
 */
export function EnvelopeIntro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);
  const [opened, setOpened] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  // GSAP targets
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealInnerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLSpanElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Decorative particles — generated once on the client. The overlay never
  // renders on the server (show starts false), so Math.random is safe here.
  const shards = useMemo(() => makeShards(14), []);
  const dust = useMemo(() => makeDust(22), []);
  const petals = useMemo(() => makePetalBurst(14), []);

  // Pointer-driven motion. mx/my are normalized to [-0.5, 0.5].
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), spring);
  const shadowX = useSpring(useTransform(mx, [-0.5, 0.5], [26, -26]), spring);
  const lightX = useTransform(mx, [-0.5, 0.5], ["18%", "82%"]);
  const lightY = useTransform(my, [-0.5, 0.5], ["12%", "78%"]);
  const foilLight = useMotionTemplate`radial-gradient(130px 130px at ${lightX} ${lightY}, color-mix(in srgb, var(--theme-accent) 60%, transparent), transparent 72%)`;

  // Cursor glow follows the raw pointer position (px).
  const gx = useSpring(useMotionValue(-200), { stiffness: 200, damping: 30 });
  const gy = useSpring(useMotionValue(-200), { stiffness: 200, damping: 30 });
  const cursorGlow = useMotionTemplate`radial-gradient(220px 220px at ${gx}px ${gy}px, color-mix(in srgb, var(--theme-accent) 14%, transparent), transparent 70%)`;

  function finish() {
    tlRef.current?.kill();
    tlRef.current = null;
    document.body.style.overflow = "";
    setShow(false);
  }

  function handleOpen() {
    if (opened) return;
    setOpened(true);
  }

  // Mount: gate on session + reduced motion.
  useEffect(() => {
    if (reduced) return;
    if (sessionStorage.getItem(FLAG)) return;
    sessionStorage.setItem(FLAG, "1");
    document.body.style.overflow = "hidden";
    // Reveal on the next frame rather than synchronously in the effect body
    // (avoids a cascading render and any hydration race).
    const raf = requestAnimationFrame(() => setShow(true));
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      tlRef.current?.kill();
    };
  }, [reduced]);

  // Pointer tracking — drives tilt, foil highlight, shadow shift, cursor glow.
  // Disengaged once opening begins so the cinematic isn't fought by the springs.
  useEffect(() => {
    if (!show || opened) {
      mx.set(0);
      my.set(0);
      return;
    }
    function onMove(e: PointerEvent) {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
      gx.set(e.clientX);
      gy.set(e.clientY);
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [show, opened, mx, my, gx, gy]);

  // The cinematic. Built inside a gsap.context scoped to the overlay so the
  // ".intro-*" selectors resolve locally and cleanup reverts everything.
  useEffect(() => {
    if (!opened) return;
    const byData =
      (key: string) =>
      (_i: number, el: Element): number =>
        Number((el as HTMLElement).dataset[key]);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.inOut" },
        onComplete: finish,
      });
      tlRef.current = tl;

      // 1 — camera zooms toward the envelope
      tl.to(stageRef.current, { scale: 1.16, duration: 1.3 }, 0);

      // 2 — ambient music fades in (optional; silent no-op if the file is absent)
      const audio = audioRef.current;
      if (audio) {
        audio.volume = 0;
        audio
          .play()
          .then(() => gsap.to(audio, { volume: 0.5, duration: 2.6 }))
          .catch(() => {});
      }

      // 3 — wax seal cracks: a quick swell, then it shatters into gold shards
      tl.to(sealInnerRef.current, { scale: 1.16, duration: 0.18, ease: "power2.out" }, 0.35)
        .to(sealInnerRef.current, { scale: 0, opacity: 0, duration: 0.32, ease: "power2.in" }, 0.55)
        .fromTo(
          ".intro-shard",
          { x: 0, y: 0, scale: 1, opacity: 1 },
          {
            x: byData("x"),
            y: byData("y"),
            rotation: byData("rot"),
            scale: 0.3,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.012,
          },
          0.55,
        );

      // 4 — fine gold dust escapes
      tl.fromTo(
        ".intro-dust-bit",
        { x: 0, y: 0, scale: 0.4, opacity: 0.9 },
        {
          x: byData("x"),
          y: byData("y"),
          rotation: byData("rot"),
          scale: 1,
          opacity: 0,
          duration: 1.5,
          ease: "power2.out",
          stagger: 0.02,
        },
        0.6,
      );

      // 5 — the flap lifts open with realistic paper bend
      tl.to(
        flapRef.current,
        { rotationX: -180, duration: 1.0, transformPerspective: 800, ease: "power3.inOut" },
        0.75,
      );

      // 6 — warm golden light glows from inside
      tl.fromTo(glowRef.current, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 1.05);

      // 7 — soft volumetric rays escape
      tl.fromTo(raysRef.current, { opacity: 0, scale: 0.4, rotation: -6 }, { opacity: 0.55, scale: 1.1, rotation: 8, duration: 1.7, ease: "power2.out" }, 1.15);

      // 8 — petals drift outward and up
      tl.fromTo(
        ".intro-petal",
        { x: 0, y: 0, scale: 0.4, opacity: 0, rotation: 0 },
        {
          x: byData("x"),
          y: byData("y"),
          rotation: byData("rot"),
          scale: 1,
          opacity: 0,
          duration: 2.3,
          ease: "power2.out",
          stagger: 0.035,
        },
        1.2,
      );

      // 9 — the invitation card rises out of the envelope
      tl.fromTo(
        cardRef.current,
        { y: 44, scale: 0.9, opacity: 0, rotationY: 0 },
        { y: -150, scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" },
        1.3,
      );
      // 10 — the camera follows it upward
      tl.to(stageRef.current, { y: -46, duration: 1.4, ease: "power2.inOut" }, 1.45);
      // 11 — the card rotates slightly in 3D, then settles
      tl.to(cardRef.current, { rotationY: 9, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, 2.0);
      // 12 — it unfolds to full size
      tl.fromTo(cardRef.current, { scaleY: 0.94 }, { scaleY: 1, duration: 0.6, ease: "power2.out" }, 2.4);

      // 13 — elegant text fades in, line by line
      tl.fromTo(".intro-line", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.18, ease: "power2.out" }, 2.1);

      // 14 — a gold shimmer sweeps across the lettering
      tl.fromTo(shimmerRef.current, { xPercent: -140, opacity: 0 }, { xPercent: 140, opacity: 1, duration: 1.1, ease: "power2.inOut" }, 2.9)
        .to(shimmerRef.current, { opacity: 0, duration: 0.3 }, 3.7);

      // 15 — the invitation expands toward the screen
      tl.to(cardRef.current, { scale: 1.32, duration: 1.0, ease: "power3.inOut" }, 3.9);
      // 16 — the overlay fades, revealing the wedding site beneath
      tl.to(overlayRef.current, { opacity: 0, filter: "blur(8px)", duration: 1.0, ease: "power2.inOut" }, 4.3);
    }, overlayRef);

    return () => ctx.revert();
  }, [opened]);

  const idle = show && !opened;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={overlayRef}
          onClick={handleOpen}
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-primary px-6 ${idle ? "cursor-pointer" : ""}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="dialog"
          aria-label="Wedding invitation"
        >
          <IntroAtmosphere />

          {/* cursor glow */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{ background: cursorGlow }}
            aria-hidden="true"
          />

          {/* camera stage — GSAP zooms / follows this */}
          <div
            ref={stageRef}
            className="relative z-10 grid place-items-center"
            style={{ perspective: 1100, transformStyle: "preserve-3d" }}
          >
            <div className="relative aspect-[32/21] w-[clamp(260px,80vw,340px)]">
              {/* resting shadow — breathes, and shifts with the tilt */}
              <motion.div
                aria-hidden="true"
                className="absolute -bottom-[12%] left-[10%] right-[10%] h-4 rounded-[100%] bg-black/45 blur-xl"
                style={{ x: shadowX }}
                animate={
                  idle
                    ? { scaleX: [1, 1.06, 1], scaleY: [0.9, 1, 0.9], opacity: [0.45, 0.62, 0.45] }
                    : undefined
                }
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* tilt layer — spring-driven 3D follow */}
              <motion.div
                className="absolute inset-0"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              >
                {/* idle float layer (sub-degree rotation + 3px bob) */}
                <div
                  className={`relative h-full w-full ${idle ? "intro-float" : ""}`}
                  style={{ transformStyle: "preserve-3d", willChange: "transform" }}
                >
                  {/* golden light from inside (behind everything) */}
                  <div
                    ref={glowRef}
                    aria-hidden="true"
                    className="absolute inset-[-45%] z-0"
                    style={{
                      opacity: 0,
                      background:
                        "radial-gradient(closest-side, color-mix(in srgb, var(--theme-accent) 85%, white) 0%, color-mix(in srgb, var(--theme-accent) 55%, transparent) 38%, transparent 72%)",
                      filter: "blur(6px)",
                    }}
                  />
                  {/* volumetric rays */}
                  <div
                    ref={raysRef}
                    aria-hidden="true"
                    className="absolute inset-[-60%] z-0"
                    style={{
                      opacity: 0,
                      background:
                        "repeating-conic-gradient(from 0deg at 50% 60%, color-mix(in srgb, var(--theme-accent) 40%, transparent) 0deg 4deg, transparent 4deg 12deg)",
                      maskImage: "radial-gradient(closest-side, black 10%, transparent 70%)",
                      WebkitMaskImage: "radial-gradient(closest-side, black 10%, transparent 70%)",
                    }}
                  />

                  {/* Envelope body — unchanged */}
                  <div className="absolute inset-0 z-10 overflow-hidden rounded-sm border border-accent/40 bg-secondary shadow-2xl">
                    {/* light sweep across the gold foil */}
                    {idle && (
                      <span
                        aria-hidden="true"
                        className="intro-foil-sweep pointer-events-none absolute -inset-y-1/2 left-0 w-1/3"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--theme-accent) 55%, white) , transparent)",
                          opacity: 0.22,
                          mixBlendMode: "screen",
                        }}
                      />
                    )}
                    {/* cursor-following foil highlight */}
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: foilLight, opacity: 0.5, mixBlendMode: "screen" }}
                    />
                  </div>

                  {/* Invitation card — content & styling unchanged, animated by GSAP */}
                  <div className="absolute inset-0 z-40 grid place-items-center">
                    <div
                      ref={cardRef}
                      style={{ opacity: 0, willChange: "transform" }}
                      className="relative flex h-[80%] w-[86%] flex-col items-center justify-center overflow-hidden rounded-sm bg-background px-4 text-center text-primary shadow-2xl"
                    >
                      <span className="intro-line font-accent text-2xl text-accent sm:text-3xl">
                        You&apos;re Invited
                      </span>
                      <span className="intro-line mt-2 font-heading text-base tracking-[0.15em] sm:text-xl">
                        MATEO &amp; SOFIA
                      </span>
                      <span className="intro-line mt-3 font-body text-[9px] uppercase tracking-[0.3em] text-primary/60 sm:text-[10px]">
                        Dec 10, 2026 · Tagaytay
                      </span>
                      {/* gold shimmer sweep over the lettering */}
                      <span
                        ref={shimmerRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
                        style={{
                          opacity: 0,
                          background:
                            "linear-gradient(105deg, transparent, color-mix(in srgb, var(--theme-accent) 70%, white), transparent)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>

                  {/* Flap — unchanged clip-path triangle, lifted open by GSAP */}
                  <div
                    ref={flapRef}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-30 h-1/2 bg-primary"
                    style={{
                      transformOrigin: "top",
                      transformStyle: "preserve-3d",
                      clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                    }}
                  />

                  {/* Wax seal — clickable; idle glow + hover pulse/ripple */}
                  <div className="absolute left-1/2 top-[42%] z-50 -translate-x-1/2 -translate-y-1/2">
                    {/* ripple of light on hover */}
                    <motion.span
                      key={rippleKey}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={rippleKey > 0 ? { scale: 7, opacity: [0.5, 0] } : {}}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                    />
                    <motion.button
                      type="button"
                      onClick={handleOpen}
                      onHoverStart={() => idle && setRippleKey((k) => k + 1)}
                      disabled={opened}
                      aria-label="Open the invitation"
                      className="block cursor-pointer rounded-full p-3 disabled:cursor-default"
                      whileHover={idle ? { scale: 1.12 } : undefined}
                      whileTap={idle ? { scale: 0.94 } : undefined}
                    >
                      <div
                        ref={sealInnerRef}
                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary shadow-lg sm:h-12 sm:w-12 ${idle ? "intro-seal-idle" : ""}`}
                      >
                        <Heart fill="currentColor" size={18} />
                      </div>
                    </motion.button>
                  </div>

                  {/* gold shards (seal crack) */}
                  <div className="pointer-events-none absolute left-1/2 top-[42%] z-[55] h-0 w-0">
                    {shards.map((p) => (
                      <span
                        key={p.id}
                        aria-hidden="true"
                        className="intro-shard absolute rounded-[2px] bg-accent"
                        data-x={p.endX}
                        data-y={p.endY}
                        data-rot={p.rot}
                        style={{
                          left: -p.size / 2,
                          top: -p.size / 2,
                          width: p.size,
                          height: p.size * 0.7,
                          opacity: 0,
                          willChange: "transform, opacity",
                        }}
                      />
                    ))}
                  </div>

                  {/* gold dust burst */}
                  <div className="pointer-events-none absolute left-1/2 top-[42%] z-[45] h-0 w-0">
                    {dust.map((p) => (
                      <span
                        key={p.id}
                        aria-hidden="true"
                        className="intro-dust-bit absolute rounded-full bg-accent"
                        data-x={p.endX}
                        data-y={p.endY}
                        data-rot={p.rot}
                        style={{
                          left: -p.size / 2,
                          top: -p.size / 2,
                          width: p.size,
                          height: p.size,
                          opacity: 0,
                          willChange: "transform, opacity",
                        }}
                      />
                    ))}
                  </div>

                  {/* petal burst */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 z-[42] h-0 w-0">
                    {petals.map((p) => (
                      <span
                        key={p.id}
                        aria-hidden="true"
                        className="intro-petal absolute bg-accent"
                        data-x={p.endX}
                        data-y={p.endY}
                        data-rot={p.rot}
                        style={{
                          left: -p.size / 2,
                          top: -p.size / 2,
                          width: p.size,
                          height: p.size,
                          borderRadius: "150% 0 150% 0",
                          opacity: 0,
                          willChange: "transform, opacity",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Hint — only before opening */}
          {idle && (
            <motion.span
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-24 z-20 text-xs uppercase tracking-[0.3em] text-accent"
            >
              Click anywhere to open
            </motion.span>
          )}

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              finish();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-10 z-20 text-xs uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-accent"
          >
            Skip
          </motion.button>

          {/* Optional ambient track — silent no-op if the asset is absent. */}
          <audio ref={audioRef} src="/music/ambient.mp3" loop preload="none" aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
