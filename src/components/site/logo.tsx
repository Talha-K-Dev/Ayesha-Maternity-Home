import Link from "next/link";
import { cn } from "@/components/cn";

export function SiteLogo({
  className,
  name = "Ayesha Midwife Care",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2", className)}>
      <span className="grid size-9 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <span className="font-display text-lg leading-none">A</span>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base text-foreground">{name}</span>
        <span className="block text-xs text-foreground/70">Pregnancy & newborn support</span>
      </span>
    </Link>
  );
}
