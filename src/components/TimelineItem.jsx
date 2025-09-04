import React from "react";

export default function TimelineItem({ item }){
  return (
    <div className="relative pl-6 border-l-2 border-white/10 pb-6">
      <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-emerald-400 shadow-glow"></div>
      <div className="text-white font-semibold">{item.role || item.inst}</div>
      <div className="text-white/70 text-sm">{item.org || item.program}</div>
      <div className="text-white/50 text-xs mt-0.5">{item.period || item.meta}</div>
      {item.bullets && (
        <ul className="list-disc list-inside text-white/80 mt-2 space-y-1">
          {item.bullets.map((b, i) => <li key={i} className="text-sm">{b}</li>)}
        </ul>
      )}
    </div>
  )
}
