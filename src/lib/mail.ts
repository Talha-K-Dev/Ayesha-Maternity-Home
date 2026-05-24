import nodemailer from "nodemailer";

type SendMailArgs = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

export function buildUrl(pathnameAndQuery: string) {
  return new URL(pathnameAndQuery, getAppUrl()).toString();
}

export async function sendMail({ to, subject, html, text }: SendMailArgs) {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.MAIL_FROM ?? "no-reply@example.com";

  // Dev fallback: if SMTP isn't configured, log and return.
  if (!host || !port || !user || !pass) {
    // eslint-disable-next-line no-console
    console.log("[mail] SMTP not configured. Would send:", { to, subject });
    // eslint-disable-next-line no-console
    console.log("[mail] HTML:", html);
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({ from, to, subject, html, text });
}

