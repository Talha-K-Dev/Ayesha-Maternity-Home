import Link from "next/link";
import { HeartHandshake, ShieldCheck, Stethoscope, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AccordionChevron } from "@/components/ui/accordion";
import type { ReactNode } from "react";
import { MotherBabyIllustration } from "@/components/illustrations/mother-baby";
import { RainbowTrustIllustration } from "@/components/illustrations/rainbow-trust";
import Image from "next/image";
import { Photo } from "@/components/site/photo";

export default async function HomePage() {
  const [services, testimonials, posts] = await Promise.all([
    prisma.service.findMany({ where: { isActive: true }, orderBy: { updatedAt: "desc" }, take: 6 }),
    prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { updatedAt: "desc" },
      take: 6,
    }),
    prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 3,
    }),
  ]);

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,154,0.22),transparent_60%)] blur-2xl" />
          <div className="absolute -top-24 left-[18%] h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(106,228,214,0.18),transparent_65%)] blur-2xl" />
          <div className="absolute bottom-0 right-[8%] h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(106,228,214,0.10),transparent_65%)] blur-2xl" />
        </div>

        <Container className="relative grid items-center gap-10 py-14 sm:py-20 md:grid-cols-2">
          <div>
            <Badge className="bg-muted">Pakistan • Pregnancy & Newborn Support</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-foreground sm:text-5xl">
              Gentle, trusted midwife care — from your first trimester to newborn days.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-foreground/70">
              Ayesha Midwife Care provides culturally sensitive pregnancy guidance, labour support,
              postnatal recovery care, newborn care education, and women’s health consultations —
              with privacy, respect, and safety as the foundation.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="shadow-sm">
                <Link href="/appointments">Book an Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <TrustPill icon={<ShieldCheck className="size-4" />} label="Private & respectful" />
              <TrustPill icon={<Stethoscope className="size-4" />} label="Evidence-informed" />
              <TrustPill icon={<HeartHandshake className="size-4" />} label="Warm, calm support" />
            </div>
          </div>

          <div className="relative">
            <Card className="relative overflow-hidden p-6 sm:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,77,154,0.16),rgba(106,228,214,0.10))]" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-xl">Care that feels safe</div>
                    <div className="mt-1 text-sm text-foreground/70">
                      A premium, supportive experience — designed for mothers in Pakistan.
                    </div>
                  </div>
                  <div className="grid size-12 place-items-center rounded-2xl bg-card shadow-sm">
                    <Sparkles className="size-6 text-primary" />
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  <MiniCard title="Prenatal guidance" desc="Nutrition, symptoms, scans, and planning." />
                  <MiniCard title="Labour & delivery support" desc="Comfort measures and calm coaching." />
                  <MiniCard title="Postnatal & newborn care" desc="Recovery, breastfeeding, newborn routines." />
                </div>

                <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-background/40 p-3">
                  <div className="aspect-[4/3] w-full">
                    <MotherBabyIllustration />
                  </div>
                </div>

                <div className="mt-4 overflow-hidden rounded-3xl border border-border bg-card">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="https://images.pexels.com/photos/3992949/pexels-photo-3992949.jpeg?auto=compress&cs=tinysrgb&w=1600"
                      alt="Newborn care support"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 560px"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-[linear-gradient(180deg,rgba(247,240,235,0.8),transparent)]">
        <Container className="py-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge className="bg-muted">Services</Badge>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl">Support at every stage</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
                From early pregnancy check-ins to postnatal recovery and newborn guidance, each
                service is designed to be practical, respectful, and reassuring.
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link href="/services">View all services</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.length ? (
              services.map((s) => (
                <Link key={s.id} href={`/services/${s.slug}`} className="group">
                  <Card className="h-full p-6 transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_60px_rgba(17,24,39,0.10)]">
                    <div className="text-sm font-medium">{s.title}</div>
                    <p className="mt-2 text-sm leading-6 text-foreground/70">{s.shortDescription}</p>
                    <div className="mt-4 text-sm font-medium text-primary">Learn more →</div>
                  </Card>
                </Link>
              ))
            ) : (
              <ServiceFallback />
            )}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-[linear-gradient(180deg,transparent,rgba(15,25,49,0.55))]">
        <Container className="py-14">
          <Badge className="bg-muted">A glimpse of care</Badge>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">Warm, family-friendly support</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
            A welcoming environment matters. These photos are placeholders you can swap anytime — designed to feel calm and safe for families (and kids) to see.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/1556707/pexels-photo-1556707.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Pregnancy care consultation"
                />
              </div>
              <div className="p-5">
                <div className="text-sm font-medium">A calm space</div>
                <div className="mt-1 text-sm text-foreground/70">Comfort-first conversations and clear next steps.</div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/266688/pexels-photo-266688.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Parent holding newborn hand"
                />
              </div>
              <div className="p-5">
                <div className="text-sm font-medium">Newborn moments</div>
                <div className="mt-1 text-sm text-foreground/70">Gentle guidance for feeding, sleep, and soothing.</div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Photo
                  src="https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Mother and baby bonding"
                />
              </div>
              <div className="p-5">
                <div className="text-sm font-medium">Trusted guidance</div>
                <div className="mt-1 text-sm text-foreground/70">Evidence-informed support with Pakistani warmth.</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <Badge className="bg-muted">Why Choose Ayesha</Badge>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">Modern care, Pakistani warmth</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <FeatureCard
              title="Culturally sensitive"
              desc="Respectful communication, privacy, and family-friendly guidance aligned with Pakistani values."
            />
            <FeatureCard
              title="Clear education"
              desc="Practical next steps — what’s normal, what to watch, and how to feel confident at home."
            />
            <FeatureCard
              title="Calm support"
              desc="A non-judgmental, reassuring approach that helps mothers feel safe and cared for."
            />
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-background/60">
            <div className="h-44 sm:h-52">
              <RainbowTrustIllustration />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-[linear-gradient(180deg,transparent,rgba(247,240,235,0.9))]">
        <Container className="py-14">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <Badge className="bg-muted">Care Approach</Badge>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl">A simple, safe process</h2>
              <p className="mt-3 text-sm leading-7 text-foreground/70 sm:text-base">
                Your care plan is built around your pregnancy stage, your comfort, and your goals —
                with clear guidance and supportive follow-ups.
              </p>
            </div>
            <div className="grid gap-4">
              <StepCard step="1" title="Book" desc="Choose a service, date, and time that suits you." />
              <StepCard
                step="2"
                title="Consult"
                desc="Get personalized guidance and a plan you can actually follow."
              />
              <StepCard
                step="3"
                title="Support"
                desc="We continue with check-ins and practical help when you need it."
              />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge className="bg-muted">Testimonials</Badge>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl">What mothers say</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
                Placeholder testimonials for now — you can manage these from the admin panel.
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link href="/contact">Ask a question</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(testimonials.length ? testimonials : testimonialFallback).map((t) => (
              <Card key={t.id} className="p-6">
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-foreground/60">{t.city ?? "Pakistan"}</div>
                <p className="mt-3 text-sm leading-7 text-foreground/70">“{t.quote}”</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-[linear-gradient(180deg,rgba(247,240,235,0.85),transparent)]">
        <Container className="py-14">
          <Badge className="bg-muted">FAQ</Badge>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">Answers you may need</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="text-sm leading-7 text-foreground/70">
              <p>
                Midwife care can help you feel informed and confident throughout pregnancy. If you
                have symptoms that worry you, always contact your doctor or the nearest hospital.
              </p>
              <div className="mt-6">
                <Button asChild>
                  <Link href="/appointments">Request an appointment</Link>
                </Button>
              </div>
            </div>
            <Card className="p-2">
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item) => (
                  <AccordionItem key={item.q} value={item.q} className="border-b border-border last:border-b-0">
                    <AccordionTrigger>
                      <span>{item.q}</span>
                      <AccordionChevron />
                    </AccordionTrigger>
                    <AccordionContent>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge className="bg-muted">Articles</Badge>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl">Helpful reads</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
                Short guidance on pregnancy nutrition, newborn routines, breastfeeding, and postnatal
                recovery.
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link href="/blog">Browse articles</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(posts.length ? posts : postFallback).map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group">
                <Card className="h-full p-6 transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_60px_rgba(17,24,39,0.10)]">
                  <div className="text-xs text-foreground/60">
                    {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString() : "Draft"}
                  </div>
                  <div className="mt-2 font-display text-lg">{p.title}</div>
                  <p className="mt-2 text-sm leading-7 text-foreground/70">{p.excerpt}</p>
                  <div className="mt-4 text-sm font-medium text-primary">Read →</div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-[linear-gradient(135deg,rgba(229,138,165,0.18),rgba(47,111,98,0.10))]">
        <Container className="py-14">
          <Card className="p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="font-display text-2xl">Ready to talk?</div>
                <p className="mt-2 max-w-xl text-sm leading-7 text-foreground/70">
                  Share your pregnancy stage and what you need help with — we’ll respond as soon as
                  possible with the next steps.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/appointments">Book Appointment</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Contact</Link>
                </Button>
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}

function TrustPill({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-card/80 px-3 py-2 text-sm text-foreground/80 shadow-sm">
      <span className="text-primary">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function MiniCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/70 p-4">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-1 text-sm text-foreground/70">{desc}</div>
    </div>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <Card className="p-6">
      <div className="font-medium">{title}</div>
      <p className="mt-2 text-sm leading-7 text-foreground/70">{desc}</p>
    </Card>
  );
}

function StepCard({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm">
      <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-muted font-display text-lg text-primary">
        {step}
      </div>
      <div>
        <div className="text-sm font-medium">{title}</div>
        <p className="mt-1 text-sm leading-6 text-foreground/70">{desc}</p>
      </div>
    </div>
  );
}

function ServiceFallback() {
  const items = [
    {
      title: "Prenatal care",
      shortDescription: "Check-ins, symptom support, nutrition guidance, and planning.",
      slug: "prenatal-care",
    },
    {
      title: "Labour support",
      shortDescription: "Comfort measures, breathing guidance, and calm coaching.",
      slug: "labour-support",
    },
    {
      title: "Postnatal care",
      shortDescription: "Recovery support, newborn checks, and family-friendly routines.",
      slug: "postnatal-care",
    },
    {
      title: "Breastfeeding support",
      shortDescription: "Latching help, positioning, and feeding confidence.",
      slug: "breastfeeding-support",
    },
    {
      title: "Newborn care guidance",
      shortDescription: "Bathing, sleep rhythms, soothing, and safe care basics.",
      slug: "newborn-care-guidance",
    },
    {
      title: "Women’s health consultation",
      shortDescription: "Respectful guidance for common women’s health concerns.",
      slug: "womens-health-consultation",
    },
  ];
  return (
    <>
      {items.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="group">
          <Card className="h-full p-6 transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_60px_rgba(17,24,39,0.10)]">
            <div className="text-sm font-medium">{s.title}</div>
            <p className="mt-2 text-sm leading-6 text-foreground/70">{s.shortDescription}</p>
            <div className="mt-4 text-sm font-medium text-primary">Learn more →</div>
          </Card>
        </Link>
      ))}
    </>
  );
}

