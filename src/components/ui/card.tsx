import { cn } from "@/components/cn";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-card shadow-[0_14px_50px_rgba(17,24,39,0.06)]",
        className,
      )}
      {...props}
    />
  );
}

