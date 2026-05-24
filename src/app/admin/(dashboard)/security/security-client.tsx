"use client";

import Image from "next/image";
import { useActionState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { startMfaEnrollment, confirmMfaEnrollment, disableMfa } from "@/app/admin/(dashboard)/security/actions";

type StartState =
  | { ok: false; message: string }
  | { ok: true; message: string; secretBase32: string; otpauthUrl: string; qrDataUrl: string | null };

type SimpleState = { ok: boolean; message: string };

export function SecurityClient({
  initial,
}: {
  initial: {
    email: string;
    mfaEnabled: boolean;
    mfaSecret: string | null;
  };
}) {
  const startInitial: StartState = { ok: false, message: "" };
  const [startState, startAction, startPending] = useActionState<StartState, FormData>(
    async (_prev) => {
      try {
        const data = await startMfaEnrollment();
        return { ok: true, message: "Enrollment started.", ...data };
      } catch (e: any) {
        return { ok: false, message: e?.message ?? "Failed to start enrollment." };
      }
    },
    startInitial,
  );

  const confirmInitial: SimpleState = { ok: false, message: "" };
  const [confirmState, confirmAction, confirmPending] = useActionState<SimpleState, FormData>(
    async (_prev, fd) => {
      try {
        await confirmMfaEnrollment(fd);
        return { ok: true, message: "MFA enabled. Next login will require an authenticator code." };
      } catch (e: any) {
        return { ok: false, message: e?.message ?? "Invalid code." };
      }
    },
    confirmInitial,
  );

  const disableInitial: SimpleState = { ok: false, message: "" };
  const [disableState, disableAction, disablePending] = useActionState<SimpleState, FormData>(
    async (_prev, fd) => {
      try {
        await disableMfa(fd);
        return { ok: true, message: "MFA disabled." };
      } catch (e: any) {
        return { ok: false, message: e?.message ?? "Failed to disable MFA." };
      }
    },
    disableInitial,
  );

  const enrollment = useMemo(() => {
    if (startState.ok) return startState;
    if (!initial.mfaEnabled && initial.mfaSecret) {
      return { ok: true as const, message: "", secretBase32: initial.mfaSecret, otpauthUrl: "", qrDataUrl: null };
    }
    return null;
  }, [initial.mfaEnabled, initial.mfaSecret, startState]);

  return (
    <div>
      <Badge className="bg-muted">Security</Badge>
      <h1 className="mt-4 font-display text-2xl">Two‑factor authentication (Google Authenticator)</h1>
      <p className="mt-2 text-sm leading-7 text-foreground/70">
        When enabled, admin login requires your password + a 6‑digit code from Google Authenticator (or any TOTP app).
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <div className="text-sm font-medium">Status</div>
          <div className="mt-2 text-sm text-foreground/70">
            MFA is{" "}
            <span className="font-medium text-foreground">{initial.mfaEnabled ? "Enabled" : "Not enabled"}</span>.
          </div>

          {!initial.mfaEnabled ? (
            <form action={startAction} className="mt-4">
              <Button type="submit" disabled={startPending}>
                {startPending ? "Starting…" : "Start enrollment"}
              </Button>
              {startState.message ? (
                <div className="mt-3 text-sm text-foreground/70">{startState.message}</div>
              ) : null}
              <div className="mt-2 text-xs text-foreground/60">
                Uses your email ({initial.email}) as the account name in the authenticator app.
              </div>
            </form>
          ) : null}
        </Card>

        {!initial.mfaEnabled && enrollment ? (
          <Card className="p-6">
            <div className="text-sm font-medium">Step 1: Add to Google Authenticator</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Scan the QR code (recommended) or use the setup key (manual entry).
            </p>

            {enrollment.qrDataUrl ? (
              <div className="mt-4 grid place-items-center rounded-3xl border border-border bg-muted p-4">
                <Image src={enrollment.qrDataUrl} alt="Authenticator QR code" width={240} height={240} />
              </div>
            ) : (
              <div className="mt-4 text-xs text-foreground/60">
                QR code will appear after you click “Start enrollment”.
              </div>
            )}

            <div className="mt-4">
              <div className="text-xs font-medium text-foreground/70">Setup key</div>
              <div className="mt-2 rounded-2xl border border-border bg-muted px-4 py-3 font-mono text-xs">
                {enrollment.secretBase32}
              </div>
            </div>

            <form action={confirmAction} className="mt-5 grid gap-3">
              {confirmState.message ? (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm ${
                    confirmState.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]"
                  }`}
                >
                  {confirmState.message}
                </div>
              ) : null}
              <label className="text-sm font-medium">Step 2: Confirm code</label>
              <Input name="otp" placeholder="123456" inputMode="numeric" required />
              <Button type="submit" disabled={confirmPending}>
                {confirmPending ? "Enabling…" : "Enable MFA"}
              </Button>
              <div className="text-xs text-foreground/60">
                After enabling, you must enter the code at every admin login.
              </div>
            </form>
          </Card>
        ) : null}

        {initial.mfaEnabled ? (
          <Card className="p-6 lg:col-span-2">
            <div className="text-sm font-medium">Disable MFA</div>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              To disable MFA, enter a valid 6‑digit authenticator code.
            </p>
            {disableState.message ? (
              <div
                className={`mt-4 rounded-2xl px-4 py-3 text-sm ${
                  disableState.ok ? "bg-[rgba(47,111,98,0.10)]" : "bg-[rgba(229,138,165,0.12)]"
                }`}
              >
                {disableState.message}
              </div>
            ) : null}
            <form action={disableAction} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input name="otp" placeholder="123456" inputMode="numeric" required className="sm:max-w-xs" />
              <Button type="submit" variant="destructive" disabled={disablePending}>
                {disablePending ? "Disabling…" : "Disable MFA"}
              </Button>
            </form>
          </Card>
        ) : null}
      </div>
    </div>
  );
}

