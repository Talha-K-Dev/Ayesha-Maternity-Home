import { Badge } from "@/components/ui/badge";
import { TestimonialForm } from "@/app/admin/(dashboard)/testimonials/testimonial-form";
import { createTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

export default function NewTestimonialPage() {
  return (
    <div>
      <Badge className="bg-muted">Testimonials</Badge>
      <h1 className="mt-4 font-display text-2xl">New testimonial</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Use respectful wording. Avoid sensitive personal details.
      </p>
      <TestimonialForm action={createTestimonial} submitLabel="Create testimonial" />
    </div>
  );
}

