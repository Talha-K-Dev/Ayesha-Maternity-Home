import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } });
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } });
  if (!post || !post.isPublished) notFound();

  return (
    <div>
      <PageHero
        eyebrow={post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : "Article"}
        title={post.title}
        subtitle={post.excerpt}
      />

      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              {post.coverImage ? (
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 900px"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.35))]" />
                </div>
              ) : null}
              <div className="p-8">
              <article className="space-y-5 text-sm leading-7 text-foreground/80 sm:text-base">
                {post.content.split("\n\n").map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </article>
              </div>
            </Card>
          </div>
          <div className="space-y-5">
            <Card className="p-6">
              <div className="text-sm font-medium">Need support?</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                You can request an appointment for pregnancy guidance, postnatal support, newborn
                care, and breastfeeding help.
              </p>
              <Button asChild className="mt-4 w-full">
                <Link href="/appointments">Book appointment</Link>
              </Button>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-medium">Safety note</div>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                This article is general information and not a substitute for emergency care. If you
                have urgent symptoms, please go to the nearest hospital immediately.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
