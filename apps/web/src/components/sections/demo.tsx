import { demo } from "@/content/landing";

export const Demo = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
      <div className="text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {demo.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          {demo.subheading}
        </p>
      </div>

      <div className="mt-12 h-[420px] w-full rounded-2xl border border-dashed border-border bg-muted" />
    </section>
  );
};