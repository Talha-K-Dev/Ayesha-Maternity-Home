"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { slugify } from "@/lib/slug";

const postSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3, "Title is required."),
  slug: z.string().trim().optional().or(z.literal("")),
  excerpt: z.string().trim().min(10, "Excerpt is required.").max(220, "Keep the excerpt short."),
  coverImage: z.string().trim().optional().or(z.literal("")),
  content: z.string().trim().min(20, "Content is required."),
  isPublished: z.string().optional(),
});

export type PostActionState =
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: true; message: string; id?: string };

export async function createPost(
  _prev: PostActionState,
  formData: FormData,
): Promise<PostActionState> {
  const session = await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);

  const data = parsed.data;
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const isPublished = data.isPublished === "on";

  const created = await prisma.blogPost.create({
    data: {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      isPublished,
      publishedAt: isPublished ? new Date() : null,
      authorId: session.user?.id ?? null,
    },
  });

  return { ok: true, message: "Post created.", id: created.id };
}

export async function updatePost(
  _prev: PostActionState,
  formData: FormData,
): Promise<PostActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) return toErrors(parsed.error.issues);
  if (!parsed.data.id) return { ok: false, message: "Missing post id." };

  const data = parsed.data;
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const isPublished = data.isPublished === "on";

  const existing = await prisma.blogPost.findUnique({ where: { id: data.id } });
  if (!existing) return { ok: false, message: "Post not found." };

  await prisma.blogPost.update({
    where: { id: data.id },
    data: {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      isPublished,
      publishedAt: isPublished ? existing.publishedAt ?? new Date() : null,
    },
  });

  return { ok: true, message: "Changes saved.", id: data.id };
}

export async function deletePost(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.blogPost.delete({ where: { id } });
}

export async function togglePublish(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const next = String(formData.get("next") ?? "false") === "true";
  await prisma.blogPost.update({
    where: { id },
    data: {
      isPublished: next,
      publishedAt: next ? new Date() : null,
    },
  });
}

function toErrors(issues: { path: PropertyKey[]; message: string }[]): PostActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.map((p) => String(p)).join(".");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
}
