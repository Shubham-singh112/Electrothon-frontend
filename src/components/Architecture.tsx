"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const layers = [
  {
    label: "Users",
    sublabel: "Citizens & Responders",
    color: "from-emerald to-green-400",
    icon: "👤",
  },
  {
    label: "Mobile Apps",
    sublabel: "iOS, Android, PWA",
    color: "from-cyan to-blue-400",
    icon: "📱",
  },
  {
    label: "API Gateway",
    sublabel: "Auth, Rate Limiting, Routing",
    color: "from-accent to-blue-500",
    icon: "🔗",
  },
  {
    label: "Microservices",
    sublabel: "SOS, Chat, Screening",
    color: "from-blue-600 to-purple",
    icon: "⚙️",
  },
  {
    label: "AI Models",
    sublabel: "NLP, Vision, Prediction",
    color: "from-purple to-purple-light",
    icon: "🧠",
  },
  {
    label: "Data Infrastructure",
    sublabel: "HIPAA-Compliant Storage",
    color: "from-purple-light to-pink-400",
    icon: "🗄️",
  },
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="py-24 lg:py-32 bg-navy relative overflow-hidden noise"
    >
      {/* Background effects */}
      <div className="absolute inset-0 hero-mesh opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan bg-cyan/10 rounded-full mb-6">
              Architecture
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Built for{" "}
              <span className="text-gradient-light">scale and resilience</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg text-white/40 leading-relaxed">
              Our microservices architecture ensures every component scales
              independently, with AI models deployed at the edge for
              low-latency inference.
            </p>
          </AnimatedSection>
        </div>

        {/* Architecture Flow */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {layers.map((layer, i) => (
              <AnimatedSection key={i} delay={0.1 * i} direction="up">
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group"
                >
                  <div className="glass rounded-2xl p-5 text-center h-full flex flex-col items-center justify-center gap-3 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20">
                    <span className="text-3xl">{layer.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {layer.label}
                      </h4>
                      <p className="text-xs text-white/40 mt-1">
                        {layer.sublabel}
                      </p>
                    </div>
                  </div>

                  {/* Connector Arrow (not on last) */}
                  {i < layers.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M4 8H12M12 8L8 4M12 8L8 12"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Flow Line */}
          <AnimatedSection delay={0.6} className="mt-12">
            <div className="hidden lg:block relative h-px max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald/30 via-accent/30 via-purple/30 to-pink-400/30" />
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald via-accent to-purple"
              />
            </div>
          </AnimatedSection>

          {/* Architecture Highlights */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Event-Driven",
                desc: "Asynchronous message queues for real-time event processing",
                stat: "10K+ events/sec",
              },
              {
                title: "Multi-Region",
                desc: "Deployed across 12 regions for low-latency global access",
                stat: "<50ms latency",
              },
              {
                title: "Auto-Scaling",
                desc: "Kubernetes-native scaling based on demand and health metrics",
                stat: "99.99% uptime",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={0.8 + i * 0.1}>
                <div className="glass rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-gradient-light mb-1">
                    {item.stat}
                  </div>
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-white/40">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
