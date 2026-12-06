import { ArrowUp, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { navLinks, site, socialLinks } from "@/data/site";
import { linkProps } from "@/lib/links";

import { Container } from "./Container";
import { Logo } from "./Logo";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-background pt-12 pb-6">
      <Container>
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Branding */}
          <div>
            <Logo className="text-2xl font-bold" />
            <p className="mt-3 text-sm font-medium text-brand">{site.role}</p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Building modern, responsive and user-friendly digital experiences
              through creativity and technology.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 text-base font-semibold">Quick Links</h3>
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map(({ label, href, icon: Icon }) => (
                <Button
                  key={href}
                  variant="ghost"
                  className="justify-start text-muted-foreground hover:text-brand"
                  nativeButton={false}
                  render={<a href={href} />}
                >
                  <Icon />
                  {label}
                </Button>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-5 text-base font-semibold">Connect With Me</h3>
            <p className="mb-5 text-sm leading-6 text-muted-foreground">
              Let's connect and explore opportunities together.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Button
                    key={link.label}
                    variant="outline"
                    size="icon-lg"
                    className="text-brand"
                    nativeButton={false}
                    render={
                      <a
                        href={link.href}
                        aria-label={link.label}
                        {...linkProps(link)}
                      />
                    }
                  >
                    <Icon />
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p className="text-center">
            © {year} {site.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            Made with
            <Heart className="size-3.5 fill-primary text-primary" />
            using React
          </p>

          <Button
            variant="ghost"
            size="sm"
            className="text-brand hover:text-fuchsia-400"
            nativeButton={false}
            render={<a href="#home" aria-label="Back to top" />}
          >
            Back to Top
            <ArrowUp />
          </Button>
        </div>
      </Container>
    </footer>
  );
}

export { Footer };
