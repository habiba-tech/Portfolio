import { Code2, ExternalLink, Globe } from "lucide-react";

import { IconBox } from "@/components/shared/IconBox";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TechBadge } from "@/components/shared/TechBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/projects";
import { githubUrl } from "@/data/site";

const projectLinkClass = "text-brand hover:text-fuchsia-400";

function ProjectLink({ href, icon: Icon, children }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={projectLinkClass}
      nativeButton={false}
      render={<a href={href} target="_blank" rel="noreferrer" />}
    >
      <Icon />
      {children}
      <ExternalLink className="size-3" />
    </Button>
  );
}

function Projects() {
  return (
    <Section id="projects" glow="top-20 left-1/3">
      <SectionHeading
        eyebrow="My Recent Work"
        title="My"
        accent="Projects"
        description="Explore my development projects and real-world websites."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            y={22}
            delay={(index % 3) * 0.08}
            className="h-full"
          >
            <Card className="h-full [--card-spacing:--spacing(5)] transition-all duration-300 hover:-translate-y-1 hover:ring-primary/60">
              <CardHeader className="flex items-center justify-between">
                <IconBox icon={project.icon} className="size-11 rounded-xl" />
                <Badge
                  variant="outline"
                  className="h-auto border-primary/20 bg-primary/10 px-3 py-1.5 text-[10px] text-brand"
                >
                  {project.type}
                </Badge>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col gap-3">
                <div>
                  <CardTitle className="text-lg font-semibold">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="mt-1 text-xs font-medium text-brand">
                    {project.category}
                  </CardDescription>
                </div>

                <p className="text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <TechBadge
                      key={tech}
                      name={tech}
                      className="rounded-md px-2.5 py-1.5 text-[11px]"
                    />
                  ))}
                </div>
              </CardContent>

              {(project.github || project.live) && (
                <CardFooter className="gap-2 border-primary/15 bg-transparent py-3">
                  {project.github && (
                    <ProjectLink href={project.github} icon={Code2}>
                      GitHub
                    </ProjectLink>
                  )}
                  {project.live && (
                    <ProjectLink href={project.live} icon={Globe}>
                      Live Demo
                    </ProjectLink>
                  )}
                </CardFooter>
              )}
            </Card>
          </Reveal>
        ))}
      </div>

      {/* GitHub profile */}
      <div className="mt-10 text-center">
        <Button
          variant="outline"
          size="lg"
          className="h-10 rounded-full px-6 text-brand"
          nativeButton={false}
          render={<a href={githubUrl} target="_blank" rel="noreferrer" />}
        >
          <Code2 />
          Explore My GitHub
          <ExternalLink className="size-3.5" />
        </Button>
      </div>
    </Section>
  );
}

export { Projects };
