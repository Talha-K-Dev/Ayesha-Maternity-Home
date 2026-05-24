"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/components/cn";

export const Accordion = AccordionPrimitive.Root;
export const AccordionItem = AccordionPrimitive.Item;

export function AccordionTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between gap-3 rounded-2xl px-4 py-4 text-left text-sm font-medium transition hover:bg-muted",
          className,
        )}
        {...props}
      />
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn("overflow-hidden px-4 pb-4 text-sm text-foreground/70", className)}
      {...props}
    />
  );
}

export function AccordionChevron() {
  return (
    <span className="inline-flex items-center text-foreground/60 transition group-data-[state=open]:rotate-180">
      <ChevronDown className="size-4" />
    </span>
  );
}
