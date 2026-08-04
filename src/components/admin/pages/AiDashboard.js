import { useAdmin } from "../../../lib/admin/store.js";
import { toast } from "sonner";
import { Activity, BrainCircuit, Gauge, ShieldAlert, Zap } from "lucide-react";
import { Button } from "../../ui/button.js";
import { MetricCard, PageHeader } from "../primitives.js";
import { AreaTrend, ChartCard, DonutChart, LineTrend } from "../charts.js";
import { DataTable } from "../data-table.js";
import { series } from "../../../lib/admin/mock.js";

export function AiDashboard({ path, spec }) {
  const { alerts } = useAdmin();
  const throughput = series("ai-throughput", 12, 800, 6400, ["verdicts", "moderation"]);
  const quality = series("ai-quality", 12, 70, 99, ["accuracy", "confidence"]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={spec.title}
        description={spec.description}
        actions={
          <Button
            className="bg-brand text-[#0A0B12] hover:bg-brand/90"
            onClick={() => toast.success("Regeneration queued for 128 pending items")}
          >
            <BrainCircuit className="size-4" /> Regenerate verdicts
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="AI requests today" value="284,102" delta={9.2} icon={Zap} />
        <MetricCard label="Avg confidence" value="94.1%" delta={1.4} icon={Gauge} />
        <MetricCard label="Verdict accuracy" value="97.3%" delta={0.8} icon={Activity} />
        <MetricCard
          label="Open AI alerts"
          value={String(alerts.filter((a) => a.status === "Open").length)}
          delta={-3.4}
          icon={ShieldAlert}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard title="AI throughput" subtitle="Verdicts vs moderation calls">
            <AreaTrend data={throughput} keys={["verdicts", "moderation"]} />
          </ChartCard>
        </div>
        <ChartCard title="Quality metrics" subtitle="Accuracy and confidence">
          <LineTrend data={quality} keys={["accuracy", "confidence"]} />
        </ChartCard>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold">Recent AI response history</h2>
        <DataTable
          path={`${path}-logs`}
          archetype="log"
          count={40}
          filters={[
            { key: "level", label: "Level", options: ["info", "warning", "error", "critical"] },
          ]}
        />
      </div>
    </div>
  );
}
