// src/components/sections/early-access.tsx
import { Rocket, Target, TrendingUp } from "lucide-react";
import { earlyAccess } from "@/content/landing";

const icons = {
  Rocket,
  Target,
  TrendingUp,
} as const;

export const EarlyAccess = () => {
  return (
    <section className="border-y border-border bg-primary/10">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:px-8">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {earlyAccess.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          {earlyAccess.subheading}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {earlyAccess.points.map((point) => {
            const Icon = icons[point.icon as keyof typeof icons];
            return (
              <div
                key={point.title}
                className="rounded-2xl border border-border bg-card p-6 text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};