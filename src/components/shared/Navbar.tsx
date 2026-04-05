"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { isScrolled } = useScroll(20);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="flex justify-between items-center px-6 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-2.5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-8 h-8 bg-[#00685c] rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-lg">code</span>
          </div>
          <span className="text-[#0a0a0a] font-black font-[Manrope] tracking-tight text-xl">
            Ozyho
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="text-[#444] hover:text-[#00685c] transition-colors font-medium text-sm relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#00685c] group-hover:w-full transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-[#0a0a0a] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#00685c] transition-colors duration-300"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Let&apos;s Talk
          <span className="material-symbols-outlined text-base">arrow_outward</span>
        </motion.a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={cn("block w-5 h-0.5 bg-[#0a0a0a] transition-all duration-300", mobileOpen && "rotate-45 translate-y-2")} />
          <span className={cn("block w-5 h-0.5 bg-[#0a0a0a] transition-all duration-300", mobileOpen && "opacity-0")} />
          <span className={cn("block w-5 h-0.5 bg-[#0a0a0a] transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-2")} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#0a0a0a] font-medium hover:text-[#00685c] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 bg-[#0a0a0a] text-white px-6 py-3 rounded-full font-semibold text-center text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
