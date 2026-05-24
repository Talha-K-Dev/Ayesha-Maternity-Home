"use client";

import { useActionState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AccountState } from "@/app/admin/(dashboard)/account/actions";
import { updateLoginEmail, updateLoginPassword } from "@/app/admin/(dashboard)/account/actions";

export function AccountEmailForm({ currentEmail }: { currentEmail: string }) {
  const initialState: AccountState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<AccountState, FormData>(updateLoginEmail, initialState);
  const errors = state.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <Card className="p-6">
      <div className="text-sm font-medium">Change login email</div>
      {state.message ? (
        <div className={`mt-4 rounded-2xl ${statusTone} px-4 py-3 text-sm`}>{state.message}</div>
      ) : null}
      <form action={action} className="mt-4 grid gap-3">
        <label className="text-sm font-medium">New email</label>
        <Input name="email" type="email" defaultValue={currentEmail} required />
        {errors.email ? <div className="text-xs text-red-700">{errors.email}</div> : null}
        <label className="text-sm font-medium">Current password</label>
        <Input name="currentPassword" type="password" required />
        {errors.currentPassword ? (
          <div className="text-xs text-red-700">{errors.currentPassword}</div>
        ) : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Updating…" : "Update email"}
        </Button>
      </form>
    </Card>
  );
}

export function AccountPasswordForm() {
  const initialState: AccountState = { ok: false, message: "" };
  const [state, action, pending] = useActionState<AccountState, FormData>(
    updateLoginPassword,
    initialState,
  );
  const errors = state.ok === false ? state.fieldErrors ?? {} : {};
  const statusTone = state.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]";

  return (
    <Card className="p-6">
      <div className="text-sm font-medium">Change password</div>
      {state.message ? (
        <div className={`mt-4 rounded-2xl ${statusTone} px-4 py-3 text-sm`}>{state.message}</div>
      ) : null}
      <form action={action} className="mt-4 grid gap-3">
        <label className="text-sm font-medium">Current password</label>
        <Input name="currentPassword" type="password" required />
        {errors.currentPassword ? (
          <div className="text-xs text-red-700">{errors.currentPassword}</div>
        ) : null}
        <label className="text-sm font-medium">New password</label>
        <Input name="newPassword" type="password" required />
        {errors.newPassword ? <div className="text-xs text-red-700">{errors.newPassword}</div> : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Updating…" : "Update password"}
        </Button>
      </form>
      <div className="mt-3 text-xs text-foreground/60">
        If MFA is enabled, you’ll still need your authenticator code at login.
      </div>
    </Card>
  );
}

