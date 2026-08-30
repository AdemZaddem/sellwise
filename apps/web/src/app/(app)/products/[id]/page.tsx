import { requireAuth } from "@/lib/supabase/require-auth";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAuth(`/products/${id}`);
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="aspect-square w-full rounded-2xl border border-dashed border-border bg-muted" />

        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Product Title Here
          </h1>
          <p className="mt-2 text-xl font-bold text-foreground">120 TND</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Product description will go here once real listing data exists.
          </p>
          <p className="mt-6 text-xs text-muted-foreground">
            Viewing product ID: {id}
          </p>
        </div>
      </div>
    </div>
  );
}
