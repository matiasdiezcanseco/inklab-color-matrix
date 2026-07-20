import { cmykChannelValue } from "./color";
import type { MatrixConfig, Patch } from "./types";

const MM_PER_INCH = 25.4;

export function mmToPx(mm: number, dpi: number): number {
  return Math.round((mm / MM_PER_INCH) * dpi);
}

function buildFilename(config: MatrixConfig): string {
  const { base, horizontal: h, vertical: v } = config;
  const b = `C${base.c}-M${base.m}-Y${base.y}-K${base.k}`;
  const axes = `${h.channel}${v.channel}-${h.count}x${v.count}`;
  return `cmyk-matrix_${b}_${axes}.png`;
}

export function exportConfigToPng(config: MatrixConfig, patches: Patch[][]): void {
  if (typeof document === "undefined") return;
  const {
    horizontal: h,
    vertical: v,
    patchSizeMm,
    dpi,
    substrate,
    includeHeaderStrip,
    includeSubstrate,
  } = config;

  const patchPx = mmToPx(patchSizeMm, dpi);
  const headerMm = 10;
  const headerPx = includeHeaderStrip ? mmToPx(headerMm, dpi) : 0;
  const gapMm = 1;
  const gapPx = mmToPx(gapMm, dpi);

  const cols = h.count;
  const rows = v.count;
  const totalW = headerPx + cols * patchPx + (cols - 1) * gapPx;
  const totalH = headerPx + rows * patchPx + (rows - 1) * gapPx;

  const canvas = document.createElement("canvas");
  canvas.width = totalW;
  canvas.height = totalH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = includeSubstrate ? substrate : "#ffffff";
  ctx.fillRect(0, 0, totalW, totalH);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const patch = patches[r][c];
      const x = headerPx + c * (patchPx + gapPx);
      const y = headerPx + r * (patchPx + gapPx);
      ctx.fillStyle = patch.hex;
      ctx.fillRect(x, y, patchPx, patchPx);
    }
  }

  if (includeHeaderStrip) {
    ctx.fillStyle = "#111111";
    const fontSize = Math.max(10, Math.round(headerPx * 0.34));
    ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, sans-serif`;
    ctx.textBaseline = "middle";

    ctx.textAlign = "center";
    for (let c = 0; c < cols; c++) {
      const patch = patches[0][c];
      const value = Math.round(cmykChannelValue(patch.cmyk, h.channel));
      const x = headerPx + c * (patchPx + gapPx) + patchPx / 2;
      ctx.fillText(`${h.channel} ${value}`, x, headerPx / 2);
    }

    ctx.textAlign = "right";
    const padding = Math.max(4, Math.round(gapPx * 2));
    for (let r = 0; r < rows; r++) {
      const patch = patches[r][0];
      const value = Math.round(cmykChannelValue(patch.cmyk, v.channel));
      const y = headerPx + r * (patchPx + gapPx) + patchPx / 2;
      ctx.fillText(`${v.channel} ${value}`, headerPx - padding, y);
    }
  }

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = buildFilename(config);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, "image/png");
}
