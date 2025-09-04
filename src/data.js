export const profile = {
  displayName: "Prashanth",
  name: "Prashanth",
  title: "Full-Stack Developer • Cybersecurity Enthusiast",
  summary:
    "Computer Science student at SJCE, Mysuru. Skilled in programming, full-stack development, and cybersecurity with hands-on pen-testing, bug hunting, and automation.",
  email: "prashanthdev888@gmail.com",
  phone: "9482674209",
  location: "Mysuru, India",
  github: "https://github.com/Prashanth-888",
  linkedin: "https://www.linkedin.com/in/prashanth-dev",
};

export const skills = [
  { group: "Languages", items: ["Java", "Python", "C++", "JavaScript", "C", "SQL", "Bash", "PowerShell", "HTML", "CSS"] },
  { group: "Frameworks", items: ["Flask", "Django", "React.js"] },
  { group: "Cybersecurity", items: ["MITRE ATT&CK", "OWASP Top 10", "VA/PT"] },
  { group: "Tools", items: ["Git", "VS Code", "IntelliJ", "Wireshark", "Nmap", "Metasploit", "Burp Suite"] },
  { group: "Databases / OS", items: ["MySQL", "MongoDB", "Windows", "Linux", "Kali Linux"] },
  { group: "Cloud / Concepts", items: ["Azure Security Center", "OOP", "DSA", "Networking", "Secure Coding"] },
];

export const projects = [
  {
    name: "UPI Fraud Detection",
    tag: "ML Project",
    year: "2025",
    link: "https://github.com/Prashanth-888/UPI_Fraud_Detection",
    tech: ["TensorFlow", "Flask", "Python", "Pandas", "Matplotlib"],
    bullets: [
      "Built a model to classify genuine vs. fraudulent UPI transactions with TensorFlow.",
      "Flask web app for real-time predictions with visual analytics dashboards.",
    ],
  },
  {
    name: "Web Vulnerability Scanner",
    tag: "Security",
    year: "2024",
    link: "https://github.com/Prashanth-888/Web-Vulnerability-Scanner",
    tech: ["Python", "requests", "BeautifulSoup", "socket"],
    bullets: [
      "Detects SQL Injection, XSS, and open ports; automates crawling & probing.",
      "CLI reporting; modular scanners for easy rule addition.",
    ],
  },
  {
    name: "FarmEasy (DBMS Project)",
    tag: "Academic",
    year: "2023",
    link: "https://github.com/Prashanth-888/Farmeasy",
    tech: ["MySQL", "Python/Flask or Java", "SQL"],
    bullets: [
      "Database system for farm resources and crop management with CRUD workflows.",
      "Simple reports and views for inventory and planning.",
    ],
  },
];

export const experience = [
  {
    role: "Bug Hunter",
    org: "Freelancer.com",
    period: "Jun 2022 — Sep 2022",
    bullets: [
      "Reported SQL injection and XSS with clear PoC and remediation hints.",
      "Used Burp Suite and Nmap for scanning, validation, and exploitation.",
    ],
  },
  {
    role: "Penetration Testing Assistant",
    org: "Bugcrowd",
    period: "Jun 2022 — Jul 2022",
    bullets: [
      "Performed reconnaissance and vulnerability scanning against targets.",
      "Assisted senior testers with documentation of findings and fixes.",
    ],
  },
];

export const education = [
  {
    inst: "SJCE, Mysuru",
    program: "B.E in Computer Science and Engineering",
    period: "2022 — 2026",
    meta: "CGPA: 7.18",
  },
  {
    inst: "AVS Brilliant PU College, Sindhanur",
    program: "PUC (Science)",
    period: "2022",
    meta: "92.16%",
  },
];

// ✅ Certifications with PDF links
const base = import.meta.env.BASE_URL;

export const certifications = [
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
