import type { TryOnKind } from "../data";
import { garmentOutline, type Body, type V } from "./garments";
import { compareText } from "./sizing";
import type { Unit } from "./units";

// The fit guide drawn over the camera: a solid outline of the best size and, if different, a dashed outline of the
// size the user picked, each with a tag. Outlines get a dark halo so they read on any background.

const BEST = "#F4F2EE"; // brand off-white
const PICKED = "#F2A65A"; // warm accent, so "your pick" stands apart from "best fit"
const HALO = "rgba(10,26,42,0.9)";
const INK = "#0A1A2A";

// layer: a scratch canvas the same size as ctx's canvas.
export function drawGuide(
  ctx: CanvasRenderingContext2D,
  layer: HTMLCanvasElement,
  kind: TryOnKind,
  b: Body,
  bodyCm: number,
  best: string,
  picked: string,
  unit: Unit,
) {
  // Canvas pixels per on-screen pixel: the canvas is usually shown smaller than its resolution.
  const px = ctx.canvas.width / (ctx.canvas.clientWidth || ctx.canvas.width);
  const line = 2.5 * px;
  const bestOutline = garmentOutline(kind, b, best, bodyCm);

  // A faint fill so the best size reads as a shape, not just a line.
  const l = layer.getContext("2d")!;
  l.clearRect(0, 0, layer.width, layer.height);
  l.fillStyle = BEST;
  for (const p of bestOutline.polys) fillPoly(l, p);
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();

  strokeUnion(ctx, layer, bestOutline.polys, BEST, line, null);
  const pickedOutline = picked !== best ? garmentOutline(kind, b, picked, bodyCm) : null;
  if (pickedOutline) strokeUnion(ctx, layer, pickedOutline.polys, PICKED, line, [line * 4, line * 3]);
  const bestTag = tag(ctx, `${best} · best fit`, bestOutline.hemLeft, "left", BEST, px);
  if (pickedOutline) tag(ctx, `${picked}: ${compareText(kind, picked, best, unit)}`, pickedOutline.hemRight, "right", PICKED, px, bestTag);
}

type Rect = { x: number; y: number; w: number; h: number };

// Strokes only the outside edge of the union of polys: stroke every shape at double width, then erase the insides.
function strokeUnion(ctx: CanvasRenderingContext2D, layer: HTMLCanvasElement, polys: V[][], colour: string, width: number, dash: number[] | null) {
  const l = layer.getContext("2d")!;
  l.clearRect(0, 0, layer.width, layer.height);
  l.save();
  l.lineJoin = "round";
  l.lineCap = "round";
  l.lineWidth = width * 2;
  l.strokeStyle = colour;
  l.setLineDash(dash ?? []);
  for (const p of polys) {
    tracePoly(l, p);
    l.stroke();
  }
  l.setLineDash([]);
  l.globalCompositeOperation = "destination-out";
  for (const p of polys) fillPoly(l, p);
  l.restore();
  ctx.save();
  ctx.shadowColor = HALO;
  ctx.shadowBlur = width * 2.5;
  ctx.drawImage(layer, 0, 0);
  ctx.drawImage(layer, 0, 0); // twice: a stronger halo
  ctx.restore();
}

// A pill label hanging below `at`, extending outwards (left or right), kept inside the canvas. If it would cover
// `avoid` (another label), it stacks above it instead. Returns where it was drawn.
function tag(ctx: CanvasRenderingContext2D, text: string, at: V, side: "left" | "right", bg: string, px: number, avoid?: Rect): Rect {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const fs = Math.round(12 * px); // 12px on screen
  ctx.save();
  ctx.font = `600 ${fs}px Inter, system-ui, sans-serif`;
  const padX = fs * 0.65;
  const h = fs * 1.8;
  const w = ctx.measureText(text).width + padX * 2;
  const x = Math.min(Math.max(side === "left" ? at.x - w : at.x, 4), W - w - 4);
  let y = Math.min(Math.max(at.y + fs * 0.5, 4), H - h - 4);
  const gap = fs * 0.4;
  if (avoid && x < avoid.x + avoid.w + gap && avoid.x < x + w + gap && y < avoid.y + avoid.h + gap && avoid.y < y + h + gap) {
    y = avoid.y - h - gap >= 4 ? avoid.y - h - gap : avoid.y + avoid.h + gap;
  }
  ctx.shadowColor = "rgba(10,26,42,0.45)";
  ctx.shadowBlur = fs * 0.6;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = INK;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + padX, y + h / 2);
  ctx.restore();
  return { x, y, w, h };
}

function tracePoly(ctx: CanvasRenderingContext2D, pts: V[]) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y);
  ctx.closePath();
}

function fillPoly(ctx: CanvasRenderingContext2D, pts: V[]) {
  tracePoly(ctx, pts);
  ctx.fill();
}
