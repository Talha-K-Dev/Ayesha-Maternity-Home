import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { SecurityClient } from "@/app/admin/(dashboard)/security/security-client";

export default async function AdminSecurityPage() {
  const session = await requireAdmin();
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) throw new Error("User not found");

  return (
    <SecurityClient
      initial={{
        email: user.email,
        mfaEnabled: user.mfaEnabled,
        mfaSecret: user.mfaSecret,
      }}
    />
  );
}

