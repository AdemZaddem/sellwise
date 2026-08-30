"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/icons/google-icon";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { createClient } from "@/lib/supabase/client";
import { signupSchema, type SignupValues } from "@/lib/validation/auth";
import { signup } from "@/content/auth";
import { signInWithOAuth } from "@/lib/supabase/oauth";

const oauthIcons = {
  google: GoogleIcon,
  facebook: FacebookIcon,
} as const;

export default function SignupPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: SignupValues) {
    setServerError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);

    if (error) {
      setServerError(error.message);
      return;
    }

    setSubmitted(true);
  }

  // "Check your email" screen — replaces the whole page once signup succeeds
  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center px-8">
        <div className="max-w-sm text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Check your email
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            We&apos;ve sent a confirmation link to your email. Click it to
            activate your account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-row overflow-hidden">
      {/* LEFT: FORM */}
      <div className="flex h-full w-full flex-col justify-center overflow-y-auto px-8 py-12 sm:px-16 lg:w-1/2 lg:px-24">
        <div className="mx-auto w-full max-w-sm">
          <Link
            href="/"
            className="mb-12 block font-heading text-lg font-bold text-foreground"
          >
            {signup.logo}
          </Link>

          <h1 className="font-heading text-2xl font-bold text-foreground">
            {signup.heading}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {signup.subheading}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {signup.oauth.map((provider) => {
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
              {signup.orDivider}
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {serverError && (
            <p className="mb-4 rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">
              {serverError}
            </p>
          )}

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <Controller
              name="fullName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    {signup.fullNameLabel}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Adem Zaddem"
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
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    {signup.emailLabel}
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
                  <FieldLabel htmlFor={field.name}>
                    {signup.passwordLabel}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="••••••••"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription
                    className={
                      fieldState.error ? "text-destructive" : undefined
                    }
                  >
                    {fieldState.error?.message ?? signup.passwordHint}
                  </FieldDescription>
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    {signup.confirmPasswordLabel}
                  </FieldLabel>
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
              {loading ? "Creating account..." : signup.submitCta}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            {signup.termsPrefix}{" "}
            <a href="#" className="underline hover:text-primary">
              {signup.termsLink}
            </a>{" "}
            {signup.termsAnd}{" "}
            <a href="#" className="underline hover:text-primary">
              {signup.privacyLink}
            </a>
            .
          </p>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {signup.switchPrompt}{" "}
            <Link
              href="/login"
              className="font-semibold text-foreground hover:text-primary"
            >
              {signup.switchCta}
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT: VISUAL PANEL */}
      <div className="hidden h-full w-1/2 items-center justify-center bg-secondary/40 lg:flex">
        <div className="max-w-sm px-8 text-center">
          <div className="mb-6 h-72 w-full rounded-2xl border border-dashed border-border bg-muted" />
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {signup.visualHeading}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {signup.visualSubheading}
          </p>
        </div>
      </div>
    </div>
  );
}
