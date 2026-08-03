import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Activity, BrainCircuit, Gauge, ShieldAlert, Zap } from "lucide-react";
import { Button } from "../ui/button.js";
import { Input } from "../ui/input.js";
import { Label } from "../ui/label.js";
import { Switch } from "../ui/switch.js";
import { Textarea } from "../ui/textarea.js";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs.js";
import {
  AreaTrend,
  BarTrend,
  ChartCard,
  DonutChart,
  GeoBreakdown,
  Heatmap,
  LineTrend,
} from "./charts.js";
import { MetricCard, PageHeader, StatusBadge } from "./primitives.js";
import { DataTable } from "./data-table.js";
import { useAdmin } from "../../lib/admin/store.js";
import { series } from "../../lib/admin/mock.js";
import { PAGES } from "../../lib/admin/pages.js";

export function SettingsPage({ path, spec }) {
  const { settings, saveSettings } = useAdmin();
  const [values, setValues] = useState(settings[path] ?? {});
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setValues(settings[path] ?? {});
    setDirty(false);
  }, [path, settings]);

  const set = (k, v) => {
    setValues((s) => ({ ...s, [k]: v }));
    setDirty(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={spec.title}
        description={spec.description}
        actions={
          <>
            <Button
              variant="ghost"
              disabled={!dirty}
              onClick={() => {
                setValues(settings[path] ?? {});
                setDirty(false);
                toast.info("Changes discarded");
              }}
            >
              Discard
            </Button>
            <Button
              disabled={!dirty || saving}
              className="bg-brand text-[#0A0B12] hover:bg-brand/90"
              onClick={async () => {
                setSaving(true);
                await saveSettings(path, values);
                setSaving(false);
                setDirty(false);
                toast.success("Settings saved", { description: spec.title });
              }}
            >
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </>
        }
      />
      <div className="grid gap-5 xl:grid-cols-2">
        {spec.groups?.map((group) => (
          <section key={group.title} className="panel p-5">
            <h2 className="text-sm font-semibold">{group.title}</h2>
            {group.description ? (
              <p className="mt-1 text-xs text-[var(--t-secondary)]">{group.description}</p>
            ) : null}
            <div className="mt-5 space-y-4">
              {group.fields.map((f) => (
                <div
                  key={f.key}
                  className={
                    f.input === "switch" ? "flex items-center justify-between gap-4" : "space-y-1.5"
                  }
                >
                  <Label htmlFor={f.key}>{f.label}</Label>
                  {f.input === "switch" ? (
                    <Switch
                      id={f.key}
                      checked={Boolean(values[f.key])}
                      onCheckedChange={(v) => set(f.key, v)}
                    />
                  ) : f.input === "textarea" ? (
                    <Textarea
                      id={f.key}
                      rows={5}
                      value={String(values[f.key] ?? "")}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  ) : f.input === "select" ? (
                    <Select
                      value={String(values[f.key] ?? "")}
                      onValueChange={(v) => set(f.key, v)}
                    >
                      <SelectTrigger id={f.key}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {f.options?.map((o) => (
                          <SelectItem key={o} value={o}>
                            {o}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      id={f.key}
                      type={f.input === "number" ? "number" : "text"}
                      value={String(values[f.key] ?? "")}
                      onChange={(e) =>
                        set(f.key, f.input === "number" ? Number(e.target.value) : e.target.value)
                      }
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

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
          <ChartCard title="Detections by hour" subtitle="Last 7 days">
            <Heatmap seed="security" />
          </ChartCard>
          <ChartCard title="Signals by origin" subtitle="Top countries">
            <GeoBreakdown seed="security-geo" />
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function ResourcePage({ path, spec }) {
  if (spec.kind === "settings") return <SettingsPage path={path} spec={spec} />;
  if (spec.kind === "analytics") return <AnalyticsPage path={path} spec={spec} />;
  if (spec.kind === "ai-dashboard") return <AiDashboard path={path} spec={spec} />;
  if (spec.kind === "ai-security") return <AiSecurityCenter spec={spec} />;
  return (
    <div className="space-y-6">
      <PageHeader title={spec.title} description={spec.description} />
      {spec.metrics ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {spec.metrics.map((m) => (
            <MetricCard key={m.label} label={m.label} value={m.value} delta={m.delta ?? 0} />
          ))}
        </div>
      ) : null}
      <DataTable
        path={path}
        archetype={spec.archetype ?? "log"}
        count={spec.count ?? 40}
        filters={spec.filters ?? []}
        {...(spec.preset ? { preset: spec.preset } : {})}
        {...(spec.createLabel ? { createLabel: spec.createLabel } : {})}
      />
    </div>
  );
}
