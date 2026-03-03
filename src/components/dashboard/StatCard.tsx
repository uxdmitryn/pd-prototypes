import type { StatCardData } from "./types";

type StatCardProps = {
  data: StatCardData;
};

export function StatCard({ data }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
      <p className="text-sm text-muted-foreground">{data.label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight">{data.value}</p>
      <p
        className={`mt-1 text-sm ${data.changeUp ? "text-emerald-600" : "text-red-600"}`}
      >
        {data.change} from last period
      </p>
    </div>
  );
}
