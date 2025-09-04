import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillBadge from "./components/SkillBadge";
import ProjectCard from "./components/ProjectCard";
import TimelineItem from "./components/TimelineItem";
import { motion } from "framer-motion";

import { profile, skills, projects, experience, education } from "./data";

const base = import.meta.env.BASE_URL;


const certificates = [
  { title: "Accenture Job Simulation", file: base + "certifications/ACCENTURE.pdf" },
  { title: "CISSP Workshop", file: base + "certifications/CISSP Certificate.pdf" },
  { title: "Discover Data Analysis", file: base + "certifications/Discover_Data_Analysis.pdf" },
  { title: "Generative AI (Microsoft)", file: base + "certifications/Generative_AI_Microsoft.pdf" },
  { title: "Fundamental AI Concepts", file: base + "certifications/Fundamental_AI_Concepts.pdf" },
  { title: "Fundamentals of Machine Learning", file: base + "certifications/Fundamental_of_Machine_Learning.pdf" },
  { title: "Java Programming", file: base + "certifications/java programming.pdf" },
  { title: "365 Workspace (Microsoft)", file: base + "certifications/Microsoft_365_Workspace.pdf" },
  { title: "DATA Certificate (TATA)", file: base + "certifications/TATA DATA CERTIFICATE.pdf" },
  { title: "Cyber Security (TCS)", file: base + "certifications/TCS CYBERSEC.pdf" }
];

export default function App(){
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-dvh bg-slate-950 text-white font-display">
      <Navbar />
      <Hero />

      {/* About */}
      <section id="about" className="py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="glass rounded-2xl p-6 border">
              <h2 className="text-2xl font-bold">About</h2>
              <p className="text-white/80 mt-3">
                I’m {profile.name}, a CS undergrad focused on building full-stack apps and secure systems.
                I love converting ideas into fast, clean UIs and robust backends, and I’m comfortable
                switching between development and security roles.
              </p>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 border">
            <h3 className="text-lg font-semibold">Quick Info</h3>
            <ul className="mt-3 space-y-1 text-white/80">
              <li><b>Location:</b> {profile.location}</li>
              <li><b>Email:</b> <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><b>Phone:</b> {profile.phone}</li>
              <li><b>GitHub:</b> <a className="underline" href={profile.github} target="_blank">/Prashanth-888</a></li>
              <li><b>LinkedIn:</b> <a className="underline" href={profile.linkedin} target="_blank">/prashanth-dev</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-5 border">
                <div className="text-white/90 font-semibold">{s.group}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((it, j) => <SkillBadge key={j} text={it} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Projects</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Experience</h2>
          <div className="glass rounded-2xl p-6 border">
            {experience.map((e, i) => <TimelineItem key={i} item={e} />)}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          <div className="glass rounded-2xl p-6 border">
            {education.map((ed, i) => <TimelineItem key={i} item={ed} />)}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Certifications</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {certificates.map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-xl glass border cursor-pointer shadow text-white/90"
                onClick={() => setSelected(c)}
              >
                <h3 className="font-semibold">{c.title}</h3>
              </motion.div>
            ))}
          </div>

          {selected && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
              <div className="bg-white rounded-xl max-w-3xl w-full p-4 relative">
                <button
                  className="absolute top-2 right-2 text-black font-bold"
                  onClick={() => setSelected(null)}
                >
                  ✕
                </button>
                <iframe
                  src={selected.file}
                  title={selected.title}
                  className="w-full h-[600px] rounded"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6 border">
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="text-white/80 mt-2">
              Want to collaborate or discuss an opportunity? Reach me via email or LinkedIn.
            </p>
            <div className="mt-4 flex gap-3">
              <a href={`mailto:${profile.email}`} className="px-4 py-2 rounded-xl bg-emerald-400 text-black font-semibold">Email me</a>
              <a href={profile.linkedin} target="_blank" className="px-4 py-2 rounded-xl glass border">LinkedIn</a>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 border">
            <h3 className="text-lg font-semibold">What I’m looking for</h3>
            <p className="text-white/80 mt-2">
              Internship or entry-level roles in full-stack development, security engineering, or ML-backed apps.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} {profile.displayName}. Built with React + Tailwind.
      </footer>
    </div>
  );
}
