import { cn } from "@/lib/utils";

function IconBox({ icon: Icon, className }) {
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-brand transition-colors",
        className
      )}
    >
      <Icon className="size-5" />
    </div>
  );
}

export { IconBox };
