"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

const testimonialSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2, "Name is required."),
  city: z.string().trim().optional().or(z.literal("")),
  quote: z.string().trim().min(10, "Quote is required.").max(600, "Quote is too long."),
  rating: z.string().trim().optional().or(z.literal("")),
  isPublished: z.string().optional(),
});

export type TestimonialActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string; id?: string };

export async function createTestimonial(
  _prev: TestimonialActionState,
  formData: FormData,
): Promise<TestimonialActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = testimonialSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);

  const data = parsed.data;
  const rating = data.rating ? Number(data.rating) : null;

  const created = await prisma.testimonial.create({
    data: {
      name: data.name,
      city: data.city || null,
      quote: data.quote,
      rating: rating && Number.isFinite(rating) ? rating : null,
      isPublished: data.isPublished === "on",
    },
  });

  return { ok: true, message: "Testimonial created.", id: created.id };
}

export async function updateTestimonial(
  _prev: TestimonialActionState,
  formData: FormData,
): Promise<TestimonialActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = testimonialSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);
  if (!parsed.data.id) return { ok: false, message: "Missing testimonial id." };

  const data = parsed.data;
  const rating = data.rating ? Number(data.rating) : null;

  await prisma.testimonial.update({
    where: { id: data.id },
    data: {
      name: data.name,
      city: data.city || null,
      quote: data.quote,
      rating: rating && Number.isFinite(rating) ? rating : null,
      isPublished: data.isPublished === "on",
    },
  });

  return { ok: true, message: "Changes saved.", id: data.id };
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.testimonial.delete({ where: { id } });
}

function toErrors(issues: { path: PropertyKey[]; message: string }[]): TestimonialActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.map((p) => String(p)).join(".");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
}
