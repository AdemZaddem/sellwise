import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuth } from "@/lib/supabase/require-auth";
import { createClient } from "@/lib/supabase/server";

type StoreDetail = {
  id: string;
  name: string;
  status: string;
  myRole: string;
};

async function getStore(storeId: string): Promise<StoreDetail | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/stores/${storeId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function StoreDashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;
  await requireAuth(`/store/${storeId}`);

  const store = await getStore(storeId);
  if (!store) notFound();

  // Role-based nav — full nav for OWNER/ADMIN, will branch for MEMBER later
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
              <p className="text-sm font-bold text-foreground">{store.name}</p>
              <p className="text-xs text-primary">{store.myRole}</p>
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

        {store.myRole === "OWNER" && (
          <div className="mt-auto pt-6">
            <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10">
              Delete Store
            </button>
          </div>
        )}
      </aside>

      <main className="flex-1 px-8 py-8">{children}</main>
    </div>
  );
}