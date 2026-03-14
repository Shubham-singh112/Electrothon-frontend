"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center hero-gradient noise overflow-hidden"
    >
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 hero-mesh" />

      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple/10 blur-[100px] animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-cyan/8 blur-[80px] animate-pulse-glow" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Orbiting Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] hidden lg:block">
        <div className="animate-orbit absolute top-1/2 left-1/2">
          <div className="w-2 h-2 bg-accent/40 rounded-full" />
        </div>
        <div
          className="animate-orbit absolute top-1/2 left-1/2"
          style={{ animationDelay: "-7s", animationDuration: "25s" }}
        >
          <div className="w-1.5 h-1.5 bg-purple/30 rounded-full" />
        </div>
        <div
          className="animate-orbit absolute top-1/2 left-1/2"
          style={{ animationDelay: "-14s", animationDuration: "30s" }}
        >
          <div className="w-1 h-1 bg-cyan/40 rounded-full" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald" />
          </span>
          <span className="text-sm text-white/70 font-medium">
            Now available — AI Health Assistant v3.0
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] max-w-5xl mx-auto"
        >
          AI-Powered Emergency{" "}
          <span className="text-gradient-light">Healthcare Network</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
        >
          MedConnect connects citizens, responders, and healthcare intelligence
          to deliver faster emergency response and AI-assisted health screening.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#cta"
            className="btn-primary px-8 py-4 rounded-xl text-base font-semibold w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Try AI Health Assistant
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
          <Link
            href="#platform"
            className="btn-secondary px-8 py-4 rounded-xl text-base font-medium w-full sm:w-auto"
          >
            View Platform
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: "50M+", label: "Health Screenings" },
            { value: "<3min", label: "Response Time" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "500+", label: "Healthcare Partners" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-white/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
