import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowUpDown,
  Check,
  Download,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "../ui/button.js";
import { Input } from "../ui/input.js";
import { Checkbox } from "../ui/checkbox.js";
import { Label } from "../ui/label.js";
import { Textarea } from "../ui/textarea.js";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog.js";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog.js";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet.js";
import { cn } from "../../lib/utils.js";
import { COLUMNS, FIELDS } from "../../lib/admin/mock.js";
import { useAdmin } from "../../lib/admin/store.js";
import {
  EmptyState,
  Initials,
  ScoreBar,
  StatusBadge,
  TableSkeleton,
  formatCell,
} from "./primitives.js";

const hideClass = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
};

const QUICK = {
  user: [
    { label: "Verify", patch: { status: "Active" } },
    { label: "Suspend", patch: { status: "Suspended" } },
    { label: "Ban", patch: { status: "Banned" }, tone: "danger" },
  ],
  tool: [
    { label: "Approve", patch: { status: "Approved" } },
    { label: "Feature", patch: { status: "Featured" } },
    { label: "Reject", patch: { status: "Rejected" }, tone: "danger" },
  ],
  post: [
    { label: "Pin", patch: { status: "Pinned" } },
    { label: "Lock", patch: { status: "Locked" } },
    { label: "Remove", patch: { status: "Removed" }, tone: "danger" },
  ],
  comment: [
    { label: "Restore", patch: { status: "Visible" } },
    { label: "Flag", patch: { status: "Flagged" } },
    { label: "Remove", patch: { status: "Removed" }, tone: "danger" },
  ],
  alert: [
    { label: "Investigate", patch: { status: "Investigating" } },
    { label: "Resolve", patch: { status: "Resolved" } },
    { label: "Ignore", patch: { status: "Ignored" } },
  ],
};

