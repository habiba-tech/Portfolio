import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * Page section: consistent spacing, container width and an optional
 * decorative glow (`glow` takes positioning classes, e.g. "top-20 left-1/4")
 * and optional dot-grid backdrop (`grid`).
 */
function Section({ id, glow, grid = false, className, children }) {
  return (
    <section id={id} className={cn("relative overflow-hidden py-20", className)}>
      {grid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(color-mix(in_oklab,var(--brand)_22%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
        />
      )}
      {glow && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-72 rounded-full bg-primary/10 blur-[120px]",
            glow
          )}
        />
      )}
      <Container className="relative">{children}</Container>
    </section>
  );
}

export { Section };
