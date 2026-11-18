import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

// Body measurements from an ordinary camera, without a depth sensor. The body outline (MediaPipe's person mask)
// gives each girth's width from the front and its depth from the side; the girth is the ellipse through the two,
// corrected for torsos being boxier than an ellipse. Two ways to turn pixels into cm:
// - "full" (standing back, head to feet in view): the user's height against the outline's height. Measures chest,
//   waist and hips.
// - "close" (sitting at a laptop, head and chest in view): the eyes. The iris (11.7 mm across) and the distance
//   between the pupils (about 63 mm) are nearly the same in all adults. The torso is a little farther from the
//   camera than the eyes, which makes it look smaller; that's corrected using the camera distance. Measures chest.
// Estimates: usually within a few cm with fitted clothes and good light; close-up is less precise than full.

export type Mask = { data: Float32Array; width: number; height: number };
export type View = "front" | "side";
export type Mode = "full" | "close";
export type Girth = "chest" | "waist" | "hips";
export const GIRTHS: Girth[] = ["chest", "waist", "hips"];
type V = { x: number; y: number };
type Part<T> = Partial<Record<Girth, T>>;

// A line across the body at one girth, in normalised frame coordinates (0-1), for drawing.
export type Span = { y: number; x0: number; x1: number };
// One frame. cm: width (front) or depth (side) of each girth measured. at: where it was taken, so the side view can
// measure at the same height (full: share of the torso from shoulder points to hip points; close: cm below the
// shoulder points). cmPerPx: the scale at the torso. top/bottom: the measured area, for the scan animation.
export type Reading = { mode: Mode; cm: Part<number>; at: Part<number>; spans: Part<Span>; cmPerPx: number; shoulderPx: number; top: number; bottom: number };
// What the side view needs from the front view.
export type FrontResult = { mode: Mode; cm: Part<number>; at: Part<number>; cmPerPx: number; shoulderPx: number };

const VISIBLE = 0.5;
const ON = 0.5; // mask value counted as body
const SHOES_AND_HAIR_CM = 2; // the outline includes shoes and hair; the height people enter usually doesn't
// Full mode: where each girth is looked for along the torso, from average body proportions. The waist is the
// narrowest point in its window, chest and hips the widest.
const SEARCH: Record<Girth, { from: number; to: number; pick: "max" | "min" }> = {
  chest: { from: 0.25, to: 0.42, pick: "max" },
  waist: { from: 0.55, to: 0.78, pick: "min" },
  hips: { from: 0.95, to: 1.15, pick: "max" },
};
// Close mode: the chest is the widest point this far below the shoulder points (cm). At least down to `needed` must
// be in the picture (the chest line is usually 13-18 cm below them).
const CLOSE_CHEST_CM = { from: 11, to: 22, needed: 16 };
const IRIS_MM = 11.7;
const PUPILS_MM = 63;
const WEBCAM_FOV_DEG = 65; // typical laptop webcam, horizontal; only used for the small distance correction
const EYES_TO_TORSO_MM = 90; // seated upright, the sides of the chest are about this much farther from the camera
// Torso cross-sections are boxier than an ellipse with the same width and depth, so the ellipse comes out short.
// Factors from average body proportions; tune them against tape-measure tests.
const ROUNDNESS: Record<Girth, number> = { chest: 1.08, waist: 1.03, hips: 1.05 };
// Plausible widths/depths in cm; anything outside is a bad frame.
const PLAUSIBLE: Record<View, [number, number]> = { front: [15, 75], side: [10, 60] };

type Result = { reading: Reading | null; hint: string };
const fail = (hint: string): Result => ({ reading: null, hint });

export type Options = {
  heightCm: number;
  mode?: Mode; // locked after the first good front frame
  front?: FrontResult; // for the side view
  allowClose: boolean; // false when hips are needed
};

// Reads one camera frame. `face` is the face model's landmarks (used for close-up scale), if any.
export function analyse(pose: NormalizedLandmark[] | undefined, face: NormalizedLandmark[] | undefined, mask: Mask, view: View, o: Options): Result {
  if (!pose) return fail("Step into the frame so we can see you");
  const W = mask.width;
  const H = mask.height;
  const pt = (i: number): V => ({ x: pose[i].x * W, y: pose[i].y * H });
  const inFrame = (i: number) => pose[i].visibility > VISIBLE && pose[i].x > 0.02 && pose[i].x < 0.98 && pose[i].y > 0.02 && pose[i].y < 0.98;
  if (!inFrame(11) || !inFrame(12)) return fail("Make sure both shoulders are in view");
  const wholeBody = [0, 23, 24, 27, 28].every((i) => pose[i].visibility > VISIBLE) && pose[0].y > 0.04 && Math.max(pose[27].y, pose[28].y) < 0.95;
  const mode = o.mode ?? (wholeBody || !o.allowClose ? "full" : "close");
  if (mode === "full") return full(pose, pt, mask, view, o);
  return close(pose, face, pt, mask, view, o);
}

