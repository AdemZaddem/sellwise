import { createClient } from "@/lib/supabase/server";
import { PersonalInfoForm } from "@/components/settings/personal-info-form";

export default async function PersonalInfoPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <div>
      <h1 className="font-heading text-xl font-bold text-foreground">
        Personal Info
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Update your name and profile photo.
      </p>

      <PersonalInfoForm
        email={data.user?.email ?? ""}
        fullName={data.user?.user_metadata?.full_name ?? ""}
      />
    </div>
  );
}