"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/components/cn";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { SiteLogo } from "@/components/site/logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/appointments", label: "Appointments" },
  { href: "/blog", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

type SiteNavbarProps = {
  settings: { midwifeName: string; phone: string; whatsapp: string };
};

export function SiteNavbar({ settings }: SiteNavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isTransparent = useMemo(() => pathname === "/", [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/60 backdrop-blur supports-[backdrop-filter]:bg-background/70",
        isTransparent && "bg-background/80",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <SiteLogo name={settings.midwifeName} />

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition hover:bg-muted",
                  active && "bg-muted",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild size="sm" className="shadow-sm">
            <Link href="/appointments">Book Appointment</Link>
          </Button>
        </div>

        <button
          className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-card shadow-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-border bg-background md:hidden">
          <Container className="py-3">
            <div className="flex flex-col gap-1">
              {nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm transition hover:bg-muted",
                      active && "bg-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Button asChild className="mt-2">
                <Link href="/appointments" onClick={() => setOpen(false)}>
                  Book Appointment
                </Link>
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
