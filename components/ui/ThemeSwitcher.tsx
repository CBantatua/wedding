"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme, THEMES } from "@/components/ThemeProvider";
import { Palette, X, Check } from "lucide-react";

export function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-accent text-primary shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
        aria-label="Change Theme"
      >
        {isOpen ? <X size={24} /> : <Palette size={24} />}
      </motion.button>

      {/* Theme Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-20 right-0 w-72 rounded-xl overflow-hidden shadow-2xl border border-white/10"
            style={{ backgroundColor: theme.primary }}
          >
            <div className="p-4 border-b border-white/10">
              <h3 className="font-heading text-lg text-white tracking-widest uppercase">
                Choose Theme
              </h3>
              <p className="text-xs text-white/50 mt-1">Preview different color palettes</p>
            </div>
            
            <div className="p-3 space-y-2 max-h-80 overflow-y-auto scroll-thin">
              {THEMES.map((t) => {
                const isActive = t.name === theme.name;
                return (
                  <button
                    key={t.name}
                    onClick={() => setTheme(t)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                      isActive
                        ? "bg-white/15 ring-1 ring-white/20"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {/* Color Preview Dots */}
                    <div className="flex gap-1.5 shrink-0">
                      <div
                        className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: t.primary }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: t.secondary }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: t.accent }}
                      />
                    </div>
                    <span className="text-sm text-white/90 flex-1 text-left">
                      {t.name}
                    </span>
                    {isActive && <Check size={16} className="text-accent" />}
                  </button>
                );
              })}
            </div>

            <div className="p-3 border-t border-white/10 text-center">
              <span className="text-[10px] text-white/30 tracking-widest uppercase">
                Fully customizable themes depend on your preferences.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
