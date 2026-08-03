import React from "react";
import { Activity, BrainCircuit, CreditCard, ShieldAlert, Users, Wrench } from "lucide-react";
import AdminLayout from "../components/admin/layout.js";
import { MetricCard, PageHeader, StatusBadge } from "../components/admin/primitives.js";
import {
  AreaTrend,
  ChartCard,
  DonutChart,
  GeoBreakdown,
  Heatmap,
  LineTrend,
} from "../components/admin/charts.js";
import { useAdmin } from "../lib/admin/store.js";
import { generate, series } from "../lib/admin/mock.js";

const STATS = [
  { label: "Total users", value: "48,912", delta: 6.4, icon: Users },
  { label: "Active users", value: "21,404", delta: 3.1, icon: Activity },
  { label: "New users (7d)", value: "1,286", delta: 12.8, icon: Users },
  { label: "AI tools", value: "3,942", delta: 4.8, icon: Wrench },
  { label: "Pending reviews", value: "128", delta: 22.5, icon: Wrench },
  { label: "Approved", value: "3,644", delta: 3.9, icon: Wrench },
  { label: "Rejected", value: "170", delta: -6.2, icon: Wrench },
  { label: "Community posts", value: "18,204", delta: 8.1, icon: Activity },
  { label: "AI requests today", value: "284,102", delta: 9.2, icon: BrainCircuit },
  { label: "API requests", value: "1.42M", delta: 8.9, icon: Activity },
  { label: "Monthly revenue", value: "$184,220", delta: 7.2, icon: CreditCard },
  { label: "Active subscriptions", value: "9,318", delta: 5.5, icon: CreditCard },
  { label: "Ad revenue", value: "$42,860", delta: 11.3, icon: CreditCard },
  { label: "Platform health", value: "99.98%", delta: 0.1, icon: ShieldAlert },
];

export default function Dashboard() {
  const { alerts } = useAdmin();
  const growth = series("dash-growth", 12, 900, 5200, ["users", "tools"]);
  const revenue = series("dash-rev", 12, 40000, 190000, ["revenue", "ads"]);
  const plans = ["Free", "Pro", "Team", "Enterprise"].map((name, i) => ({
    name,
    value: 8200 - i * 1800,
  }));
  const signups = generate("user", "dash-signups", 5);
  const submissions = generate("tool", "dash-submissions", 5);

  return (
    <AdminLayout>
      <PageHeader
        title="Dashboard"
        description="Live overview of platform performance, AI activity and risk."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {STATS.map((s) => (
          <MetricCard key={s.label} label={s.label} value={s.value} delta={s.delta} icon={s.icon} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard title="Growth" subtitle="New users and tool submissions">
            <AreaTrend data={growth} keys={["users", "tools"]} />
          </ChartCard>
        </div>

        <ChartCard title="Subscriptions" subtitle="Active plans">
          <DonutChart data={plans} />
        </ChartCard>

        <div className="xl:col-span-2">
          <ChartCard title="Revenue" subtitle="Subscription vs ad revenue">
            <LineTrend data={revenue} keys={["revenue", "ads"]} />
          </ChartCard>
        </div>

        <ChartCard title="Users by country">
          <GeoBreakdown seed="dash-geo" />
        </ChartCard>

        <div className="xl:col-span-3">
          <ChartCard title="Platform activity heatmap" subtitle="Events per hour, last 7 days">
            <Heatmap seed="dash" />
          </ChartCard>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="panel p-5">
          <h2 className="text-sm font-semibold">Recent registrations</h2>
          <ul className="mt-4 divide-y divide-[var(--b-subtle)]">
            {signups.map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{String(u["name"])}</p>
                  <p className="truncate text-xs text-[var(--t-muted)]">{String(u["email"])}</p>
                </div>
                <StatusBadge value={String(u["plan"])} />
              </li>
            ))}
          </ul>
        </section>

        <section className="panel p-5">
          <h2 className="text-sm font-semibold">Recent tool submissions</h2>
          <ul className="mt-4 divide-y divide-[var(--b-subtle)]">
            {submissions.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{String(t["name"])}</p>
                  <p className="truncate text-xs text-[var(--t-muted)]">{String(t["category"])}</p>
                </div>
                <StatusBadge value={String(t["status"])} />
              </li>
            ))}
          </ul>
        </section>

        <section className="panel p-5 xl:col-span-2">
          <h2 className="text-sm font-semibold">AI &amp; security alerts</h2>
          <ul className="mt-4 space-y-3">
            {alerts.slice(0, 5).map((a) => (
              <li
                key={a.id}
                className="flex flex-col gap-2 rounded-lg border border-[var(--b-subtle)] bg-white/2 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{a.type}</p>
                  <p className="text-xs text-[var(--t-secondary)]">
                    <span className="font-mono">{a.subject}</span> — {a.reason}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-[var(--t-muted)]">
                  <span>
                    Risk {a.risk} · {a.confidence}%
                  </span>
                  <StatusBadge value={a.severity} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AdminLayout>
  );
}
