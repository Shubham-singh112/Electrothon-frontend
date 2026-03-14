"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    title: "Emergency Response Network",
    description:
      "Real-time SOS dispatch connecting citizens to the nearest volunteers and emergency services. AI-optimized routing reduces response time by up to 60%.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-7 h-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    gradient: "from-accent to-blue-400",
    bgGlow: "bg-accent/5",
  },
  {
    title: "AI Health Guidance",
    description:
      "Advanced language models trained on medical datasets provide preliminary health guidance, symptom analysis, and triage recommendations in real-time.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-7 h-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a4 4 0 014 4c0 1.5-.8 2.8-2 3.5V11h4a2 2 0 012 2v1a2 2 0 01-2 2h-4v1.5c1.2.7 2 2 2 3.5a4 4 0 01-8 0c0-1.5.8-2.8 2-3.5V16H6a2 2 0 01-2-2v-1a2 2 0 012-2h4V9.5C8.8 8.8 8 7.5 8 6a4 4 0 014-4z" />
      </svg>
    ),
    gradient: "from-purple to-purple-light",
    bgGlow: "bg-purple/5",
  },
  {
    title: "Edge AI Health Scanner",
    description:
      "Portable health analysis powered by on-device AI models. Performs vital monitoring, skin diagnostics, and preliminary screening even without internet.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-7 h-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    ),
    gradient: "from-cyan to-emerald",
    bgGlow: "bg-cyan/5",
  },
];

export default function PlatformOverview() {
  return (
    <section
      id="platform"
      className="py-24 lg:py-32 section-gradient relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent bg-accent/5 rounded-full mb-6">
              Platform
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              AI Infrastructure for{" "}
              <span className="text-gradient">Emergency Healthcare</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed">
              A comprehensive platform combining real-time emergency response,
              AI-powered health guidance, and edge computing to transform
              healthcare delivery.
            </p>
          </AnimatedSection>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="feature-card group h-full"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-[15px]">
                  {feature.description}
                </p>

                {/* Learn More */}
                <div className="mt-6 flex items-center gap-2 text-accent font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Background Glow */}
                <div
                  className={`absolute -bottom-20 -right-20 w-40 h-40 ${feature.bgGlow} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
