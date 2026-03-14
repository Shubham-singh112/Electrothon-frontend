"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote:
      "MedConnect has fundamentally transformed our emergency response infrastructure. The AI-assisted triage reduced our average response time from 12 minutes to under 4 minutes. It's not just technology — it's saving lives every single day.",
    name: "Dr. Rajesh Sharma",
    title: "Chief Medical Officer",
    organization: "Apollo Emergency Network",
    initials: "RS",
  },
  {
    quote:
      "The Edge AI scanner is a game-changer for rural healthcare. We've deployed it in 200+ villages where internet connectivity is unreliable, and it's already screened over 50,000 patients with 96% diagnostic accuracy.",
    name: "Dr. Priya Mehta",
    title: "Director of Public Health",
    organization: "HealthNet Foundation",
    initials: "PM",
  },
  {
    quote:
      "As a developer, integrating MedConnect's API was seamless. The documentation is world-class, the SDKs are well-maintained, and the support team genuinely understands healthcare compliance requirements.",
    name: "Arjun Patel",
    title: "Lead Engineer",
    organization: "MedTech Labs",
    initials: "AP",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent bg-accent/5 rounded-full mb-6">
              Testimonials
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Trusted by{" "}
              <span className="text-gradient">healthcare leaders</span>
            </h2>
          </AnimatedSection>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <AnimatedSection key={i} delay={0.15 * i}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white rounded-2xl border border-slate-200/80 p-8 hover:shadow-xl hover:shadow-slate-100 hover:border-accent/10 transition-all duration-500 h-full flex flex-col"
              >
                {/* Quote Icon */}
                <div className="mb-6">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    className="text-accent/20"
                  >
                    <path
                      d="M10.8 24.2c-1.6-1.3-2.8-3.3-2.8-6.2 0-5 3.8-9.3 9-10l.5 2C14 11.2 12 14 12 16.5c0 .4.1.7.2 1h5.3c.8 0 1.5.7 1.5 1.5v6c0 .8-.7 1.5-1.5 1.5h-4c-.8 0-1.5-.7-2.7-2.3zm14 0c-1.6-1.3-2.8-3.3-2.8-6.2 0-5 3.8-9.3 9-10l.5 2C28 11.2 26 14 26 16.5c0 .4.1.7.2 1h5.3c.8 0 1.5.7 1.5 1.5v6c0 .8-.7 1.5-1.5 1.5h-4c-.8 0-1.5-.7-2.7-2.3z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Quote */}
                <blockquote className="text-slate-600 leading-relaxed text-[15px] flex-1 mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-navy">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-slate-500">
                      {testimonial.title}, {testimonial.organization}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
