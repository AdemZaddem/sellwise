// src/app/(app)/settings/stores/page.tsx
export default function MyStoresPage() {
  // No stores backend yet — this is placeholder data,
  // will be replaced once stores-service (or a Supabase table) exists.
  const stores: Array<{
    id: string;
    name: string;
    role: string;
    status: string;
  }> = [];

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
              <span className="text-sm font-semibold">{store.name}</span>
              <span className="text-xs text-muted-foreground">
                {store.role}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
