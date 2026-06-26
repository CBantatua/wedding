"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";

const ENTOURAGE = [
  {
    category: "The Couple",
    members: [
      { name: "Mateo Bautista", role: "Groom" },
      { name: "Sofia Reyes", role: "Bride" },
    ]
  },
  {
    category: "Parents of the Bride",
    members: [
      { name: "Ricardo Reyes", role: "Father" },
      { name: "Maria Reyes", role: "Mother" },
    ]
  },
  {
    category: "Parents of the Groom",
    members: [
      { name: "Antonio Bautista", role: "Father" },
      { name: "Carmen Bautista", role: "Mother" },
    ]
  },
  {
    category: "Principal Sponsors",
    members: [
      { name: "Eduardo & Rosalinda Cruz", role: "Sponsors" },
      { name: "Roberto & Teresita Santos", role: "Sponsors" },
    ]
  },
  {
    category: "The Wedding Party",
    members: [
      { name: "Isabella Reyes", role: "Maid of Honor" },
      { name: "Miguel Bautista", role: "Best Man" },
      { name: "Chloe Santos", role: "Bridesmaid" },
      { name: "Gabriel Cruz", role: "Groomsman" },
    ]
  },
  {
    category: "Secondary Sponsors",
    members: [
      { name: "Juan & Elena", role: "Candle" },
      { name: "Carlos & Ana", role: "Veil" },
      { name: "Luis & Patricia", role: "Cord" },
    ]
  }
];

export function EntourageGrid() {
  return (
    <section id="entourage" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="The Entourage" subtitle="Our Beloved Family & Friends" />
        
        <div className="mt-16 max-w-5xl mx-auto space-y-16">
          {ENTOURAGE.map((group, groupIdx) => (
            <motion.div 
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-center font-accent text-3xl md:text-4xl text-accent mb-8">
                {group.category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
                {group.members.map((member, memberIdx) => (
                  <GlassCard 
                    key={member.name}
                    className={`flex flex-col items-center justify-center text-center p-6 transition-transform hover:-translate-y-1 ${
                      group.members.length < 4 && group.members.length > 1 ? 'lg:col-span-2' : ''
                    } ${group.members.length === 1 ? 'lg:col-span-4' : ''}`}
                  >
                    <h4 className="font-heading text-xl text-white mb-1">
                      {member.name}
                    </h4>
                    {member.role && (
                      <span className="text-xs uppercase tracking-widest text-white/60">
                        {member.role}
                      </span>
                    )}
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
