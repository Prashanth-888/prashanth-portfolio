import React from "react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectCard({ p }){
  return (
    <motion.a
      href={p.link}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4, scale: 1.01 }}
      className="block glass rounded-2xl p-5 border hover:shadow-glow transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-white font-semibold text-lg">{p.name}</div>
          <div className="text-xs text-white/60 mt-0.5">{p.tag} • {p.year}</div>
        </div>
        <ExternalLink className="text-white/70" size={18} />
      </div>
      <ul className="list-disc list-inside text-white/90 mt-3 space-y-1">
        {p.bullets.map((b, i) => <li key={i} className="text-sm">{b}</li>)}
      </ul>
      <div className="flex flex-wrap gap-2 mt-3">
        {p.tech.map((t, i) => (
          <span key={i} className="text-xs px-2 py-1 rounded bg-white/10 border border-white/10 text-white/80">{t}</span>
        ))}
      </div>
    </motion.a>
  )
}
