"use client";

import { useState } from "react";
import type { Patch } from "@/lib/types";

function CopyableRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="flex w-full items-baseline justify-between gap-3 rounded-md border border-zinc-200 bg-white px-3 py-2 text-left transition hover:border-zinc-400 hover:bg-zinc-50"
    >
      <span className="text-[10px] uppercase tracking-wide text-zinc-400">
        {label}
      </span>
      <span className="font-mono text-xs text-zinc-900">
        {copied ? "Copied!" : value}
      </span>
    </button>
  );
}

export default function PatchDetailPanel({
  patch,
  onClose,
  onSetAsBase,
}: {
  patch: Patch;
  onClose: () => void;
  onSetAsBase: () => void;
}) {
  const { cmyk, rgb, hsv, hex, clamped, clampedChannels } = patch;
  return (
    <aside className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <header className="mb-3 flex items-center gap-3">
        <span
          className="h-10 w-10 rounded-md border border-black/10"
          style={{ backgroundColor: hex }}
        />
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Selected patch
          </span>
          <span className="font-mono text-xs text-zinc-700">
            row {patch.row + 1} · col {patch.col + 1}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          aria-label="Close patch details"
        >
          ✕
        </button>
      </header>

      {clamped && (
        <div className="mb-3 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-800">
          Clamped channels: {clampedChannels.join(", ")}
        </div>
      )}

      <div className="space-y-1.5">
        <CopyableRow label="Hex" value={hex} />
        <CopyableRow
          label="CMYK"
          value={`${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k}`}
        />
        <CopyableRow label="RGB" value={`${rgb.r}, ${rgb.g}, ${rgb.b}`} />
        <CopyableRow
          label="HSV"
          value={`${hsv.h}°, ${hsv.s}%, ${hsv.v}%`}
        />
      </div>
      <p className="mt-3 text-[10px] leading-snug text-zinc-400">
        CMYK values reflect a generic profile. Calibrate visually against your
        printed cloth.
      </p>
      <button
        type="button"
        onClick={onSetAsBase}
        className="mt-3 w-full rounded-md border border-zinc-900 bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-700"
      >
        Set as base color
      </button>
    </aside>
  );
}
