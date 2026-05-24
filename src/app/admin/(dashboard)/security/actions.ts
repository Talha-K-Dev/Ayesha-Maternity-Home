"use server";

import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { generateTotpSecret, verifyTotpCode } from "@/lib/totp";
import QRCode from "qrcode";

export async function startMfaEnrollment() {
  const session = await requireAdmin();
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) throw new Error("User not found");

  // Generate a new secret and store it temporarily in mfaSecret (not enabled yet).
  const issuer = "Ayesha Midwife Care Admin";
  const account = user.email;
  const secret = generateTotpSecret(issuer, account);

  await prisma.user.update({
    where: { id: user.id },
    data: { mfaSecret: secret.base32, mfaEnabled: false },
  });

  const otpauthUrl = secret.otpauth_url ?? "";
  const qrDataUrl = otpauthUrl
    ? await QRCode.toDataURL(otpauthUrl, { margin: 1, width: 240 })
    : null;

  return { otpauthUrl, secretBase32: secret.base32, qrDataUrl };
}

export async function confirmMfaEnrollment(formData: FormData) {
  const session = await requireAdmin();
  const otp = String(formData.get("otp") ?? "");
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user?.mfaSecret) throw new Error("No enrollment in progress.");

  const ok = verifyTotpCode(user.mfaSecret, otp);
  if (!ok) throw new Error("Invalid code.");

  await prisma.user.update({
    where: { id: user.id },
    data: { mfaEnabled: true },
  });
}

export async function disableMfa(formData: FormData) {
  const session = await requireAdmin();
  const otp = String(formData.get("otp") ?? "");
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) throw new Error("User not found");
  if (!user.mfaEnabled || !user.mfaSecret) {
    await prisma.user.update({ where: { id: user.id }, data: { mfaEnabled: false, mfaSecret: null } });
    return;
  }
  const ok = verifyTotpCode(user.mfaSecret, otp);
  if (!ok) throw new Error("Invalid code.");

  await prisma.user.update({
    where: { id: user.id },
    data: { mfaEnabled: false, mfaSecret: null },
  });
}

export async function rotateNextAuthSecret() {
  // Optional helper: returns a new random string the user can paste into env.
  await requireAdmin();
  return crypto.randomBytes(32).toString("base64url");
}
