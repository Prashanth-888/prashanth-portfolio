import React from "react";

export default function SkillBadge({ text }){
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white text-sm border border-white/10">
      {text}
    </span>
  )
}
