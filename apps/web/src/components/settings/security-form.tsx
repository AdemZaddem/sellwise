"use client";

import { useState } from "react";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export const SecurityForm = ({
  isOAuth,
  provider,
}: {
  isOAuth: boolean;
  provider: string;
}) => {
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleUpdatePassword() {
    if (newPassword.length < 8) {
      setMessage("Must be at least 8 characters long.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setLoading(false);
    setMessage(error ? error.message : "Password updated successfully.");
    if (!error) setNewPassword("");
  }

  if (isOAuth) {
    return (
      <div className="mt-8">
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm text-foreground">
          Signed in with {provider.charAt(0).toUpperCase() + provider.slice(1)}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          You&apos;re signed in using {provider}. Password settings are
          managed by your {provider} account.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-5">
      <Field>
        <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
        <Input
          id="newPassword"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="••••••••"
        />
        <FieldDescription>Must be at least 8 characters long.</FieldDescription>
      </Field>

      <div className="flex items-center gap-3">
        <Button onClick={handleUpdatePassword} disabled={loading} className="w-fit">
          {loading ? "Updating..." : "Update Password"}
        </Button>
        {message && <span className="text-sm text-muted-foreground">{message}</span>}
      </div>
    </div>
  );
};