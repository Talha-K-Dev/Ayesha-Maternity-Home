import Link from "next/link";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-14">
      <Card className="p-8">
        <div className="font-display text-2xl">Page not found</div>
        <p className="mt-2 text-sm leading-7 text-foreground/70">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </Card>
    </Container>
  );
}

