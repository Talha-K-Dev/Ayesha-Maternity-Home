import type { Metadata } from "next";
import { requireAdmin } from "@/lib/require-admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";
import { SignOutButton } from "@/components/admin/signout-button";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireAdmin();

  return (
    <div>
      <div className="border-b border-border bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="text-sm text-foreground/80">
            Signed in as <span className="font-medium">{session.user?.email}</span>
          </div>
          <SignOutButton />
        </div>
      </div>
      <AdminShell>
        <Card className="p-6 sm:p-8">{children}</Card>
      </AdminShell>
    </div>
  );
}
