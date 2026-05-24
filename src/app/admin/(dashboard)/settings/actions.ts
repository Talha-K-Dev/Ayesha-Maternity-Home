"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

const settingsSchema = z.object({
  midwifeName: z.string().trim().min(2),
  phone: z.string().trim().min(5),
  whatsapp: z.string().trim().min(5),
  email: z.string().trim().email(),
  address: z.string().trim().min(2),
  workingHours: z.string().trim().min(2),
  emergencyNote: z.string().trim().min(10),
});

export type SettingsActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string };

export async function updateSettings(
  _prev: SettingsActionState,
  formData: FormData,
): Promise<SettingsActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: { id: "default", ...parsed.data },
    update: parsed.data,
  });

  return { ok: true, message: "Settings updated." };
}
