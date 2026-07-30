export const profile = {
  name: "Udhayakumar R",
  handle: "UDHAY",
  roles: ["Software Engineer", "AI Builder", "Problem Solver"],
  rotatingWords: ["Building", "Creating", "Learning", "Innovating", "Researching"],
  tagline:
    "Defence Research Intern at the Ministry of Defence, Government of India. DevOps and AI systems engineer working at the intersection of national security and machine intelligence.",
  location: "Tiruvallur, Tamil Nadu, India",
  availability: "Open to Opportunities",
  email: "simplyudhay@gmail.com",
  phone: "+91 4431497693",
  github: "https://github.com/Simplyudhay",
  githubUser: "Simplyudhay",
  linkedin: "https://www.linkedin.com/in/simplyudhay",
  instagram: "https://www.instagram.com/simplyudhay",
  resume: "https://www.linkedin.com/in/simplyudhay",
};

export const aboutCards = [
  {
    id: "education",
    label: "Education",
    title: "B.Tech — CSBS",
    lines: ["R.M.K Engineering College", "2021 — 2025", "CGPA 7.99 / 10"],
  },
  {
    id: "experience",
    label: "Experience",
    title: "Defence Research Intern",
    lines: ["Ministry of Defence, GoI", "Mar 2025 — Present", "Chennai, Tamil Nadu"],
  },
  {
    id: "mission",
    label: "Mission",
    title: "Engineering for impact",
    lines: [
      "Build AI systems that survive the real world",
      "Research-grade rigour, product-grade polish",
    ],
  },
  {
    id: "interests",
    label: "Interests",
    title: "Where curiosity goes",
    lines: ["Hybrid warfare & strategy", "Computer vision", "Cloud infrastructure", "Tamil fiction"],
  },
  {
    id: "values",
    label: "Values",
    title: "Non-negotiables",
    lines: ["Discipline over motivation", "Clarity over cleverness", "Ship, measure, iterate"],
  },
  {
    id: "languages",
    label: "Languages",
    title: "Human protocols",
    lines: ["Tamil — Native", "English — Professional", "Malayalam — Elementary", "German — Beginner"],
  },
];

