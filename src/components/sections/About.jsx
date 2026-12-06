import { IconBox } from "@/components/shared/IconBox";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { aboutDetails, aboutParagraphs } from "@/data/about";

function About() {
  return (
    <Section id="about" glow="top-20 left-1/4">
      <SectionHeading eyebrow="Get to know me" title="About" accent="Me" />

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Bio */}
        <Reveal x={-20} y={0} duration={0.6}>
          <h3 className="mb-5 text-xl leading-snug font-semibold sm:text-2xl">
            Passionate About Building{" "}
            <span className="text-brand">Digital Experiences</span>
          </h3>

          <div className="space-y-4 text-[15px] leading-7 text-muted-foreground">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        {/* Details */}
        <Reveal x={20} y={0} duration={0.6} className="flex flex-col gap-4">
          {aboutDetails.map((item) => (
            <Card
              key={item.title}
              className="transition duration-300 hover:ring-primary/50"
            >
              <CardContent className="flex items-center gap-4">
                <IconBox icon={item.icon} />

                <div className="min-w-0">
                  <CardTitle className="font-semibold">{item.title}</CardTitle>
                  <p className="mt-1 text-sm text-foreground/80">
                    {item.description}
                  </p>
                  <CardDescription className="mt-1 text-xs">
                    {item.extra}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export { About };
