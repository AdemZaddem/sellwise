import { footer } from "@/content/landing";

export const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <span className="font-heading text-lg font-bold text-foreground">
              {footer.logo}
            </span>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {footer.tagline}
            </p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {column.heading}
              </h4>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-foreground hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};
