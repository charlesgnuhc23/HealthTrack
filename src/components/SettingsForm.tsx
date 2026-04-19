"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LOCALES = routing.locales;

export function SettingsForm() {
  const t = useTranslations("settings");
  const c = useTranslations("common");
  const pathname = usePathname();
  const router = useRouter();

  function hrefForLocale(locale: string) {
    if (!pathname) return `/${locale}`;
    const p = pathname.startsWith("/") ? pathname : `/${pathname}`;
    return `/${locale}${p}`;
  }

  return (
    <div className="mt-8 space-y-8 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
      <section>
        <h2 className="text-sm font-semibold">{t("language")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {LOCALES.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => router.replace(hrefForLocale(loc))}
              className="rounded-full border border-card-border px-4 py-2 text-sm font-medium hover:bg-accent"
            >
              {loc}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-sm font-semibold">{t("mass")}</h2>
        <div className="mt-3 flex gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" name="mass" defaultChecked className="text-primary" />
            {t("kg")}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" name="mass" className="text-primary" />
            {t("lb")}
          </label>
        </div>
      </section>
      <section>
        <h2 className="text-sm font-semibold">{t("security")}</h2>
        <p className="mt-2 text-sm text-muted">{t("securityPlaceholder")}</p>
      </section>
      <button
        type="button"
        className="h-11 w-full rounded-xl bg-primary text-sm font-medium text-primary-foreground hover:bg-primary-hover"
      >
        {c("save")}
      </button>
    </div>
  );
}
