import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site/footer";
import { SiteNavbar } from "@/components/site/navbar";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";
import { getSiteSettings } from "@/lib/settings";
import type { ReactNode } from "react";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Ayesha Midwife Care | Pregnancy & Newborn Support in Pakistan",
    template: "%s | Ayesha Midwife Care",
  },
  description:
    "Warm, professional pregnancy care in Pakistan — prenatal guidance, labour support, postnatal care, newborn care, breastfeeding support, and women’s health consultations.",
  keywords: [
    "Midwife in Pakistan",
    "Pregnancy care Pakistan",
    "Prenatal care",
    "Postnatal care",
    "Newborn care",
    "Breastfeeding support",
    "Women’s health consultation",
  ],
  openGraph: {
    type: "website",
    title: "Ayesha Midwife Care",
    description:
      "Prenatal guidance, delivery support, postnatal care, newborn care, breastfeeding support, and women’s health consultations in Pakistan.",
    siteName: "Ayesha Midwife Care",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getSiteSettings();
  return (
    <html lang="en-PK" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <SiteNavbar
          settings={{
            midwifeName: settings.midwifeName,
            phone: settings.phone,
            whatsapp: settings.whatsapp,
          }}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          settings={{
            midwifeName: settings.midwifeName,
            phone: settings.phone,
            whatsapp: settings.whatsapp,
            email: settings.email,
            address: settings.address,
            workingHours: settings.workingHours,
            emergencyNote: settings.emergencyNote,
          }}
        />
        <WhatsAppFab whatsapp={settings.whatsapp} />
      </body>
    </html>
  );
}
