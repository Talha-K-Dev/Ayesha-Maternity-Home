import Link from "next/link";
import { Container } from "@/components/site/container";

export function SiteFooter({
  settings,
}: {
  settings: {
    midwifeName: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    workingHours: string;
    emergencyNote: string;
  };
}) {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-display text-lg">{settings.midwifeName}</div>
            <p className="mt-2 text-sm text-foreground/70">
              Warm, culturally sensitive pregnancy and newborn support in Pakistan — designed for
              trust, comfort, and safety.
            </p>
            <div className="mt-4 space-y-1 text-sm text-foreground/70">
              <div>Phone: {settings.phone}</div>
              <div>Email: {settings.email}</div>
              <div>Hours: {settings.workingHours}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium">Explore</div>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                <li>
                  <Link href="/services" className="hover:text-foreground">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/appointments" className="hover:text-foreground">
                    Appointments
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-foreground">
                    Articles
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-medium">Support</div>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-foreground">
                    About
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <div className="text-sm font-medium">Important Note</div>
            <p className="mt-3 text-sm text-foreground/70">
              {settings.emergencyNote}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-foreground/60 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {settings.midwifeName}. All rights reserved.</div>
          <div>Made with care for mothers in Pakistan.</div>
        </div>
      </Container>
    </footer>
  );
}
