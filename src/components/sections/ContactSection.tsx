"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const contactInfo = [
  { icon: "mail", label: "Email", value: "hello@ozyho.com" },
  { icon: "location_on", label: "Location", value: "Remote — Worldwide" },
  { icon: "schedule", label: "Response time", value: "Within 24 hours" },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to ApiContext
    setSent(true);
    setForm({ name: "", email: "", budget: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 bg-[#0a0a0a] overflow-hidden relative">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00685c]/15 blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-[#00685c]/20 text-[#64dac6] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Let&apos;s build something
            <br />
            <span className="text-[#00685c]">great together.</span>
          </h2>
          <p className="text-[#888] mt-5 text-lg max-w-xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left info */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#00685c]/15 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#64dac6] text-xl">{item.icon}</span>
                </div>
                <div>
                  <p className="text-xs text-[#666] font-semibold uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-[#666] font-semibold uppercase tracking-wider mb-4">Follow us</p>
              <div className="flex gap-3">
                {[
                  { icon: "language", label: "Website" },
                  { icon: "share", label: "LinkedIn" },
                  { icon: "alternate_email", label: "Twitter" },
                ].map(({ icon, label }) => (
                  <motion.a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#888] hover:bg-[#00685c] hover:text-white transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="material-symbols-outlined text-lg">{icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {sent ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-20 gap-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-[#00685c] flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-3xl">check</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Message sent!</h3>
                <p className="text-[#888]">We&apos;ll be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-[#666] font-semibold uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#00685c] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#666] font-semibold uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#00685c] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#666] font-semibold uppercase tracking-wider mb-2">
                    Project Budget
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#00685c] transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#1a1a1a]">Select a range</option>
                    <option value="5k-10k" className="bg-[#1a1a1a]">$5k – $10k</option>
                    <option value="10k-25k" className="bg-[#1a1a1a]">$10k – $25k</option>
                    <option value="25k-50k" className="bg-[#1a1a1a]">$25k – $50k</option>
                    <option value="50k+" className="bg-[#1a1a1a]">$50k+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#666] font-semibold uppercase tracking-wider mb-2">
                    Tell us about your project
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your project, goals, and timeline..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#00685c] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-[#00685c] text-white py-4 rounded-xl font-bold text-sm hover:bg-[#005047] transition-colors flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Send Message
                  <span className="material-symbols-outlined text-base">send</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