const faq = [
  {
    q: "Do you provide home visits?",
    a: "Placeholder: Yes, depending on your location and schedule availability. For safety, urgent symptoms should be assessed at a hospital.",
  },
  {
    q: "Can I book for a family member?",
    a: "Yes. Please add the patient’s name and a short note so we can prepare properly.",
  },
  {
    q: "What if I need urgent medical care?",
    a: "Midwife support is not a replacement for emergency care. If you have heavy bleeding, severe pain, high fever, reduced fetal movement, or any emergency symptoms, go to the nearest hospital immediately.",
  },
  {
    q: "Do you support breastfeeding challenges?",
    a: "Yes. We provide practical guidance on latching, positioning, pain, supply concerns, and confidence-building.",
  },
];

const testimonialFallback = [
  {
    id: "t1",
    name: "Sana A.",
    city: "Lahore",
    quote:
      "Ayesha made me feel calm and informed. Every question was answered with respect and clear guidance.",
  },
  {
    id: "t2",
    name: "Maryam K.",
    city: "Karachi",
    quote:
      "The postnatal plan was practical and helped me recover while caring for my newborn with confidence.",
  },
  {
    id: "t3",
    name: "Fatima R.",
    city: "Islamabad",
    quote: "Warm support and professional advice — exactly what I needed during pregnancy.",
  },
];

const postFallback = [
  {
    id: "p1",
    slug: "pregnancy-nutrition-basics",
    title: "Pregnancy nutrition basics (Pakistan-friendly)",
    excerpt:
      "Simple, practical nutrition habits for each trimester — with culturally familiar foods.",
    publishedAt: null as any,
  },
  {
    id: "p2",
    slug: "newborn-sleep-and-soothing",
    title: "Newborn sleep & soothing: what’s normal",
    excerpt:
      "Understanding newborn rhythms, safe sleep basics, and gentle soothing approaches.",
    publishedAt: null as any,
  },
  {
    id: "p3",
    slug: "breastfeeding-first-week",
    title: "Breastfeeding in the first week: common questions",
    excerpt:
      "Latching comfort, feeding frequency, and when to seek extra support — explained clearly.",
    publishedAt: null as any,
  },
];
