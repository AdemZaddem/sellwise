import { requireAuth } from "@/lib/supabase/require-auth";
import { CreateStoreForm } from "@/components/store/create-store-form";

export default async function NewStorePage() {
  await requireAuth("/store/new");

  return (
    <div className="mx-auto max-w-lg px-6 py-16 sm:px-8">
      <CreateStoreForm />
    </div>
  );
}