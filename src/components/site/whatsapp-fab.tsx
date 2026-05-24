"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab({ whatsapp }: { whatsapp: string }) {
  const href = `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-black/10 transition hover:brightness-95"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-5" />
      WhatsApp
    </Link>
  );
}
