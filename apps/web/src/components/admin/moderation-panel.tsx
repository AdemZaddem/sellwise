"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type PendingItem = {
  id: string;
  title?: string;
  name?: string;
  reviewStatus?: string;
  status?: string;
};

export const AdminModerationPanel = () => {
  const [listings, setListings] = useState<PendingItem[]>([]);
  const [stores, setStores] = useState<PendingItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    const [listingsRes, storesRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings?status=PENDING`),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/stores/pending`),
    ]);
    setListings(listingsRes.ok ? await listingsRes.json() : []);
    setStores(storesRes.ok ? await storesRes.json() : []);
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function updateStatus(
    type: "listings" | "stores",
    id: string,
    status: "APPROVED" | "REJECTED",
  ) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/${type}/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-secret": process.env.NEXT_PUBLIC_ADMIN_SECRET_TEMP ?? "",
      },
      body: JSON.stringify({ status }),
    });
    loadAll();
  }

  if (loading) return <p className="text-sm text-muted-foreground">Loading...</p>;

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="mb-3 text-sm font-semibold text-foreground">
          Pending Listings ({listings.length})
        </h2>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {listings.length === 0 && (
            <p className="p-6 text-sm text-muted-foreground">Nothing pending.</p>
          )}
          {listings.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <span className="text-sm font-medium text-foreground">{item.title}</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => updateStatus("listings", item.id, "APPROVED")}
                >
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-destructive"
                  onClick={() => updateStatus("listings", item.id, "REJECTED")}
                >
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-foreground">
          Pending Stores ({stores.length})
        </h2>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {stores.length === 0 && (
            <p className="p-6 text-sm text-muted-foreground">Nothing pending.</p>
          )}
          {stores.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <span className="text-sm font-medium text-foreground">{item.name}</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => updateStatus("stores", item.id, "APPROVED")}
                >
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-destructive"
                  onClick={() => updateStatus("stores", item.id, "REJECTED")}
                >
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};