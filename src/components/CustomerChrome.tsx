"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Leaf } from "lucide-react";

export function CustomerChrome({ children }: { children: React.ReactNode }) {
  const t = useTranslations("customerNav");
  const c = useTranslations("common");
  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-card-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/me"
            className="flex items-center gap-2 text-sm font-semibold sm:text-base"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Leaf className="h-5 w-5" />
            </span>
            {t("myProgress")}
          </Link>
          <Link
            href="/me/settings"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-accent hover:text-foreground"
          >
            {c("settings")}
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
