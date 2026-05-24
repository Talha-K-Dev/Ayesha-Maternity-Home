import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { ServiceForm } from "@/app/admin/(dashboard)/services/service-form";
import { updateService } from "@/app/admin/(dashboard)/services/actions";

type Props = { params: { id?: string } | Promise<{ id?: string }> };

export default async function EditServicePage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  const id = typeof resolved.id === "string" ? resolved.id : "";
  if (!id) notFound();

  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

  return (
    <div>
      <Badge className="bg-muted">Services</Badge>
      <h1 className="mt-4 font-display text-2xl">Edit service</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Update details and control whether it is visible on the public site.
      </p>
      <ServiceForm
        action={updateService}
        submitLabel="Save changes"
        initial={{
          id: service.id,
          title: service.title,
          slug: service.slug,
          shortDescription: service.shortDescription,
          description: service.description,
          icon: service.icon,
          isActive: service.isActive,
        }}
      />
    </div>
  );
}
