import type { NormalizedLandmark } from "@mediapipe/tasks-vision";
import type { TryOnKind } from "../data";

// A pose point in canvas pixels, with MediaPipe's visibility score (0-1).
export type Pt = { x: number; y: number; v: number };

const VISIBLE = 0.5;

// MediaPipe landmark indices: shoulders 11/12, hips 23/24, knees 25/26, ankles 27/28.
const SHOULDERS = [11, 12];
const HIPS = [23, 24];
const LEGS = [25, 26, 27, 28];

export const lowestPart = (kind: TryOnKind) => (kind === "tee" ? "hips" : "ankles");

// Converts normalised landmarks to pixels and smooths them across frames so the outlines don't jitter.
export class PoseSmoother {
  private pts: Pt[] | null = null;

  update(lm: NormalizedLandmark[] | undefined, width: number, height: number, alpha = 0.5): Pt[] | null {
    if (!lm) return (this.pts = null);
    const prev = this.pts;
    this.pts = lm.map((p, i) => {
      const x = p.x * width;
      const y = p.y * height;
      return prev ? { x: prev[i].x + alpha * (x - prev[i].x), y: prev[i].y + alpha * (y - prev[i].y), v: p.visibility } : { x, y, v: p.visibility };
    });
    return this.pts;
  }
}

// What the camera can see:
// - "full": shoulders to hips (tees) or to ankles (leggings), so the whole garment can be placed;
// - "upper": shoulders only, e.g. sitting at a laptop; tees are drawn from the shoulders and run out of frame;
// - null: nothing usable. hint says what to change, if anything.
export type View = { mode: "full" | "upper" | null; hint: string | null };

export function readView(pts: Pt[] | null, width: number, height: number, kind: TryOnKind): View {
  if (!pts) return { mode: null, hint: "Step into the frame" };
  // Keep a margin: MediaPipe guesses points just past the edge (e.g. cut-off hips) at the very border.
  const mx = width * 0.03;
  const my = height * 0.03;
  const inFrame = (i: number) => pts[i].v > VISIBLE && pts[i].x > mx && pts[i].x < width - mx && pts[i].y > my && pts[i].y < height - my;
  const dist = (a: number, b: number) => Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
  if (!SHOULDERS.every(inFrame)) return { mode: null, hint: "Make sure both shoulders are in view" };

  const shoulders = dist(11, 12);
  const torso = Math.hypot((pts[23].x + pts[24].x - pts[11].x - pts[12].x) / 2, (pts[23].y + pts[24].y - pts[11].y - pts[12].y) / 2);
  // Points outside the frame get guessed squashed against the edge: a too-short torso or shin gives that away.
  const hipsSeen = HIPS.every(inFrame) && torso >= shoulders;
  const legsSeen = hipsSeen && LEGS.every(inFrame) && dist(25, 27) >= 0.7 * dist(23, 25) && dist(26, 28) >= 0.7 * dist(24, 26);
  const facing = !hipsSeen || shoulders / torso >= 0.45;

  if (kind === "tee") {
    if (!hipsSeen) return { mode: "upper", hint: "Step back to see where the hem falls on you." };
    return { mode: "full", hint: facing ? null : "Face the camera" };
  }
  if (!legsSeen) return { mode: null, hint: "Step back so we can see you down to your ankles" };
  return { mode: "full", hint: facing ? null : "Face the camera" };
}
