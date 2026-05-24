import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { Badge } from "@/components/ui/badge";
import { AccountEmailForm, AccountPasswordForm } from "@/app/admin/(dashboard)/account/account-forms";

export default async function AdminAccountPage() {
  const session = await requireAdmin();
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) throw new Error("User not found");

  return (
    <div>
      <Badge className="bg-muted">Account</Badge>
      <h1 className="mt-4 font-display text-2xl">Login details</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        Update your login email and password. After changes, log out and log back in to refresh your session.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <AccountEmailForm currentEmail={user.email} />
        <AccountPasswordForm />
      </div>
    </div>
  );
}
