import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { heat, geo } from "../../lib/admin/mock.js";

const COLORS = ["#7B6EFF", "#38BFFF", "#C7F87A", "#FFD166", "#FF8C69"];

const axis = {
  stroke: "#55546A",
  fontSize: 11,
  tickLine: false,
  axisLine: false,
};

const tooltipStyle = {
  background: "#1A1B2A",
  border: "1px solid rgba(255,255,255,.11)",
  borderRadius: 12,
  fontSize: 12,
  color: "#EEEDF8",
};

export function ChartCard({ title, subtitle, children, action }) {
  return (
    <div className="panel p-4 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          {subtitle ? <p className="text-xs text-[var(--t-secondary)]">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function AreaTrend({ data, keys, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ left: -18, right: 8, top: 4 }}>
        <defs>
          {keys.map((k, i) => (
            <linearGradient key={k} id={`grad-${k}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS[i % COLORS.length]} stopOpacity={0.35} />
              <stop offset="100%" stopColor={COLORS[i % COLORS.length]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="label" {...axis} />
        <YAxis {...axis} width={54} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(123,110,255,.4)" }} />
        {keys.map((k, i) => (
          <Area
            key={k}
            type="monotone"
            dataKey={k}
            stroke={COLORS[i % COLORS.length]}
            strokeWidth={2}
            fill={`url(#grad-${k})`}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function LineTrend({ data, keys, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ left: -18, right: 8, top: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="label" {...axis} />
        <YAxis {...axis} width={54} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(123,110,255,.4)" }} />
        {keys.map((k, i) => (
          <Line
            key={k}
            type="monotone"
            dataKey={k}
            stroke={COLORS[i % COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function BarTrend({ data, keys, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ left: -18, right: 8, top: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="label" {...axis} />
        <YAxis {...axis} width={54} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(123,110,255,.08)" }} />
        {keys.map((k, i) => (
          <Bar key={k} dataKey={k} radius={[6, 6, 0, 0]} fill={COLORS[i % COLORS.length]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({ data, height = 240 }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="58%"
            outerRadius="85%"
            paddingAngle={3}
            stroke="none"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="w-full space-y-2 sm:w-44">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2 text-[var(--t-secondary)]">
              <span
                className="size-2 rounded-full"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              {d.name}
            </span>
            <span className="tabular-nums">{d.value.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Heatmap({ seed }) {
  const rows = heat(seed);
  return (
    <div className="space-y-1.5 overflow-x-auto">
      {rows.map((row) => (
        <div key={row.day} className="flex items-center gap-1.5">
          <span className="w-8 shrink-0 text-[10px] uppercase text-[var(--t-muted)]">
            {row.day}
          </span>
          <div className="flex gap-1">
            {row.cells.map((v, i) => (
              <span
                key={i}
                title={`${row.day} ${i}:00 — ${v} events`}
                className="size-3 rounded-[3px] transition-transform hover:scale-125 sm:size-3.5"
                style={{
                  background: `color-mix(in oklab, var(--c-purple) ${Math.max(6, v)}%, transparent)`,
                  border: "1px solid rgba(255,255,255,.05)",
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function GeoBreakdown({ seed }) {
  const rows = geo(seed);
  const max = Math.max(...rows.map((r) => r.users));
  return (
    <ul className="space-y-3">
      {rows.map((r, i) => (
        <li key={r.country} className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--t-secondary)]">{r.country}</span>
            <span className="tabular-nums">{r.users.toLocaleString("en-US")}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/6">
            <div
              className="h-full rounded-full transition-[width] duration-700"
              style={{ width: `${(r.users / max) * 100}%`, background: COLORS[i % COLORS.length] }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
