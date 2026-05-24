import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { TestimonialForm } from "@/app/admin/(dashboard)/testimonials/testimonial-form";
import { updateTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

type Props = { params: { id?: string } | Promise<{ id?: string }> };

export default async function EditTestimonialPage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  const id = typeof resolved.id === "string" ? resolved.id : "";
  if (!id) notFound();

  const t = await prisma.testimonial.findUnique({ where: { id } });
  if (!t) notFound();

  return (
    <div>
      <Badge className="bg-muted">Testimonials</Badge>
      <h1 className="mt-4 font-display text-2xl">Edit testimonial</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">Update wording and visibility.</p>
      <TestimonialForm
        action={updateTestimonial}
        submitLabel="Save changes"
        initial={{
          id: t.id,
          name: t.name,
          city: t.city,
          quote: t.quote,
          rating: t.rating,
          isPublished: t.isPublished,
        }}
      />
    </div>
  );
}
