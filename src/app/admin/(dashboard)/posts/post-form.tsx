"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { PostActionState } from "@/app/admin/(dashboard)/posts/actions";

export function PostForm({
  action,
  initial,
  submitLabel,
}: {
  action: (prev: PostActionState, formData: FormData) => Promise<PostActionState>;
  initial?: {
    id?: string;
    title?: string;
    slug?: string;
    excerpt?: string;
    coverImage?: string | null;
    content?: string;
    isPublished?: boolean;
  };
  submitLabel: string;
}) {
  const initialState: PostActionState = { ok: false, message: "" };
  const [state, formAction, pending] = useActionState<PostActionState, FormData>(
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
        <Field label="Cover image URL (optional)" error={errors.coverImage}>
          <Input name="coverImage" defaultValue={initial?.coverImage ?? ""} placeholder="https://…" />
        </Field>
      </div>

      <Field label="Excerpt" error={errors.excerpt}>
        <Textarea
          name="excerpt"
          defaultValue={initial?.excerpt ?? ""}
          placeholder="A short summary shown on the blog list page."
          required
        />
      </Field>

      <Field label="Content" error={errors.content}>
        <Textarea
          name="content"
          defaultValue={initial?.content ?? ""}
          className="min-h-60"
          placeholder="Write your article. Use blank lines to separate paragraphs."
          required
        />
      </Field>

      <label className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3 text-sm">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={initial?.isPublished ?? false}
          className="size-4 accent-[color:var(--primary)]"
        />
        Publish now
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
