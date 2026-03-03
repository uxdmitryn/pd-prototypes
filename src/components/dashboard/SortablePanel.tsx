"use client";

import { useSortable } from "@dnd-kit/sortable";
import type { DashboardPanelItem } from "./types";
import { DashboardPanel } from "./DashboardPanel";

type SortablePanelProps = {
  panel: DashboardPanelItem;
};

export function SortablePanel({ panel }: SortablePanelProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    isDragging,
  } = useSortable({
    id: panel.id,
  });

  return (
    <div ref={setNodeRef} className="min-h-[140px]">
      <DashboardPanel
        panel={panel}
        isDragging={isDragging}
        dragHandleProps={{
          ...attributes,
          ...listeners,
          ref: setActivatorNodeRef,
        }}
      />
    </div>
  );
}
