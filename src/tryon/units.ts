// Display helpers for the cm/in switch. Measurements are stored and calculated in cm; the unit only changes text.

export type Unit = "cm" | "in";
export const CM_PER_IN = 2.54;

// A length: whole centimetres, or inches to the nearest half.
export function fmtLen(cm: number, unit: Unit): string {
  return unit === "cm" ? `${Math.round(cm)} cm` : `${Math.round((cm / CM_PER_IN) * 2) / 2} in`;
}

// A difference: "+12 cm", "−4.5 in", "±0 cm".
export function fmtSigned(cm: number, unit: Unit): string {
  const text = fmtLen(Math.abs(cm), unit);
  return `${parseFloat(text) === 0 ? "±" : cm > 0 ? "+" : "−"}${text}`;
}

// A height: "175 cm" or "5′9″".
export function fmtHeight(cm: number, unit: Unit): string {
  if (unit === "cm") return `${Math.round(cm)} cm`;
  const inches = Math.round(cm / CM_PER_IN);
  return `${Math.floor(inches / 12)}′${inches % 12}″`;
}

// Stored cm text -> what the input shows in this unit ("" stays "").
export function cmToInput(cm: string, unit: Unit): string {
  const n = Number(cm);
  if (cm.trim() === "" || !Number.isFinite(n)) return "";
  return String(unit === "cm" ? Math.round(n) : Math.round((n / CM_PER_IN) * 2) / 2);
}

// What the user typed in this unit -> cm text to store ("" for empty or not a number).
export function inputToCm(text: string, unit: Unit): string {
  const n = Number(text);
  if (text.trim() === "" || !Number.isFinite(n)) return "";
  return String(Math.round((unit === "cm" ? n : n * CM_PER_IN) * 10) / 10);
}
