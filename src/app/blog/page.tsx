import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Pregnancy care, newborn care, breastfeeding support, and mother wellness articles — tailored for families in Pakistan.",
};

export default async function BlogIndexPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  const defaultCover =
    "https://images.pexels.com/photos/3735746/pexels-photo-3735746.jpeg?auto=compress&cs=tinysrgb&w=1600";

  return (
    <div>
      <PageHero
        eyebrow="Articles"
        title="Guidance you can trust"
        subtitle="Short, practical reads on pregnancy care, breastfeeding, newborn routines, and postnatal recovery — with Pakistani cultural warmth."
      />

      <Container className="py-14">
        {posts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group">
                <Card className="h-full overflow-hidden transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_60px_rgba(17,24,39,0.10)]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={p.coverImage || defaultCover}
                      alt={p.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 400px"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.35))]" />
                  </div>
                  <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Badge className="bg-muted">
                      {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString() : "Published"}
                    </Badge>
                  </div>
                  <div className="mt-3 font-display text-lg">{p.title}</div>
                  <p className="mt-2 text-sm leading-7 text-foreground/70">{p.excerpt}</p>
                  <div className="mt-4 text-sm font-medium text-primary">Read →</div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-8">
            <div className="font-display text-xl">No articles yet</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Admin can add articles from the dashboard. Add your first post to start educating and
              building trust.
            </p>
          </Card>
        )}
      </Container>
    </div>
  );
}
