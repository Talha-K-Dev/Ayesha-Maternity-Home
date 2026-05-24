import { Badge } from "@/components/ui/badge";
import { PostForm } from "@/app/admin/(dashboard)/posts/post-form";
import { createPost } from "@/app/admin/(dashboard)/posts/actions";

export default function NewPostPage() {
  return (
    <div>
      <Badge className="bg-muted">Blog</Badge>
      <h1 className="mt-4 font-display text-2xl">New post</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Write a helpful article for pregnancy, postpartum, newborn care, or breastfeeding.
      </p>
      <PostForm action={createPost} submitLabel="Create post" />
    </div>
  );
}

