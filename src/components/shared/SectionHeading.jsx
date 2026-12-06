import { Separator } from "@/components/ui/separator";

import { Reveal } from "./Reveal";

function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <Reveal duration={0.6} className="mb-12 text-center">
      <p className="mb-3 text-xs tracking-[3px] text-brand uppercase">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold sm:text-4xl">
        {title} <span className="text-brand">{accent}</span>
      </h2>

      <Separator className="mx-auto mt-4 w-14 rounded-full bg-linear-to-r from-primary to-fuchsia-500 data-horizontal:h-[3px]" />

      {description && (
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export { SectionHeading };
