export type PanelType = "stat" | "chart" | "table";

export type StatCardData = {
  label: string;
  value: string;
  change: string;
  changeUp: boolean;
};

export type BarChartData = {
  label: string;
  value: number;
};

export type TableRow = Record<string, string | number>;

export type DashboardPanelItem = {
  id: string;
  type: PanelType;
  title: string;
  stat?: StatCardData;
  chart?: BarChartData[];
  table?: { headers: string[]; rows: TableRow[] };
};
