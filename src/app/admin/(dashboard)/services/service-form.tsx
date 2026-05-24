"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ServiceActionState } from "@/app/admin/(dashboard)/services/actions";

export function ServiceForm({
  action,
  initial,
  submitLabel,
}: {
  action: (prev: ServiceActionState, formData: FormData) => Promise<ServiceActionState>;
  initial?: {
    id?: string;
    title?: string;
    slug?: string;
    shortDescription?: string;
    description?: string;
    icon?: string | null;
    isActive?: boolean;
  };
  submitLabel: string;
}) {
  const initialState: ServiceActionState = { ok: false, message: "" };
  const [state, formAction, pending] = useActionState<ServiceActionState, FormData>(
    action,
    initialState,
  );
  const errors = state?.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state?.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <form action={formAction} className="mt-6 grid gap-4">
      {state.message ? (
        <div className={`rounded-2xl ${statusTone} px-4 py-3 text-sm text-foreground/80`}>
          {state.message}
        </div>
      ) : null}

      {initial?.id ? <input type="hidden" name="id" value={initial.id} /> : null}

      <Field label="Title" error={errors.title}>
        <Input name="title" defaultValue={initial?.title ?? ""} required />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Slug (optional)" error={errors.slug}>
          <Input name="slug" defaultValue={initial?.slug ?? ""} placeholder="auto-generated if empty" />
        </Field>
        <Field label="Icon (optional)" error={errors.icon}>
          <Input name="icon" defaultValue={initial?.icon ?? ""} placeholder="e.g., heart, baby, shield" />
        </Field>
      </div>

      <Field label="Short description" error={errors.shortDescription}>
        <Textarea
          name="shortDescription"
          defaultValue={initial?.shortDescription ?? ""}
          placeholder="Shown on cards and previews."
          required
        />
      </Field>

      <Field label="Full description" error={errors.description}>
        <Textarea
          name="description"
          defaultValue={initial?.description ?? ""}
          className="min-h-60"
          placeholder="Use blank lines to separate sections."
          required
        />
      </Field>

      <label className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3 text-sm">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={initial?.isActive ?? true}
          className="size-4 accent-[color:var(--primary)]"
        />
        Active (visible on public site)
      </label>

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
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
