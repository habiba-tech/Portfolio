import {
  Globe,
  Leaf,
  Newspaper,
  PawPrint,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export const projects = [
  {
    title: "Mamta Samajik Sanstha",
    category: "NGO Website",
    type: "Live Website",
    icon: Globe,
    description:
      "A website for Mamta Samajik Sanstha, presenting the organization's online presence and information through a dedicated website.",
    technologies: ["Website Development", "Responsive Design"],
    live: "https://mamtasamajeeksansta.org/",
  },
  {
    // TODO: confirm repo name/URL and description for this project.
    title: "InAmigos",
    category: "NGO Website",
    type: "Frontend",
    icon: Globe,
    description:
      "A website for InAmigos Foundation, an NGO based in Bilaspur, Chhattisgarh, presenting its mission, initiatives and community work online.",
    technologies: ["Website Development", "Responsive Design"],
    github: "https://in-amigos-webpage-ruddy.vercel.app/",
  },
  {
    title: "FamiPet",
    category: "Full Stack Web Application",
    type: "Full Stack",
    icon: PawPrint,
    description:
      "A pet adoption and management platform. My contribution included backend development, API integration, authentication and database operations.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "FastAPI",
      "TensorFlow",
    ],
    github: "https://github.com/habiba-tech/FamiPet",
  },
  {
    title: "TCN-24 News",
    category: "News Website",
    type: "Full Stack",
    icon: Newspaper,
    description:
      "A dynamic news platform featuring category-based news, an Angular frontend, Express backend and YouTube video integration.",
    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "YouTube API",
    ],
    github: "https://github.com/habiba-tech/TCN-24-News",
  },
  {
    title: "Live Code Editor",
    category: "Web Application",
    type: "Frontend",
    icon: Terminal,
    description:
      "An online code editor where users can write HTML, CSS and JavaScript and instantly see their output in a live preview.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/habiba-tech/Live-Code-Editor",
    live: "https://livecode-editor.vercel.app/",
  },
  {
    title: "CyberGuard App",
    category: "Cybersecurity Project",
    type: "Security",
    icon: ShieldCheck,
    description:
      "A cybersecurity application focused on exploring security-related concepts and practical software development.",
    technologies: ["Cybersecurity", "Web Development"],
    live: "https://cyberguard-app.vercel.app/",
  },
  {
    title: "Organic Food Website",
    category: "Website Development",
    type: "Frontend",
    icon: Leaf,
    description:
      "An organic food website with dedicated Products, About, Contact and Gallery sections.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/habiba-tech/Organic-Food-Website",
    live: "https://organic-food-website-seven.vercel.app/",
  },
  {
    title: "AI Photo Integrity Checker",
    category: "Cybersecurity Concept",
    type: "Frontend",
    icon: ShieldCheck,
    description:
      "A frontend concept that simulates checking whether images are AI-generated or potentially fake using an integrity analysis interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/habiba-tech/AI-Photo-Integrity-Checker",
    live: "https://ai-photo-integrity-checker.vercel.app/",
  },
];
