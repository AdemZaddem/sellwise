"use client";
import { Button } from "@/components/ui/button";
import { nav } from "@/content/landing";
import { useUser } from "@/hooks/use-user";
import Link from "next/link";
// import { ThemeToggle } from "../theme-toggle";

export const Navbar = () => {
  const { user, loading } = useUser();

  return (
    <div className="sticky top-3 z-50 mx-auto w-[min(92vw,56rem)]">
      <header className="flex items-center justify-between rounded-2xl border border-border bg-card/80 px-6 py-3 shadow-sm backdrop-blur-md">
        <span className="font-heading text-lg font-bold text-foreground">
          {nav.logo}
        </span>

        {/* <nav className="hidden items-center gap-8 text-sm text-foreground md:flex"></nav> */}

        <div className="flex items-center gap-4 px-1">
          {loading ? null : user ? (
            <Link
              href="/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold"
            >
              {user.email?.[0]?.toUpperCase()}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-foreground"
              >
                {nav.login}
              </Link>
              <Button size="sm">
                <Link href="/signup">{nav.cta}</Link>
              </Button>
            </>
          )}
        </div>
      </header>
    </div>
  );
};
