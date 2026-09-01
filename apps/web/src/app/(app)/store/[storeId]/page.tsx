import { ListingsTable } from "@/components/store/listings-table";

async function getStoreListings(storeId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/stores/${storeId}/listings`,
    { cache: "no-store" },
  );
  if (!res.ok) return [];
  return res.json();
}

export default async function StoreListingsPage({
  params,
}: {
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;
  const listings = await getStoreListings(storeId);

  return <ListingsTable listings={listings} />;
}