export function DataTable({ path, archetype, count = 40, filters = [], preset, createLabel }) {
  const admin = useAdmin();
  const columns = COLUMNS[archetype] || [];
  const fields = FIELDS[archetype] || [];
  const all = admin.getDataset(path, archetype, count);

  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState({});
  const [sort, setSort] = useState({ key: columns[0]?.key ?? "id", dir: "asc" });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    setQuery("");
    setActive({});
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, [path]);

  const rows = useMemo(() => {
    let out = all;
    if (preset) out = out.filter((r) => String(r[preset.key]) === preset.value);
    for (const [k, v] of Object.entries(active)) {
      if (v && v !== "all") out = out.filter((r) => String(r[k]) === v);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)));
    }
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...out].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av ?? "").localeCompare(String(bv ?? "")) * dir;
    });
  }, [all, preset, active, query, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  const current = rows.slice((page - 1) * perPage, page * perPage);
  const allSelected = current.length > 0 && current.every((r) => selected.includes(r.id));

  const quick = QUICK[archetype] ?? [];

  async function runQuick(row, action) {
    await admin.updateRow(path, row.id, action.patch);
    toast.success(`${action.label} applied`, {
      description: `${row["name"] ?? row["title"] ?? row["invoice"] ?? row.id}`,
    });
  }

  async function bulkDelete() {
    setBusy(true);
    for (const id of selected) await admin.deleteRow(path, id);
    setBusy(false);
    toast.success(`${selected.length} record${selected.length > 1 ? "s" : ""} deleted`);
    setSelected([]);
  }

  function exportCsv() {
    const header = columns.map((c) => c.label).join(",");
    const body = rows
      .map((r) => columns.map((c) => `"${String(r[c.key] ?? "").replace(/"/g, "'")}"`).join(","))
      .join("\n");
    const blob = new Blob([`${header}\n${body}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${path.replace("/", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export ready", { description: `${rows.length} rows exported as CSV.` });
  }

  return (
    <div className="space-y-4">
      {/* toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--t-muted)]" />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search records…"
              className="border-[var(--b-subtle)] bg-[var(--bg-surface)] pl-9"
            />
          </div>
          {filters.map((f) => (
            <Select
              key={f.key}
              value={active[f.key] ?? "all"}
              onValueChange={(v) => {
                setActive((a) => ({ ...a, [f.key]: v }));
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[150px] border-[var(--b-subtle)] bg-[var(--bg-surface)]">
                <SelectValue placeholder={f.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All {f.label.toLowerCase()}</SelectItem>
                {f.options.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
          {(query || Object.values(active).some((v) => v && v !== "all")) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setActive({});
              }}
            >
              <X className="size-4" /> Clear
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <Button variant="outline" size="sm" disabled={busy} onClick={bulkDelete}>
              <Trash2 className="size-4" /> Delete {selected.length}
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={exportCsv}>
            <Download className="size-4" /> Export
          </Button>
          <Button
            size="sm"
            onClick={() => setCreating(true)}
            className="bg-brand text-[#0A0B12] hover:bg-brand/90"
          >
            <Plus className="size-4" /> {createLabel ?? "New record"}
          </Button>
        </div>
      </div>

      {/* table */}
      <div className="panel overflow-hidden">
        {loading ? (
          <TableSkeleton cols={Math.min(6, columns.length + 1)} />
        ) : current.length === 0 ? (
          <EmptyState
            title="No matching records"
            description="Adjust filters or search terms to see results."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setActive({});
                }}
              >
                <RotateCcw className="size-4" /> Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-[var(--b-subtle)] bg-white/2 text-left">
                  <th className="w-10 px-4 py-3">
                    <Checkbox
                      checked={allSelected}
                      onCheckedChange={(v) =>
                        setSelected(
                          v
                            ? Array.from(new Set([...selected, ...current.map((r) => r.id)]))
                            : selected.filter((id) => !current.some((r) => r.id === id)),
                        )
                      }
                      aria-label="Select all rows"
                    />
                  </th>
                  {columns.map((c) => (
                    <th
                      key={c.key}
                      className={cn(
                        "whitespace-nowrap px-4 py-3 text-xs font-medium uppercase tracking-wide text-[var(--t-muted)]",
                        c.hideBelow && hideClass[c.hideBelow],
                      )}
                    >
                      <button
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--t-primary)]"
                        onClick={() =>
                          setSort((s) =>
                            s.key === c.key
                              ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" }
                              : { key: c.key, dir: "asc" },
                          )
                        }
                      >
                        {c.label}
                        <ArrowUpDown
                          className={cn("size-3", sort.key === c.key ? "text-brand" : "opacity-40")}
                        />
                      </button>
                    </th>
                  ))}
                  <th className="w-12 px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {current.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-[var(--b-subtle)] transition-colors last:border-0 hover:bg-[var(--bg-hover)]"
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selected.includes(row.id)}
                        onCheckedChange={(v) =>
                          setSelected((s) => (v ? [...s, row.id] : s.filter((i) => i !== row.id)))
                        }
                        aria-label="Select row"
                      />
                    </td>
                    {columns.map((c) => (
                      <td
                        key={c.key}
                        className={cn(
                          "px-4 py-3 align-middle",
                          c.hideBelow && hideClass[c.hideBelow],
                        )}
                      >
                        <Cell row={row} type={c.type} value={row[c.key] ?? ""} />
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <MoreHorizontal className="size-4" />
                            <span className="sr-only">Row actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => setViewing(row)}>
                            <Eye className="size-4" /> View details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setEditing(row)}>
                            <Pencil className="size-4" /> Edit
                          </DropdownMenuItem>
                          {quick.length > 0 && <DropdownMenuSeparator />}
                          {quick.map((a) => (
                            <DropdownMenuItem
                              key={a.label}
                              onClick={() => runQuick(row, a)}
                              className={a.tone === "danger" ? "text-hot" : undefined}
                            >
                              <Check className="size-4" /> {a.label}
                            </DropdownMenuItem>
                          ))}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleting(row)}
                          >
                            <Trash2 className="size-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* pagination */}
      {!loading && rows.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--t-secondary)]">
            Showing <span className="text-[var(--t-primary)]">{(page - 1) * perPage + 1}</span>–
            <span className="text-[var(--t-primary)]">{Math.min(page * perPage, rows.length)}</span>{" "}
            of <span className="text-[var(--t-primary)]">{rows.length}</span> records
          </p>
          <div className="flex items-center gap-2">
            <Select
              value={String(perPage)}
              onValueChange={(v) => {
                setPerPage(Number(v));
                setPage(1);
              }}
            >
              <SelectTrigger className="h-8 w-[110px] border-[var(--b-subtle)] bg-[var(--bg-surface)] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 25, 50].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} per page
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <span className="text-xs tabular-nums text-[var(--t-secondary)]">
              {page} / {pages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page === pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* dialogs and sheets omitted for brevity in this migration step */}
    </div>
  );
}

function Cell({ row, value, type }) {
  if (type === "badge") return <StatusBadge value={String(value)} />;
  if (type === "score") return <ScoreBar value={Number(value)} />;
  if (type === "mono")
    return <span className="font-mono text-xs text-[var(--t-secondary)]">{String(value)}</span>;
  if (type === "user")
    return (
      <div className="flex items-center gap-2.5">
        <Initials name={String(value)} />
        <div className="min-w-0">
          <p className="truncate font-medium">{String(value)}</p>
          <p className="truncate text-xs text-[var(--t-muted)]">
            {String(row["email"] ?? row["category"] ?? row["handle"] ?? "")}
          </p>
        </div>
      </div>
    );
  const text = formatCell(value, type);
  return (
    <span
      className={cn(
        "block max-w-[280px] truncate",
        (type === "number" || type === "money" || type === "percent") && "tabular-nums",
        type === "date" && "whitespace-nowrap text-xs text-[var(--t-secondary)]",
      )}
      title={String(text)}
    >
      {text}
    </span>
  );
}
