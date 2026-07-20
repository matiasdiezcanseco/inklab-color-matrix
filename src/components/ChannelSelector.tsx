"use client";

import { CHANNEL_HEX, CHANNEL_LABEL, CHANNELS, type Channel } from "@/lib/types";

type Props = {
  value: Channel;
  onChange: (channel: Channel) => void;
  exclude?: Channel;
  id?: string;
};

export default function ChannelSelector({ value, onChange, exclude, id }: Props) {
  return (
    <div
      id={id}
      role="radiogroup"
      aria-label="Color channel"
      className="grid grid-cols-4 gap-1.5"
    >
      {CHANNELS.map((ch) => {
        const disabled = ch === exclude;
        const active = ch === value;
        return (
          <button
            key={ch}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(ch)}
            title={CHANNEL_LABEL[ch]}
            className={[
              "relative flex flex-col items-center justify-center gap-1 rounded-md border px-2 py-2 text-xs font-semibold transition",
              active
                ? "border-zinc-900 bg-zinc-900 text-white shadow-sm"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50",
              disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer",
            ].join(" ")}
          >
            <span
              className="h-3 w-3 rounded-full border border-black/10"
              style={{ backgroundColor: CHANNEL_HEX[ch] }}
            />
            <span className="font-mono">{ch}</span>
          </button>
        );
      })}
    </div>
  );
}
