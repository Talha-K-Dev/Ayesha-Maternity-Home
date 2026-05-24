import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";

export default async function AdminDashboardPage() {
  const [totalAppointments, pending, confirmed, cancelled, completed, totalPosts] =
    await Promise.all([
      prisma.appointment.count(),
      prisma.appointment.count({ where: { status: "PENDING" } }),
      prisma.appointment.count({ where: { status: "CONFIRMED" } }),
      prisma.appointment.count({ where: { status: "CANCELLED" } }),
      prisma.appointment.count({ where: { status: "COMPLETED" } }),
      prisma.blogPost.count(),
    ]);

  const cards = [
    { label: "Total appointments", value: totalAppointments },
    { label: "Pending", value: pending },
    { label: "Confirmed", value: confirmed },
    { label: "Cancelled", value: cancelled },
    { label: "Completed", value: completed },
    { label: "Total blog posts", value: totalPosts },
  ];

  return (
    <div>
      <Badge className="bg-muted">Overview</Badge>
      <h1 className="mt-4 font-display text-2xl">Dashboard</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Manage appointments, posts, services, testimonials, and site settings.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-3xl border border-border bg-card p-5 shadow-sm">
            <div className="text-sm text-foreground/70">{c.label}</div>
            <div className="mt-2 font-display text-3xl text-foreground">{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

