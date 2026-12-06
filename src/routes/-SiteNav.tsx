import { Link } from "@tanstack/react-router";
import { NAV_ITEMS, navHref, type NavItem } from "./-navItems";

interface SiteNavProps {
  active: NavItem;
  theme?: "light" | "dark";
  /** Extra props forwarded to the <header> element */
  headerProps?: React.HTMLAttributes<HTMLElement>;
}

export function SiteNav({ active, theme = "light", headerProps }: SiteNavProps) {
  const dark = theme === "dark";
  return (
    <header
      {...headerProps}
      className={[
        "sticky top-0 z-40 backdrop-blur-sm border-b",
        dark
          ? "bg-foreground/90 border-inverse-border/50"
          : "bg-background/90 border-border/50",
        headerProps?.className ?? "",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-6xl items-center px-6 py-4">
        <div className="flex-1 flex items-center">
          <Link
            to="/what-do-prototypes-prototype"
            className={[
              "hidden md:inline-flex group relative items-center gap-2 rounded-full px-3 py-1 text-xs overflow-hidden transition-all",
              dark
                ? "bg-inverse text-inverse-muted hover:bg-card hover:text-foreground shadow-pill-dark"
                : "bg-card text-muted-foreground hover:bg-foreground hover:text-inverse-foreground shadow-pill hover:shadow-pill-hover",
            ].join(" ")}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
            <span className="transition-all duration-300 group-hover:-translate-x-4 group-hover:opacity-0 whitespace-nowrap">currently AI prototyper @Apple</span>
            <span className="absolute left-6 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">What do prototypes prototype?</span>
          </Link>
        </div>
        <nav
          className={[
            "flex items-center gap-1 rounded-full border p-1",
            dark
              ? "border-inverse-border bg-inverse shadow-pill-dark"
              : "border-border bg-card shadow-pill",
          ].join(" ")}
        >
          {NAV_ITEMS.map((l) => (
            <Link
              key={l}
              to={navHref(l)}
              className={[
                "rounded-full px-4 py-1.5 text-sm transition-colors",
                l === active
                  ? dark
                    ? "bg-card text-foreground"
                    : "bg-foreground text-inverse-foreground"
                  : dark
                  ? "text-inverse-muted hover:text-inverse-foreground"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {l}
            </Link>
          ))}
        </nav>
        <div className="flex-1 flex justify-end">
          <Link
            to="/"
            className={`hidden md:block text-sm font-semibold ${dark ? "text-inverse-foreground" : "text-foreground"}`}
          >
            Qiyu
          </Link>
        </div>
      </div>
    </header>
  );
}
