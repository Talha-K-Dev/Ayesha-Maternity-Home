import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Ayesha Midwife Care — experience, qualifications, and a culturally sensitive care philosophy for mothers in Pakistan.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About"
        title="Ayesha Midwife Care"
        subtitle="A warm, professional midwife service for pregnancy, postnatal recovery, newborn guidance, and women’s health consultations in Pakistan."
      />

      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="font-display text-2xl">Profile</h2>
              <p className="mt-3 text-sm leading-7 text-foreground/70 sm:text-base">
                Placeholder content: Ayesha is a professional midwife dedicated to supporting mothers
                with respectful, calm, and evidence-informed care. From early pregnancy questions to
                newborn care routines, her goal is to help families feel confident and supported.
              </p>

              <h3 className="mt-10 font-display text-xl">Mission & care philosophy</h3>
              <p className="mt-3 text-sm leading-7 text-foreground/70 sm:text-base">
                We focus on clear education, emotional comfort, and practical plans you can follow
                at home. Every mother deserves safe support, privacy, and kind communication —
                especially during pregnancy and postpartum recovery.
              </p>

              <h3 className="mt-10 font-display text-xl">Culturally sensitive care in Pakistan</h3>
              <p className="mt-3 text-sm leading-7 text-foreground/70 sm:text-base">
                Care is delivered with respect for Pakistani family structures, privacy needs, and
                personal comfort. You’ll receive guidance that is practical for local routines,
                foods, and support systems — without judgment.
              </p>
            </Card>

            <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="https://images.pexels.com/photos/1556707/pexels-photo-1556707.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Pregnancy care photo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  priority={false}
                />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <Card className="p-6">
              <div className="text-sm font-medium">Experience</div>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                <li>• Pregnancy check-ins & education</li>
                <li>• Labour comfort support</li>
                <li>• Postnatal recovery guidance</li>
                <li>• Breastfeeding support</li>
              </ul>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-medium">Qualifications</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge className="bg-muted">Certified Midwife (Placeholder)</Badge>
                <Badge className="bg-muted">Maternal Health Training</Badge>
                <Badge className="bg-muted">Newborn Care Guidance</Badge>
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground/60">
                Replace these with real certifications and registration details.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