function full(pose: NormalizedLandmark[], pt: (i: number) => V, mask: Mask, view: View, o: Options): Result {
  const { width: W, height: H, data: m } = mask;
  const seen = (i: number) => pose[i].visibility > VISIBLE;
  if (![0, 11, 12, 23, 24, 27, 28].every(seen) || pose[0].y < 0.04 || Math.max(pose[27].y, pose[28].y) > 0.95) {
    return fail(o.allowClose ? "Stand back so we can see you from head to feet" : "Stand back so we can see you from head to feet: hips need a full-length view");
  }
  const s = mid(pt(11), pt(12));
  const h = mid(pt(23), pt(24));
  const shoulderPx = dist(pt(11), pt(12));
  const ratio = shoulderPx / (dist(s, h) || 1);
  if (view === "front" && ratio < 0.45) return fail("Face the camera");
  if (view === "side" && ratio > 0.3) return fail("Turn to your side");
  // Feet apart (a stride or lunge) makes the legs part of the hip outline.
  if (view === "front" && dist(pt(27), pt(28)) > 1.6 * dist(pt(23), pt(24))) return fail("Stand up straight with your feet together");

  // The outline's height, head to feet, in a band around the body (ignores anything far to the sides).
  const xs = pose.filter((p) => p.visibility > VISIBLE).map((p) => p.x * W);
  const band: [number, number] = [Math.max(0, Math.floor(Math.min(...xs) - W * 0.08)), Math.min(W - 1, Math.ceil(Math.max(...xs) + W * 0.08))];
  const top = edgeRow(m, W, H, band, 1);
  const bottom = edgeRow(m, W, H, band, -1);
  if (top === null || bottom === null || top < 2 || bottom > H - 3) return fail("Stand back so we can see you from head to feet");
  const cmPerPx = (o.heightCm + SHOES_AND_HAIR_CM) / (bottom - top);

  const arms = view === "front" ? armLines(pt) : [];
  const r: Reading = { mode: "full", cm: {}, at: {}, spans: {}, cmPerPx, shoulderPx, top: top / H, bottom: bottom / H };
  for (const g of GIRTHS) {
    const { from, to, pick } = SEARCH[g];
    const ts = o.front?.at[g] !== undefined ? [o.front.at[g]!] : steps(from, to, 0.01);
    const best = widest(m, W, H, ts.map((t) => ({ at: t, c: lerp(s, h, t) })), pick);
    if (!best) return fail("Hold still while we find your outline");
    if (arms.some((arm) => armInside(arm, best.c.y, best.x0, best.x1))) return fail("Hold your arms out a little, away from your body");
    record(r, g, best, cmPerPx, W, H);
  }
  return check(r, view);
}

function close(pose: NormalizedLandmark[], face: NormalizedLandmark[] | undefined, pt: (i: number) => V, mask: Mask, view: View, o: Options): Result {
  const { width: W, height: H, data: m } = mask;
  const [a, b] = pt(11).x < pt(12).x ? [pt(11), pt(12)] : [pt(12), pt(11)];
  const s = mid(a, b);
  const shoulderPx = dist(a, b);
  let cmPerPx: number;
  let down: V;
  if (view === "front") {
    if (!face) return fail("Look at the camera so we can see your eyes");
    const scale = eyeScale(face, W, H);
    if (!scale) return fail("Look straight at the camera (take off glasses if you wear them)");
    if (scale.distanceCm < 35) return fail("Move back a little");
    if (Math.abs(pt(0).x - s.x) > 0.18 * shoulderPx) return fail("Face the camera");
    cmPerPx = scale.cmPerPx;
    const across = norm({ x: b.x - a.x, y: b.y - a.y });
    down = { x: -across.y, y: across.x };
  } else {
    if (!o.front) return fail("Face the camera first");
    if (shoulderPx > 0.4 * o.front.shoulderPx) return fail("Turn sideways in your chair");
    // Turning in a chair keeps you about the same distance from the camera, so the front view's scale still applies.
    cmPerPx = o.front.cmPerPx;
    down = { x: 0, y: 1 };
  }
  const offsets = o.front?.at.chest !== undefined ? [o.front.at.chest] : steps(CLOSE_CHEST_CM.from, CLOSE_CHEST_CM.to, 0.5);
  const at = (cm: number) => ({ at: cm, c: { x: s.x + (down.x * cm) / cmPerPx, y: s.y + (down.y * cm) / cmPerPx } });
  // Use the rows that are in the picture, as long as they reach far enough down to include the chest line.
  const rows = offsets.map(at).filter((r) => r.c.y <= H - 3);
  const lowest = o.front?.at.chest ?? CLOSE_CHEST_CM.needed;
  if (at(lowest).c.y > H - 3 || !rows.length) return fail("Sit back a little so we can see your chest");
  const best = widest(m, W, H, rows, "max");
  if (!best) return fail("Hold still while we find your outline");
  if (view === "front" && armLines(pt).some((arm) => armInside(arm, best.c.y, best.x0, best.x1))) return fail("Raise your arms out to the sides");
  const r: Reading = { mode: "close", cm: {}, at: {}, spans: {}, cmPerPx, shoulderPx, top: 0, bottom: Math.min(1, (best.c.y + H * 0.12) / H) };
  record(r, "chest", best, cmPerPx, W, H);
  return check(r, view);
}

