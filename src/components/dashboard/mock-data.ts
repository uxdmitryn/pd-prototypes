import type { DashboardPanelItem } from "./types";

export const MOCK_PANELS: DashboardPanelItem[] = [
  {
    id: "panel-revenue",
    type: "stat",
    title: "Revenue",
    stat: {
      label: "This month",
      value: "$124,420",
      change: "+12.4%",
      changeUp: true,
    },
  },
  {
    id: "panel-users",
    type: "stat",
    title: "Active users",
    stat: {
      label: "Last 30 days",
      value: "8,392",
      change: "+8.2%",
      changeUp: true,
    },
  },
  {
    id: "panel-orders",
    type: "stat",
    title: "Orders",
    stat: {
      label: "Pending",
      value: "234",
      change: "-3.1%",
      changeUp: false,
    },
  },
  {
    id: "panel-conversion",
    type: "stat",
    title: "Conversion",
    stat: {
      label: "Checkout rate",
      value: "4.2%",
      change: "+0.8%",
      changeUp: true,
    },
  },
  {
    id: "panel-chart",
    type: "chart",
    title: "Weekly signups",
    chart: [
      { label: "Mon", value: 42 },
      { label: "Tue", value: 68 },
      { label: "Wed", value: 55 },
      { label: "Thu", value: 89 },
      { label: "Fri", value: 72 },
      { label: "Sat", value: 45 },
      { label: "Sun", value: 61 },
    ],
  },
  {
    id: "panel-table",
    type: "table",
    title: "Recent activity",
    table: {
      headers: ["User", "Action", "Date", "Status"],
      rows: [
        { User: "alex.rivera@example.com", Action: "Sign up", Date: "2025-03-02", Status: "Completed" },
        { User: "jordan.lee@example.com", Action: "Subscription", Date: "2025-03-02", Status: "Active" },
        { User: "sam.taylor@example.com", Action: "Export", Date: "2025-03-01", Status: "Completed" },
        { User: "casey.morgan@example.com", Action: "Sign up", Date: "2025-03-01", Status: "Pending" },
        { User: "riley.quinn@example.com", Action: "Payment", Date: "2025-02-28", Status: "Completed" },
      ],
    },
  },
];
