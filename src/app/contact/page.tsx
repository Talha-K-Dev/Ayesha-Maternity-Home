import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/app/contact/contact-form";
import { getSiteSettings } from "@/lib/settings";
import { Photo } from "@/components/site/photo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ayesha Midwife Care for pregnancy guidance, appointment requests, and women’s health consultations in Pakistan.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="We’re here to help"
        subtitle="For appointment requests, questions, or guidance. For emergencies, please contact your nearest hospital immediately."
      />

      <Container className="py-14">
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/3735746/pexels-photo-3735746.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Warm pregnancy care consultation"
                />
              </div>
            </div>
            <Card className="p-6">
              <div className="text-sm font-medium">Phone / WhatsApp</div>
              <p className="mt-2 text-sm text-foreground/70">
                <span className="font-medium">{settings.phone}</span>
              </p>
              <div className="mt-4">
                <Button className="w-full" asChild>
                  <a
                    href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-medium">Clinic / location</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                {settings.address}
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-muted">
                <div className="grid h-40 place-items-center text-sm text-foreground/60">
                  Google Maps placeholder
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-medium">Working hours</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                {settings.workingHours}
              </p>
              <p className="mt-4 text-xs leading-6 text-foreground/60">
                Emergency note: {settings.emergencyNote}
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
