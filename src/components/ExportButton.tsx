"use client";

import { exportConfigToPng, mmToPx } from "@/lib/exportPng";
import type { MatrixConfig, Patch } from "@/lib/types";

type Props = {
  config: MatrixConfig;
  patches: Patch[][];
  onChange: (patch: Partial<MatrixConfig>) => void;
};

export default function ExportButton({ config, patches, onChange }: Props) {
  const patchPx = mmToPx(config.patchSizeMm, config.dpi);
  const totalW = config.horizontal.count * patchPx;
  const totalH = config.vertical.count * patchPx;
  const approxMegapixels = ((totalW * totalH) / 1_000_000).toFixed(1);

  function handleExport() {
    exportConfigToPng(config, patches);
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <header className="mb-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Export
        </h2>
        <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
          PNG @ {config.dpi} DPI · {config.patchSizeMm} mm patches · ~{totalW}×{totalH}px ({approxMegapixels} MP)
        </p>
      </header>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs text-zinc-700">
          <input
            type="checkbox"
            checked={config.includeHeaderStrip}
            onChange={(e) => onChange({ includeHeaderStrip: e.target.checked })}
            className="accent-zinc-900"
          />
          <span>Include row/column header strip</span>
        </label>
        <label className="flex items-center gap-2 text-xs text-zinc-700">
          <input
            type="checkbox"
            checked={config.includeSubstrate}
            onChange={(e) => onChange({ includeSubstrate: e.target.checked })}
            className="accent-zinc-900"
          />
          <span>Fill substrate background</span>
        </label>
      </div>
      <button
        type="button"
        onClick={handleExport}
        className="mt-4 w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-700"
      >
        Download PNG
      </button>
    </section>
  );
}
