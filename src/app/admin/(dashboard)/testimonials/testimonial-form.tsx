"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { TestimonialActionState } from "@/app/admin/(dashboard)/testimonials/actions";

export function TestimonialForm({
  action,
  initial,
  submitLabel,
}: {
  action: (
    prev: TestimonialActionState,
    formData: FormData,
  ) => Promise<TestimonialActionState>;
  initial?: {
    id?: string;
    name?: string;
    city?: string | null;
    quote?: string;
    rating?: number | null;
    isPublished?: boolean;
  };
  submitLabel: string;
}) {
  const initialState: TestimonialActionState = { ok: false, message: "" };
  const [state, formAction, pending] = useActionState<TestimonialActionState, FormData>(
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <Input name="name" defaultValue={initial?.name ?? ""} required />
        </Field>
        <Field label="City (optional)" error={errors.city}>
          <Input name="city" defaultValue={initial?.city ?? ""} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Rating (optional)" error={errors.rating}>
          <Input name="rating" type="number" min={1} max={5} defaultValue={initial?.rating ?? ""} />
        </Field>
        <label className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3 text-sm">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={initial?.isPublished ?? true}
            className="size-4 accent-[color:var(--primary)]"
          />
          Published (visible on site)
        </label>
      </div>

      <Field label="Quote" error={errors.quote}>
        <Textarea name="quote" defaultValue={initial?.quote ?? ""} required />
      </Field>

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
