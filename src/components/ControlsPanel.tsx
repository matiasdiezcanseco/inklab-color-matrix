"use client";

import ChannelSelector from "./ChannelSelector";
import {
  cmykToRgb,
  clamp,
  hexToRgb,
  rgbToCmyk,
  rgbToHex,
} from "@/lib/color";
import { describeAxis } from "@/lib/matrix";
import {
  CHANNELS,
  CHANNEL_HEX,
  CHANNEL_LABEL,
  type Channel,
  type Cmyk,
  type MatrixConfig,
} from "@/lib/types";

type Props = {
  config: MatrixConfig;
  onChange: (patch: Partial<MatrixConfig>) => void;
  sameChannelConflict: boolean;
};

function Card({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <header className="mb-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-[11px] text-zinc-400">{hint}</p>}
      </header>
      {children}
    </section>
  );
}

function CmykSlider({
  channel,
  value,
  onChange,
}: {
  channel: Channel;
  value: number;
  onChange: (v: number) => void;
}) {
  const hex = CHANNEL_HEX[channel];
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full border border-black/10"
            style={{ backgroundColor: hex }}
          />
          <span className="text-xs font-semibold text-zinc-700">
            {CHANNEL_LABEL[channel]}
          </span>
        </div>
        <input
          type="number"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(clamp(Number(e.target.value) || 0))}
          className="w-16 rounded border border-zinc-200 px-2 py-0.5 text-right font-mono text-xs"
        />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        style={{ accentColor: hex }}
      />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-wide text-zinc-400">
        {label}
      </span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={1}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (Number.isNaN(v)) return;
          let next = v;
          if (min !== undefined) next = Math.max(min, next);
          if (max !== undefined) next = Math.min(max, next);
          onChange(next);
        }}
        className="w-full rounded border border-zinc-200 px-2 py-1 font-mono text-xs"
      />
    </label>
  );
}

const channelKey: Record<Channel, keyof Cmyk> = {
  C: "c",
  M: "m",
  Y: "y",
  K: "k",
};

export default function ControlsPanel({
  config,
  onChange,
  sameChannelConflict,
}: Props) {
  const { base, horizontal, vertical, substrate } = config;
  const baseRgb = cmykToRgb(base);
  const baseHex = rgbToHex(baseRgb);

  function setBaseChannel(ch: Channel, v: number) {
    onChange({ base: { ...base, [channelKey[ch]]: clamp(v) } });
  }
  function setHorizontal(patch: Partial<typeof horizontal>) {
    onChange({ horizontal: { ...horizontal, ...patch } });
  }
  function setVertical(patch: Partial<typeof vertical>) {
    onChange({ vertical: { ...vertical, ...patch } });
  }
  function onHexChange(hex: string) {
    const rgb = hexToRgb(hex);
    if (!rgb) return;
    onChange({ base: rgbToCmyk(rgb) });
  }

  return (
    <div className="space-y-4">
      <Card
        title="Base color"
        hint="The CMYK value at the top-left of the matrix."
      >
        <div className="space-y-2.5">
          {CHANNELS.map((ch) => (
            <CmykSlider
              key={ch}
              channel={ch}
              value={base[channelKey[ch]]}
              onChange={(v) => setBaseChannel(ch, v)}
            />
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-zinc-100 pt-3">
          <input
            type="color"
            value={baseHex}
            onChange={(e) => onHexChange(e.target.value)}
            className="h-8 w-8 cursor-pointer rounded border border-zinc-200 bg-white p-0.5"
            aria-label="Pick base color"
          />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wide text-zinc-400">
              Hex
            </span>
            <span className="font-mono text-xs">{baseHex}</span>
          </div>
          <div className="ml-auto flex flex-col text-right">
            <span className="text-[10px] uppercase tracking-wide text-zinc-400">
              RGB
            </span>
            <span className="font-mono text-xs">
              {baseRgb.r} {baseRgb.g} {baseRgb.b}
            </span>
          </div>
        </div>
      </Card>

      <Card
        title="Horizontal axis  →"
        hint="Channel that changes left to right."
      >
        <ChannelSelector
          value={horizontal.channel}
          onChange={(channel) => setHorizontal({ channel })}
          exclude={vertical.channel}
        />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <NumberField
            label="Step"
            value={horizontal.step}
            onChange={(v) => setHorizontal({ step: v })}
            min={-50}
            max={50}
          />
          <NumberField
            label="Count"
            value={horizontal.count}
            onChange={(v) => setHorizontal({ count: v })}
            min={1}
            max={20}
          />
        </div>
        <p className="mt-2 font-mono text-[11px] text-zinc-500">
          {describeAxis(horizontal.channel, base, horizontal.step, horizontal.count)}
        </p>
      </Card>

      <Card
        title="Vertical axis  ↓"
        hint="Channel that changes top to bottom."
      >
        <ChannelSelector
          value={vertical.channel}
          onChange={(channel) => setVertical({ channel })}
          exclude={horizontal.channel}
        />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <NumberField
            label="Step"
            value={vertical.step}
            onChange={(v) => setVertical({ step: v })}
            min={-50}
            max={50}
          />
          <NumberField
            label="Count"
            value={vertical.count}
            onChange={(v) => setVertical({ count: v })}
            min={1}
            max={20}
          />
        </div>
        <p className="mt-2 font-mono text-[11px] text-zinc-500">
          {describeAxis(vertical.channel, base, vertical.step, vertical.count)}
        </p>
      </Card>

      {sameChannelConflict && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Horizontal and vertical channels must be different.
        </div>
      )}

      <Card title="Substrate" hint="Background color behind the patches (cloth).">
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={substrate}
            onChange={(e) => onChange({ substrate: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-zinc-200 bg-white p-0.5"
            aria-label="Pick substrate color"
          />
          <span className="font-mono text-xs">{substrate.toUpperCase()}</span>
        </div>
      </Card>
    </div>
  );
}
