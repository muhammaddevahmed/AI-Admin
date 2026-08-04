import { useAdmin } from "../../../lib/admin/store.js";
import { toast } from "sonner";
import { Activity, Gauge, ShieldAlert, Zap } from "lucide-react";
import { Button } from "../../ui/button.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs.js";
import { DataTable } from "../data-table.js";
import { GeoBreakdown, Heatmap } from "../charts.js";
import { PageHeader, StatusBadge, MetricCard } from "../primitives.js";

export function AiSecurityCenter({ spec }) {
  const { alerts, resolveAlert } = useAdmin();
  const open = alerts.filter((a) => a.status === "Open");
  const critical = alerts.filter((a) => a.severity === "Critical").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title={spec.title}
        description={spec.description}
        actions={
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/10 px-3 py-1.5 text-xs text-lime">
            <span className="size-1.5 animate-pulse rounded-full bg-lime" /> Monitoring live
          </span>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Open signals"
          value={String(open.length)}
          delta={5.2}
          icon={ShieldAlert}
        />
        <MetricCard label="Critical" value={String(critical)} delta={-8.1} icon={Activity} />
        <MetricCard label="Accounts auto-blocked" value="146" delta={12.4} icon={Zap} />
        <MetricCard label="Detection precision" value="96.8%" delta={0.9} icon={Gauge} />
      </div>

      <Tabs defaultValue="feed">
        <TabsList>
          <TabsTrigger value="feed">Live feed</TabsTrigger>
          <TabsTrigger value="signals">All signals</TabsTrigger>
          <TabsTrigger value="coverage">Coverage</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="mt-4 space-y-3">
          {open.slice(0, 10).map((a) => (
            <article
              key={a.id}
              className="panel flex flex-col gap-3 p-4 transition-colors hover:border-brand-border lg:flex-row lg:items-center"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold">{a.type}</span>
                  <StatusBadge value={a.severity} />
                  <span className="font-mono text-xs text-[var(--t-secondary)]">{a.subject}</span>
                </div>
                <p className="text-sm text-[var(--t-secondary)]">{a.reason}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--t-muted)]">
                  <span>
                    Risk score <span className="font-semibold text-hot">{a.risk}/100</span>
                  </span>
                  <span>
                    Confidence{" "}
                    <span className="font-semibold text-[var(--t-primary)]">{a.confidence}%</span>
                  </span>
                  <span>{new Date(String(a.detected)).toLocaleString("en-US")}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Suspend", "Ban", "Investigate", "Ignore"].map((label) => (
                  <Button
                    key={label}
                    size="sm"
                    variant={label === "Ban" ? "destructive" : "outline"}
                    onClick={() => {
                      resolveAlert(
                        a.id,
                        label === "Investigate"
                          ? "Investigating"
                          : label === "Ignore"
                            ? "Ignored"
                            : "Resolved",
                      );
                      toast.success(`${label} applied`, {
                        description: `${a.subject} — ${a.type}`,
                      });
                    }}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="signals" className="mt-4">
          <DataTable
            path="ai/security-signals"
            archetype="alert"
            count={60}
            filters={[
              {
                key: "severity",
                label: "Severity",
                options: ["Low", "Medium", "High", "Critical"],
              },
              {
                key: "status",
                label: "Status",
                options: ["Open", "Investigating", "Resolved", "Ignored"],
              },
            ]}
          />
        </TabsContent>

        <TabsContent value="coverage" className="mt-4 grid gap-5 xl:grid-cols-2">
          <div className="panel p-5">
            <h2 className="text-sm font-semibold">Detections by hour</h2>
            <p className="text-xs text-[var(--t-secondary)]">Last 7 days</p>
            <Heatmap seed="security" />
          </div>
          <div className="panel p-5">
            <h2 className="text-sm font-semibold">Signals by origin</h2>
            <p className="text-xs text-[var(--t-secondary)]">Top countries</p>
            <GeoBreakdown seed="security-geo" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
