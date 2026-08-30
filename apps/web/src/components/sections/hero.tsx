import { Button } from "@/components/ui/button";
import { hero } from "@/content/landing";
import Image from "next/image";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:px-8">
      <div className="flex max-w-2xl flex-col items-start gap-6">
        <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {hero.eyebrow}
        </span>

        <h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">
          {hero.heading}
        </h1>

        <p className="text-lg text-muted-foreground">{hero.subheading}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button size="lg">
            <Link href="signup">{hero.primaryCta}</Link>
          </Button>
          <Button size="lg" variant="outline">
            <Link href="/browse">{hero.secondaryCta}</Link>
          </Button>
        </div>
      </div>

      <div className="mt-14 h-80 w-full rounded-2xl border border-dashed border-border bg-muted" />
    </section>
  );
};
