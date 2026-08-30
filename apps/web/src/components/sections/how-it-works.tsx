// src/components/sections/how-it-works.tsx
import { Store, LayoutGrid, Users, MessageCircle } from "lucide-react";
import { howItWorks } from "@/content/landing";

const icons = {
  Store,
  LayoutGrid,
  Users,
  MessageCircle,
} as const;

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
      <div className="text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {howItWorks.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          {howItWorks.subheading}
        </p>
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorks.steps.map((step, index) => {
          const Icon = icons[step.icon as keyof typeof icons];
          return (
            <div key={step.title} className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <span className="mt-4 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Step {index + 1}
              </span>
              <h3 className="mt-1 font-heading text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};