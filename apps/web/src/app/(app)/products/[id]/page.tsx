// src/app/products/[id]/page.tsx
import { requireAuth } from "@/lib/supabase/require-auth";
import { notFound } from "next/navigation";

type ListingDetail = {
  id: string;
  title: string;
  description: string | null;
  price: string;
  stockStatus: string;
  category: { name: string };
};

async function getListing(id: string): Promise<ListingDetail | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAuth(`/products/${id}`);

  const listing = await getListing(id);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="aspect-square w-full rounded-2xl border border-dashed border-border bg-muted" />

        <div>
          <span className="text-xs font-medium text-muted-foreground">
            {listing.category.name}
          </span>
          <h1 className="mt-1 font-heading text-2xl font-bold text-foreground">
            {listing.title}
          </h1>
          <p className="mt-2 text-xl font-bold text-foreground">
            {listing.price} TND
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {listing.description}
          </p>
        </div>
      </div>
    </div>
  );
}