"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  type MetricKey,
  type RangeKey,
  METRIC_ORDER,
  buildDemoSeries,
  filterByRange,
  filterSegments,
  DEMO_PRODUCTS,
  DEMO_CUSTOMER,
} from "@/lib/demo-dashboard";
import { MetricChart } from "./MetricChart";
import { ProductGantt } from "./ProductGantt";
import { LogVisitModal } from "./LogVisitModal";
import { CompareModal } from "./CompareModal";

const RANGES: RangeKey[] = ["1w", "1m", "3m", "6m", "1y", "all"];

type Props = {
  mode: "staff" | "customer";
};

export function MetricDashboard({ mode }: Props) {
  const t = useTranslations("customerHub");
  const tm = useTranslations("metrics");
  const [range, setRange] = useState<RangeKey>("3m");
  const [metric, setMetric] = useState<MetricKey>("fat");
  const [profileOpen, setProfileOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const points = useMemo(
    () => filterByRange(buildDemoSeries(metric), range),
    [metric, range],
  );
  const segments = useMemo(
    () => filterSegments(DEMO_PRODUCTS, range),
    [range],
  );

  const unit =
    metric === "weight" || metric === "muscle" || metric === "bone"
      ? "kg"
      : metric === "fat" || metric === "water"
        ? "%"
        : metric === "shape"
          ? "1–9"
          : metric === "bioAge"
            ? "y"
            : "";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 pt-4 sm:px-6">
      <header className="sticky top-0 z-20 -mx-4 border-b border-card-border bg-background/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold sm:text-xl">
              {DEMO_CUSTOMER.firstName} {DEMO_CUSTOMER.lastName}
            </h1>
            <p className="text-xs text-muted sm:text-sm">
              {DEMO_CUSTOMER.age} · {DEMO_CUSTOMER.advisor} ·{" "}
              {DEMO_CUSTOMER.location}
            </p>
          </div>
          {mode === "staff" ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLogOpen(true)}
                className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary-hover"
              >
                {t("logVisit")}
              </button>
              <button
                type="button"
                className="h-10 rounded-xl border border-card-border bg-card px-4 text-sm font-medium hover:bg-accent"
              >
                {t("editProfile")}
              </button>
              <button
                type="button"
                className="h-10 rounded-xl border border-card-border bg-card px-4 text-sm font-medium hover:bg-accent"
              >
                {t("invite")}
              </button>
            </div>
          ) : null}
        </div>
      </header>

      <button
        type="button"
        onClick={() => setProfileOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-xl border border-card-border bg-card px-4 py-3 text-left text-sm font-medium shadow-sm hover:bg-accent/60"
      >
        <span>
          {profileOpen ? "▼" : "▶"} {t("profileDetails")}
        </span>
        <span className="text-xs font-normal text-muted">{t("profileHint")}</span>
      </button>
      {profileOpen ? (
        <div className="rounded-xl border border-card-border bg-card p-4 text-sm shadow-sm">
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">Phone</dt>
              <dd>+86 *** **** 1234</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Class</dt>
              <dd>Tue · Night</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Program start</dt>
              <dd>2026-01-10</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Baseline</dt>
              <dd>82.4 kg · Fat 28.5%</dd>
            </div>
          </dl>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {RANGES.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={`h-9 rounded-full px-3 text-xs font-medium sm:text-sm ${
              range === r
                ? "bg-primary text-primary-foreground"
                : "border border-card-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            {t(`range.${r}`)}
          </button>
        ))}
      </div>

      <div className="-mx-1 flex gap-1 overflow-x-auto pb-1">
        {METRIC_ORDER.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMetric(m)}
            className={`shrink-0 rounded-full px-3 py-2 text-xs font-medium sm:text-sm ${
              metric === m
                ? "bg-primary/15 text-primary ring-1 ring-primary/40"
                : "text-muted hover:bg-accent hover:text-foreground"
            }`}
          >
            {tm(m)}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="shrink-0 rounded-full border border-dashed border-primary/50 px-3 py-2 text-xs font-medium text-primary sm:text-sm"
        >
          {t("compare")}
        </button>
      </div>

      <section className="rounded-2xl border border-card-border bg-card p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-sm font-semibold text-foreground">
          {tm(metric)}
          {unit ? ` (${unit})` : ""}
        </h2>
        <MetricChart points={points} label={tm(metric)} unit={unit} />
      </section>

      <section className="rounded-2xl border border-card-border bg-card p-4 shadow-sm sm:p-6">
        <h2 className="mb-1 text-sm font-semibold">{t("productsTitle")}</h2>
        <p className="mb-4 text-xs text-muted">{t("productsHelp")}</p>
        <ProductGantt points={points} segments={segments} />
      </section>

      <LogVisitModal open={logOpen} onClose={() => setLogOpen(false)} />
      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        range={range}
      />
    </div>
  );
}
