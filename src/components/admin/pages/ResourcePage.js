import { SettingsPage } from "./SettingsPage.js";
import { AnalyticsPage } from "./AnalyticsPage.js";
import { AiDashboard } from "./AiDashboard.js";
import { AiSecurityCenter } from "./AiSecurityCenter.js";
import { PageHeader, MetricCard } from "../primitives.js";
import { DataTable } from "../data-table.js";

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
