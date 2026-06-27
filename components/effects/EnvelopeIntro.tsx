"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

const FLAG = "introSeen";
const OPEN_MS = 1900; // open animation length before reveal

/**
 * One-time, click-to-open envelope intro overlay.
 *  - Plays once per browser session (sessionStorage), then skips.
 *  - User clicks the envelope to open it; site is revealed after it opens.
 *  - Skip button bypasses instantly.
 *  - No-op when the user prefers reduced motion.
 *  - Theme-aware: envelope uses --theme-secondary/primary, seal uses accent.
 *  - Fully responsive: clamp() width + aspect-ratio + clip-path flap that scale
 *    together, so it looks right from small phones to desktop.
 * The real page renders underneath the whole time (SEO / a11y intact).
 */
export function EnvelopeIntro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);
  const [opened, setOpened] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function finish() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    document.body.style.overflow = "";
    setShow(false);
  }

  function handleOpen() {
    if (opened) return;
    setOpened(true);
    timer.current = setTimeout(finish, OPEN_MS);
  }

  useEffect(() => {
    if (reduced) return;
    if (sessionStorage.getItem(FLAG)) return;

    sessionStorage.setItem(FLAG, "1");
    setShow(true);
    document.body.style.overflow = "hidden";

    return () => {
      if (timer.current) clearTimeout(timer.current);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="dialog"
          aria-label="Wedding invitation"
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={opened}
            aria-label="Open the invitation"
            className="relative flex aspect-[32/21] w-[clamp(260px,80vw,340px)] cursor-pointer items-center justify-center disabled:cursor-default"
            style={{ perspective: 1000 }}
            whileHover={opened ? undefined : { scale: 1.03 }}
            whileTap={opened ? undefined : { scale: 0.98 }}
          >
            {/* Card rising out — z above flap so it is never cropped */}
            <motion.div
              initial={{ y: "18%", opacity: 0, scale: 0.92 }}
              animate={
                opened
                  ? { y: "-58%", opacity: 1, scale: 1 }
                  : { y: "18%", opacity: 0, scale: 0.92 }
              }
              transition={{ delay: opened ? 0.8 : 0, duration: 0.9, ease: "easeOut" }}
              className="relative z-40 flex h-[80%] w-[86%] flex-col items-center justify-center rounded-sm bg-background px-4 text-center text-primary shadow-2xl"
            >
              <span className="font-accent text-2xl text-accent sm:text-3xl">
                You&apos;re Invited
              </span>
              <span className="mt-2 font-heading text-base tracking-[0.15em] sm:text-xl">
                MATEO &amp; SOFIA
              </span>
              <span className="mt-3 font-body text-[9px] uppercase tracking-[0.3em] text-primary/60 sm:text-[10px]">
                Dec 10, 2026 · Tagaytay
              </span>
            </motion.div>

            {/* Envelope body */}
            <div className="absolute inset-0 z-10 rounded-sm border border-accent/40 bg-secondary shadow-2xl" />

            {/* Flap (clip-path triangle, scales with envelope) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: opened ? -180 : 0 }}
              transition={{ delay: opened ? 0.3 : 0, duration: 0.7, ease: "easeInOut" }}
              style={{
                transformOrigin: "top",
                transformStyle: "preserve-3d",
                clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
              }}
              className="absolute inset-x-0 top-0 z-30 h-1/2 bg-primary"
            />

            {/* Wax seal — gentle breathing while closed, pops on open */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={
                opened
                  ? { scale: 0, opacity: 0 }
                  : { scale: [1, 1.08, 1], opacity: 1 }
              }
              transition={
                opened
                  ? { duration: 0.4, ease: "easeIn" }
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute left-1/2 top-[42%] z-50 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-primary shadow-lg sm:h-12 sm:w-12"
            >
              <Heart fill="currentColor" size={18} />
            </motion.div>
          </motion.button>

          {/* Hint — only before opening */}
          {!opened && (
            <motion.span
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-24 text-xs uppercase tracking-[0.3em] text-accent"
            >
              Click to open
            </motion.span>
          )}

          <motion.button
            onClick={finish}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-10 text-xs uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-accent"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
