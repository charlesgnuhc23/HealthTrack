import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Leaf } from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");
  const c = await getTranslations("common");

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center px-4 py-16">
      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
        <Leaf className="h-8 w-8" aria-hidden />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        {t("title")}
      </h1>
      <p className="mt-2 max-w-md text-center text-muted">{t("subtitle")}</p>
      <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/staff/sign-in"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary-hover"
        >
          {t("staffCta")}
        </Link>
        <Link
          href="/me/sign-in"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-card-border bg-card px-6 text-sm font-medium text-foreground shadow-sm transition hover:bg-accent"
        >
          {t("customerCta")}
        </Link>
      </div>
      <p className="mt-12 text-xs text-muted">{c("appName")}</p>
    </div>
  );
}
