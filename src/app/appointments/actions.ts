"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";

const appointmentSchema = z.object({
  patientName: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(32, "Phone number is too long."),
  email: z.string().trim().email("Please enter a valid email.").optional().or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city."),
  preferredDate: z.string().trim().min(1, "Please select a preferred date."),
  preferredTime: z.string().trim().min(1, "Please select a preferred time."),
  serviceId: z.string().trim().min(1, "Please choose a service."),
  pregnancyStage: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().max(2000, "Notes are too long.").optional().or(z.literal("")),
});

export type AppointmentActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string };

export async function createAppointment(
  _prev: AppointmentActionState,
  formData: FormData,
): Promise<AppointmentActionState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = appointmentSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  const data = parsed.data;
  const date = new Date(`${data.preferredDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, message: "Preferred date is invalid.", fieldErrors: { preferredDate: "Invalid date." } };
  }

  await prisma.appointment.create({
    data: {
      patientName: data.patientName,
      phone: data.phone,
      email: data.email || null,
      city: data.city,
      preferredDate: date,
      preferredTime: data.preferredTime,
      pregnancyStage: data.pregnancyStage || null,
      notes: data.notes || null,
      serviceId: data.serviceId,
    },
  });

  return {
    ok: true,
    message:
      "Appointment request received. We’ll confirm your appointment (or suggest an alternative time) shortly.",
  };
}
