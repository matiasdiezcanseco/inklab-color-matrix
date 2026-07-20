"use client";

import { useState } from "react";
import type { Preset } from "@/lib/types";

type Props = {
  presets: Preset[];
  onSave: (name: string) => void;
  onLoad: (preset: Preset) => void;
  onDelete: (id: string) => void;
};

export default function PresetManager({
  presets,
  onSave,
  onLoad,
  onDelete,
}: Props) {
  const [name, setName] = useState("");

  function submit() {
    if (!name.trim()) return;
    onSave(name);
    setName("");
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <header className="mb-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Presets
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-400">
          Saved locally in your browser.
        </p>
      </header>
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Preset name"
          className="flex-1 rounded border border-zinc-200 px-2 py-1 text-xs"
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button
          type="button"
          onClick={submit}
          className="rounded bg-zinc-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-zinc-700"
        >
          Save
        </button>
      </div>
      <ul className="mt-3 space-y-1.5">
        {presets.length === 0 && (
          <li className="text-[11px] text-zinc-400">No saved presets yet.</li>
        )}
        {presets.map((p) => (
          <li
            key={p.id}
            className="flex items-center gap-2 rounded-md border border-zinc-200 px-2 py-1.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onLoad(p)}
              className="flex-1 truncate text-left hover:underline"
              title={`Load ${p.name}`}
            >
              {p.name}
            </button>
            <span className="font-mono text-[10px] text-zinc-400">
              {p.config.horizontal.channel}/{p.config.vertical.channel}{" "}
              {p.config.horizontal.count}×{p.config.vertical.count}
            </span>
            <button
              type="button"
              onClick={() => onDelete(p.id)}
              className="rounded p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-red-600"
              aria-label={`Delete ${p.name}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
