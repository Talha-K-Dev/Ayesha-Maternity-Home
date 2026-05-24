import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { SettingsForm } from "@/app/admin/(dashboard)/settings/settings-form";

export default async function AdminSettingsPage() {
  const settings =
    (await prisma.siteSettings.findUnique({ where: { id: "default" } })) ??
    (await prisma.siteSettings.create({ data: { id: "default" } }));

  return (
    <div>
      <Badge className="bg-muted">Settings</Badge>
      <h1 className="mt-4 font-display text-2xl">Website settings</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Update the visible clinic details, contact information, and emergency disclaimer.
      </p>
      <SettingsForm
        initial={{
          midwifeName: settings.midwifeName,
          phone: settings.phone,
          whatsapp: settings.whatsapp,
          email: settings.email,
          address: settings.address,
          workingHours: settings.workingHours,
          emergencyNote: settings.emergencyNote,
        }}
      />
    </div>
  );
}

