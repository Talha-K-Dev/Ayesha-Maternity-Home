"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { hashPassword, verifyPassword } from "@/lib/password";

const emailSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  currentPassword: z.string().min(1, "Current password is required."),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z.string().min(8, "New password must be at least 8 characters."),
});

export type AccountState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string };

export async function updateLoginEmail(_prev: AccountState, formData: FormData): Promise<AccountState> {
  const session = await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = emailSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return { ok: false, message: "User not found." };

  const ok = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!ok) return { ok: false, message: "Current password is incorrect." };

  const email = parsed.data.email.toLowerCase();
  await prisma.user.update({ where: { id: user.id }, data: { email } });

  return { ok: true, message: "Login email updated. Please log out and log back in." };
}

export async function updateLoginPassword(
  _prev: AccountState,
  formData: FormData,
): Promise<AccountState> {
  const session = await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = passwordSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return { ok: false, message: "User not found." };

  const ok = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!ok) return { ok: false, message: "Current password is incorrect." };

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });

  return { ok: true, message: "Password updated. Please log out and log back in." };
}

function toErrors(issues: { path: PropertyKey[]; message: string }[]): AccountState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.map((p) => String(p)).join(".");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
}

