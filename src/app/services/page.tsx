import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/site/photo";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Prenatal care, pregnancy consultation, labour support, postnatal care, newborn care guidance, breastfeeding support, and women’s health consultations in Pakistan.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { title: "asc" },
  });

  return (
    <div>
      <PageHero
        eyebrow="Services"
        title="Care designed for every stage"
        subtitle="Choose the support you need — pregnancy guidance, birth preparation, postnatal recovery, newborn care, breastfeeding support, and women’s health consultations."
      />

      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="overflow-hidden rounded-3xl border border-border bg-card md:col-span-2">
            <div className="relative aspect-[16/9]">
              <Photo
                src="https://images.pexels.com/photos/3735746/pexels-photo-3735746.jpeg?auto=compress&cs=tinysrgb&w=1800"
                alt="Warm care consultation"
                priority
              />
            </div>
          </div>
          <div className="grid gap-5">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/459976/pexels-photo-459976.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Newborn care"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/208512/pexels-photo-208512.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Calm pregnancy support"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
            Each service includes respectful communication, practical guidance, and clear next
            steps. For urgent medical symptoms, please seek hospital care immediately.
          </div>
          <Button asChild variant="secondary" className="hidden sm:inline-flex">
            <Link href="/appointments">Book</Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.id} href={`/services/${s.slug}`} className="group">
              <Card className="h-full p-6 transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_60px_rgba(17,24,39,0.10)]">
                <div className="font-medium">{s.title}</div>
                <p className="mt-2 text-sm leading-7 text-foreground/70">{s.shortDescription}</p>
                <div className="mt-4 text-sm font-medium text-primary">View details →</div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
