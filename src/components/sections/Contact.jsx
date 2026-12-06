import { ExternalLink, MapPin, MessageSquareText, Send, Tag, User, Mail } from "lucide-react";

import { IconBox } from "@/components/shared/IconBox";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site, socialLinks } from "@/data/site";
import { linkProps } from "@/lib/links";

const fields = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Enter your name", icon: User },
  { name: "email", label: "Your Email", type: "email", placeholder: "Enter your email", icon: Mail },
  { name: "subject", label: "Subject", type: "text", placeholder: "Enter subject", icon: Tag },
];

function handleSubmit(event) {
  event.preventDefault();

  const { name, email, subject, message } = Object.fromEntries(
    new FormData(event.currentTarget)
  );
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function Contact() {
  return (
    <Section id="contact" glow="bottom-10 left-1/4">
      <SectionHeading
        eyebrow="Let's Connect"
        title="Contact"
        accent="Me"
        description="Have a project idea, collaboration opportunity or just want to say hello? I'd love to hear from you."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Contact details */}
        <Reveal x={-25} y={0} duration={0.6}>
          <h3 className="mb-3 text-xl font-semibold sm:text-2xl">
            Let's Work Together
          </h3>
          <p className="mb-8 text-sm leading-7 text-muted-foreground">
            I'm {site.name}, a Full Stack Developer passionate about creating
            modern web applications and meaningful digital experiences.
          </p>

          <div className="space-y-4">
            {socialLinks.map((link, index) => (
              <Reveal key={link.label} y={15} duration={0.4} delay={index * 0.1}>
                <a
                  href={link.href}
                  className="group block"
                  {...linkProps(link)}
                >
                  <Card className="transition-all duration-300 group-hover:ring-primary/60">
                    <CardContent className="flex items-center gap-4">
                      <IconBox
                        icon={link.icon}
                        className="group-hover:bg-primary/25"
                      />
                      <div className="min-w-0 flex-1">
                        <CardTitle className="text-sm font-semibold">
                          {link.contact.title}
                        </CardTitle>
                        <CardDescription className="mt-1 text-xs break-all">
                          {link.contact.value}
                        </CardDescription>
                      </div>
                      <ExternalLink className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />
                    </CardContent>
                  </Card>
                </a>
              </Reveal>
            ))}
          </div>

          <Card className="mt-6 bg-primary/5 [--card-spacing:--spacing(5)]">
            <CardContent className="flex items-center gap-3">
              <MapPin className="size-5 text-brand" />
              <div>
                <CardTitle className="text-sm font-semibold">
                  Open to Opportunities
                </CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Let's connect and build something great.
                </CardDescription>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Contact form */}
        <Reveal x={25} y={0} duration={0.6}>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                Send Me a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below to get in touch.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {fields.map((field) => (
                  <div key={field.name} className="grid gap-2">
                    <Label htmlFor={`contact-${field.name}`}>{field.label}</Label>
                    <div className="relative">
                      <field.icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id={`contact-${field.name}`}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        className="h-10 pl-9"
                        required
                      />
                    </div>
                  </div>
                ))}

                <div className="grid gap-2">
                  <Label htmlFor="contact-message">Your Message</Label>
                  <div className="relative">
                    <MessageSquareText className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Write your message..."
                      className="min-h-32 resize-none pl-9"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-11 w-full bg-linear-to-r from-primary to-fuchsia-600 font-semibold hover:opacity-90"
                >
                  Send Message
                  <Send />
                </Button>
              </form>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

export { Contact };
