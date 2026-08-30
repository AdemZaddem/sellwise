"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { loginSchema, type LoginValues } from "@/lib/validation/auth";
import { login } from "@/content/auth";
import { GoogleIcon } from "@/components/icons/google-icon";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { set } from "zod";
import { createClient } from "@/lib/supabase/client";
import { ro } from "zod/locales";
import { signInWithOAuth } from "@/lib/supabase/oauth";

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const oauthIcons = {
    google: GoogleIcon,
    facebook: FacebookIcon,
  } as const;

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });
    setLoading(false);
    if (error) {
      setServerError(error.message);
      return;
    }

    router.push(next);
    router.refresh();
  }

  return (
    <div className="flex h-screen w-full flex-row overflow-hidden">
      <div className="flex h-full w-full flex-col justify-center overflow-y-auto px-8 py-12 sm:px-16 lg:w-1/2 lg:px-24">
        <div className="mx-auto w-full max-w-sm">
          <Link
            href="/"
            className="mb-12 block font-heading text-lg font-bold text-foreground"
          >
            {login.logo}
          </Link>

          <h1 className="font-heading text-2xl font-bold text-foreground">
            {login.heading}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {login.subheading}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {login.oauth.map((provider) => {
              const Icon =
                oauthIcons[provider.provider as keyof typeof oauthIcons];
              return (
                <Button
                  key={provider.provider}
                  variant="outline"
                  className="w-full justify-center gap-2"
                  onClick={() =>
                    signInWithOAuth(provider.provider as "google" | "facebook")
                  }
                >
                  <Icon />
                  {provider.label}
                </Button>
              );
            })}
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">
              {login.orDivider}
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          {serverError && (
            <p className="rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">
              {serverError}
            </p>
          )}
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    {login.emailLabel}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="you@example.com"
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
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor={field.name}>
                      {login.passwordLabel}
                    </FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-muted-foreground hover:text-primary"
                    >
                      {login.forgotPassword}
                    </Link>
                  </div>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="••••••••"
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
              {loading ? "Logging in..." : login.submitCta}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            {login.switchPrompt}{" "}
            <Link
              href="/signup"
              className="font-semibold text-foreground hover:text-primary"
            >
              {login.switchCta}
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden h-full w-1/2 items-center justify-center bg-secondary/40 lg:flex">
        <div className="max-w-sm px-8 text-center">
          <div className="mb-6 h-72 w-full rounded-2xl border border-dashed border-border bg-muted" />
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {login.visualHeading}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {login.visualSubheading}
          </p>
        </div>
      </div>
    </div>
  );
}
