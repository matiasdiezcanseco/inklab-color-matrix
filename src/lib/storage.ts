import type { MatrixConfig, Preset } from "./types";

const KEY = "color-helper:presets";

export function loadPresets(): Preset[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Preset[];
  } catch {
    return [];
  }
}

export function savePresets(presets: Preset[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(presets));
  } catch {
    /* quota or disabled storage */
  }
}

export function createPreset(name: string, config: MatrixConfig): Preset {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: name.trim() || "Untitled",
    createdAt: Date.now(),
    config,
  };
}
