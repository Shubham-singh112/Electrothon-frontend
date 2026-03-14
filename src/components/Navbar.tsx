"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Developers", href: "#modules" },
  { label: "Resources", href: "#architecture" },
  { label: "Company", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-purple rounded-lg rotate-3 group-hover:rotate-6 transition-transform duration-300" />
                <svg
                  className="relative z-10 w-5 h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L12 22" />
                  <path d="M5 12H19" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2" />
                </svg>
              </div>
              <span
                className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                  scrolled ? "text-navy" : "text-white"
                }`}
              >
                Med
                <span className="text-gradient">Connect</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    scrolled
                      ? "text-slate-600 hover:text-navy hover:bg-slate-50"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="#cta"
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  scrolled
                    ? "text-slate-600 hover:text-navy"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Contact Sales
              </Link>
              <Link
                href="#hero"
                className="btn-primary px-5 py-2.5 text-sm font-semibold rounded-lg relative z-10"
              >
                <span className="relative z-10">Experience MedConnect</span>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block w-full h-0.5 rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "rotate-45 translate-y-[7px] bg-navy"
                      : scrolled
                      ? "bg-navy"
                      : "bg-white"
                  }`}
                />
                <span
                  className={`block w-full h-0.5 rounded-full transition-all duration-300 ${
                    mobileOpen
                      ? "opacity-0 scale-0"
                      : scrolled
                      ? "bg-navy"
                      : "bg-white"
                  }`}
                />
                <span
                  className={`block w-full h-0.5 rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "-rotate-45 -translate-y-[7px] bg-navy"
                      : scrolled
                      ? "bg-navy"
                      : "bg-white"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl"
            >
              <div className="p-6 pt-24 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 text-lg font-medium text-slate-700 hover:text-accent hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-3">
                  <Link
                    href="#cta"
                    onClick={() => setMobileOpen(false)}
                    className="btn-ghost px-5 py-3 text-center rounded-lg font-medium"
                  >
                    Contact Sales
                  </Link>
                  <Link
                    href="#hero"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary px-5 py-3 text-center rounded-lg font-semibold"
                  >
                    <span className="relative z-10">Experience MedConnect</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
