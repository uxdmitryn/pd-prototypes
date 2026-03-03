import type { BarChartData } from "./types";

type BarChartPanelProps = {
  data: BarChartData[];
};

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function BarChartPanel({ data }: BarChartPanelProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
      <div className="flex h-[200px] items-end gap-2">
        {data.map((d, i) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
            <div
              className="w-full min-w-0 rounded-t-md transition-all"
              style={{
                height: `${(d.value / max) * 100}%`,
                minHeight: d.value > 0 ? "4px" : "0",
                backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
              }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-xs text-muted-foreground">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
