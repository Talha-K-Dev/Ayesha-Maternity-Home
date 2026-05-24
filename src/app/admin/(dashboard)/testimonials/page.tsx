import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

export default async function AdminTestimonialsPage() {
  const items = await prisma.testimonial.findMany({ orderBy: { updatedAt: "desc" }, take: 200 });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="bg-muted">Testimonials</Badge>
          <h1 className="mt-4 font-display text-2xl">Manage testimonials</h1>
          <p className="mt-2 text-sm leading-7 text-foreground/70">
            Add social proof to build trust — keep it respectful and private.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/testimonials/new">New testimonial</Link>
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="hidden grid-cols-[1.2fr_1.4fr_1fr] gap-4 border-b border-border bg-muted/60 px-5 py-3 text-xs font-medium text-foreground/70 md:grid">
          <div>Person</div>
          <div>Quote</div>
          <div className="text-right">Actions</div>
        </div>
        <div className="divide-y divide-border">
          {items.length ? (
            items.map((t) => (
              <div
                key={t.id}
                className="grid gap-3 px-5 py-4 md:grid-cols-[1.2fr_1.4fr_1fr] md:items-center"
              >
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-foreground/60">{t.city ?? "Pakistan"}</div>
                  <div className="mt-2 text-xs">
                    {t.isPublished ? (
                      <span className="rounded-full bg-[rgba(47,111,98,0.12)] px-3 py-1 font-medium text-[rgb(22,87,76)]">
                        Published
                      </span>
                    ) : (
                      <span className="rounded-full bg-muted px-3 py-1 font-medium">Hidden</span>
                    )}
                  </div>
                </div>
                <div className="max-h-16 overflow-hidden text-sm text-foreground/70">“{t.quote}”</div>
                <div className="flex flex-wrap justify-start gap-2 md:justify-end">
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/admin/testimonials/${t.id}`}>Edit</Link>
                  </Button>
                  <form action={deleteTestimonial}>
                    <input type="hidden" name="id" value={t.id} />
                    <Button variant="destructive" size="sm" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-10 text-sm text-foreground/70">No testimonials yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
