import {
  cmykChannelValue,
  cmykToRgb,
  rgbToHex,
  rgbToHsv,
  withChannelDelta,
} from "./color";
import type { Channel, Cmyk, MatrixConfig, Patch } from "./types";

function buildPatch(row: number, col: number, raw: Cmyk): Patch {
  const clampedChannels: Channel[] = [];
  const cmyk: Cmyk = { ...raw };
  (["c", "m", "y", "k"] as const).forEach((key) => {
    if (cmyk[key] < 0) {
      clampedChannels.push(key.toUpperCase() as Channel);
      cmyk[key] = 0;
    } else if (cmyk[key] > 100) {
      clampedChannels.push(key.toUpperCase() as Channel);
      cmyk[key] = 100;
    }
  });
  const rgb = cmykToRgb(cmyk);
  return {
    row,
    col,
    cmyk,
    rgb,
    hsv: rgbToHsv(rgb),
    hex: rgbToHex(rgb),
    clamped: clampedChannels.length > 0,
    clampedChannels,
  };
}

export function buildMatrix(config: MatrixConfig): Patch[][] {
  const { base, horizontal, vertical } = config;
  const rows: Patch[][] = [];
  for (let r = 0; r < vertical.count; r++) {
    const row: Patch[] = [];
    for (let c = 0; c < horizontal.count; c++) {
      let cmyk = withChannelDelta(base, horizontal.channel, c * horizontal.step);
      cmyk = withChannelDelta(cmyk, vertical.channel, r * vertical.step);
      row.push(buildPatch(r, c, cmyk));
    }
    rows.push(row);
  }
  return rows;
}

export function patchSizePx(patchSizeMm: number, dpi: number): number {
  return Math.round((patchSizeMm / 25.4) * dpi);
}

export function describeAxis(
  channel: Channel,
  base: Cmyk,
  step: number,
  count: number,
): string {
  const start = cmykChannelValue(base, channel);
  const end = start + step * (count - 1);
  return `${channel} ${start}–${end} (step ${step > 0 ? "+" : ""}${step})`;
}
