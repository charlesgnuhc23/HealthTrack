import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NewCustomerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = await getTranslations("common");
  const t = await getTranslations("customers");

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <Link href="/staff/customers" className="text-sm font-medium text-primary hover:underline">
        ← {c("back")} {t("title")}
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">{t("new")}</h1>
      <p className="mt-2 text-sm text-muted">
        Profile form and Supabase persistence will connect here in a follow-up.
      </p>
      <form className="mt-8 space-y-4 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-sm font-medium">First name</label>
          <input className="h-11 w-full rounded-xl border border-card-border bg-background px-3 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Last name</label>
          <input className="h-11 w-full rounded-xl border border-card-border bg-background px-3 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Birthday</label>
          <input type="date" className="h-11 w-full rounded-xl border border-card-border bg-background px-3 text-sm" />
        </div>
        <button
          type="button"
          className="h-11 w-full rounded-xl bg-primary text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          {c("save")}
        </button>
      </form>
    </div>
  );
}
