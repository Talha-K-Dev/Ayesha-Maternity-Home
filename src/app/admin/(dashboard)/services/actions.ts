"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { slugify } from "@/lib/slug";

const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3, "Title is required."),
  slug: z.string().trim().optional().or(z.literal("")),
  shortDescription: z.string().trim().min(10, "Short description is required.").max(220),
  description: z.string().trim().min(40, "Description is required."),
  icon: z.string().trim().optional().or(z.literal("")),
  isActive: z.string().optional(),
});

export type ServiceActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string; id?: string };

export async function createService(
  _prev: ServiceActionState,
  formData: FormData,
): Promise<ServiceActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);

  const data = parsed.data;
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const isActive = data.isActive === "on";

  const created = await prisma.service.create({
    data: {
      slug,
      title: data.title,
      shortDescription: data.shortDescription,
      description: data.description,
      icon: data.icon || null,
      isActive,
    },
  });

  return { ok: true, message: "Service created.", id: created.id };
}

export async function updateService(
  _prev: ServiceActionState,
  formData: FormData,
): Promise<ServiceActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);
  if (!parsed.data.id) return { ok: false, message: "Missing service id." };

  const data = parsed.data;
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const isActive = data.isActive === "on";

  await prisma.service.update({
    where: { id: data.id },
    data: {
      slug,
      title: data.title,
      shortDescription: data.shortDescription,
      description: data.description,
      icon: data.icon || null,
      isActive,
    },
  });

  return { ok: true, message: "Changes saved.", id: data.id };
}

export async function deleteService(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.service.delete({ where: { id } });
}

function toErrors(issues: { path: PropertyKey[]; message: string }[]): ServiceActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.map((p) => String(p)).join(".");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
}
