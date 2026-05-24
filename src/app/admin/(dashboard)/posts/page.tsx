import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deletePost, togglePublish } from "@/app/admin/(dashboard)/posts/actions";

export default async function AdminPostsPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: [{ updatedAt: "desc" }],
    take: 200,
  });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="bg-muted">Blog</Badge>
          <h1 className="mt-4 font-display text-2xl">Manage blog posts</h1>
          <p className="mt-2 text-sm leading-7 text-foreground/70">
            Create, edit, publish, or delete articles for mothers and families.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/posts/new">New post</Link>
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="hidden grid-cols-[1.5fr_0.8fr_1fr] gap-4 border-b border-border bg-muted/60 px-5 py-3 text-xs font-medium text-foreground/70 md:grid">
          <div>Post</div>
          <div>Status</div>
          <div className="text-right">Actions</div>
        </div>
        <div className="divide-y divide-border">
          {posts.length ? (
            posts.map((p) => (
              <div
                key={p.id}
                className="grid gap-3 px-5 py-4 md:grid-cols-[1.5fr_0.8fr_1fr] md:items-center"
              >
                <div>
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="text-xs text-foreground/60">/{p.slug}</div>
                </div>
                <div className="text-sm">
                  {p.isPublished ? (
                    <span className="rounded-full bg-[rgba(47,111,98,0.12)] px-3 py-1 text-xs font-medium text-[rgb(22,87,76)]">
                      Published
                    </span>
                  ) : (
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">Draft</span>
                  )}
                </div>
                <div className="flex flex-wrap justify-start gap-2 md:justify-end">
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/admin/posts/${p.id}`}>Edit</Link>
                  </Button>
                  <form action={togglePublish}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="next" value={p.isPublished ? "false" : "true"} />
                    <Button variant="secondary" size="sm" type="submit">
                      {p.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                  </form>
                  <form action={deletePost}>
                    <input type="hidden" name="id" value={p.id} />
                    <Button variant="destructive" size="sm" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-10 text-sm text-foreground/70">
              No posts yet. Create your first post.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

