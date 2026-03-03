import { DashboardGrid } from "@/components/dashboard/DashboardGrid";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Drag panels to reorder. Stats, chart, and table use static mock data.
        </p>
      </header>
      <DashboardGrid />
    </main>
  );
}
