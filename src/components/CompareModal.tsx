"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { X } from "lucide-react";
import {
  type MetricKey,
  buildDemoSeries,
  filterByRange,
  type RangeKey,
} from "@/lib/demo-dashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const COLORS = ["#7a9577", "#9aab7d", "#6b8565", "#b5c4a8"];

type Props = {
  open: boolean;
  onClose: () => void;
  range: RangeKey;
};

export function CompareModal({ open, onClose, range }: Props) {
  const t = useTranslations("compare");
  const c = useTranslations("common");
  const tm = useTranslations("metrics");
  const keys: MetricKey[] = ["weight", "fat", "water", "muscle"];
  const [selected, setSelected] = useState<MetricKey[]>(["weight", "fat"]);

  const toggle = (k: MetricKey) => {
    setSelected((prev) => {
      if (prev.includes(k)) {
        if (prev.length <= 1) return prev;
        return prev.filter((x) => x !== k);
      }
      if (prev.length >= 4) return prev;
      return [...prev, k];
    });
  };

  const { labels, datasets, scales } = useMemo(() => {
    const ordered = [...selected].sort((a, b) => {
      if (a === "weight") return -1;
      if (b === "weight") return 1;
      return 0;
    });
    const anchor = ordered[0] ?? "weight";
    const baseLabels = filterByRange(buildDemoSeries(anchor), range).map(
      (p) => p.x,
    );
    const hasWeight = ordered.includes("weight");
    let rightIdx = 0;
    const ds = ordered.map((k, i) => {
      const pts = filterByRange(buildDemoSeries(k), range);
      let yAxisID: string;
      if (hasWeight) {
        yAxisID = k === "weight" ? "y" : `yr${rightIdx++}`;
      } else {
        yAxisID = i === 0 ? "y" : `yr${rightIdx++}`;
      }
      return {
        label: tm(k),
        data: baseLabels.map((label) => {
          const hit = pts.find((p) => p.x === label);
          return hit?.y ?? NaN;
        }),
        borderColor: COLORS[i % COLORS.length],
        backgroundColor: "transparent",
        yAxisID,
        tension: 0.2,
        pointRadius: 0,
      };
    });
    const sc: Record<string, unknown> = {
      x: {
        ticks: { maxTicksLimit: 8 },
        grid: { color: "rgba(0,0,0,0.06)" },
      },
    };
    const leftKey = hasWeight ? "weight" : ordered[0];
    sc.y = {
      type: "linear",
      display: true,
      position: "left",
      title: { display: true, text: tm(leftKey) },
      grid: { color: "rgba(0,0,0,0.06)" },
    };
    let r = 0;
    ordered.forEach((k) => {
      if (hasWeight && k === "weight") return;
      if (!hasWeight && k === ordered[0]) return;
      sc[`yr${r}`] = {
        type: "linear",
        display: true,
        position: "right",
        offset: r * 56,
        grid: { drawOnChartArea: false },
        title: { display: true, text: tm(k) },
      };
      r += 1;
    });
    return { labels: baseLabels, datasets: ds, scales: sc };
  }, [selected, range, tm]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/25 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-card-border bg-card p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{t("title")}</h2>
          <button
            type="button"
            className="rounded-lg p-2 text-muted hover:bg-accent"
            onClick={onClose}
            aria-label={c("cancel")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mb-3 text-xs text-muted">{t("max")}</p>
        <div className="mb-4 flex flex-wrap gap-3">
          {keys.map((k) => (
            <label key={k} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(k)}
                onChange={() => toggle(k)}
                className="rounded border-card-border text-primary"
              />
              {tm(k)}
            </label>
          ))}
        </div>
        <button
          type="button"
          className="mb-4 text-xs font-medium text-primary hover:underline"
          onClick={() => setSelected(["weight", "fat"])}
        >
          {t("reset")}
        </button>
        <div className="h-[360px]">
          <Line
            data={{ labels, datasets }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              interaction: { mode: "index", intersect: false },
              plugins: { legend: { position: "bottom" } },
              scales: scales as never,
            }}
          />
        </div>
      </div>
    </div>
  );
}
