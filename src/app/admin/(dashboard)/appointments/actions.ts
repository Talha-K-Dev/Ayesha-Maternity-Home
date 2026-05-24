"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

const statusSchema = z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"]);

export async function updateAppointmentStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const statusRaw = String(formData.get("status") ?? "");
  const status = statusSchema.parse(statusRaw);
  await prisma.appointment.update({ where: { id }, data: { status } });
}

export async function deleteAppointment(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  // Use deleteMany to avoid throwing when the record is already deleted (stale UI / double-submit).
  await prisma.appointment.deleteMany({ where: { id } });
}
