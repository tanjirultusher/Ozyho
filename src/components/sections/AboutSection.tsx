"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const values = [
  { icon: "bolt", title: "Speed", desc: "We ship fast without cutting corners." },
  { icon: "verified", title: "Quality", desc: "Every pixel and every line of code matters." },
  { icon: "handshake", title: "Partnership", desc: "We work as an extension of your team." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Images collage */}
          <motion.div
            className="relative h-[520px]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Large image */}
            <div className="absolute top-0 left-0 w-[65%] h-[75%] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaborating"
                fill
                className="object-cover"
              />
            </div>
            {/* Small image */}
            <div className="absolute bottom-0 right-0 w-[50%] h-[55%] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80"
                alt="Developer at work"
                fill
                className="object-cover"
              />
            </div>
            {/* Accent dot */}
            <div className="absolute top-[72%] left-[60%] w-16 h-16 rounded-full bg-[#ffc641] opacity-80" />
            {/* Years badge */}
            <motion.div
              className="absolute top-6 right-6 bg-[#0a0a0a] text-white rounded-2xl px-5 py-4 text-center shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-3xl font-extrabold leading-none">4+</p>
              <p className="text-xs text-white/60 mt-1">Years of<br />Excellence</p>
            </motion.div>
          </motion.div>

          {/* Copy */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <span className="inline-block bg-[#00685c]/10 text-[#00685c] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
                About Us
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0a0a0a] leading-tight">
                A team obsessed with
                <span className="text-[#00685c]"> great software.</span>
              </h2>
            </div>

            <p className="text-[#555] text-lg leading-relaxed">
              Founded in 2020, Ozyho is a boutique software agency based globally.
              We partner with startups and enterprises to design, build, and scale
              digital products that users love and businesses rely on.
            </p>

            <p className="text-[#555] leading-relaxed">
              Our multidisciplinary team of engineers, designers, and strategists
              brings deep expertise across the full product lifecycle — from idea
              to launch and beyond.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  className="bg-[#f8f7f4] rounded-2xl p-5 space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#00685c]/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#00685c] text-lg">{v.icon}</span>
                  </div>
                  <p className="font-bold text-[#0a0a0a] text-sm">{v.title}</p>
                  <p className="text-xs text-[#777] leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#00685c] font-bold text-sm group"
              whileHover={{ x: 4 }}
            >
              Work with us
              <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
