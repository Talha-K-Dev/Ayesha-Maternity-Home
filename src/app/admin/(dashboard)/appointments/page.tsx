import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteAppointment, updateAppointmentStatus } from "@/app/admin/(dashboard)/appointments/actions";
import type { ReactNode } from "react";

const statuses = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;

export default async function AdminAppointmentsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const selected = typeof searchParams.status === "string" ? searchParams.status : "all";
  const statusFilter = statuses.includes(selected as any) ? (selected as any) : undefined;

  const appointments = await prisma.appointment.findMany({
    where: statusFilter ? { status: statusFilter } : undefined,
    orderBy: [{ createdAt: "desc" }],
    include: { service: true },
    take: 200,
  });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="bg-muted">Appointments</Badge>
          <h1 className="mt-4 font-display text-2xl">Manage appointments</h1>
          <p className="mt-2 text-sm leading-7 text-foreground/70">
            Filter, review, confirm, or cancel appointment requests.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterButton href="/admin/appointments" active={selected === "all"}>
            All
          </FilterButton>
          {statuses.map((s) => (
            <FilterButton key={s} href={`/admin/appointments?status=${s}`} active={selected === s}>
              {s.toLowerCase()}
            </FilterButton>
          ))}
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="hidden grid-cols-[1.3fr_1fr_1fr_1fr_1fr] gap-4 border-b border-border bg-muted/60 px-5 py-3 text-xs font-medium text-foreground/70 md:grid">
          <div>Patient</div>
          <div>Service</div>
          <div>Preferred</div>
          <div>Status</div>
          <div className="text-right">Actions</div>
        </div>

        <div className="divide-y divide-border">
          {appointments.length ? (
            appointments.map((a) => (
              <div
                key={a.id}
                className="grid gap-3 px-5 py-4 md:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] md:items-center"
              >
                <div>
                  <div className="text-sm font-medium">{a.patientName}</div>
                  <div className="text-xs text-foreground/60">{a.phone}</div>
                  <div className="text-xs text-foreground/60">{a.city}</div>
                </div>
                <div className="text-sm text-foreground/80">{a.service?.title ?? "—"}</div>
                <div className="text-sm text-foreground/80">
                  {new Date(a.preferredDate).toLocaleDateString()} • {a.preferredTime}
                </div>
                <div>
                  <StatusPill status={a.status} />
                </div>
                <div className="flex flex-wrap items-center justify-start gap-2 md:justify-end">
                  <form action={updateAppointmentStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={a.id} />
                    <select
                      name="status"
                      defaultValue={a.status}
                      className="h-9 rounded-2xl border border-border bg-card px-3 text-xs"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <Button size="sm" variant="secondary" type="submit">
                      Update
                    </Button>
                  </form>
                  <form action={deleteAppointment}>
                    <input type="hidden" name="id" value={a.id} />
                    <Button size="sm" variant="destructive" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>

                {(a.notes || a.pregnancyStage || a.email) && (
                  <div className="md:col-span-5">
                    <div className="mt-2 rounded-2xl bg-muted px-4 py-3 text-xs leading-6 text-foreground/70">
                      {a.email ? (
                        <div>
                          <span className="font-medium text-foreground/80">Email:</span> {a.email}
                        </div>
                      ) : null}
                      {a.pregnancyStage ? (
                        <div>
                          <span className="font-medium text-foreground/80">Stage:</span>{" "}
                          {a.pregnancyStage}
                        </div>
                      ) : null}
                      {a.notes ? (
                        <div>
                          <span className="font-medium text-foreground/80">Notes:</span> {a.notes}
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="px-5 py-10 text-sm text-foreground/70">
              No appointments found for this filter.
              <div className="mt-2">
                <Link className="text-primary underline underline-offset-4" href="/appointments">
                  View booking page
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterButton({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
        active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:brightness-95"
      }`}
    >
      {children}
    </Link>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    PENDING: "bg-[rgba(229,138,165,0.12)] text-[rgb(126,55,73)]",
    CONFIRMED: "bg-[rgba(47,111,98,0.12)] text-[rgb(22,87,76)]",
    CANCELLED: "bg-[rgba(239,68,68,0.10)] text-[rgb(153,27,27)]",
    COMPLETED: "bg-[rgba(59,130,246,0.10)] text-[rgb(29,78,216)]",
  };
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${map[status] ?? "bg-muted"}`}>
      {status}
    </span>
  );
}
