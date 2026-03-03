"use client";

import type { DashboardPanelItem } from "./types";
import { StatCard } from "./StatCard";
import { BarChartPanel } from "./BarChartPanel";
import { DataTablePanel } from "./DataTablePanel";
import { GripVertical } from "lucide-react";

type DashboardPanelProps = {
  panel: DashboardPanelItem;
  isDragging?: boolean;
  dragHandleProps?: {
    ref: (element: HTMLElement | null) => void;
  } & React.HTMLAttributes<HTMLButtonElement>;
  isOverlay?: boolean;
};

export function DashboardPanel({
  panel,
  isDragging = false,
  dragHandleProps,
  isOverlay = false,
}: DashboardPanelProps) {
  const content = (
    <>
      {panel.type === "stat" && panel.stat && <StatCard data={panel.stat} />}
      {panel.type === "chart" && panel.chart && (
        <BarChartPanel data={panel.chart} />
      )}
      {panel.type === "table" && panel.table && (
        <DataTablePanel headers={panel.table.headers} rows={panel.table.rows} />
      )}
    </>
  );

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow ${
        isDragging && !isOverlay ? "opacity-40" : ""
      } ${isOverlay ? "cursor-grabbing shadow-lg ring-2 ring-primary/20" : ""}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        {dragHandleProps && !isOverlay && (
          <button
            type="button"
            aria-label="Drag to reorder"
            className="touch-none cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing"
            {...dragHandleProps}
          >
            <GripVertical className="h-4 w-4" />
          </button>
        )}
        {isOverlay && (
          <span className="text-muted-foreground">
            <GripVertical className="h-4 w-4" />
          </span>
        )}
        <h3 className="text-sm font-medium text-card-foreground">{panel.title}</h3>
      </div>
      <div className="min-h-0 flex-1 p-3">{content}</div>
    </div>
  );
}
