'use client'
import { ProductCard } from "@/components/browse/product-card";
import { browse, placeholderProducts } from "@/content/browse";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";

export default function BrowsePage() {
  useEffect(() => {
  const supabase = createClient();
  supabase.auth.getSession().then(({ data }) => {
    console.log('ACCESS TOKEN:', data.session?.access_token);
  });
}, []);
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder={browse.searchPlaceholder}
            className="w-full rounded-lg border border-border bg-card px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {browse.categories.map((category, i) => (
          <button
            key={category}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
              i === 0
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-56 shrink-0 lg:block">
          {Object.values(browse.filters).map((filter) => (
            <div key={filter.label} className="mb-7">
              <h4 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {filter.label}
              </h4>
              <div className="flex flex-col gap-2">
                {filter.options.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <input type="checkbox" className="accent-primary" />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </aside>

        <div className="flex-1">
          <div className="mb-5 flex items-center justify-between">
            <h1 className="font-heading text-lg font-bold text-foreground">
              {browse.heading}
            </h1>
            <select className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground">
              {browse.sortOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
            {placeholderProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}