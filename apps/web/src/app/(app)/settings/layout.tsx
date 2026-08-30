import Link from "next/link";
import { requireAuth } from "@/lib/supabase/require-auth";

const settingsNav = [
  { label: "Personal Info", href: "/settings/personal" },
  { label: "Account Security", href: "/settings/security" },
  { label: "My Stores", href: "/settings/stores" },
];

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth("/settings/personal");

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
      <div className="flex gap-12">
        <aside className="w-52 shrink-0">
          <h2 className="mb-6 font-heading text-xl font-bold text-foreground">
            Settings
          </h2>
          <nav className="flex flex-col gap-1">
            {settingsNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 max-w-lg">{children}</div>
      </div>
    </div>
  );
}