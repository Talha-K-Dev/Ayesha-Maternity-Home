"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z.string().trim().min(7, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email.").optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write a short message.").max(4000, "Message too long."),
});

export type ContactActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string };

export async function submitContact(
  _prev: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  // Placeholder behavior: in production, send email/WhatsApp notification or store in DB.
  return { ok: true, message: "Thanks — your message was sent. We’ll respond soon." };
}
