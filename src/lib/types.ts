export type Channel = "C" | "M" | "Y" | "K";

export type Cmyk = {
  c: number;
  m: number;
  y: number;
  k: number;
};

export type Rgb = {
  r: number;
  g: number;
  b: number;
};

export type Hsv = {
  h: number;
  s: number;
  v: number;
};

export type AxisConfig = {
  channel: Channel;
  step: number;
  count: number;
};

export type MatrixConfig = {
  base: Cmyk;
  horizontal: AxisConfig;
  vertical: AxisConfig;
  patchSizeMm: number;
  dpi: number;
  substrate: string;
  includeHeaderStrip: boolean;
  includeSubstrate: boolean;
};

export type Patch = {
  row: number;
  col: number;
  cmyk: Cmyk;
  rgb: Rgb;
  hsv: Hsv;
  hex: string;
  clamped: boolean;
  clampedChannels: Channel[];
};

export type Preset = {
  id: string;
  name: string;
  createdAt: number;
  config: MatrixConfig;
};

export const CHANNELS: Channel[] = ["C", "M", "Y", "K"];

export const CHANNEL_HEX: Record<Channel, string> = {
  C: "#00AEEF",
  M: "#EC008C",
  Y: "#FFD400",
  K: "#111111",
};

export const CHANNEL_LABEL: Record<Channel, string> = {
  C: "Cyan",
  M: "Magenta",
  Y: "Yellow",
  K: "Black",
};
