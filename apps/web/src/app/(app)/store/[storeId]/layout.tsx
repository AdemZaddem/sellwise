import Link from "next/link";
import { requireAuth } from "@/lib/supabase/require-auth";
import { mockStore } from "@/content/store-dashboard";

export default async function StoreDashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;
  await requireAuth(`/store/${storeId}`);

  // Role-based nav — this is the OWNER's full nav.
  // ADMIN/MEMBER variants will branch off mockStore.role once real data exists.
  const navItems = [
    { label: "Overview", href: `/store/${storeId}` },
    { label: "Listings", href: `/store/${storeId}/listings` },
    { label: "Team", href: `/store/${storeId}/team` },
    { label: "Store Settings", href: `/store/${storeId}/settings` },
  ];

  return (
    <div className="flex min-h-[calc(100vh-57px)]">
      <aside className="w-60 shrink-0 border-r border-border bg-card px-3 py-6">
        <div className="mb-6 px-3">
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary">
            ← Back to SellWise
          </Link>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-sm">
              🏪
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">{mockStore.name}</p>
              <p className="text-xs text-primary">{mockStore.role}</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10">
            Delete Store
          </button>
        </div>
      </aside>

      <main className="flex-1 px-8 py-8">{children}</main>
    </div>
  );
}