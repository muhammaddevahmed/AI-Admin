import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../ui/button.js";
import { Input } from "../../ui/input.js";
import { Label } from "../../ui/label.js";
import { Switch } from "../../ui/switch.js";
import { Textarea } from "../../ui/textarea.js";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select.js";
import { useAdmin } from "../../../lib/admin/store.js";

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
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{spec.title}</h1>
          <p className="mt-2 text-sm text-[var(--t-secondary)]">{spec.description}</p>
        </div>
        <div className="flex items-center gap-2">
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
        </div>
      </div>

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
