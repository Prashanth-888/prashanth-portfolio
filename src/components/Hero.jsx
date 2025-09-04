import React from "react";
import { motion } from "framer-motion";
import { profile } from "../data";

export default function Hero(){
  const letters = Array.from(profile.displayName);

  return (
    <section id="top" className="pt-16 md:pt-24 pb-16 md:pb-24 bg-hero-gradient">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold gradient-text tracking-tight"
          >
            <span className="inline-flex">
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.03 * i, type: "spring", stiffness: 250, damping: 18 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-3 md:mt-4 text-white/80 text-lg md:text-xl type-caret"
          >
            {profile.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="mt-6 max-w-3xl mx-auto text-white/70"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <a href="#projects" className="px-5 py-2.5 rounded-xl bg-emerald-400 text-black font-semibold hover:opacity-90 transition shadow-glow">View Projects</a>
            <a href="#contact" className="px-5 py-2.5 rounded-xl glass border text-white hover:bg-white/10 transition">Contact</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
