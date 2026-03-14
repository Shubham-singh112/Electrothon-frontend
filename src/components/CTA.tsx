"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Link from "next/link";

export default function CTA() {
  return (
    <section
      id="cta"
      className="py-24 lg:py-32 cta-gradient relative overflow-hidden noise"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 hero-mesh" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[150px]" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-purple/5 blur-[100px]" />

      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald" />
            </span>
            <span className="text-sm text-white/60 font-medium">
              Ready for deployment
            </span>
          </span>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
            Transform Emergency{" "}
            <span className="text-gradient-light">Healthcare with AI</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="mt-6 text-lg sm:text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of healthcare organizations already using MedConnect
            to save lives faster. Start in minutes, scale to millions.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#"
              className="btn-primary px-8 py-4 rounded-xl text-base font-semibold w-full sm:w-auto"
            >
              <span className="relative z-10">Get Started</span>
            </Link>
            <Link
              href="#"
              className="btn-secondary px-8 py-4 rounded-xl text-base font-medium w-full sm:w-auto"
            >
              Contact Sales
            </Link>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <p className="mt-8 text-sm text-white/30">
            Free tier available · No credit card required · Deploy in under 5
            minutes
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
