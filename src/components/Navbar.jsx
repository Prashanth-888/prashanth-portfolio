import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";

const NavLink = ({ href, children }) => (
  <a href={href} className="text-white/80 hover:text-white transition px-3 py-2 text-sm md:text-base">
    {children}
  </a>
);

export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 bg-slate-950/70 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#top" className="font-bold tracking-tight text-white gradient-text text-lg md:text-xl">Prashanth</a>
        <nav className="hidden md:flex items-center">
          <NavLink href="#about">About</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#certs">Certifications</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" className="text-white/80 hover:text-white"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" className="text-white/80 hover:text-white"><Linkedin size={20} /></a>
          <a href={`mailto:${profile.email}`} className="text-white/80 hover:text-white"><Mail size={20} /></a>
        </div>
      </div>
    </header>
  )
}
