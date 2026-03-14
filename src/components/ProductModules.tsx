"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const modules = [
  {
    name: "MedConnect SOS",
    tagline: "Emergency Response",
    description:
      "One-tap emergency dispatch with real-time volunteer coordination, GPS tracking, hospital routing, and live status updates for citizens and responders.",
    features: [
      "One-touch SOS activation",
      "Volunteer coordination",
      "GPS-based hospital routing",
      "Live incident tracking",
    ],
    gradient: "from-red-500 via-accent to-blue-600",
    iconBg: "bg-red-500/10",
    iconColor: "text-red-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
  },
  {
    name: "MedConnect AI",
    tagline: "Health Intelligence",
    description:
      "State-of-the-art language models fine-tuned on medical datasets deliver real-time symptom triage, health guidance, and clinical decision support.",
    features: [
      "Multilingual health chat",
      "Symptom analysis engine",
      "Clinical decision support",
      "Predictive health insights",
    ],
    gradient: "from-purple via-accent to-cyan",
    iconBg: "bg-purple/10",
    iconColor: "text-purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 014 4c0 1.5-.8 2.8-2 3.5V11h4a2 2 0 012 2v1a2 2 0 01-2 2h-4v1.5c1.2.7 2 2 2 3.5a4 4 0 01-8 0c0-1.5.8-2.8 2-3.5V16H6a2 2 0 01-2-2v-1a2 2 0 012-2h4V9.5C8.8 8.8 8 7.5 8 6a4 4 0 014-4z"/>
      </svg>
    ),
  },
  {
    name: "MedConnect Edge",
    tagline: "On-Device AI",
    description:
      "Bring healthcare AI to the edge with on-device models for vital monitoring, skin diagnostics, and health screening — even in offline environments.",
    features: [
      "Offline-first architecture",
      "On-device ML models",
      "Vital sign monitoring",
      "Skin condition analysis",
    ],
    gradient: "from-emerald via-cyan to-accent",
    iconBg: "bg-emerald/10",
    iconColor: "text-emerald",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <path d="M12 18h.01"/>
        <path d="M8 6h8M8 10h8M8 14h4"/>
      </svg>
    ),
  },
];

export default function ProductModules() {
  return (
    <section id="modules" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-purple bg-purple/5 rounded-full mb-6">
              Product Suite
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Three modules.{" "}
              <span className="text-gradient">One platform.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed">
              Every module is designed to work independently or together,
              covering the full spectrum of emergency healthcare needs.
            </p>
          </AnimatedSection>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {modules.map((mod, i) => (
            <AnimatedSection key={i} delay={0.15 * i}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-2xl border border-slate-200/80 bg-white p-8 hover:border-transparent hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 h-full flex flex-col"
              >
                {/* Gradient top border on hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r ${mod.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Icon */}
                <div
                  className={`w-16 h-16 ${mod.iconBg} rounded-2xl flex items-center justify-center ${mod.iconColor} mb-6`}
                >
                  {mod.icon}
                </div>

                {/* Tag */}
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
                  {mod.tagline}
                </span>

                {/* Name */}
                <h3 className="text-2xl font-bold text-navy mb-3">
                  {mod.name}
                </h3>

                {/* Description */}
                <p className="text-slate-500 leading-relaxed text-[15px] mb-6">
                  {mod.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mt-auto">
                  {mod.features.map((feature, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path
                            d="M2 5L4.5 7.5L8 3"
                            stroke="#2563EB"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <button className="flex items-center gap-2 text-accent font-semibold text-sm group/btn">
                    Explore {mod.name.split(" ")[1]}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="transition-transform group-hover/btn:translate-x-1"
                    >
                      <path
                        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
