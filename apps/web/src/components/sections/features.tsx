// src/components/sections/features.tsx
import { Store, ShieldCheck, MessageCircle, Tags } from "lucide-react";
import { features } from "@/content/landing";

const icons = {
  Store,
  ShieldCheck,
  MessageCircle,
  Tags,
} as const;

export const Features = () => {
  return (
    <section className="border-y border-border bg-primary/10">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {features.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            {features.subheading}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {features.items.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};