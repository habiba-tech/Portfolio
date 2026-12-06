import {
  ChartColumn,
  Code2,
  Database,
  GitBranch,
  Palette,
  PenTool,
  Rocket,
  Server,
  Wrench,
} from "lucide-react";

export const skillGroups = [
  {
    title: "Frontend Development",
    icon: Palette,
    skills: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React.js", "Angular"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Mongoose"],
  },
  {
    title: "Programming",
    icon: Code2,
    skills: ["JavaScript", "Python", "Java", "PHP", "SQL", "C", "C++"],
  },
  {
    title: "Data & Analysis",
    icon: ChartColumn,
    skills: ["NumPy", "Pandas", "Matplotlib"],
  },
  {
    title: "UI/UX Design",
    icon: PenTool,
    skills: ["Figma", "Canva"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["VS Code", "Postman", "JMeter", "Linux", "Cisco"],
  },
  {
    title: "Deployment",
    icon: Rocket,
    skills: ["Vercel", "Netlify"],
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Git Bash"],
  },
];
