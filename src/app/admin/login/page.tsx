"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdminLoginPage() {
  const sp = useSearchParams();
  const next = sp.get("next") || "/admin";
  const callbackUrl = useMemo(() => (next.startsWith("/admin") ? next : "/admin"), [next]);

  const [email, setEmail] = useState("admin@ayesha.local");
  const [password, setPassword] = useState("Admin123!");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      otp,
      redirect: false,
      callbackUrl,
    });
    setPending(false);
    if (!res?.ok) setError("Invalid email or password.");
    else window.location.href = res.url ?? callbackUrl;
  }

  return (
    <div className="bg-background">
      <Container className="py-14">
        <div className="mx-auto max-w-lg">
          <Card className="p-8">
            <div className="font-display text-2xl">Admin login</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Use your admin credentials. Replace the default seeded password after first login.
            </p>

            <div className="mt-5 rounded-2xl border border-border bg-muted px-4 py-3 text-sm text-foreground/70">
              If MFA is enabled for your account, you must enter the 6‑digit authenticator code.
            </div>

            {error ? (
              <div className="mt-5 rounded-2xl bg-[rgba(229,138,165,0.12)] px-4 py-3 text-sm">
                {error}
              </div>
            ) : null}

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Email</label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Password</label>
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Authenticator code (if enabled)</label>
                <Input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  inputMode="numeric"
                  placeholder="123456"
                />
              </div>
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? "Signing in…" : "Login"}
              </Button>
              <Link
                className="text-sm text-primary underline underline-offset-4"
                href="/admin/forgot-password"
              >
                Forgot password?
              </Link>
              <div className="text-xs text-foreground/60">
                Tip: configure `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD` in `.env`.
              </div>
            </form>
          </Card>
        </div>
      </Container>
    </div>
  );
}
