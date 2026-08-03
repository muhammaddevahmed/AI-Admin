import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "sonner";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Command,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings2,
  ShieldAlert,
  Sparkles,
  User,
} from "lucide-react";
import { NAV, findNav } from "../../lib/admin/nav.js";
import { useAdmin } from "../../lib/admin/store.js";
import { cn } from "../../lib/utils.js";
import { Button } from "../ui/button.js";
import { Input } from "../ui/input.js";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet.js";
import { ScrollArea } from "../ui/scroll-area.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu.js";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover.js";
import { StatusBadge } from "./primitives.js";

function usePath() {
  const location = useLocation();
  const pathname = location.pathname;
  return pathname.replace(/^\/+|\/+$/g, "");
}

function SidebarNav({ collapsed, onNavigate }) {
  const path = usePath();
  const [open, setOpen] = useState(() => {
    const found = findNav(path);
    return found?.group.label ? [found.group.label] : ["Dashboard"];
  });

  useEffect(() => {
    const found = findNav(path);
    if (found?.group.label)
      setOpen((o) => (o.includes(found.group.label) ? o : [...o, found.group.label]));
  }, [path]);

  return (
    <nav className="space-y-0.5 px-2 pb-8">
      {NAV.map((group) => {
        const Icon = group.icon;
        const isLeaf = group.items === undefined;
        const expanded = open.includes(group.label);
        const activeGroup = group.items?.some((i) => i.path === path) || group.path === path;

        if (isLeaf) {
          const to = group.path ? `/${group.path}` : "/";
          return (
            <Link
              key={group.label}
              to={to}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                activeGroup
                  ? "bg-brand-dim text-[var(--t-primary)]"
                  : "text-[var(--t-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--t-primary)]",
              )}
            >
              <Icon className={cn("size-4 shrink-0", activeGroup && "text-brand")} />
              {!collapsed && <span className="truncate">{group.label}</span>}
            </Link>
          );
        }

        return (
          <div key={group.label}>
            <button
              onClick={() =>
                setOpen((o) =>
                  o.includes(group.label)
                    ? o.filter((l) => l !== group.label)
                    : [...o, group.label],
                )
              }
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                activeGroup
                  ? "text-[var(--t-primary)]"
                  : "text-[var(--t-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--t-primary)]",
              )}
            >
              <Icon className={cn("size-4 shrink-0", activeGroup && "text-brand")} />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate text-left">{group.label}</span>
                  <ChevronDown
                    className={cn("size-3.5 transition-transform", expanded && "rotate-180")}
                  />
                </>
              )}
            </button>
            {!collapsed && expanded && (
              <div className="ml-[26px] mt-0.5 space-y-0.5 border-l border-[var(--b-subtle)] pl-2">
                {group.items?.map((item) => {
                  const active = item.path === path;
                  const to = item.path ? `/${item.path}` : "/";
                  return (
                    <Link
                      key={item.path}
                      to={to}
                      onClick={onNavigate}
                      className={cn(
                        "block rounded-md px-3 py-1.5 text-[13px] transition-colors",
                        active
                          ? "bg-brand-dim font-medium text-brand"
                          : "text-[var(--t-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--t-primary)]",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function Brand({ collapsed }) {
  return (
    <Link to="/" className="flex h-16 items-center gap-2.5 px-5">
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand-dim ring-1 ring-inset ring-[var(--c-purple-border)]">
        <Sparkles className="size-4 text-brand" />
      </span>
      {!collapsed && (
        <span className="text-[15px] font-semibold tracking-tight">
          Nexus <span className="text-gradient-brand">Admin</span>
        </span>
      )}
    </Link>
  );
}

function AlertsBell() {
  const { alerts, unread, markAllRead, resolveAlert } = useAdmin();
  const top = alerts.filter((a) => a.status === "Open").slice(0, 6);
  return (
    <Popover onOpenChange={(o) => o && markAllRead()}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="AI alerts">
          <Bell className="size-[18px]" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-hot opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-hot" />
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(92vw,380px)] p-0">
        <div className="flex items-center justify-between border-b border-[var(--b-subtle)] px-4 py-3">
          <span className="text-sm font-semibold">AI alerts</span>
          <Link to="/ai/security" className="text-xs text-brand hover:underline">
            Security center
          </Link>
        </div>
        <ScrollArea className="max-h-[360px]">
          <ul className="divide-y divide-[var(--b-subtle)]">
            {top.map((a) => (
              <li key={a.id} className="space-y-1.5 px-4 py-3 hover:bg-[var(--bg-hover)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{a.type}</span>
                  <StatusBadge value={a.severity} />
                </div>
                <p className="text-xs text-[var(--t-secondary)]">
                  <span className="font-mono text-[var(--t-primary)]">{a.subject}</span> —{" "}
                  {a.reason}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[11px] text-[var(--t-muted)]">{`Risk ${a.risk} · ${a.confidence}% confidence`}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="ml-auto h-7 px-2 text-xs"
                    onClick={() => {
                      resolveAlert(a.id, "Investigating");
                      toast.info("Marked as investigating", { description: a.type });
                    }}
                  >
                    Investigate
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}

function Breadcrumbs() {
  const path = usePath();
  const found = findNav(path);
  return (
    <div className="flex items-center gap-1.5 text-xs text-[var(--t-muted)]">
      <Link to="/" className="hover:text-[var(--t-primary)]">
        Admin
      </Link>
      {found?.group && path !== "" && (
        <>
          <ChevronRight className="size-3" />
          <span>{found.group.label}</span>
        </>
      )}
      {found?.item && (
        <>
          <ChevronRight className="size-3" />
          <span className="text-[var(--t-secondary)]">{found.item.label}</span>
        </>
      )}
    </div>
  );
}

export function AdminLayout({ children }) {
  const { sidebarCollapsed, toggleSidebar } = useAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.getElementById("admin-search")?.focus();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* desktop sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden border-r border-[var(--b-subtle)] bg-[var(--bg-surface)] transition-[width] duration-300 lg:flex lg:flex-col",
          sidebarCollapsed ? "w-[74px]" : "w-64",
        )}
      >
        <Brand collapsed={sidebarCollapsed} />
        <ScrollArea className="flex-1">
          <SidebarNav collapsed={sidebarCollapsed} />
        </ScrollArea>
      </aside>

      <div
        className={cn(
          "transition-[padding] duration-300",
          sidebarCollapsed ? "lg:pl-[74px]" : "lg:pl-64",
        )}
      >
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-[var(--b-subtle)] bg-[var(--bg-base)]/80 px-4 backdrop-blur-xl sm:px-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-[var(--bg-surface)] p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <Brand collapsed={false} />
              <ScrollArea className="h-[calc(100vh-64px)]">
                <SidebarNav collapsed={false} onNavigate={() => setMobileOpen(false)} />
              </ScrollArea>
            </SheetContent>
          </Sheet>

          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:inline-flex"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="size-[18px]" />
            ) : (
              <PanelLeftClose className="size-[18px]" />
            )}
          </Button>

          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--t-muted)]" />
            <Input
              id="admin-search"
              placeholder="Search users, tools, logs…"
              className="border-[var(--b-subtle)] bg-[var(--bg-surface)] pl-9 pr-16"
            />
            <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded border border-[var(--b-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--t-muted)] lg:flex">
              <Command className="size-2.5" />K
            </kbd>
          </div>

          <div className="ml-auto flex items-center gap-1">
            <Link to="/ai/security">
              <Button variant="ghost" size="icon" aria-label="Security center">
                <ShieldAlert className="size-[18px] text-hot" />
              </Button>
            </Link>
            <AlertsBell />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 pl-1.5 pr-2">
                  <span className="flex size-7 items-center justify-center rounded-full border border-brand-border bg-brand-dim text-[11px] font-semibold text-brand">
                    AK
                  </span>
                  <span className="hidden text-sm sm:block">Ada Kessler</span>
                  <ChevronDown className="size-3.5 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel>
                  <p className="text-sm">Ada Kessler</p>
                  <p className="text-xs font-normal text-[var(--t-muted)]">Super Admin</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => toast.info("Profile is mock-only in this build")}>
                  <User className="size-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings/website">
                    <Settings2 className="size-4" /> Platform settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-hot"
                  onClick={() => toast.success("Signed out (mock session)")}
                >
                  <LogOut className="size-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
