import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const DEMO_ROWS = [
  {
    id: "liwei",
    name: "Li Wei",
    advisor: "Chen",
    location: "Branch A",
    last: "2026-04-12",
    account: "Linked",
  },
  {
    id: "wang",
    name: "Wang Fang",
    advisor: "—",
    location: "Branch B",
    last: "2026-04-10",
    account: "—",
  },
];

export default async function CustomersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("customers");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <Link
          href="/staff/customers/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          {t("new")}
        </Link>
      </div>
      <div className="mb-4">
        <input
          type="search"
          placeholder={t("search")}
          className="h-11 w-full max-w-md rounded-xl border border-card-border bg-card px-4 text-sm shadow-sm"
        />
      </div>
      <div className="overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-card-border bg-accent/50 text-xs font-medium uppercase text-muted">
            <tr>
              <th className="px-4 py-3">{t("columns.name")}</th>
              <th className="px-4 py-3">{t("columns.advisor")}</th>
              <th className="px-4 py-3">{t("columns.location")}</th>
              <th className="px-4 py-3">{t("columns.lastVisit")}</th>
              <th className="px-4 py-3">{t("columns.account")}</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_ROWS.map((row) => (
              <tr key={row.id} className="border-b border-card-border last:border-0 hover:bg-accent/40">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/staff/customers/${row.id}`} className="text-primary hover:underline">
                    {row.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted">{row.advisor}</td>
                <td className="px-4 py-3">{row.location}</td>
                <td className="px-4 py-3 text-muted">{row.last}</td>
                <td className="px-4 py-3 text-muted">{row.account}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
