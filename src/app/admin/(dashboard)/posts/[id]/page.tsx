import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { PostForm } from "@/app/admin/(dashboard)/posts/post-form";
import { updatePost } from "@/app/admin/(dashboard)/posts/actions";

type Props = { params: { id?: string } | Promise<{ id?: string }> };

export default async function EditPostPage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  const id = typeof resolved.id === "string" ? resolved.id : "";
  if (!id) notFound();

  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div>
      <Badge className="bg-muted">Blog</Badge>
      <h1 className="mt-4 font-display text-2xl">Edit post</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">Update content and publishing state.</p>
      <PostForm
        action={updatePost}
        submitLabel="Save changes"
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          coverImage: post.coverImage,
          content: post.content,
          isPublished: post.isPublished,
        }}
      />
    </div>
  );
}
