// src/app/(app)/admin/page.tsx
import { notFound } from "next/navigation";
import { AdminModerationPanel } from "@/components/admin/moderation-panel";

export default function AdminPage() {
  // Temporary gate — replace with real Profile.platformRole check later
  if (process.env.NEXT_PUBLIC_ADMIN_MODE !== "true") {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 sm:px-8">
      <h1 className="mb-6 font-heading text-xl font-bold text-foreground">
        Moderation Queue
      </h1>
      <AdminModerationPanel />
    </div>
  );
}