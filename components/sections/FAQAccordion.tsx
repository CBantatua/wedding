"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "Is there parking available at the venue?",
    answer: "Yes, complimentary valet parking is available at the entrance of Antonio's Tagaytay for all wedding guests."
  },
  {
    question: "What is the dress code?",
    answer: "We kindly request formal attire. Our suggested color palette includes navy, midnight, gold, and champagne. Please avoid wearing white."
  },
  {
    question: "Are children invited?",
    answer: "While we love your little ones, our wedding is an adults-only celebration. We hope you can take this opportunity to enjoy a night off and celebrate with us!"
  },
  {
    question: "Where are you registered?",
    answer: "Your presence is the greatest gift of all. However, if you wish to honor us with a gift, we are registered at Crate & Barrel and Williams Sonoma. We also have a honeymoon fund."
  },
  {
    question: "Have you secured a hotel block?",
    answer: "Yes, we have secured a block of rooms at Taal Vista Hotel. Please use the code 'MANDS2026' when booking to receive our group rate."
  }
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-6 max-w-3xl">
        <SectionTitle title="FAQs" subtitle="Questions & Answers" />
        
        <div className="mt-16 space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-accent/20 rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm"
              >
                <button
                  className="w-full px-6 py-4 flex items-center justify-between text-left transition-colors hover:bg-white/5"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-heading text-lg md:text-xl text-white tracking-wide">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={cn(
                      "text-accent transition-transform duration-300",
                      isOpen ? "rotate-180" : ""
                    )} 
                  />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-white/70">
                        <div className="w-full h-px bg-accent/20 mb-4" />
                        <p className="leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