export type Project = {
  id: string;
  codename: string;
  title: string;
  period: string;
  status: "ACTIVE" | "PUBLISHED" | "DEPLOYING";
  summary: string;
  features: string[];
  stack: string[];
  challenges: string;
  architecture: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "hybrid-warfare",
    codename: "OP // WARFARE-ANALYSIS",
    title: "Hybrid Warfare Tactics Analysis Platform",
    period: "May — Jul 2025",
    status: "ACTIVE",
    summary:
      "Interactive SPA visualizing modern hybrid warfare tactics and India's strategic countermeasures, built as a submission for CVRDE, Avadi.",
    features: [
      "Interactive visualization of hybrid warfare tactics",
      "Strategic countermeasure analysis for Indian defence",
      "Single-page application with modern web technologies",
      "Submitted to CVRDE for internship evaluation",
    ],
    stack: ["React.js", "Data Visualization", "Defence Analysis"],
    challenges:
      "Translating dense classified-adjacent strategy research into a visual model a non-specialist reviewer could parse in minutes.",
    architecture:
      "Client-rendered React SPA, structured JSON knowledge base, layered SVG/canvas visualization, deployed on Vercel edge.",
    links: [{ label: "View Platform", href: "https://cvrde.vercel.app/" }],
  },
  {
    id: "freshbox",
    codename: "OP // AI-RECON",
    title: "FreshBox AI — Plant Disease Identification",
    period: "2024 — 2025",
    status: "PUBLISHED",
    summary:
      "AI system co-developed with Rohit Arvind S to identify medicinal plants and improve supply-chain transparency.",
    features: [
      "CNN + IoT sensors for real-time environmental monitoring",
      "85% accuracy in plant identification",
      "Geolocation mapping for traceability",
      "Published in IEEE conference proceedings",
    ],
    stack: ["AI/ML", "IoT", "CNN", "Python"],
    challenges:
      "Keeping inference accurate on low-cost edge sensors with noisy field imagery and intermittent connectivity.",
    architecture:
      "Edge IoT capture → preprocessing pipeline → CNN classifier → geotagged traceability ledger → dashboard.",
    links: [
      { label: "IEEE Paper", href: "https://ieeexplore.ieee.org/abstract/document/11042340/" },
    ],
  },
  {
    id: "plantsense",
    codename: "OP // INTEL",
    title: "PlantSense",
    period: "2024 — 2025",
    status: "DEPLOYING",
    summary:
      "Medicinal-plant recognition platform for herbalists, focused on reducing misidentification and overharvesting.",
    features: [
      "85% identification accuracy using CNNs",
      "35% improvement in classification accuracy",
      "React.js interface for field usage",
      "20% reduction in misidentification errors",
    ],
    stack: ["React.js", "ML", "CNN", "IoT"],
    challenges:
      "Class imbalance across rare species and building trust signals so practitioners know when the model is unsure.",
    architecture:
      "React front end, REST inference API, transfer-learned CNN backbone, confidence-thresholded results.",
    links: [],
  },
  {
    id: "picauth",
    codename: "OP // SECURITY",
    title: "PicAuth",
    period: "2024",
    status: "ACTIVE",
    summary:
      "Image-based authentication system integrating machine learning for secure user verification.",
    features: [
      "Python and OpenCV image processing pipeline",
      "Facial recognition with data encryption",
      "Scalable design for access-control systems",
      "Open source implementation",
    ],
    stack: ["Python", "OpenCV", "Security"],
    challenges: "Balancing false-accept rate against usability under uncontrolled lighting.",
    architecture: "Capture → face embedding → encrypted vector store → threshold match → session issue.",
    links: [{ label: "GitHub Repository", href: "https://github.com/Simplyudhay/PicAuth" }],
  },
  {
    id: "floatchat",
    codename: "OP // OCEAN-DATA-AI",
    title: "FloatChat — Ocean Data Explorer",
    period: "2025",
    status: "ACTIVE",
    summary:
      "AI-powered conversational web app democratizing access to Argo oceanographic data through natural-language queries.",
    features: [
      "Immersive ocean-themed UI with Tailwind CSS",
      "Motion-driven page transitions",
      "Chart.js + Leaflet float tracking and maps",
      "Dynamic light/dark theme system",
      "Simulated NLP backend for prototyping",
    ],
    stack: ["JavaScript", "Data Visualization", "AI / NLP", "Leaflet"],
    challenges:
      "Mapping fuzzy natural-language questions onto a strict scientific dataset without hallucinating values.",
    architecture:
      "Intent parser → query builder → Argo dataset adapter → chart/map renderers with shared state.",
    links: [{ label: "View Platform", href: "https://simplyudhay.github.io/floatchat" }],
  },
  {
    id: "airq",
    codename: "OP // AIR-QUALITY-AI",
    title: "AirQ Intelligence — O₃ & NO₂ Forecasting",
    period: "2025",
    status: "ACTIVE",
    summary:
      "Satellite-driven forecasting app using Sentinel-5P/TROPOMI and ERA5 data for short-term ground-level ozone and nitrogen dioxide prediction.",
    features: [
      "Satellite + reanalysis data fusion",
      "Short-horizon AI forecasting models",
      "Real-time pollutant maps",
      "Health-impact oriented reporting",
    ],
    stack: ["Python", "Satellite Data", "ML", "Geospatial"],
    challenges: "Aligning coarse satellite retrievals with ground-truth station readings.",
    architecture: "Ingest S5P/ERA5 → spatial resampling → gradient-boosted forecaster → web viewer.",
    links: [],
  },
];

