"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80";

const techStack = ["React", "Next.js", "TypeScript", "Node.js", "AWS", "Figma"];

export default function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        y: -12,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.15,
        opacity: 0.6,
        duration: 3.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#f8f7f4] overflow-hidden"
    >
      {/* Background blobs */}
      <div
        ref={glowRef}
        aria-hidden
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#00685c]/8 blur-[80px] pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#ffc641]/10 blur-[80px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 bg-[#00685c]/10 text-[#00685c] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00685c] animate-pulse" />
                Available for Projects
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0a0a0a] tracking-tight leading-[1.05]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              We Build
              <br />
              <span className="text-[#00685c]">Digital</span>
              <br />
              Products
              <br />
              <span className="text-[#0a0a0a]/25">That Scale.</span>
            </motion.h1>

            <motion.p
              className="text-lg text-[#555] max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Ozyho is a full-stack software agency crafting high-performance web apps,
              mobile experiences, and AI-powered platforms for ambitious businesses.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.a
                href="#portfolio"
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white px-7 py-4 rounded-full font-semibold text-sm hover:bg-[#00685c] transition-colors duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                See Our Work
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] border border-[#e0e0e0] px-7 py-4 rounded-full font-semibold text-sm hover:border-[#00685c] hover:text-[#00685c] transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Start a Project
              </motion.a>
            </motion.div>

            <motion.div
              className="flex gap-10 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              {[
                { value: "80+", label: "Projects" },
                { value: "5★", label: "Avg Rating" },
                { value: "4yr", label: "Experience" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-extrabold text-[#0a0a0a]">{s.value}</p>
                  <p className="text-xs text-[#888] mt-0.5 font-medium">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div ref={imageRef} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src={HERO_IMAGE}
                  alt="Developer working on a modern coding workspace"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/20 to-transparent" />
              </div>

              {/* Floating badge — shipped */}
              <motion.div
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#00685c] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-lg">rocket_launch</span>
                </div>
                <div>
                  <p className="text-xs text-[#888]">Projects shipped</p>
                  <p className="text-sm font-bold text-[#0a0a0a]">80+ this year</p>
                </div>
              </motion.div>

              {/* Floating badge — stack */}
              <motion.div
                className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl px-5 py-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <p className="text-xs text-[#888] mb-2 font-medium">Tech Stack</p>
                <div className="flex flex-wrap gap-1.5 max-w-[180px]">
                  {techStack.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold bg-[#f0f0f0] text-[#444] px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trusted by */}
        <motion.div
          className="mt-20 border-t border-[#e8e8e8] pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-xs text-[#aaa] font-semibold tracking-widest uppercase mb-5">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap gap-10 items-center opacity-30">
            {["Stripe", "Vercel", "Linear", "Notion", "Figma", "Shopify"].map((brand) => (
              <span key={brand} className="text-lg font-black text-[#0a0a0a] whitespace-nowrap">
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
