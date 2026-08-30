"use client";

import Link from "next/link";
import { Search, MessageCircle, Bell } from "lucide-react";
import { useUser } from "@/hooks/use-user";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/layout/user-menu";

export const AppNavbar = () => {
  const { user, loading } = useUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3 sm:px-8">
        <Link href="/" className="shrink-0 font-heading text-lg font-bold text-foreground">
          SellWise
        </Link>

        <div className="relative hidden max-w-md flex-1 md:block">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products, stores, categories..."
            className="w-full rounded-lg border border-border bg-card py-2 pr-4 pl-9 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="ml-auto flex items-center gap-3">

          {loading ? null : user ? (
            <>
              <Link
                href="/store/new"
                className="hidden text-sm font-medium text-foreground hover:text-primary sm:block"
              >
                Sell on SellWise
              </Link>
              <button
                aria-label="Messages"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary"
              >
                <MessageCircle className="h-4.5 w-4.5 text-foreground" />
              </button>
              <button
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary"
              >
                <Bell className="h-4.5 w-4.5 text-foreground" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
              </button>
              <UserMenu user={user} />
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-foreground">
                Log In
              </Link>
              <Button size="sm">
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};