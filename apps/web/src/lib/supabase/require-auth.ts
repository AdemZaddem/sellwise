import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAuth(redirectTo: string) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect(`/login?next=${encodeURIComponent(redirectTo)}`);
  }

  return data.user;
}