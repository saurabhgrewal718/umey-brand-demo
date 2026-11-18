import { LEGGINGS_SIZES, TEE_SIZES, type TryOnKind } from "../data";
import type { Pt } from "./pose";
import { fmtLen, type Unit } from "./units";

// Garment outlines from the size chart, placed on the body from pose points, in canvas pixels.
// A tee's width is your own front width plus the share of its extra room that shows from the front, so the gap
// between your body and an outline is the room that size gives you, and a size that's too small sits inside your
// outline. Approximate on camera; the numbers in the size table are exact.

export type V = { x: number; y: number };
const add = (a: V, b: V): V => ({ x: a.x + b.x, y: a.y + b.y });
const sub = (a: V, b: V): V => ({ x: a.x - b.x, y: a.y - b.y });
const mul = (a: V, k: number): V => ({ x: a.x * k, y: a.y * k });
const len = (a: V) => Math.hypot(a.x, a.y);
const norm = (a: V) => mul(a, 1 / (len(a) || 1));
const mid = (a: V, b: V): V => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const dot = (a: V, b: V) => a.x * b.x + a.y * b.y;
const lerp = (a: V, b: V, t: number) => add(a, mul(sub(b, a), t));

// Body rules of thumb, in cm.
const TORSO_SHARE = 0.3; // shoulder joints to hip joints is about 30% of standing height
const SHOULDER_SHARE = 0.2; // shoulder joint to shoulder joint is about 20% of standing height
const NECK_RISE = 10; // the base of the neck sits ~10 cm above MediaPipe's shoulder points
const CROTCH_DROP = 9; // the crotch sits ~9 cm below the hip joints
const WAIST_RISE = 10; // high-rise waistband, above the hip joints
const TORSO_WRAP = 0.36; // circumference -> visible front width of a torso
const ROOM_SHOWS = 0.38; // share of a garment's extra room (around the body) that shows as extra width from the front
const LEG_WRAP = 1 / Math.PI; // circumference -> visible front width of a leg

// Tee shape, in cm.
const NECK_WIDTH = 19;
const NECK_DROP = 9;
const SHOULDER_SLOPE = 4;

export type Body = { pts: Pt[]; k: number; down: V; right: V; shoulderMid: V; hipMid: V };

// Body axes and scale. k is pixels per cm, from the torso length in the image and the user's height.
export function bodyFrom(pts: Pt[], heightCm: number): Body {
  const shoulderMid = mid(pts[11], pts[12]);
  const hipMid = mid(pts[23], pts[24]);
  const torso = sub(hipMid, shoulderMid);
  const down = norm(torso);
  return { pts, k: len(torso) / (TORSO_SHARE * heightCm), down, right: { x: down.y, y: -down.x }, shoulderMid, hipMid };
}

// The same from the shoulders alone (hips out of view), scaled by shoulder width: the width measured earlier in a
// full view if there was one, otherwise the rule of thumb. Hips are placed where the torso length says they'd be.
export function bodyFromShoulders(pts: Pt[], heightCm: number, shoulderCm?: number): Body {
  const [a, b] = pts[11].x < pts[12].x ? [pts[11], pts[12]] : [pts[12], pts[11]];
  const across = sub(b, a);
  const right = norm(across);
  const down = { x: -right.y, y: right.x };
  const k = len(across) / (shoulderCm ?? SHOULDER_SHARE * heightCm);
  const shoulderMid = mid(a, b);
  return { pts, k, down, right, shoulderMid, hipMid: add(shoulderMid, mul(down, TORSO_SHARE * heightCm * k)) };
}

// Distance between the shoulder points, in cm, as measured in a full view.
export const shoulderSpanCm = (b: Body) => len(sub(b.pts[11], b.pts[12])) / b.k;

// polys: closed shapes whose union is the garment. hemLeft/hemRight: the hem's outer corners, for labels.
export type Outline = { polys: V[][]; hemLeft: V; hemRight: V };

// bodyCm is the user's chest (tees) or hips (leggings).
export function garmentOutline(kind: TryOnKind, b: Body, size: string, bodyCm: number): Outline {
  return kind === "tee" ? teeOutline(b, size, bodyCm) : leggingsOutline(b, size);
}

// Where this size ends on this body, in words.
export function hemText(kind: TryOnKind, b: Body, size: string, unit: Unit): string {
  if (kind === "tee") {
    const hem = Math.round((TEE_SIZES[size] ?? TEE_SIZES.M).length - NECK_RISE - len(sub(b.hipMid, b.shoulderMid)) / b.k);
    return `hem about ${fmtLen(Math.abs(hem), unit)} ${hem >= 0 ? "below" : "above"} your hips`;
  }
  const leg = (h: number, kn: number, an: number) => len(sub(b.pts[kn], b.pts[h])) + len(sub(b.pts[an], b.pts[kn]));
  const yourLeg = (leg(23, 25, 27) + leg(24, 26, 28)) / 2 / b.k;
  const extra = Math.round((LEGGINGS_SIZES[size] ?? LEGGINGS_SIZES.M).inseam + CROTCH_DROP - yourLeg);
  if (extra < -2) return `ends about ${fmtLen(-extra, unit)} above your ankles`;
  if (extra > 4) return `about ${fmtLen(extra, unit)} extra gathers at the ankle`;
  return "reaches your ankles";
}

