import { toast } from "sonner";
import { Button } from "../../ui/button.js";
import { MetricCard, PageHeader } from "../primitives.js";
import { DataTable } from "../data-table.js";
import { AreaTrend, BarTrend, ChartCard, DonutChart, Heatmap } from "../charts.js";
import { series } from "../../../lib/admin/mock.js";

export function AnalyticsPage({ path, spec }) {
  const trend = series(`${path}-a`, 12, 400, 4200, ["current", "previous"]);
  const bars = series(`${path}-b`, 8, 200, 2600, ["value"]);
  const donut = ["Direct", "Search", "Referral", "Newsletter", "Partners"].map((name, i) => ({
    name,
    value: 1200 + i * 640,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title={spec.title}
        description={spec.description}
        actions={
          <>
            <Button variant="outline" onClick={() => toast.success("CSV export ready")}>
              Export CSV
            </Button>
            <Button variant="outline" onClick={() => toast.success("PDF report generated")}>
              Export PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(
          spec.metrics ?? [
            { label: "Total", value: "128,420", delta: 7.4 },
            { label: "This month", value: "18,204", delta: 4.1 },
            { label: "Conversion", value: "3.9%", delta: 0.6 },
            { label: "Avg value", value: "$74.20", delta: -1.8 },
          ]
        ).map((m) => (
          <MetricCard key={m.label} label={m.label} value={m.value} delta={m.delta ?? 0} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard title="Trend over time" subtitle="Current vs previous period">
            <AreaTrend data={trend} keys={["current", "previous"]} />
          </ChartCard>
        </div>
        <ChartCard title="Distribution" subtitle="Share by source">
          <DonutChart data={donut} />
        </ChartCard>
        <ChartCard title="Volume by segment">
          <BarTrend data={bars} keys={["value"]} />
        </ChartCard>
        <div className="xl:col-span-2">
          <ChartCard title="Activity heatmap" subtitle="Events per hour, last 7 days">
            <Heatmap seed={path} />
          </ChartCard>
        </div>
      </div>

      {spec.archetype ? (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">Underlying records</h2>
          <DataTable path={path} archetype={spec.archetype} count={spec.count ?? 20} />
        </div>
      ) : null}
    </div>
  );
}
