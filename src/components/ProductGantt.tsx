"use client";

import type { Point, ProductSegment } from "@/lib/demo-dashboard";

type Props = {
  points: Point[];
  segments: ProductSegment[];
};

function domain(points: Point[]) {
  if (!points.length) {
    const n = new Date();
    const a = new Date();
    a.setDate(n.getDate() - 30);
    return { start: a, end: n };
  }
  const start = new Date(points[0].x + "T12:00:00");
  const end = new Date(points[points.length - 1].x + "T12:00:00");
  return { start, end };
}

export function ProductGantt({ points, segments }: Props) {
  const { start, end } = domain(points);
  const span = end.getTime() - start.getTime() || 1;

  return (
    <div className="space-y-2">
      {segments.map((s) => {
        const sTime = new Date(s.start + "T12:00:00").getTime();
        const eTime = new Date((s.end ?? points[points.length - 1]?.x ?? s.start) + "T12:00:00").getTime();
        const left = Math.max(0, (sTime - start.getTime()) / span) * 100;
        const rawWidth = ((eTime - sTime) / span) * 100;
        const width = Math.min(100 - left, Math.max(2, rawWidth));
        return (
          <div key={s.id} className="flex items-center gap-3 text-sm">
            <div className="w-32 shrink-0 truncate font-medium text-foreground">
              {s.name}
            </div>
            <div className="relative h-8 flex-1 rounded-lg bg-accent/80">
              <div
                className="absolute top-1 h-6 rounded-md shadow-sm transition-opacity hover:opacity-90"
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  backgroundColor: s.color,
                }}
                title={`${s.start} → ${s.end ?? "active"}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
