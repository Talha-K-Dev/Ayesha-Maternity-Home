import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";

export default function Loading() {
  return (
    <Container className="py-14">
      <Card className="p-8">
        <div className="h-4 w-40 animate-pulse rounded-full bg-muted" />
        <div className="mt-6 space-y-3">
          <div className="h-3 w-full animate-pulse rounded-full bg-muted" />
          <div className="h-3 w-5/6 animate-pulse rounded-full bg-muted" />
          <div className="h-3 w-2/3 animate-pulse rounded-full bg-muted" />
        </div>
      </Card>
    </Container>
  );
}

