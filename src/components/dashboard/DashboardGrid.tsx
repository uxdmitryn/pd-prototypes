"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import type { DashboardPanelItem } from "./types";
import { SortablePanel } from "./SortablePanel";
import { DashboardPanel } from "./DashboardPanel";
import { MOCK_PANELS } from "./mock-data";

const initialPanels: DashboardPanelItem[] = [...MOCK_PANELS];

export function DashboardGrid() {
  const [panels, setPanels] = useState<DashboardPanelItem[]>(initialPanels);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (over && active.id !== over.id) {
      setPanels((prev) => {
        const ids = prev.map((p) => p.id);
        const from = ids.indexOf(String(active.id));
        const to = ids.indexOf(String(over.id));
        if (from === -1 || to === -1) return prev;
        return arrayMove(prev, from, to);
      });
    }
  }, []);

  const activePanel = activeId
    ? panels.find((p) => p.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <SortableContext items={panels.map((p) => p.id)} strategy={rectSortingStrategy}>
          {panels.map((panel) => (
            <SortablePanel key={panel.id} panel={panel} />
          ))}
        </SortableContext>
      </div>

      <DragOverlay dropAnimation={null}>
        {activePanel ? (
          <div className="min-h-[140px] w-[280px]">
            <DashboardPanel panel={activePanel} isOverlay />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