export const experience = [
  {
    company: "Ministry of Defence — Government of India",
    role: "Defence Research Intern",
    duration: "Mar 2025 — Present",
    location: "Chennai, Tamil Nadu",
    achievements: [
      "Conducted research and analytical briefings on military strategy and national security",
      "Authored 'Emerging Hybrid Warfare Tactics and India's Strategic Countermeasures'",
      "Engaged in academic review discussions with defence research staff",
    ],
    tech: ["Research", "Strategic Analysis", "React.js", "Data Visualization"],
  },
  {
    company: "Independent / Open Source",
    role: "DevOps & Software Engineer",
    duration: "2023 — Present",
    location: "Remote",
    achievements: [
      "Built and shipped six major AI and platform projects end to end",
      "Containerized and deployed workloads across AWS and Oracle Cloud",
      "Maintained CI/CD pipelines and versioned release workflows",
    ],
    tech: ["Docker", "AWS", "CI/CD", "PostgreSQL", "Linux"],
  },
  {
    company: "R.M.K Engineering College",
    role: "B.Tech — Computer Science & Business Systems",
    duration: "Oct 2021 — Jun 2025",
    location: "Tamil Nadu",
    achievements: [
      "CGPA 7.99 / 10",
      "IEEE-published undergraduate research",
      "11+ professional certifications completed alongside coursework",
    ],
    tech: ["Algorithms", "Systems", "Business Systems"],
  },
];

export const timeline = [
  { year: "2020", kind: "Writing", title: "Published Tamil fiction", detail: "Four short stories published on Pratilipi." },
  { year: "2021", kind: "Education", title: "Started B.Tech CSBS", detail: "R.M.K Engineering College, Tamil Nadu." },
  { year: "2023", kind: "Engineering", title: "DevOps & cloud focus", detail: "AWS, Docker and CI/CD certifications and practice." },
  { year: "2024", kind: "Projects", title: "PicAuth & PlantSense", detail: "Computer vision security and medicinal plant AI." },
  { year: "2025", kind: "Research", title: "Ministry of Defence internship", detail: "Hybrid warfare research and CVRDE platform." },
  { year: "2025", kind: "Achievement", title: "IEEE publication", detail: "FreshBox AI accepted into IEEE proceedings." },
];

export const skills = [
  { id: "react", label: "React", group: "frontend" },
  { id: "js", label: "JavaScript", group: "frontend" },
  { id: "tailwind", label: "Tailwind", group: "frontend" },
  { id: "node", label: "Node", group: "backend" },
  { id: "python", label: "Python", group: "backend" },
  { id: "fastapi", label: "FastAPI", group: "backend" },
  { id: "postgres", label: "PostgreSQL", group: "backend" },
  { id: "docker", label: "Docker", group: "infra" },
  { id: "aws", label: "AWS", group: "infra" },
  { id: "linux", label: "Linux", group: "infra" },
  { id: "git", label: "Git", group: "infra" },
  { id: "cicd", label: "CI/CD", group: "infra" },
  { id: "tensorflow", label: "TensorFlow", group: "ai" },
  { id: "opencv", label: "OpenCV", group: "ai" },
  { id: "cnn", label: "CNN", group: "ai" },
] as const;

export const skillLinks: [string, string][] = [
  ["react", "js"],
  ["react", "tailwind"],
  ["js", "node"],
  ["node", "postgres"],
  ["node", "docker"],
  ["python", "fastapi"],
  ["python", "tensorflow"],
  ["python", "opencv"],
  ["tensorflow", "cnn"],
  ["opencv", "cnn"],
  ["fastapi", "postgres"],
  ["docker", "aws"],
  ["docker", "linux"],
  ["linux", "git"],
  ["git", "cicd"],
  ["cicd", "aws"],
  ["react", "fastapi"],
  ["cnn", "react"],
];

