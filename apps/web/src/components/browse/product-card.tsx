"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark } from "lucide-react";
import { useUser } from "@/hooks/use-user";

type ProductCardProps = {
  id: string;
  title: string;
  price: number;
  storeName: string;
  stockStatus: string;
};

const stockStyles: Record<string, string> = {
  "In Stock": "bg-success/15 text-success",
  "Out of Stock": "bg-muted text-muted-foreground",
  "Coming Soon": "bg-warning/15 text-warning",
};

export const ProductCard = ({ id, title, price, storeName, stockStatus }: ProductCardProps) => {
  const router = useRouter();
  const { user } = useUser();

  function handleSave(e: React.MouseEvent) {
    e.preventDefault(); // stop the Link navigation too, not just bubbling
    e.stopPropagation();
    if (!user) {
      router.push(`/login?next=${encodeURIComponent("/browse")}`);
      return;
    }
    console.log("saved", id);
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
      <button
        type="button"
        aria-label="Save item"
        onClick={handleSave}
        className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 backdrop-blur-sm"
      >
        <Bookmark className="h-4 w-4 text-foreground" />
      </button>

      <Link href={`/products/${id}`}>
        <div className="aspect-square w-full bg-muted" />

        <div className="p-4">
          <p className="line-clamp-1 text-sm font-semibold text-foreground">
            {title}
          </p>
          <p className="mt-1 text-base font-bold text-foreground">{price} TND</p>

          <div className="mt-3 flex items-center justify-between">
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${stockStyles[stockStatus]}`}
            >
              {stockStatus}
            </span>
            <span className="text-xs text-muted-foreground">{storeName}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};