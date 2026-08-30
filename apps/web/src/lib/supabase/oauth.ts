import { createClient } from "@/lib/supabase/client";

export async function signInWithOAuth(provider: "google" | "facebook") {
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });

  if (error) {
    console.error(error.message);
  }
}