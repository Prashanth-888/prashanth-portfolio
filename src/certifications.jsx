import React, { useState } from "react";
import { motion } from "framer-motion";

const certificates = [
  { title: "Accenture Job Simulation", file: "/certifications/ACCENTURE.pdf" },
  { title: "CISSP Workshop", file: "/certifications/CISSP Certificate.pdf" },
  { title: "Discover Data Analysis", file: "/certifications/Discover_Data_Analysis.pdf" },
  { title: "Generative AI (Microsoft)", file: "/certifications/Generative_AI_Microsoft.pdf" },
  { title: "Fundamental AI Concepts", file: "/certifications/Fundamental_AI_Concepts.pdf" },
  { title: "Fundamentals of Machine Learning", file: "/certifications/Fundamental_of_Machine_Learning.pdf" },
{ title: "Java Programming", file: "/certifications/java programming.pdf" },
  { title: "365 Workspace (Microsoft)", file: "/certifications/Microsoft_365_Workspace.pdf" },
  { title: "DATA Certificate (TATA)", file: "/certifications/TATA DATA CERTIFICATE.pdf" },
  { title: "Cyber Security (TCS)", file: "/certifications/TCS CYBERSEC.pdf" }
];

export default function Certifications(){
  const [selected, setSelected] = useState(null);

  return (
    <section id="certifications" className="py-16 md:py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">Certifications</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div key={i} whileHover={{scale:1.05}} className="p-4 rounded-xl bg-white/10 text-white cursor-pointer shadow"
              onClick={()=>setSelected(cert)}>
              <h3 className="font-semibold">{cert.title}</h3>
            </motion.div>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl max-w-3xl w-full p-4 relative">
              <button className="absolute top-2 right-2 text-black font-bold" onClick={()=>setSelected(null)}>✕</button>
              <iframe src={selected.file} title={selected.title} className="w-full h-[600px] rounded"></iframe>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
