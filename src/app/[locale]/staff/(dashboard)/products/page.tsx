import { getTranslations, setRequestLocale } from "next-intl/server";

const ROWS = [
  { name: "Lean30 shake", category: "Shake", sku: "L30-01", active: true },
  { name: "Crunch bar", category: "Bar", sku: "CB-12", active: true },
  { name: "Omega-3", category: "Supplement", sku: "O3-90", active: true },
];

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("products");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <button
          type="button"
          className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          {t("add")}
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-card-border bg-accent/50 text-xs font-medium uppercase text-muted">
            <tr>
              <th className="px-4 py-3">{t("columns.name")}</th>
              <th className="px-4 py-3">{t("columns.category")}</th>
              <th className="px-4 py-3">{t("columns.sku")}</th>
              <th className="px-4 py-3">{t("columns.active")}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.sku} className="border-b border-card-border last:border-0 hover:bg-accent/40">
                <td className="px-4 py-3 font-medium">{r.name}</td>
                <td className="px-4 py-3 text-muted">{r.category}</td>
                <td className="px-4 py-3 text-muted">{r.sku}</td>
                <td className="px-4 py-3">{r.active ? "✓" : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