// Scale from the eyes: cm per pixel at the torso, and the camera distance. Null when the eye readings disagree
// (glasses, a turned head or a bad read).
export function eyeScale(face: NormalizedLandmark[], W: number, H: number): { cmPerPx: number; distanceCm: number } | null {
  if (face.length < 478) return null; // no iris points
  const p = (i: number): V => ({ x: face[i].x * W, y: face[i].y * H });
  // Iris centres are points 468 and 473; the four points after each are its edge (right, top, left, bottom).
  const iris = (c: number) => (dist(p(c + 1), p(c + 3)) + dist(p(c + 2), p(c + 4))) / 2;
  const irisPx = (iris(468) + iris(473)) / 2;
  const pupilsPx = dist(p(468), p(473));
  if (irisPx < 3 || pupilsPx < 15) return null;
  const byIris = IRIS_MM / irisPx;
  const byPupils = PUPILS_MM / pupilsPx;
  if (Math.abs(byIris - byPupils) / ((byIris + byPupils) / 2) > 0.2) return null;
  const mmPerPx = (byIris + byPupils) / 2;
  const focalPx = W / 2 / Math.tan(((WEBCAM_FOV_DEG / 2) * Math.PI) / 180);
  const eyesMm = focalPx * mmPerPx; // camera distance to the eyes
  return { cmPerPx: (mmPerPx * (eyesMm + EYES_TO_TORSO_MM)) / eyesMm / 10, distanceCm: eyesMm / 10 };
}

function check(r: Reading, view: View): Result {
  const [lo, hi] = PLAUSIBLE[view];
  if (Object.values(r.cm).some((v) => v! < lo || v! > hi)) return fail("Hold still while we find your outline");
  return { reading: r, hint: `Hold still: measuring your ${view}` };
}

function record(r: Reading, g: Girth, best: { at: number; c: V; x0: number; x1: number }, cmPerPx: number, W: number, H: number) {
  r.cm[g] = (best.x1 - best.x0) * cmPerPx;
  r.at[g] = best.at;
  r.spans[g] = { y: best.c.y / H, x0: best.x0 / W, x1: best.x1 / W };
}

// The widest (or narrowest) body run across the candidate rows.
function widest(m: Float32Array, W: number, H: number, rows: Array<{ at: number; c: V }>, pick: "max" | "min") {
  let best: { at: number; c: V; x0: number; x1: number } | null = null;
  for (const row of rows) {
    const run = rowRun(m, W, H, row.c.y, row.c.x);
    if (!run) continue;
    const w = run.x1 - run.x0;
    if (!best || (pick === "max" ? w > best.x1 - best.x0 : w < best.x1 - best.x0)) best = { ...row, ...run };
  }
  return best;
}

// Collects good frames for one view and gives the median of each measurement.
export class Collector {
  readonly frames: Reading[] = [];
  constructor(readonly need: number) {}
  add(r: Reading) {
    this.frames.push(r);
  }
  get progress() {
    return Math.min(1, this.frames.length / this.need);
  }
  get done() {
    return this.frames.length >= this.need;
  }
  median(): FrontResult {
    const med = (vals: number[]) => {
      const v = [...vals].sort((a, b) => a - b);
      return v[Math.floor(v.length / 2)];
    };
    const cm: Part<number> = {};
    const at: Part<number> = {};
    for (const g of GIRTHS) {
      const have = this.frames.filter((f) => f.cm[g] !== undefined);
      if (!have.length) continue;
      cm[g] = med(have.map((f) => f.cm[g]!));
      at[g] = med(have.map((f) => f.at[g]!));
    }
    return { mode: this.frames[0].mode, cm, at, cmPerPx: med(this.frames.map((f) => f.cmPerPx)), shoulderPx: med(this.frames.map((f) => f.shoulderPx)) };
  }
}

