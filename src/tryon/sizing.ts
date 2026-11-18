import { LEGGINGS_SIZES, SIZES, TEE_FIT, TEE_SIZES, type TryOnKind } from "../data";
import { fmtLen, fmtSigned, type Unit } from "./units";

// Size recommendation from the user's body measurement and the size charts in data.ts.
// Tees are sized on chest, leggings on hips. All maths is in cm; `unit` only changes how the text reads.

export type Measure = { key: "chest" | "hips"; label: string; how: string; min: number; max: number };
export const MEASURE: Record<TryOnKind, Measure> = {
  tee: { key: "chest", label: "Chest", how: "Measure around the fullest part of your chest, under your arms.", min: 60, max: 160 },
  leggings: { key: "hips", label: "Hips", how: "Measure around the fullest part of your hips.", min: 60, max: 170 },
};

export type SizeFit = { size: string; label: string; detail: string; warn: boolean; score: number };

// How one size fits a body measurement (chest for tees, hips for leggings), in cm. Lower score = better fit.
export function sizeFit(kind: TryOnKind, size: string, bodyCm: number, unit: Unit = "cm"): SizeFit {
  if (kind === "tee") {
    const ease = Math.round(2 * (TEE_SIZES[size] ?? TEE_SIZES.M).chest - bodyCm);
    const label =
      ease < 0 ? "Too small" : ease < TEE_FIT.minEase ? "Tight" : ease < 10 ? "Fitted" : ease < 18 ? "Relaxed" : ease < 26 ? "Oversized" : "Too big";
    const detail = ease < 0 ? `${fmtLen(-ease, unit)} smaller than your chest` : `${fmtLen(ease, unit)} room around your chest`;
    // Anything tighter than the minimum ranks below every size that fits; otherwise closest to the intended cut wins.
    const score = ease < TEE_FIT.minEase ? 1000 - ease : Math.abs(ease - TEE_FIT.idealEase);
    return { size, label, detail, warn: label.startsWith("Too"), score };
  }
  const madeFor = (LEGGINGS_SIZES[size] ?? LEGGINGS_SIZES.M).hip;
  const diff = Math.round(bodyCm - madeFor);
  const label = diff > 6 ? "Too small" : diff > 3 ? "Tight" : diff >= -3 ? "Good fit" : diff >= -6 ? "Loose" : "Too big";
  return { size, label, detail: `made for ${fmtLen(madeFor, unit)} hips`, warn: label.startsWith("Too"), score: Math.abs(diff) };
}

export const recommendedSize = (kind: TryOnKind, bodyCm: number) =>
  SIZES.map((s) => sizeFit(kind, s, bodyCm)).reduce((best, f) => (f.score < best.score ? f : best)).size;

// The size table: garment measurements and how each size sits on you.
export const TABLE_HEAD: Record<TryOnKind, string[]> = {
  tee: ["Chest", "Room on you", "Length"],
  leggings: ["Made for hips", "Inseam"],
};
export function sizeRows(kind: TryOnKind, bodyCm: number, unit: Unit) {
  return SIZES.map((size) => {
    const fit = sizeFit(kind, size, bodyCm, unit);
    if (kind === "tee") {
      const s = TEE_SIZES[size];
      return { size, fit, cells: [fmtLen(2 * s.chest, unit), fmtSigned(2 * s.chest - bodyCm, unit), fmtLen(s.length, unit)] };
    }
    const s = LEGGINGS_SIZES[size];
    return { size, fit, cells: [fmtLen(s.hip, unit), fmtLen(s.inseam, unit)] };
  });
}

// "+12 cm chest, +4 cm length": how `size` differs from `ref`.
export function compareText(kind: TryOnKind, size: string, ref: string, unit: Unit) {
  if (kind === "tee") {
    const [a, b] = [TEE_SIZES[size], TEE_SIZES[ref]];
    return `${fmtSigned(2 * (a.chest - b.chest), unit)} chest, ${fmtSigned(a.length - b.length, unit)} length`;
  }
  const [a, b] = [LEGGINGS_SIZES[size], LEGGINGS_SIZES[ref]];
  return `${fmtSigned(a.hip - b.hip, unit)} hips, ${fmtSigned(a.inseam - b.inseam, unit)} length`;
}

// One sentence on why `best` is the recommendation.
export function whyText(kind: TryOnKind, best: string, bodyCm: number, unit: Unit) {
  const fit = sizeFit(kind, best, bodyCm, unit);
  if (fit.warn) return `None of our sizes fits you well. ${best} is the closest: ${fit.detail}.`;
  if (kind === "tee") {
    return `This tee is cut relaxed, with about ${fmtLen(TEE_FIT.idealEase, unit)} of room around the chest. On your ${fmtLen(bodyCm, unit)} chest, ${best} gives you ${fmtLen(2 * TEE_SIZES[best].chest - bodyCm, unit)}.`;
  }
  return `Leggings should match your hips. ${best} is made for ${fmtLen(LEGGINGS_SIZES[best].hip, unit)} hips, the closest to your ${fmtLen(bodyCm, unit)}.`;
}
