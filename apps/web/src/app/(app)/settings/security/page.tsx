import { createClient } from "@/lib/supabase/server";
import { SecurityForm } from "@/components/settings/security-form";

export default async function SecurityPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  const provider = data.user?.app_metadata?.provider ?? "email";
  const isOAuth = provider !== "email";

  return (
    <div>
      <h1 className="font-heading text-xl font-bold text-foreground">
        Account Security
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage how you sign in to your account.
      </p>

      <SecurityForm isOAuth={isOAuth} provider={provider} />
    </div>
  );
}