import { Badge } from "@/components/ui/badge";
import { techIcons } from "@/data/techIcons";
import { cn } from "@/lib/utils";

/** shadcn Badge with the technology's logo in front of its name. */
function TechBadge({ name, className }) {
  const Icon = techIcons[name];

  return (
    <Badge
      variant="secondary"
      className={cn(
        "h-auto gap-1.5 border-primary/15 font-normal transition-colors hover:border-primary/50 hover:text-brand [&>svg]:size-3.5!",
        className
      )}
    >
      {Icon && <Icon />}
      {name}
    </Badge>
  );
}

export { TechBadge };
