import { FolderKanban, House, Cpu, Mail, User } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export const site = {
  name: "Umme Habiba Siddiqui",
  brand: "Habiba",
  role: "Full Stack Developer",
  email: "siddiquiummehabiba41@gmail.com",
  profileImage: "/profile.jpeg",
  resume: {
    href: "/resume.pdf",
    fileName: "Umme-Habiba-Siddiqui-Resume.pdf",
  },
};

export const navLinks = [
  { label: "Home", href: "#home", icon: House },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Cpu },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Contact", href: "#contact", icon: Mail },
];

export const sectionIds = navLinks.map((link) => link.href.slice(1));

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/habiba-tech",
    icon: FaGithub,
    external: true,
    contact: { title: "GitHub", value: "Explore My Projects" },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/habiba-siddiqui-9ba35741a/",
    icon: FaLinkedinIn,
    external: true,
    contact: { title: "LinkedIn", value: "Connect With Me" },
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
    contact: { title: "Email Me", value: site.email },
  },
];

export const githubUrl = socialLinks[0].href;
