"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  UserRound,
  Settings,
  Sparkles,
  Star,
} from "lucide-react";
import { cn } from "@/components/cn";
import { Card } from "@/components/ui/card";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/posts", label: "Blog Posts", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/account", label: "Account", icon: UserRound },
  { href: "/admin/security", label: "Security", icon: LockKeyhole },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <Card className="p-3 lg:sticky lg:top-20">
      <div className="px-3 py-2 font-display text-lg">Admin</div>
      <nav className="mt-2 grid gap-1">
        {items.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition hover:bg-muted",
                active && "bg-muted",
              )}
            >
              <Icon className="size-4 text-primary" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </Card>
  );
}
