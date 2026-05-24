"use client";

import { useActionState, useMemo, type ReactNode } from "react";
import {
  createAppointment,
  type AppointmentActionState,
} from "@/app/appointments/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

type ServiceOption = { id: string; title: string; slug: string };

export function AppointmentForm({
  services,
  preselectedServiceId,
}: {
  services: ServiceOption[];
  preselectedServiceId?: string | null;
}) {
  const initialState: AppointmentActionState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<AppointmentActionState, FormData>(
    createAppointment,
    initialState,
  );

  const errors = state?.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state?.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  const sorted = useMemo(
    () => [...services].sort((a, b) => a.title.localeCompare(b.title)),
    [services],
  );

  return (
    <Card className="p-6 sm:p-8">
      <form action={action} className="grid gap-4">
        {state.message ? (
          <div className={`rounded-2xl ${statusTone} px-4 py-3 text-sm text-foreground/80`}>
            {state.message}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Patient name" error={errors.patientName}>
            <Input name="patientName" placeholder="Your full name" required />
          </Field>
          <Field label="Phone number" error={errors.phone}>
            <Input name="phone" placeholder="+92 3xx xxxxxxx" required />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email (optional)" error={errors.email}>
            <Input name="email" type="email" placeholder="name@example.com" />
          </Field>
          <Field label="City" error={errors.city}>
            <Input name="city" placeholder="e.g., Karachi" required />
          </Field>
        </div>

        <Field label="Service" error={errors.serviceId}>
          <Select name="serviceId" required defaultValue={preselectedServiceId ?? ""}>
            <option value="" disabled>
              Select a service…
            </option>
            {sorted.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </Select>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Preferred date" error={errors.preferredDate}>
            <Input name="preferredDate" type="date" required />
          </Field>
          <Field label="Preferred time" error={errors.preferredTime}>
            <Input name="preferredTime" type="time" required />
          </Field>
        </div>

        <Field label="Pregnancy stage (optional)" error={errors.pregnancyStage}>
          <Input name="pregnancyStage" placeholder="e.g., 24 weeks / 2nd trimester" />
        </Field>

        <Field label="Notes (optional)" error={errors.notes}>
          <Textarea
            name="notes"
            placeholder="Anything you’d like to share (symptoms, questions, previous history — optional)"
          />
        </Field>

        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Submitting…" : "Submit appointment request"}
        </Button>
      </form>
    </Card>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-medium">{label}</label>
        {error ? <span className="text-xs text-red-700">{error}</span> : null}
      </div>
      {children}
    </div>
  );
}
