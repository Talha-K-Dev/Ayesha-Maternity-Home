"use client";

import { useActionState, type ReactNode } from "react";
import { submitContact, type ContactActionState } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

export function ContactForm() {
  const initialState: ContactActionState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<ContactActionState, FormData>(
    submitContact,
    initialState,
  );

  const errors = state?.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state?.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <Card className="p-6 sm:p-8">
      <form action={action} className="grid gap-4">
        {state.message ? (
          <div className={`rounded-2xl ${statusTone} px-4 py-3 text-sm text-foreground/80`}>
            {state.message}
          </div>
        ) : null}

        <Field label="Your name" error={errors.name}>
          <Input name="name" placeholder="Full name" required />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone" error={errors.phone}>
            <Input name="phone" placeholder="+92 3xx xxxxxxx" required />
          </Field>
          <Field label="Email (optional)" error={errors.email}>
            <Input name="email" type="email" placeholder="name@example.com" />
          </Field>
        </div>

        <Field label="Message" error={errors.message}>
          <Textarea name="message" placeholder="How can we help you?" required />
        </Field>

        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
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
