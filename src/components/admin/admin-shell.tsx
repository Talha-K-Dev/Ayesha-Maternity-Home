import { Container } from "@/components/site/container";
import { AdminSidebar } from "@/components/admin/sidebar";
import type { ReactNode } from "react";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      <Container className="py-8">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
          <AdminSidebar />
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </div>
  );
}
