import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/site/photo";

type Props = { params: { slug?: string } | Promise<{ slug?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const slug = typeof resolved.slug === "string" ? resolved.slug : "";
  if (!slug) return { title: "Service" };
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  const slug = typeof resolved.slug === "string" ? resolved.slug : "";
  if (!slug) notFound();
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) notFound();

  const image =
    serviceImages[service.slug] ??
    "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80";

  return (
    <div>
      <PageHero eyebrow="Service" title={service.title} subtitle={service.shortDescription} />
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="font-display text-2xl">What’s included</h2>
              <div className="mt-3 space-y-4 text-sm leading-7 text-foreground/70 sm:text-base">
                {service.description.split("\n\n").map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </Card>
          </div>
          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo src={image} alt={`${service.title} photo`} />
              </div>
            </div>
            <Card className="p-6">
              <div className="text-sm font-medium">Book this service</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Request a preferred date and time. The admin can confirm, reschedule, or follow up.
              </p>
              <Button asChild className="mt-4 w-full">
                <Link href={`/appointments?service=${service.slug}`}>Book appointment</Link>
              </Button>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-medium">Safety note</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                If you have heavy bleeding, severe pain, high fever, reduced fetal movement, or any
                emergency symptoms, please go to the nearest hospital immediately.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}

const serviceImages: Record<string, string> = {
  "prenatal-care":
    "https://images.pexels.com/photos/1556707/pexels-photo-1556707.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "pregnancy-consultation":
    "https://images.pexels.com/photos/3735746/pexels-photo-3735746.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "birth-preparation":
    "https://images.pexels.com/photos/208512/pexels-photo-208512.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "labour-support":
    "https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "postnatal-care":
    "https://images.pexels.com/photos/3992949/pexels-photo-3992949.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "newborn-care-guidance":
    "https://images.pexels.com/photos/266688/pexels-photo-266688.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "breastfeeding-support":
    "https://images.pexels.com/photos/459976/pexels-photo-459976.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "womens-health-consultation":
    "https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=1600",
};
