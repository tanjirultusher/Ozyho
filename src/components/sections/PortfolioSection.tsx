"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Web App", "Mobile", "AI", "E-commerce"];

const projects = [
  {
    id: 1,
    title: "FinTrack Dashboard",
    category: "Web App",
    description: "Real-time financial analytics platform with AI-powered insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Next.js", "TypeScript", "D3.js"],
    year: "2024",
  },
  {
    id: 2,
    title: "MediConnect",
    category: "Mobile",
    description: "Telemedicine app connecting patients with doctors in real time.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    tags: ["React Native", "Node.js", "WebRTC"],
    year: "2024",
  },
  {
    id: 3,
    title: "ShopSmart AI",
    category: "E-commerce",
    description: "AI-driven e-commerce platform with personalised recommendations.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    tags: ["Next.js", "Stripe", "OpenAI"],
    year: "2023",
  },
  {
    id: 4,
    title: "LegalMind",
    category: "AI",
    description: "LLM-powered legal document analysis and contract review tool.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    tags: ["Python", "LangChain", "React"],
    year: "2024",
  },
  {
    id: 5,
    title: "BuildFlow",
    category: "Web App",
    description: "Project management SaaS for construction teams with real-time updates.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tags: ["React", "GraphQL", "AWS"],
    year: "2023",
  },
  {
    id: 6,
    title: "FitPulse",
    category: "Mobile",
    description: "Fitness tracking app with AI coaching and wearable integration.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    tags: ["React Native", "TensorFlow", "Firebase"],
    year: "2023",
  },
];

export default function PortfolioSection() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#00685c]/10 text-[#00685c] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0a0a0a] leading-tight">
              Projects we&apos;re proud of.
            </h2>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active === cat
                    ? "bg-[#0a0a0a] text-white"
                    : "bg-[#f4f4f4] text-[#555] hover:bg-[#e8e8e8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-3xl overflow-hidden bg-[#f8f7f4] cursor-pointer"
                whileHover={{ y: -6 }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/40 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined text-[#0a0a0a]">arrow_outward</span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#00685c] uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-xs text-[#aaa]">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0a0a0a]">{project.title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold bg-white text-[#555] border border-[#eee] px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-[#0a0a0a] text-[#0a0a0a] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#0a0a0a] hover:text-white transition-all duration-300"
          >
            Start your project
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
