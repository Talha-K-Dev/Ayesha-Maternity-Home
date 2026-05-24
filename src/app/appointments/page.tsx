import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { AppointmentForm } from "@/app/appointments/appointment-form";
import { Photo } from "@/components/site/photo";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description:
    "Request an appointment for prenatal care, labour support, postnatal care, newborn guidance, breastfeeding support, or women’s health consultations in Pakistan.",
};

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const serviceSlug = typeof searchParams.service === "string" ? searchParams.service : undefined;

  const services = await prisma.service.findMany({
    where: { isActive: true },
    select: { id: true, title: true, slug: true },
    orderBy: { title: "asc" },
  });

  const preselectedServiceId =
    serviceSlug ? services.find((s) => s.slug === serviceSlug)?.id ?? null : null;

  return (
    <div>
      <PageHero
        eyebrow="Appointments"
        title="Request an appointment"
        subtitle="Share your preferred date and time. We’ll confirm your appointment (or suggest a nearby slot) as soon as possible."
      />

      <Container className="py-14">
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <AppointmentForm services={services} preselectedServiceId={preselectedServiceId} />
          </div>
          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/266688/pexels-photo-266688.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Newborn support and care"
                />
              </div>
            </div>
            <Card className="p-6">
              <div className="text-sm font-medium">What happens next?</div>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                <li>• Admin reviews your request</li>
                <li>• Appointment is confirmed or rescheduled</li>
                <li>• You receive a call/WhatsApp message (placeholder)</li>
              </ul>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-medium">Emergency disclaimer</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                If you have an emergency, please go to the nearest hospital immediately. This form
                is for appointment requests and non-urgent guidance.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
