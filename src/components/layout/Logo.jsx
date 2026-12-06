import { Zap } from "lucide-react";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function Logo({ className, ...props }) {
  return (
    <a
      href="#home"
      className={cn(
        "inline-flex items-center gap-2 text-xl font-semibold tracking-tight",
        className
      )}
      {...props}
    >
      <Zap className="size-[22px] fill-brand text-brand" />
      {site.brand}
      <span className="text-brand">.</span>
    </a>
  );
}

export { Logo };
