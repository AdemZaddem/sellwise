"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  createStoreSchema,
  type CreateStoreValues,
} from "@/lib/validation/store";
import { createStore } from "@/content/store";
import { apiFetch } from "@/lib/api-client";

export const CreateStoreForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<CreateStoreValues>({
    resolver: zodResolver(createStoreSchema),
    defaultValues: { name: "", description: "", location: "" },
  });

  async function onSubmit(values: CreateStoreValues) {
    setLoading(true);
    setServerError(null); // add this state near your other useState calls

    try {
      await apiFetch("/stores", {
        method: "POST",
        body: JSON.stringify(values),
      });
      setSubmitted(true);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center">
        <h1 className="font-heading text-2xl font-bold text-foreground">
          {createStore.pendingHeading}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {createStore.pendingBody}
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-foreground">
        {createStore.heading}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {createStore.subheading}
      </p>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-5"
      >
        {serverError && (
          <p className="rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">
            {serverError}
          </p>
        )}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                {createStore.nameLabel}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder={createStore.namePlaceholder}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.error && (
                <FieldDescription className="text-destructive">
                  {fieldState.error.message}
                </FieldDescription>
              )}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                {createStore.descriptionLabel}
              </FieldLabel>
              <textarea
                {...field}
                id={field.name}
                placeholder={createStore.descriptionPlaceholder}
                rows={4}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              {fieldState.error && (
                <FieldDescription className="text-destructive">
                  {fieldState.error.message}
                </FieldDescription>
              )}
            </Field>
          )}
        />

        <Controller
          name="location"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                {createStore.locationLabel}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder={createStore.locationPlaceholder}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.error && (
                <FieldDescription className="text-destructive">
                  {fieldState.error.message}
                </FieldDescription>
              )}
            </Field>
          )}
        />

        <Button type="submit" className="mt-2 w-full" disabled={loading}>
          {loading ? "Submitting..." : createStore.submitCta}
        </Button>
      </form>
    </>
  );
};
