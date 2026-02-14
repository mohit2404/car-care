import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils/cn";

function Section({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"section">) {
  return (
    <section
      data-slot="section"
      className={cn("bg-card", className)}
      {...props}
    />
  );
}

function SectionHeading({
  className,
  asChild = false,
  ...props
}: React.ComponentPropsWithoutRef<"h2"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot : "h2";

  return (
    <Comp
      data-slot="section-heading"
      className={cn(
        "wrapper pt-0 pb-2 text-xl font-bold text-balance md:text-2xl",
        className,
      )}
      {...props}
    />
  );
}

function SectionSubHeading({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"p">) {
  return (
    <h3
      data-slot="section-sub-heading"
      className={cn("mb-4 text-sm font-medium sm:text-base", className)}
      {...props}
    />
  );
}

function SectionContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      data-slot="section-content"
      className={cn("wrapper", className)}
      {...props}
    />
  );
}

export { Section, SectionHeading, SectionSubHeading, SectionContent };
