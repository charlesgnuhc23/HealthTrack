import { setRequestLocale } from "next-intl/server";
import { MetricDashboardLoader } from "@/components/MetricDashboardLoader";

export default async function StaffCustomerHubPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MetricDashboardLoader mode="staff" />;
}
