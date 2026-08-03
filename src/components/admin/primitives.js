import { cn } from "../../lib/utils.js";
import { Skeleton } from "../ui/skeleton.js";
import { ArrowDownRight, ArrowUpRight, Inbox, LucideIcon, Inbox as InboxIcon } from "lucide-react";

const TONES = {
  active: "text-lime border-lime/25 bg-lime/10",
  approved: "text-lime border-lime/25 bg-lime/10",
  paid: "text-lime border-lime/25 bg-lime/10",
  sent: "text-lime border-lime/25 bg-lime/10",
  live: "text-lime border-lime/25 bg-lime/10",
  visible: "text-lime border-lime/25 bg-lime/10",
  resolved: "text-lime border-lime/25 bg-lime/10",
  legitimate: "text-lime border-lime/25 bg-lime/10",
  open: "text-info border-info/25 bg-info/10",
  info: "text-info border-info/25 bg-info/10",
  featured: "text-brand border-brand-border bg-brand-dim",
  pinned: "text-brand border-brand-border bg-brand-dim",
  scheduled: "text-info border-info/25 bg-info/10",
  pending: "text-rising border-rising/25 bg-rising/10",
  warning: "text-rising border-rising/25 bg-rising/10",
  flagged: "text-rising border-rising/25 bg-rising/10",
  investigating: "text-rising border-rising/25 bg-rising/10",
  medium: "text-rising border-rising/25 bg-rising/10",
  "needs review": "text-rising border-rising/25 bg-rising/10",
  high: "text-hot border-hot/25 bg-hot/10",
  locked: "text-hot border-hot/25 bg-hot/10",
  suspended: "text-hot border-hot/25 bg-hot/10",
  failed: "text-hot border-hot/25 bg-hot/10",
  error: "text-hot border-hot/25 bg-hot/10",
  rejected: "text-hot border-hot/25 bg-hot/10",
  "low quality": "text-hot border-hot/25 bg-hot/10",
  critical: "text-destructive border-destructive/30 bg-destructive/10",
  banned: "text-destructive border-destructive/30 bg-destructive/10",
  removed: "text-destructive border-destructive/30 bg-destructive/10",
  revoked: "text-destructive border-destructive/30 bg-destructive/10",
  "likely spam": "text-destructive border-destructive/30 bg-destructive/10",
};

export function StatusBadge({ value, className }) {
  const tone =
    TONES[String(value).toLowerCase()] ??
    "text-[var(--t-secondary)] border-[var(--b-mid)] bg-white/5";
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
        tone,
        className,
      )}
    >
      {value}
    </span>
  );
}

export function ScoreBar({ value }) {
  const tone = value >= 80 ? "var(--c-lime)" : value >= 55 ? "var(--c-rising)" : "var(--c-hot)";
  return (
    <div className="flex min-w-[86px] items-center gap-2">
      <div className="h-1.5 w-12 overflow-hidden rounded-full bg-white/8">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: tone }} />
      </div>
      <span className="text-xs font-semibold tabular-nums" style={{ color: tone }}>
        {value}
      </span>
    </div>
  );
}

export function formatCell(value, type = "text") {
  if (value === undefined || value === null) return "—";
  switch (type) {
    case "number":
      return Number(value).toLocaleString("en-US");
    case "money":
      return `$${Number(value).toLocaleString("en-US")}`;
    case "percent":
      return `${value}%`;
    case "date":
      return new Date(String(value)).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    default:
      return String(value);
  }
}

export function Initials({ name }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-dim text-[11px] font-semibold text-brand">
      {initials}
    </span>
  );
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-[var(--t-secondary)]">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function MetricCard({ label, value, delta, icon: Icon, loading }) {
  const up = (delta ?? 0) >= 0;
  return (
    <div className="panel group relative overflow-hidden p-4 transition-colors hover:border-brand-border">
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "var(--c-purple-glow)" }}
      />
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--t-muted)]">
          {label}
        </span>
        {Icon ? <Icon className="size-4 text-brand" /> : null}
      </div>
      {loading ? (
        <Skeleton className="mt-3 h-7 w-24 bg-white/6" />
      ) : (
        <div className="mt-2 text-2xl font-semibold tabular-nums">{value}</div>
      )}
      {delta !== undefined && !loading ? (
        <div
          className={cn(
            "mt-1.5 inline-flex items-center gap-1 text-xs font-medium",
            up ? "text-lime" : "text-hot",
          )}
        >
          {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {Math.abs(delta)}% vs last period
        </div>
      ) : null}
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  description = "Try adjusting your search or filters.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl border border-[var(--b-subtle)] bg-white/4">
        <InboxIcon className="size-5 text-[var(--t-muted)]" />
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-sm text-[var(--t-secondary)]">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function TableSkeleton({ rows = 8, cols = 5 }) {
  return (
    <div className="divide-y divide-[var(--b-subtle)]">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4 px-4 py-3.5">
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton
              key={c}
              className="h-4 bg-white/6"
              style={{ width: c === 0 ? "22%" : `${Math.max(8, 60 / cols)}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