function teeOutline(b: Body, size: string, chestCm: number): Outline {
  const s = TEE_SIZES[size] ?? TEE_SIZES.M;
  const { k } = b;
  // Garment space: origin at the centre of the neckline at shoulder-seam height, x to the right, y down, in cm.
  const origin = add(b.shoulderMid, mul(b.down, -NECK_RISE * k));
  const at = (x: number, y: number) => add(origin, add(mul(b.right, x * k), mul(b.down, y * k)));
  const chest = chestCm * TORSO_WRAP + (2 * s.chest - chestCm) * ROOM_SHOWS;
  const armpitY = SHOULDER_SLOPE + s.chest * 0.42;

  // Sleeves follow the upper arms.
  const sleeves = [-1, 1].map((side) => {
    const seam = at((side * s.shoulder) / 2, SHOULDER_SLOPE);
    const armpit = at((side * chest) / 2, armpitY);
    const arm = armOnSide(b, side);
    const elbow = b.pts[arm.elbow];
    const axis = elbow.v > 0.5 ? norm(sub(elbow, b.pts[arm.shoulder])) : norm(add(b.down, mul(b.right, side * 0.7)));
    const end = add(mid(seam, armpit), mul(axis, s.sleeve * k));
    let n = { x: -axis.y, y: axis.x };
    if (dot(n, sub(seam, armpit)) < 0) n = mul(n, -1);
    const half = (s.sleeveOpening * 0.88 * k) / 2;
    // The root reaches 3 cm into the body, so sleeve and body overlap instead of sharing an edge (which leaves a
    // faint anti-aliasing line inside the outline).
    const seamIn = at(side * (s.shoulder / 2 - 3), SHOULDER_SLOPE + 1);
    const armpitIn = at(side * (chest / 2 - 3), armpitY);
    return [seamIn, seam, add(end, mul(n, half)), add(end, mul(n, -half)), armpit, armpitIn];
  });

  // Front neckline: quadratic curve from the right neck point, dipping NECK_DROP, to the left one.
  const neck: V[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    neck.push(at((1 - 2 * t) * (NECK_WIDTH / 2), 4 * t * (1 - t) * NECK_DROP));
  }
  const body = [
    at(-s.shoulder / 2, SHOULDER_SLOPE),
    at(-chest / 2, armpitY),
    at(-chest / 2, s.length),
    at(chest / 2, s.length),
    at(chest / 2, armpitY),
    at(s.shoulder / 2, SHOULDER_SLOPE),
    ...neck,
  ];
  return { polys: [...sleeves, body], hemLeft: at(-chest / 2, s.length), hemRight: at(chest / 2, s.length) };
}

function leggingsOutline(b: Body, size: string): Outline {
  const s = LEGGINGS_SIZES[size] ?? LEGGINGS_SIZES.M;
  const { k } = b;
  const across = (c: V, cm: number) => add(c, mul(b.right, (cm / 2) * k)); // cm is a full width, centred on c
  const waist = add(b.hipMid, mul(b.down, -WAIST_RISE * k));
  const crotch = add(b.hipMid, mul(b.down, CROTCH_DROP * k));
  const waistW = s.waist * TORSO_WRAP;
  const hipW = s.hip * TORSO_WRAP;
  const polys: V[][] = [[across(waist, -waistW), across(waist, waistW), across(b.hipMid, hipW), crotch, across(b.hipMid, -hipW)]];
  const legLength = (s.inseam + CROTCH_DROP) * k; // measured from the hip joint
  const ends: V[] = [];
  for (const idx of [[23, 25, 27], [24, 26, 28]]) {
    const joints = idx.map((i) => b.pts[i]);
    const widths = [s.thigh, s.knee, s.ankle].map((c) => c * LEG_WRAP * k);
    let left = legLength;
    let end: V = joints[0];
    for (let i = 0; i < 2 && left > 0; i++) {
      const seg = len(sub(joints[i + 1], joints[i])) || 1;
      // Extra length on a short leg runs a little past the ankle instead of stopping at it.
      const t = Math.min(left, i === 1 ? seg + 3 * k : seg) / seg;
      end = lerp(joints[i], joints[i + 1], t);
      polys.push(tube(joints[i], end, widths[i], widths[i] + (widths[i + 1] - widths[i]) * Math.min(t, 1)));
      left -= seg;
    }
    ends.push(end);
  }
  const [hemLeft, hemRight] = ends[0].x < ends[1].x ? ends : [ends[1], ends[0]];
  return { polys, hemLeft, hemRight };
}

// Quad around the segment a-b, wa wide at a and wb wide at b, overlapping its neighbours so knees don't show a gap.
function tube(a: V, b: V, wa: number, wb: number): V[] {
  const d = norm(sub(b, a));
  const n = { x: -d.y, y: d.x };
  const ext = mul(d, wa * 0.15);
  return [add(sub(a, ext), mul(n, wa / 2)), add(add(b, ext), mul(n, wb / 2)), add(add(b, ext), mul(n, -wb / 2)), add(sub(a, ext), mul(n, -wa / 2))];
}

// The shoulder/elbow landmarks on the given side of the image (-1 left, 1 right).
function armOnSide(b: Body, side: number) {
  return (dot(sub(b.pts[11], b.shoulderMid), b.right) > 0) === (side > 0) ? { shoulder: 11, elbow: 13 } : { shoulder: 12, elbow: 14 };
}
