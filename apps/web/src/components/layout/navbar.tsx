// src/components/layout/navbar.tsx
import { Button } from "@/components/ui/button";
import { nav } from "@/content/landing";

export const Navbar = () => {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <span className="font-heading text-lg font-bold text-foreground">
          {nav.logo}
        </span>

        <nav className="hidden items-center gap-8 text-sm text-foreground md:flex">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-foreground">
            {nav.login}
          </a>
          <Button>{nav.cta}</Button>
        </div>
      </div>
    </header>
  );
};