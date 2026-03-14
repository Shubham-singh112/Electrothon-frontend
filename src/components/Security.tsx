"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const badges = [
  {
    title: "ISO 27001",
    subtitle: "Information Security",
    description: "Certified information security management system",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    title: "SOC 2 Type II",
    subtitle: "Security & Compliance",
    description: "Audited controls for security, availability, and confidentiality",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    title: "HIPAA",
    subtitle: "Healthcare Data",
    description: "Full compliance with healthcare data protection regulations",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
  },
  {
    title: "GDPR",
    subtitle: "Data Privacy",
    description: "European data protection and privacy regulation compliant",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
    ),
  },
];

export default function Security() {
  return (
    <section className="py-24 lg:py-32 section-gradient relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald bg-emerald/5 rounded-full mb-6">
              Security & Compliance
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Enterprise-grade{" "}
              <span className="text-gradient">security</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed">
              Your data is protected by industry-leading security standards.
              We maintain the highest levels of compliance for healthcare data.
            </p>
          </AnimatedSection>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="relative group bg-white rounded-2xl border border-slate-200/80 p-8 text-center hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-500"
              >
                {/* Icon */}
                <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/10 to-purple/10 items-center justify-center text-accent mb-5 mx-auto group-hover:from-accent/20 group-hover:to-purple/20 transition-all duration-300">
                  {badge.icon}
                </div>

                <h3 className="text-xl font-bold text-navy mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">
                  {badge.subtitle}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {badge.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Additional Security Info */}
        <AnimatedSection delay={0.5} className="mt-16">
          <div className="bg-navy rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3">
                End-to-end encryption
              </h3>
              <p className="text-white/50 leading-relaxed">
                All data in transit and at rest is encrypted using AES-256-GCM.
                Zero-knowledge architecture ensures only authorized parties can
                access patient data. Regular penetration testing and security
                audits by third-party firms.
              </p>
            </div>
            <div className="flex gap-4">
              {["AES-256", "TLS 1.3", "Zero Trust"].map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-sm font-medium text-white/70 border border-white/10 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
