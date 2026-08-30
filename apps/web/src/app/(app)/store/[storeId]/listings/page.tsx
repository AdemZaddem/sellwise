"use client";

import { useMemo, useState } from "react";
import { mockListings } from "@/content/store-dashboard";
import { Button } from "@/components/ui/button";

const statusStyles: Record<string, string> = {
  APPROVED: "bg-success/15 text-success",
  PENDING: "bg-warning/15 text-warning",
  REJECTED: "bg-destructive/15 text-destructive",
};

const stockStyles: Record<string, string> = {
  "In Stock": "bg-success/15 text-success",
  "Out of Stock": "bg-muted text-muted-foreground",
  "Coming Soon": "bg-warning/15 text-warning",
};

const tabs = ["All", "Approved", "Pending", "Rejected"] as const;

export default function StoreListingsPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return mockListings.filter((listing) => {
      const matchesTab =
        activeTab === "All" || listing.status === activeTab.toUpperCase();
      const matchesSearch = listing.title
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const counts = {
    All: mockListings.length,
    Approved: mockListings.filter((l) => l.status === "APPROVED").length,
    Pending: mockListings.filter((l) => l.status === "PENDING").length,
    Rejected: mockListings.filter((l) => l.status === "REJECTED").length,
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-xl font-bold text-foreground">
            Listings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage every product listed in your store.
          </p>
        </div>
        <Button size="sm">+ Add Listing</Button>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
        />
        <div className="ml-auto flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                activeTab === tab
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground"
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Added By</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((listing) => (
              <tr key={listing.id}>
                <td className="flex items-center gap-3 px-4 py-3">
                  <div className="h-9 w-9 shrink-0 rounded-lg bg-muted" />
                  <span className="font-medium text-foreground">
                    {listing.title}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  #{listing.id}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {listing.category}
                </td>
                <td className="px-4 py-3 text-foreground">{listing.price} TND</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${stockStyles[listing.stock]}`}
                  >
                    {listing.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[listing.status]}`}
                  >
                    {listing.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {listing.addedBy}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {listing.date}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-3 text-xs font-semibold">
                    <button className="text-foreground">Edit</button>
                    <button className="text-destructive">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">
                  No listings match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}