"use client";

import type { Patch } from "@/lib/types";

type Props = {
  patch: Patch;
  x: number;
  y: number;
};

function Row({
  label,
  value,
  mono = true,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[10px] uppercase tracking-wide text-zinc-400">
        {label}
      </span>
      <span className={mono ? "font-mono text-[11px]" : "text-[11px]"}>
        {value}
      </span>
    </div>
  );
}

export default function PatchTooltip({ patch, x, y }: Props) {
  const { cmyk, rgb, hsv, hex, clamped } = patch;
  return (
    <div
      className="pointer-events-none fixed z-50 w-48 rounded-lg border border-zinc-200 bg-white/95 p-3 shadow-xl backdrop-blur"
      style={{
        left: x,
        top: y,
        transform: "translate(12px, 12px)",
      }}
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className="h-6 w-6 rounded border border-black/10"
          style={{ backgroundColor: hex }}
        />
        <span className="font-mono text-xs font-semibold tracking-wide">
          {hex}
        </span>
        {clamped && (
          <span className="ml-auto rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-amber-700">
            clamped
          </span>
        )}
      </div>
      <div className="space-y-1">
        <Row label="CMYK" value={`${cmyk.c} ${cmyk.m} ${cmyk.y} ${cmyk.k}`} />
        <Row label="RGB" value={`${rgb.r} ${rgb.g} ${rgb.b}`} />
        <Row label="HSV" value={`${hsv.h}° ${hsv.s}% ${hsv.v}%`} />
      </div>
    </div>
  );
}
