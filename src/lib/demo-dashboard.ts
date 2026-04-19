export type RangeKey = "1w" | "1m" | "3m" | "6m" | "1y" | "all";

export type MetricKey =
  | "weight"
  | "fat"
  | "water"
  | "muscle"
  | "shape"
  | "metabolism"
  | "bioAge"
  | "bone"
  | "visceral";

export const METRIC_ORDER: MetricKey[] = [
  "weight",
  "fat",
  "water",
  "muscle",
  "shape",
  "metabolism",
  "bioAge",
  "bone",
  "visceral",
];

export type Point = { x: string; y: number };

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

/** Simple demo series: smooth-ish trend over ~90 days */
export function buildDemoSeries(
  metric: MetricKey,
  days = 90,
): Point[] {
  const base: Record<MetricKey, { start: number; slope: number; noise: number }> = {
    weight: { start: 84, slope: -0.06, noise: 0.35 },
    fat: { start: 29, slope: -0.04, noise: 0.2 },
    water: { start: 51, slope: 0.02, noise: 0.15 },
    muscle: { start: 32, slope: 0.01, noise: 0.12 },
    shape: { start: 5, slope: 0.008, noise: 0.4 },
    metabolism: { start: 1580, slope: 1.2, noise: 25 },
    bioAge: { start: 36, slope: -0.03, noise: 0.25 },
    bone: { start: 3.1, slope: 0.001, noise: 0.04 },
    visceral: { start: 11, slope: -0.02, noise: 0.15 },
  };
  const { start, slope, noise } = base[metric];
  const pts: Point[] = [];
  for (let i = days; i >= 0; i -= Math.max(1, Math.floor(days / 40))) {
    const t = days - i;
    const wobble = Math.sin(t / 7) * noise;
    pts.push({
      x: daysAgo(i),
      y: Math.round((start + slope * t + wobble) * 100) / 100,
    });
  }
  return pts;
}

export type ProductSegment = {
  id: string;
  name: string;
  start: string;
  end: string | null;
  color: string;
};

export const DEMO_PRODUCTS: ProductSegment[] = [
  {
    id: "1",
    name: "Lean30 shake",
    start: daysAgo(75),
    end: daysAgo(40),
    color: "#7a9577",
  },
  {
    id: "2",
    name: "Omega-3",
    start: daysAgo(55),
    end: daysAgo(48),
    color: "#9aab7d",
  },
  {
    id: "3",
    name: "Crunch bar",
    start: daysAgo(35),
    end: null,
    color: "#6b8565",
  },
];

export const DEMO_CUSTOMER = {
  firstName: "Li",
  lastName: "Wei",
  age: 34,
  advisor: "Chen",
  location: "Branch A",
};

export function filterByRange(points: Point[], range: RangeKey): Point[] {
  const now = new Date();
  const cut = new Date(now);
  switch (range) {
    case "1w":
      cut.setDate(now.getDate() - 7);
      break;
    case "1m":
      cut.setMonth(now.getMonth() - 1);
      break;
    case "3m":
      cut.setMonth(now.getMonth() - 3);
      break;
    case "6m":
      cut.setMonth(now.getMonth() - 6);
      break;
    case "1y":
      cut.setFullYear(now.getFullYear() - 1);
      break;
    default:
      return points;
  }
  const c = cut.toISOString().slice(0, 10);
  return points.filter((p) => p.x >= c);
}

export function filterSegments(
  segments: ProductSegment[],
  range: RangeKey,
): ProductSegment[] {
  if (range === "all") return segments;
  const pts = buildDemoSeries("weight", 400);
  const filtered = filterByRange(pts, range);
  if (!filtered.length) return segments;
  const min = filtered[0].x;
  const max = filtered[filtered.length - 1].x;
  return segments.filter((s) => (s.end ?? max) >= min && s.start <= max);
}
