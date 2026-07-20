"use client";

import { useEffect, useMemo, useState } from "react";
import BrandMark from "./BrandMark";
import ControlsPanel from "./ControlsPanel";
import ExportButton from "./ExportButton";
import MatrixView from "./MatrixView";
import PatchDetailPanel from "./PatchDetailPanel";
import PresetManager from "./PresetManager";
import { buildMatrix } from "@/lib/matrix";
import { createPreset, loadPresets, savePresets } from "@/lib/storage";
import type { MatrixConfig, Preset } from "@/lib/types";

const DEFAULT_CONFIG: MatrixConfig = {
  base: { c: 0, m: 60, y: 50, k: 0 },
  horizontal: { channel: "Y", step: 5, count: 7 },
  vertical: { channel: "K", step: 5, count: 7 },
  patchSizeMm: 30,
  dpi: 300,
  substrate: "#ffffff",
  includeHeaderStrip: true,
  includeSubstrate: true,
};

export default function ColorMatrixApp() {
  const [config, setConfig] = useState<MatrixConfig>(DEFAULT_CONFIG);
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(
    null,
  );
  const [presets, setPresets] = useState<Preset[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPresets(loadPresets());
  }, []);

  const patches = useMemo(() => buildMatrix(config), [config]);
  const selectedPatch = selected
    ? patches[selected.r]?.[selected.c] ?? null
    : null;
  const sameChannelConflict =
    config.horizontal.channel === config.vertical.channel;

  function updateConfig(patch: Partial<MatrixConfig>) {
    setConfig((prev) => ({ ...prev, ...patch }));
  }

  function handleSavePreset(name: string) {
    const next = [...presets, createPreset(name, config)];
    setPresets(next);
    savePresets(next);
  }
  function handleLoadPreset(p: Preset) {
    setConfig(p.config);
    setSelected(null);
  }
  function handleDeletePreset(id: string) {
    const next = presets.filter((p) => p.id !== id);
    setPresets(next);
    savePresets(next);
  }

  function handleSetAsBase() {
    if (!selectedPatch) return;
    setConfig((prev) => ({ ...prev, base: { ...selectedPatch.cmyk } }));
    setSelected({ r: 0, c: 0 });
  }

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-3">
          <BrandMark size={32} />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight">Inklab</span>
            <span className="text-[11px] text-zinc-500">
              CMYK color lab for garment printing
            </span>
          </div>
          <div className="ml-auto hidden items-center gap-1.5 sm:flex">
            <Chip color="#00AEEF" label="C" />
            <Chip color="#EC008C" label="M" />
            <Chip color="#FFD400" label="Y" />
            <Chip color="#111111" label="K" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)_300px]">
          <div className="space-y-4">
            <ControlsPanel
              config={config}
              onChange={updateConfig}
              sameChannelConflict={sameChannelConflict}
            />
            <PresetManager
              presets={presets}
              onSave={handleSavePreset}
              onLoad={handleLoadPreset}
              onDelete={handleDeletePreset}
            />
          </div>

          <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
            <header className="mb-3 flex items-center justify-between">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Matrix preview
              </h2>
              <span className="font-mono text-[11px] text-zinc-400">
                {config.horizontal.count} × {config.vertical.count} ·{" "}
                {patches.flat().length} patches
              </span>
            </header>
            {sameChannelConflict ? (
              <div className="flex h-64 items-center justify-center rounded-md border border-dashed border-amber-300 bg-amber-50 p-6 text-center text-sm text-amber-800">
                Pick different channels for the horizontal and vertical axes.
              </div>
            ) : (
              <MatrixView
                patches={patches}
                config={config}
                selected={selected}
                onSelect={(r, c) => setSelected({ r, c })}
              />
            )}
          </section>

          <div className="space-y-4">
            {selectedPatch ? (
              <PatchDetailPanel
                patch={selectedPatch}
                onClose={() => setSelected(null)}
                onSetAsBase={handleSetAsBase}
              />
            ) : (
              <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-4 text-center text-xs text-zinc-400">
                Click any patch to see its full color values and copy them.
              </div>
            )}
            <ExportButton
              config={config}
              patches={patches}
              onChange={updateConfig}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function Chip({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1 rounded-full border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
      <span
        className="h-2 w-2 rounded-full border border-black/10"
        style={{ backgroundColor: color }}
      />
      <span className="font-mono">{label}</span>
    </span>
  );
}
