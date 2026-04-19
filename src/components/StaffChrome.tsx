"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Leaf, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function StaffChrome({ children }: { children: React.ReactNode }) {
  const t = useTranslations("staffNav");
  const c = useTranslations("common");
  const pathname = usePathname();
  const items = [
    { href: "/staff/customers", label: t("customers") },
    { href: "/staff/products", label: t("products") },
  ] as const;
  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-card-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link
            href="/staff/customers"
            className="flex items-center gap-2 font-semibold text-foreground"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="hidden sm:inline">{c("appName")}</span>
          </Link>
          <div className="relative hidden max-w-xs flex-1 md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Search…"
              className="h-10 w-full rounded-xl border border-card-border bg-background py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <nav className="ml-auto flex items-center gap-1">
            {items.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  pathname?.startsWith(href)
                    ? "bg-primary/15 text-primary"
                    : "text-muted hover:bg-accent hover:text-foreground",
                )}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/staff/settings"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-accent hover:text-foreground"
            >
              {c("settings")}
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
