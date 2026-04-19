import { setRequestLocale } from "next-intl/server";
import { MetricDashboardLoader } from "@/components/MetricDashboardLoader";

export default async function MeDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MetricDashboardLoader mode="customer" />;
}
