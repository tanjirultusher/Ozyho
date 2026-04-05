"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    icon: "web",
    title: "Web Development",
    description:
      "Blazing-fast, accessible web applications built with React, Next.js, and modern tooling. From landing pages to complex SaaS platforms.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    number: "02",
    icon: "smartphone",
    title: "Mobile Apps",
    description:
      "Native iOS & Android and cross-platform apps with React Native. Smooth, performant, and delightful on every device.",
    tags: ["React Native", "Expo", "Swift"],
  },
  {
    number: "03",
    icon: "psychology",
    title: "AI Integration",
    description:
      "Embed intelligence into your product — chatbots, recommendation engines, predictive analytics, and custom LLM workflows.",
    tags: ["OpenAI", "LangChain", "Python"],
  },
  {
    number: "04",
    icon: "cloud",
    title: "Cloud & DevOps",
    description:
      "Scalable, secure cloud infrastructure on AWS, GCP, or Azure. CI/CD pipelines, containerisation, and zero-downtime deployments.",
    tags: ["AWS", "Docker", "Kubernetes"],
  },
  {
    number: "05",
    icon: "palette",
    title: "UI/UX Design",
    description:
      "Research-driven design that converts. We craft intuitive interfaces, design systems, and interactive prototypes in Figma.",
    tags: ["Figma", "Framer", "Design Systems"],
  },
  {
    number: "06",
    icon: "trending_up",
    title: "Growth & SEO",
    description:
      "Technical SEO, Core Web Vitals optimisation, and analytics setup to make sure your product gets found and grows.",
    tags: ["SEO", "Analytics", "Performance"],
  },
];

export default function ServicesSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll<HTMLElement>(".svc-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="services" className="py-28 bg-[#f8f7f4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#00685c]/10 text-[#00685c] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
              Services
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0a0a0a] leading-tight max-w-lg">
              Everything you need to ship great software.
            </h2>
          </motion.div>
          <motion.p
            className="text-[#555] max-w-sm leading-relaxed md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            End-to-end product development — design, engineering, and growth — under one roof.
          </motion.p>
        </div>

        {/* Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              className="svc-card bg-white rounded-3xl p-8 group cursor-default flex flex-col gap-5 border border-transparent hover:border-[#00685c]/20 transition-all duration-300"
              whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(0,0,0,0.08)" }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#00685c]/8 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#00685c] text-2xl">{svc.icon}</span>
                </div>
                <span className="text-4xl font-extrabold text-[#f0f0f0] group-hover:text-[#00685c]/10 transition-colors">
                  {svc.number}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0a0a0a] mb-2">{svc.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{svc.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold bg-[#f4f4f4] text-[#555] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-[#00685c] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity -mb-1">
                Learn more
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
