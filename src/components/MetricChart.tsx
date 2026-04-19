"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { Line } from "react-chartjs-2";
import type { Point } from "@/lib/demo-dashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  zoomPlugin,
);

type Props = {
  points: Point[];
  label: string;
  unit?: string;
};

export function MetricChart({ points, label, unit }: Props) {
  const data = {
    labels: points.map((p) => p.x),
    datasets: [
      {
        label: unit ? `${label} (${unit})` : label,
        data: points.map((p) => p.y),
        borderColor: "#7a9577",
        backgroundColor: "rgba(122, 149, 119, 0.12)",
        tension: 0.25,
        fill: true,
        pointRadius: 2,
        pointHoverRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index" as const, intersect: false },
    plugins: {
      legend: { display: true, position: "top" as const },
      tooltip: {
        callbacks: {
          title: (items: { label: string }[]) => items[0]?.label ?? "",
        },
      },
      zoom: {
        pan: { enabled: true, mode: "x" as const },
        zoom: {
          wheel: { enabled: true },
          pinch: { enabled: true },
          mode: "x" as const,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(0,0,0,0.06)" },
        ticks: { maxRotation: 45, minRotation: 0, autoSkip: true, maxTicksLimit: 8 },
      },
      y: {
        grid: { color: "rgba(0,0,0,0.06)" },
      },
    },
  };

  return (
    <div className="h-[320px] w-full">
      <Line data={data} options={options} />
    </div>
  );
}
