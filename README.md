# Inklab

A CMYK color lab for garment printing. Build printable color matrices, send them to your printer, then read off the patch that matches your target color on cloth — closing the gap between screen color and printed color.

## Why

Screens and printers don't agree on color. A pink on screen can print as a desaturated pinkish patch on fabric, and there's no way to know in advance how much to compensate. **Inklab** turns that guess into a process: print a grid of candidate colors all at once, pick the one that matches, set it as the new base, and iterate with a finer step.

## How it works

1. Pick a **base CMYK** color (the starting guess).
2. Pick a **channel** (C, M, Y, or K) for the **horizontal axis** and one for the **vertical axis**.
3. Pick a **step** (can be negative) and a **count** for each axis.
4. Inklab generates an N×M matrix of patches covering every combination.
5. **Export a print-ready PNG** (300 DPI, exact millimeter sizing) and send it to your printer.
6. After printing, **click the patch that matched best** to see its full color info and use **Set as base color** to start the next iteration.

## Features

- **CMYK-first matrix generation** — choose any channel for either axis with independent step and count.
- **Print-ready PNG export** — 30×30 mm patches with a 1 mm gap at 300 DPI, including a row/column header strip so you can identify each patch on cloth.
- **Live color readouts** — CMYK, RGB, HSV, and hex for any patch (hover or click).
- **Copy-to-clipboard** for any color value.
- **Substrate color picker** — preview patches on white, heather gray, black, or any cloth color.
- **Bidirectional RGB ↔ CMYK base input** — use a native color picker or type CMYK values directly.
- **Out-of-gamut clamping** — patches that exceed 0–100 are clamped and flagged.
- **Local presets** — save and recall matrix configurations (stored in your browser, no account needed).
- **100% client-side** — no server, no tracking, no auth. Your work never leaves your machine.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

## A note on color accuracy

CMYK is device-dependent: every printer, ink set, and substrate behaves differently. Inklab uses a generic CMYK↔RGB conversion for the on-screen preview — the point of the tool is empirical tuning against *your* printed output, not soft-proofing against an ICC profile.

## Project structure

```
src/
  app/                  Next.js App Router (layout, page, global styles)
  components/           UI: matrix view, controls, tooltip, presets, export
  lib/                  Pure logic: color conversion, matrix builder, PNG export, storage
```

## License

Private project.
