import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";
import type { Session } from "next-auth";

export type AdminSession = Session & { user: { id: string; role?: string } };

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/admin/login");
  if (session.user.role && session.user.role !== "ADMIN") redirect("/admin/login");
  return session as AdminSession;
}
