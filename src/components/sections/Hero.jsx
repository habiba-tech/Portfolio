import { ArrowUpRight, Download, GraduationCap } from "lucide-react";

import { Section } from "@/components/shared/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { aboutDetails } from "@/data/about";
import { site, socialLinks } from "@/data/site";
import { heroTech, techIcons } from "@/data/techIcons";
import { linkProps } from "@/lib/links";

function Hero() {
  return (
    <Section
      id="home"
      grid
      glow="top-24 right-1/4"
      className="flex min-h-[90vh] items-center py-28 sm:py-32"
    >
      <div className="grid w-full grid-cols-1 items-center gap-14 md:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Introduction */}
        <div className="order-2 md:order-1">
          <Badge
            variant="outline"
            className="mb-6 h-auto gap-2 rounded-full border-primary/30 bg-primary/5 px-3 py-1.5 text-brand"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {site.role}
          </Badge>

          <p className="mb-3 text-base text-muted-foreground">Hello, I'm</p>

          <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Umme Habiba
            <span className="block bg-linear-to-r from-brand to-fuchsia-400 bg-clip-text text-transparent">
              Siddiqui.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            I'm a Computer Science student and Full Stack Developer who enjoys
            building practical, responsive web applications. I work with modern
            frontend and backend technologies to turn ideas into useful digital
            products.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-11 px-5 shadow-lg shadow-primary/25"
              nativeButton={false}
              render={
                <a href={site.resume.href} download={site.resume.fileName} />
              }
            >
              <Download />
              Download Resume
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-11 px-5"
              nativeButton={false}
              render={<a href="#projects" />}
            >
              View Projects
              <ArrowUpRight />
            </Button>
          </div>

          {/* Social links */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Button
                  key={link.label}
                  variant="ghost"
                  className="text-muted-foreground hover:text-brand"
                  nativeButton={false}
                  render={<a href={link.href} {...linkProps(link)} />}
                >
                  <Icon />
                  {link.label}
                </Button>
              );
            })}
          </div>

          {/* Tech stack logos */}
          <div className="mt-10 border-t pt-6">
            <p className="mb-3 text-xs tracking-[2px] text-muted-foreground uppercase">
              Tech I work with
            </p>
            <ul className="flex flex-wrap gap-3">
              {heroTech.map((name) => {
                const Icon = techIcons[name];
                return (
                  <li
                    key={name}
                    title={name}
                    className="flex size-11 items-center justify-center rounded-xl border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-brand"
                  >
                    <Icon className="size-5" aria-label={name} />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Profile image */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-linear-to-br from-primary/40 to-fuchsia-500/30 blur-2xl"
            />

            <div className="relative size-64 overflow-hidden rounded-full border-4 border-primary/40 bg-card shadow-2xl shadow-primary/20 md:size-72 lg:size-[26rem]">
              <img
                src={site.profileImage}
                alt={site.name}
                className="size-full object-cover object-top"
              />
            </div>

            <Card className="absolute bottom-2 -left-4 sm:-left-8 [--card-spacing:--spacing(3)] bg-card/90 shadow-xl backdrop-blur-md">
              <CardContent className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-brand">
                  <GraduationCap className="size-5" />
                </span>
                <div className="pr-1">
                  <p className="text-xs font-semibold">
                    {aboutDetails[0].description}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Semester VI
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}

export { Hero };
