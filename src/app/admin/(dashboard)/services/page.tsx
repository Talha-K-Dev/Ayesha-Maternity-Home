import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteService } from "@/app/admin/(dashboard)/services/actions";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { updatedAt: "desc" }, take: 200 });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="bg-muted">Services</Badge>
          <h1 className="mt-4 font-display text-2xl">Manage services</h1>
          <p className="mt-2 text-sm leading-7 text-foreground/70">
            Add, update, or hide services shown on the public site.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/services/new">New service</Link>
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="hidden grid-cols-[1.5fr_0.8fr_1fr] gap-4 border-b border-border bg-muted/60 px-5 py-3 text-xs font-medium text-foreground/70 md:grid">
          <div>Service</div>
          <div>Status</div>
          <div className="text-right">Actions</div>
        </div>
        <div className="divide-y divide-border">
          {services.length ? (
            services.map((s) => (
              <div
                key={s.id}
                className="grid gap-3 px-5 py-4 md:grid-cols-[1.5fr_0.8fr_1fr] md:items-center"
              >
                <div>
                  <div className="text-sm font-medium">{s.title}</div>
                  <div className="text-xs text-foreground/60">/{s.slug}</div>
                </div>
                <div className="text-sm">
                  {s.isActive ? (
                    <span className="rounded-full bg-[rgba(47,111,98,0.12)] px-3 py-1 text-xs font-medium text-[rgb(22,87,76)]">
                      Active
                    </span>
                  ) : (
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">Hidden</span>
                  )}
                </div>
                <div className="flex flex-wrap justify-start gap-2 md:justify-end">
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/admin/services/${s.id}`}>Edit</Link>
                  </Button>
                  <form action={deleteService}>
                    <input type="hidden" name="id" value={s.id} />
                    <Button variant="destructive" size="sm" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-10 text-sm text-foreground/70">No services yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}

