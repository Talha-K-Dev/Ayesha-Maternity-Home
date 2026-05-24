import { Badge } from "@/components/ui/badge";
import { ServiceForm } from "@/app/admin/(dashboard)/services/service-form";
import { createService } from "@/app/admin/(dashboard)/services/actions";

export default function NewServicePage() {
  return (
    <div>
      <Badge className="bg-muted">Services</Badge>
      <h1 className="mt-4 font-display text-2xl">New service</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Add a service with a short description and a detailed section.
      </p>
      <ServiceForm action={createService} submitLabel="Create service" />
    </div>
  );
}