export type Measurements = Part<number> & { confident: boolean; mode: Mode };

// Girth as a share of standing height, across nearly all adults. Outside this, the scan went wrong.
const SHARE_OF_HEIGHT: Record<Girth, [number, number]> = { chest: [0.45, 0.75], waist: [0.36, 0.75], hips: [0.46, 0.78] };

// Girths around the body from front widths and side depths (cm), for every girth measured in both views.
export function girths(front: FrontResult, side: FrontResult, heightCm: number): Measurements {
  const out: Measurements = { confident: true, mode: front.mode };
  for (const g of GIRTHS) {
    const w = front.cm[g];
    const d = side.cm[g];
    if (w === undefined || d === undefined) continue;
    const girth = Math.round(ellipse(w / 2, d / 2) * ROUNDNESS[g]);
    out[g] = girth;
    const ratio = d / w;
    if (ratio < 0.45 || ratio > 1.05) out.confident = false; // bodies aren't shaped like that: likely a bad scan
    const [lo, hi] = SHARE_OF_HEIGHT[g];
    if (girth < lo * heightCm || girth > hi * heightCm) out.confident = false;
  }
  return out;
}

// Ramanujan's approximation for the perimeter of an ellipse with semi-axes a and b.
function ellipse(a: number, b: number) {
  const h = ((a - b) / (a + b)) ** 2;
  return Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
}

// The run of body pixels along row y that contains x (or the nearest body pixel), with sub-pixel edges where the
// mask crosses 0.5.
function rowRun(m: Float32Array, W: number, H: number, y: number, cx: number): { x0: number; x1: number } | null {
  const r = Math.round(y);
  let x = Math.round(cx);
  if (r < 0 || r >= H || x < 0 || x >= W) return null;
  const o = r * W;
  if (m[o + x] < ON) {
    let found = -1;
    for (let d = 1; d < W * 0.05 && found < 0; d++) {
      if (x - d >= 0 && m[o + x - d] >= ON) found = x - d;
      else if (x + d < W && m[o + x + d] >= ON) found = x + d;
    }
    if (found < 0) return null;
    x = found;
  }
  let l = x;
  while (l > 0 && m[o + l - 1] >= ON) l--;
  let rr = x;
  while (rr < W - 1 && m[o + rr + 1] >= ON) rr++;
  const x0 = l > 0 ? l - 1 + (ON - m[o + l - 1]) / (m[o + l] - m[o + l - 1] || 1) : l;
  const x1 = rr < W - 1 ? rr + (m[o + rr] - ON) / (m[o + rr] - m[o + rr + 1] || 1) : rr;
  return { x0, x1 };
}

// The first row from the top (dir 1) or bottom (dir -1) with at least 3 body pixels inside the column band.
function edgeRow(m: Float32Array, W: number, H: number, [a, b]: [number, number], dir: 1 | -1): number | null {
  for (let i = 0; i < H; i++) {
    const r = dir > 0 ? i : H - 1 - i;
    let count = 0;
    for (let x = a; x <= b; x++) if (m[r * W + x] >= ON && ++count >= 3) return r;
  }
  return null;
}

const armLines = (pt: (i: number) => V) => [[11, 13, 15], [12, 14, 16]].map((a) => a.map(pt));

// True when the arm (shoulder, elbow, wrist) hangs down across row y inside the run x0..x1, i.e. it's merged into
// the outline. Segments held out sideways (more across than down) can't run along the body, so they're skipped.
function armInside(arm: V[], y: number, x0: number, x1: number) {
  for (let i = 0; i < arm.length - 1; i++) {
    const [a, b] = [arm[i], arm[i + 1]];
    if ((y - a.y) * (y - b.y) > 0 || Math.abs(b.y - a.y) < Math.abs(b.x - a.x)) continue;
    const x = a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x);
    if (x > x0 - 2 && x < x1 + 2) return true;
  }
  return false;
}

const steps = (from: number, to: number, step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const mid = (a: V, b: V): V => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const dist = (a: V, b: V) => Math.hypot(a.x - b.x, a.y - b.y);
const lerp = (a: V, b: V, t: number): V => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const norm = (a: V): V => {
  const l = Math.hypot(a.x, a.y) || 1;
  return { x: a.x / l, y: a.y / l };
};
