"use client";

import dynamic from "next/dynamic";

const MetricDashboard = dynamic(
  () =>
    import("@/components/MetricDashboard").then((m) => m.MetricDashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted">
        Loading…
      </div>
    ),
  },
);

export function MetricDashboardLoader({
  mode,
}: {
  mode: "staff" | "customer";
}) {
  return <MetricDashboard mode={mode} />;
}
