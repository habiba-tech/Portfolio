# Habiba Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4, shadcn/ui (Base UI), React Icons and Motion.

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Project structure

```
public/                 resume.pdf, profile.jpeg, favicon
src/
  data/                 all editable content (site info, about, skills, projects)
  hooks/                useActiveSection
  lib/                  utils.js (cn helper), links.js
  components/
    ui/                 shadcn/ui primitives (button, card, badge, input, ...)
    layout/             Navbar, Footer, Logo, Container
    sections/           Hero, About, Skills, Projects, Contact
    shared/             Section, SectionHeading, Reveal, IconBox
  index.css             Tailwind + shadcn theme tokens
```

## Editing content

- Personal details, nav links and social links: `src/data/site.js`
- About text: `src/data/about.js`
- Skill groups: `src/data/skills.js`
- Projects: `src/data/projects.js`
- Technology logos: `src/data/techIcons.js` (map a skill name to a react-icons logo)

## Adding shadcn components

```bash
npx shadcn@latest add <component>
```
