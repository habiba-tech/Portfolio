import { IconBox } from "@/components/shared/IconBox";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TechBadge } from "@/components/shared/TechBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillGroups } from "@/data/skills";

function Skills() {
  return (
    <Section id="skills" glow="top-20 right-1/4">
      <SectionHeading
        eyebrow="My Technical Expertise"
        title="My"
        accent="Skills"
        description="Technologies and tools I use to build modern web applications and solve real-world problems."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08} className="h-full">
            <Card className="h-full [--card-spacing:--spacing(5)] transition duration-300 hover:ring-primary/50">
              <CardHeader className="flex items-center gap-3">
                <IconBox icon={group.icon} className="size-10" />
                <CardTitle className="font-semibold">{group.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <TechBadge
                    key={skill}
                    name={skill}
                    className="rounded-lg px-3 py-1.5 [&>svg]:size-4!"
                  />
                ))}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export { Skills };
