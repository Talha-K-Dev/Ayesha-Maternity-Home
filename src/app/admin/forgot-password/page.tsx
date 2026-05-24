"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { requestPasswordReset, type ForgotState } from "@/app/admin/forgot-password/actions";

export default function ForgotPasswordPage() {
  const initialState: ForgotState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<ForgotState, FormData>(requestPasswordReset, initialState);
  const error = state.ok === false ? state.fieldErrors?.email : undefined;
  const statusTone = state.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <div className="bg-background">
      <Container className="py-14">
        <div className="mx-auto max-w-lg">
          <Card className="p-8">
            <div className="font-display text-2xl">Reset password</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Enter your admin email. If it exists, we’ll send a reset link.
            </p>

            {state.message ? (
              <div className={`mt-5 rounded-2xl ${statusTone} px-4 py-3 text-sm`}>{state.message}</div>
            ) : null}

            <form action={action} className="mt-6 grid gap-4">
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Email</label>
                <Input name="email" type="email" required placeholder="admin@example.com" />
                {error ? <div className="text-xs text-red-700">{error}</div> : null}
              </div>
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? "Sending…" : "Send reset link"}
              </Button>
              <Link className="text-sm text-primary underline underline-offset-4" href="/admin/login">
                Back to login
              </Link>
            </form>
          </Card>
        </div>
      </Container>
    </div>
  );
}

