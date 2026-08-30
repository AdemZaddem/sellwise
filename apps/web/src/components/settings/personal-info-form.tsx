"use client";

import { useState } from "react";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export const PersonalInfoForm = ({
  email,
  fullName,
}: {
  email: string;
  fullName: string;
}) => {
  const [name, setName] = useState(fullName);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setLoading(true);
    setSaved(false);
    const supabase = createClient();
    await supabase.auth.updateUser({ data: { full_name: name } });
    setLoading(false);
    setSaved(true);
  }

  return (
    <div className="mt-8 flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-secondary" />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" type="button" disabled>
            Upload new photo
          </Button>
          <Button variant="outline" size="sm" type="button" disabled>
            Remove
          </Button>
        </div>
      </div>

      <Field>
        <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
        <Input
          id="fullName"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" value={email} disabled />
        <FieldDescription>
          Your email is managed through your login provider and can&apos;t be
          changed here.
        </FieldDescription>
      </Field>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={loading} className="w-fit">
          {loading ? "Saving..." : "Save Changes"}
        </Button>
        {saved && (
          <span className="text-sm text-success">Saved successfully.</span>
        )}
      </div>
    </div>
  );
};