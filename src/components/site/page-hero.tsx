import { Container } from "@/components/site/container";
import { Badge } from "@/components/ui/badge";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(229,138,165,0.30),transparent_60%)] blur-2xl" />
        <div className="absolute -bottom-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(47,111,98,0.20),transparent_60%)] blur-2xl" />
      </div>
      <Container className="relative py-14 sm:py-18">
        {eyebrow ? <Badge className="bg-muted">{eyebrow}</Badge> : null}
        <h1 className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
          {subtitle}
        </p>
      </Container>
    </div>
  );
}

