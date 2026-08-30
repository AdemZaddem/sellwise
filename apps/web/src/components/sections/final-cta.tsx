// src/components/sections/final-cta.tsx
import { Button } from "@/components/ui/button";
import { finalCta } from "@/content/landing";

export const FinalCta = () => {
  return (
    <section className="border-y border-border bg-primary/10">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center sm:px-8">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {finalCta.heading}
        </h2>
        <p className="mt-3 text-foreground/70 mb-3">{finalCta.subheading}</p>
        <Button size="lg">
          <a href="#">{finalCta.cta}</a>
        </Button>
      </div>
    </section>
  );
};
