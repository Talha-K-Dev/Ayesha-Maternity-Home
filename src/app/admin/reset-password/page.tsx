"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { resetPassword, type ResetState } from "@/app/admin/reset-password/actions";

export default function ResetPasswordPage() {
  const sp = useSearchParams();
  const token = sp.get("token") ?? "";

  const initialState: ResetState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<ResetState, FormData>(resetPassword, initialState);
  const errors = state.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <div className="bg-background">
      <Container className="py-14">
        <div className="mx-auto max-w-lg">
          <Card className="p-8">
            <div className="font-display text-2xl">Set a new password</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Choose a strong password. If your account has MFA enabled, you’ll still need your authenticator code at login.
            </p>

            {state.message ? (
              <div className={`mt-5 rounded-2xl ${statusTone} px-4 py-3 text-sm`}>{state.message}</div>
            ) : null}

            <form action={action} className="mt-6 grid gap-4">
              <input type="hidden" name="token" value={token} />
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">New password</label>
                <Input name="password" type="password" required />
                {errors.password ? <div className="text-xs text-red-700">{errors.password}</div> : null}
              </div>
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? "Updating…" : "Update password"}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <Link className="text-primary underline underline-offset-4" href="/admin/login">
                  Back to login
                </Link>
                <Link className="text-primary underline underline-offset-4" href="/admin/forgot-password">
                  Request a new link
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </Container>
    </div>
  );
}

