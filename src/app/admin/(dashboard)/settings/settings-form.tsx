"use client";

import { useActionState, type ReactNode } from "react";
import {
  updateSettings,
  type SettingsActionState,
} from "@/app/admin/(dashboard)/settings/actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function SettingsForm({
  initial,
}: {
  initial: {
    midwifeName: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    workingHours: string;
    emergencyNote: string;
  };
}) {
  const initialState: SettingsActionState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<SettingsActionState, FormData>(
    updateSettings,
    initialState,
  );
  const errors = state?.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state?.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <form action={action} className="mt-6 grid gap-4">
      {state.message ? (
        <div className={`rounded-2xl ${statusTone} px-4 py-3 text-sm text-foreground/80`}>
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Midwife name" error={errors.midwifeName}>
          <Input name="midwifeName" defaultValue={initial.midwifeName} required />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input name="email" type="email" defaultValue={initial.email} required />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" error={errors.phone}>
          <Input name="phone" defaultValue={initial.phone} required />
        </Field>
        <Field label="WhatsApp" error={errors.whatsapp}>
          <Input name="whatsapp" defaultValue={initial.whatsapp} required />
        </Field>
      </div>

      <Field label="Address" error={errors.address}>
        <Input name="address" defaultValue={initial.address} required />
      </Field>

      <Field label="Working hours" error={errors.workingHours}>
        <Input name="workingHours" defaultValue={initial.workingHours} required />
      </Field>

      <Field label="Emergency note" error={errors.emergencyNote}>
        <Textarea name="emergencyNote" defaultValue={initial.emergencyNote} required />
      </Field>

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving…" : "Save settings"}
      </Button>
    </form>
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
