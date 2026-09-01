import { createClient } from "@/lib/supabase/server";

type Store = {
  id: string;
  name: string;
  status: string;
  members: Array<{ role: string }>;
};

async function getMyStores(): Promise<Store[]> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/stores/mine`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) return [];
  return res.json();
}

export default async function MyStoresPage() {
  const stores = await getMyStores();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-xl font-bold text-foreground">
            My Stores
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Stores you own or help manage.
          </p>
        </div>
      </div>

      {stores.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="text-sm text-muted-foreground">
            You don&apos;t have any stores yet.
          </p>
          <a
            href="/store/new"
            className="mt-3 inline-block text-sm font-semibold text-primary"
          >
            Open your first store →
          </a>
        </div>
      ) : (
        <div className="mt-8 divide-y divide-border">
          {stores.map((store) => (
            <div
              key={store.id}
              className="flex items-center justify-between py-4"
            >
              <div>
                <span className="text-sm font-semibold">{store.name}</span>
                <span className="ml-2 text-xs text-muted-foreground">
                  {store.status}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {store.members[0]?.role}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
