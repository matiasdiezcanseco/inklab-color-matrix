"use client";

import {
  Fragment,
  memo,
  useCallback,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cmykChannelValue } from "@/lib/color";
import type { MatrixConfig, Patch } from "@/lib/types";
import PatchTooltip from "./PatchTooltip";

type Props = {
  patches: Patch[][];
  config: MatrixConfig;
  selected: { r: number; c: number } | null;
  onSelect: (r: number, c: number) => void;
};

type HoverState = { patch: Patch; x: number; y: number };

function cellSizeFor(cols: number, rows: number): number {
  const longest = Math.max(cols, rows);
  return Math.max(28, Math.min(64, Math.floor(560 / longest)));
}

const PatchCell = memo(function PatchCell({
  patch,
  size,
  isSelected,
  onSelect,
  onHover,
  onLeave,
}: {
  patch: Patch;
  size: number;
  isSelected: boolean;
  onSelect: (r: number, c: number) => void;
  onHover: (patch: Patch, x: number, y: number) => void;
  onLeave: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(patch.row, patch.col)}
      onMouseMove={(e: MouseEvent<HTMLButtonElement>) =>
        onHover(patch, e.clientX, e.clientY)
      }
      onMouseLeave={onLeave}
      className={[
        "relative rounded-sm transition-transform duration-100 hover:z-10 hover:scale-110 hover:shadow-lg",
        isSelected ? "outline outline-2 outline-offset-2 outline-zinc-900" : "",
      ].join(" ")}
      style={{
        backgroundColor: patch.hex,
        width: size,
        height: size,
      }}
      aria-label={`Patch row ${patch.row + 1} col ${patch.col + 1}, hex ${patch.hex}`}
    >
      {patch.clamped && (
        <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-amber-400 ring-1 ring-black/20" />
      )}
    </button>
  );
});

function HeaderCell({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center">
      <span className="rounded bg-white/90 px-1 py-0.5 font-mono text-[10px] font-medium text-zinc-700 shadow-sm ring-1 ring-black/5">
        {children}
      </span>
    </div>
  );
}

export default function MatrixView({
  patches,
  config,
  selected,
  onSelect,
}: Props) {
  const [hover, setHover] = useState<HoverState | null>(null);

  const rows = patches.length;
  const cols = patches[0]?.length ?? 0;
  const size = cellSizeFor(cols, rows);
  const gap = Math.max(2, Math.round(size * 0.04));

  const onHover = useCallback((patch: Patch, x: number, y: number) => {
    setHover((prev) =>
      prev && prev.patch === patch && prev.x === x && prev.y === y
        ? prev
        : { patch, x, y },
    );
  }, []);
  const onLeave = useCallback(() => setHover(null), []);
  const handleSelect = useCallback(
    (r: number, c: number) => onSelect(r, c),
    [onSelect],
  );

  return (
    <div className="relative overflow-auto">
      <div
        className="inline-grid rounded-lg p-3"
        style={{
          gridTemplateColumns: `auto repeat(${cols}, ${size}px)`,
          gridTemplateRows: `auto repeat(${rows}, ${size}px)`,
          gap: `${gap}px`,
          backgroundColor: config.substrate,
        }}
      >
        <div />
        {patches[0]?.map((p, c) => (
          <HeaderCell key={`col-${c}`}>
            {config.horizontal.channel}{" "}
            {Math.round(cmykChannelValue(p.cmyk, config.horizontal.channel))}
          </HeaderCell>
        ))}
        {patches.map((row, r) => (
          <Fragment key={`row-${r}`}>
            <HeaderCell>
              {config.vertical.channel}{" "}
              {Math.round(
                cmykChannelValue(row[0].cmyk, config.vertical.channel),
              )}
            </HeaderCell>
            {row.map((p, c) => (
              <PatchCell
                key={`cell-${r}-${c}`}
                patch={p}
                size={size}
                isSelected={
                  !!selected && selected.r === r && selected.c === c
                }
                onSelect={handleSelect}
                onHover={onHover}
                onLeave={onLeave}
              />
            ))}
          </Fragment>
        ))}
      </div>
      {hover && <PatchTooltip patch={hover.patch} x={hover.x} y={hover.y} />}
    </div>
  );
}
