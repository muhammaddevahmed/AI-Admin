import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { generate, wait } from "./mock.js";
import { PAGES } from "./pages.js";

const AdminContext = createContext(null);

const baseAlerts = () => generate("alert", "live-alerts", 28).sort((a, b) => b.risk - a.risk);

export function AdminProvider({ children }) {
  const [datasets, setDatasets] = useState({});
  const [settings, setSettings] = useState(() => {
    const initial = {};
    for (const [path, spec] of Object.entries(PAGES)) {
      if (spec.kind === "settings" && spec.groups) {
        initial[path] = Object.fromEntries(
          spec.groups.flatMap((g) => g.fields.map((f) => [f.key, f.value])),
        );
      }
    }
    return initial;
  });
  const [alerts, setAlerts] = useState(baseAlerts);
  const [unread, setUnread] = useState(4);
  const [sidebarCollapsed, setCollapsed] = useState(false);
  const pending = useRef({});

  useEffect(() => {
    const id = setInterval(() => {
      const fresh = generate("alert", `live-${Date.now()}`, 1)[0];
      fresh.detected = new Date().toISOString();
      fresh.status = "Open";
      setAlerts((prev) => [fresh, ...prev].slice(0, 60));
      setUnread((u) => Math.min(u + 1, 99));
    }, 45000);
    return () => clearInterval(id);
  }, []);

  const getDataset = useCallback(
    (path, archetype, count) => {
      if (datasets[path]) return datasets[path];
      if (!pending.current[path]) {
        const rows = generate(archetype, path, count);
        pending.current[path] = rows;
        queueMicrotask(() => setDatasets((d) => (d[path] ? d : { ...d, [path]: rows })));
      }
      return pending.current[path];
    },
    [datasets],
  );

  const mutate = useCallback((path, fn) => {
    setDatasets((d) => {
      const current = d[path] ?? pending.current[path] ?? [];
      const next = fn(current);
      pending.current[path] = next;
      return { ...d, [path]: next };
    });
  }, []);

  const createRow = useCallback(
    async (path, row) => {
      await wait(500);
      mutate(path, (rows) => [row, ...rows]);
    },
    [mutate],
  );

  const updateRow = useCallback(
    async (path, id, patch) => {
      await wait(450);
      mutate(path, (rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    },
    [mutate],
  );

  const deleteRow = useCallback(
    async (path, id) => {
      await wait(400);
      mutate(path, (rows) => rows.filter((r) => r.id !== id));
    },
    [mutate],
  );

  const saveSettings = useCallback(async (path, values) => {
    await wait(600);
    setSettings((s) => ({ ...s, [path]: { ...s[path], ...values } }));
  }, []);

  const value = useMemo(
    () => ({
      getDataset,
      createRow,
      updateRow,
      deleteRow,
      settings,
      saveSettings,
      alerts,
      unread,
      markAllRead: () => setUnread(0),
      resolveAlert: (id, status) =>
        setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a))),
      sidebarCollapsed,
      toggleSidebar: () => setCollapsed((c) => !c),
    }),
    [
      getDataset,
      createRow,
      updateRow,
      deleteRow,
      settings,
      saveSettings,
      alerts,
      unread,
      sidebarCollapsed,
    ],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
