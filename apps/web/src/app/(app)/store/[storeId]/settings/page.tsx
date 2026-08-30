"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockStore } from "@/content/store-dashboard";

export default function StoreSettingsPage() {
  const router = useRouter();
  const [name, setName] = useState(mockStore.name);
  const [description, setDescription] = useState(
    "Quality electronics and gadgets, new and used, based in Tunis.",
  );
  const [location, setLocation] = useState("Tunis, Tunisia");
  const [saved, setSaved] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  function handleSave() {
    // TODO: real update call once stores-service exists
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleDelete() {
    // TODO: real delete call once stores-service exists
    router.push("/settings/stores");
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-heading text-xl font-bold text-foreground">
        Store Settings
      </h1>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-1 text-sm font-semibold text-foreground">
          Store Branding
        </h3>
        <p className="mb-5 text-xs text-muted-foreground">
          This is how your store appears to buyers.
        </p>

        <div className="mb-5 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-muted" />
          <div className="flex gap-2">
            <Button variant="outline" size="sm" type="button" disabled>
              Upload logo
            </Button>
            <Button variant="outline" size="sm" type="button" disabled>
              Remove
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <Field>
            <FieldLabel htmlFor="storeName">Store Name</FieldLabel>
            <Input
              id="storeName"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
            <FieldDescription>
              This appears on your public store page.
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="location">Location</FieldLabel>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </Field>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Button onClick={handleSave} className="w-fit">
            Save Changes
          </Button>
          {saved && (
            <span className="text-sm text-success">Saved successfully.</span>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-destructive/30 bg-card p-6">
        <h3 className="mb-1 text-sm font-semibold text-destructive">
          Danger Zone
        </h3>

        {!confirmingDelete ? (
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-sm text-sm text-muted-foreground">
              Permanently delete this store, all its listings, and remove all
              team members. This cannot be undone.
            </p>
            <Button
              variant="outline"
              className="shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={() => setConfirmingDelete(true)}
            >
              Delete Store
            </Button>
          </div>
        ) : (
          <div>
            <p className="mb-4 text-sm text-foreground">
              Are you sure? Type <strong>{mockStore.name}</strong> to confirm
              deletion.
            </p>
            <div className="flex gap-2">
              <Input placeholder={mockStore.name} className="max-w-xs" />
              <Button
                variant="outline"
                onClick={() => setConfirmingDelete(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={handleDelete}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
