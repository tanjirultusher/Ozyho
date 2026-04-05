"use client";

import { motion } from "framer-motion";

const links = {
  Company: ["About", "Services", "Work", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  Services: ["Web Development", "Mobile Apps", "AI Integration", "Cloud & DevOps"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#00685c] rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-lg">code</span>
              </div>
              <span className="text-white font-black font-[Manrope] tracking-tight text-xl">Ozyho</span>
            </div>
            <p className="text-sm text-[#555] leading-relaxed max-w-xs">
              A boutique software agency building digital products that scale. From idea to launch and beyond.
            </p>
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
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#666] hover:bg-[#00685c] hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="material-symbols-outlined text-base">{icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading} className="space-y-5">
              <h4 className="text-white font-bold text-sm">{heading}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-[#555] hover:text-[#00685c] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#444]">© 2024 Ozyho Software. All rights reserved.</p>
          <p className="text-xs text-[#444]">
            Built with{" "}
            <span className="text-[#00685c] font-semibold">Next.js</span> &{" "}
            <span className="text-[#00685c] font-semibold">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