export const stats = [
  { label: "Major Projects", value: 6, suffix: "" },
  { label: "Publications", value: 6, suffix: "+" },
  { label: "Certifications", value: 11, suffix: "+" },
  { label: "Internships", value: 2, suffix: "" },
  { label: "Years Building", value: 4, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
];

export const posts = [
  {
    title: "Hybrid warfare, explained for engineers",
    excerpt:
      "What grey-zone conflict actually looks like in systems terms, and why software people should care about it.",
    tags: ["Defence", "Research"],
    read: "8 min",
    date: "Jul 2025",
  },
  {
    title: "Shipping CNNs that survive the field",
    excerpt:
      "Lessons from deploying plant-identification models on low-cost edge hardware with unreliable connectivity.",
    tags: ["AI", "Edge"],
    read: "6 min",
    date: "Apr 2025",
  },
  {
    title: "A pragmatic CI/CD setup for solo builders",
    excerpt: "The minimum viable pipeline that still gives you rollback, previews and confidence.",
    tags: ["DevOps", "Docker"],
    read: "5 min",
    date: "Jan 2025",
  },
  {
    title: "Designing conversational data explorers",
    excerpt: "How FloatChat maps fuzzy questions onto strict oceanographic datasets without hallucinating.",
    tags: ["AI", "UX"],
    read: "7 min",
    date: "Nov 2024",
  },
];

export const publications = [
  {
    title: "FreshBox AI: Plant Disease Identification",
    venue: "IEEE Conference Proceedings",
    year: "2025",
    href: "https://ieeexplore.ieee.org/abstract/document/11042340/",
  },
  {
    title: "நம்பிக்கை",
    venue: "Pratilipi · Tamil short story",
    year: "2020",
    href: "https://pratilipi.page.link/xAvBycMPH7VhG4ic6",
  },
  {
    title: "கடந்துபோகாத காதல்",
    venue: "Pratilipi · Tamil romance",
    year: "2020",
    href: "https://pratilipi.page.link/ypUo1vzEYwiUAkkn8",
  },
  {
    title: "இவள்...?",
    venue: "Pratilipi · Tamil mystery",
    year: "2020",
    href: "https://tamil.pratilipi.com/story/இவள்-சிறுகதை-jstejjzfcpo6?language=TAMIL",
  },
  {
    title: "நட்சத்திரம்",
    venue: "Pratilipi · Literary",
    year: "2020",
    href: "https://tamil.pratilipi.com/story/நட்சத்திரம்-9adssaroltcb?language=TAMIL",
  },
];

export const assistantKnowledge: { keys: string[]; answer: string }[] = [
  {
    keys: ["project", "work", "built", "portfolio"],
    answer:
      "Six major operations are on file: Hybrid Warfare Analysis Platform, FreshBox AI, PlantSense, PicAuth, FloatChat and AirQ Intelligence. Open the PROJECTS module to expand any mission file.",
  },
  {
    keys: ["react", "frontend", "javascript"],
    answer:
      "React is core to my front-end stack — used in the CVRDE hybrid warfare platform, PlantSense and FloatChat, usually with Tailwind and motion-driven interfaces.",
  },
  {
    keys: ["skill", "stack", "tech", "technolog"],
    answer:
      "Primary stack: React, JavaScript/TypeScript, Python, FastAPI, Node, PostgreSQL, Docker, AWS, Linux, Git, CI/CD, TensorFlow and OpenCV. See the neural map in the SKILLS module.",
  },
  {
    keys: ["education", "college", "study", "degree", "cgpa"],
    answer:
      "B.Tech in Computer Science & Business Systems at R.M.K Engineering College (2021–2025), CGPA 7.99/10.",
  },
  {
    keys: ["experience", "job", "intern", "defence", "defense"],
    answer:
      "Currently a Defence Research Intern at the Ministry of Defence, Government of India (Mar 2025 – present), researching hybrid warfare tactics and India's strategic countermeasures.",
  },
  {
    keys: ["resume", "cv", "download"],
    answer: "Resume access is in the header — the RESUME action opens my full profile and credentials.",
  },
  {
    keys: ["contact", "email", "hire", "reach", "available"],
    answer:
      "Status: open to opportunities. Reach me at simplyudhay@gmail.com or through the secure channel in the CONTACT module.",
  },
  {
    keys: ["publication", "paper", "ieee", "writing", "story"],
    answer:
      "One IEEE conference paper on FreshBox AI, plus four published Tamil short stories on Pratilipi. Listed in the PUBLICATIONS module.",
  },
  {
    keys: ["who", "about", "you", "udhay"],
    answer:
      "I'm Udhayakumar R — software engineer, AI builder and defence research intern based in Tamil Nadu, India.",
  },
];
