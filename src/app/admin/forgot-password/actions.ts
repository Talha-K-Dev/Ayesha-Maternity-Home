"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { randomToken, sha256 } from "@/lib/tokens";
import { buildUrl, sendMail } from "@/lib/mail";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email."),
});

export type ForgotState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string };

export async function requestPasswordReset(_prev: ForgotState, formData: FormData): Promise<ForgotState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.map((p) => String(p)).join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: "Please fix the field.", fieldErrors };
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  // Always return success to prevent email enumeration.
  if (!user) {
    return { ok: true, message: "If that email exists, a reset link has been sent." };
  }

  const token = randomToken();
  const tokenHash = sha256(token);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 30); // 30 minutes

  await prisma.passwordResetToken.create({
    data: { userId: user.id, tokenHash, expiresAt },
  });

  const url = buildUrl(`/admin/reset-password?token=${encodeURIComponent(token)}`);
  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial;">
      <h2>Password reset</h2>
      <p>Use this link to reset your admin password. This link expires in 30 minutes.</p>
      <p><a href="${url}">Reset password</a></p>
      <p>If you did not request this, you can ignore this email.</p>
    </div>
  `;

  await sendMail({ to: user.email, subject: "Reset your admin password", html, text: `Reset password: ${url}` });

  return { ok: true, message: "If that email exists, a reset link has been sent." };
}

