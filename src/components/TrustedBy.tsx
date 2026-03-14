"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const logos = [
  { name: "Apollo Hospitals", icon: "🏥" },
  { name: "HealthNet Foundation", icon: "🌐" },
  { name: "MedTech Labs", icon: "🧬" },
  { name: "WHO Initiative", icon: "🌍" },
  { name: "NeuraMed AI", icon: "🧠" },
  { name: "Red Cross", icon: "➕" },
];

export default function TrustedBy() {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
            Trusted by leading healthcare organizations
          </p>
        </AnimatedSection>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ 
              x: { 
                duration: 30, 
                repeat: Infinity, 
                repeatType: "loop",
                ease: "linear" 
              } 
            }}
            className="flex gap-16 items-center w-max"
          >
            {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-4 shrink-0 opacity-40 hover:opacity-80 transition-opacity duration-300"
              >
                <span className="text-2xl grayscale">{logo.icon}</span>
                <span className="text-lg font-semibold text-slate-400 whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
