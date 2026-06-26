"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export function RSVPForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setIsSubmitted(true), 1000);
  };

  return (
    <section id="rsvp" className="py-24 bg-secondary relative">
      <div className="absolute inset-0 opacity-5 bg-[url('https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <SectionTitle title="RSVP" subtitle="Kindly Reply By" align="center" />
        <p className="text-center font-heading text-xl text-accent mb-12">October 10, 2026</p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="p-8 md:p-12 relative overflow-hidden">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <h3 className="font-heading text-4xl text-accent mb-4">Thank You!</h3>
                <p className="text-white/80 text-lg">We have received your RSVP. We can't wait to celebrate with you!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-white/70">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                      placeholder="Juan & Maria Dela Cruz"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-white/70">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-white/70">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-white/70">Number of Guests</label>
                    <select className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <label className="text-sm tracking-widest uppercase text-white/70 block">Will you attend?</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="attending" value="yes" className="accent-accent w-5 h-5" required defaultChecked />
                      <span className="text-white group-hover:text-accent transition-colors">Joyfully Accept</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="attending" value="no" className="accent-accent w-5 h-5" />
                      <span className="text-white group-hover:text-accent transition-colors">Regretfully Decline</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10">
                  <label className="text-sm tracking-widest uppercase text-white/70">Meal Preference</label>
                  <select className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                    <option value="beef">Filet Mignon (Beef)</option>
                    <option value="fish">Chilean Sea Bass (Fish)</option>
                    <option value="veg">Truffle Risotto (Vegetarian)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-white/70">Special Message or Dietary Restrictions</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-primary/50 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="We can't wait!"
                  />
                </div>

                <div className="pt-6 text-center">
                  <Button type="submit" size="lg" className="w-full md:w-auto min-w-[200px] tracking-widest uppercase">
                    Submit RSVP
                  </Button>
                </div>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
