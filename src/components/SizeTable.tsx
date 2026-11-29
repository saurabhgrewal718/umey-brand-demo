import { LEGGINGS_SIZES, TEE_SIZES, TryOnKind } from "../data";
import { fmtLen, Unit } from "../tryon/units";

// The size chart for tops or bottoms, straight from the size data (demo values until the tech packs arrive).
export default function SizeTable({ kind, unit = "cm" }: { kind: TryOnKind; unit?: Unit }) {
  const cols: [string, (size: string) => number][] =
    kind === "tee"
      ? [
          ["Chest", (s) => TEE_SIZES[s].chest * 2],
          ["Length", (s) => TEE_SIZES[s].length],
          ["Shoulders", (s) => TEE_SIZES[s].shoulder],
          ["Sleeve", (s) => TEE_SIZES[s].sleeve],
        ]
      : [
          ["Waist", (s) => LEGGINGS_SIZES[s].waist],
          ["Hips", (s) => LEGGINGS_SIZES[s].hip],
          ["Inseam", (s) => LEGGINGS_SIZES[s].inseam],
        ];
  const sizes = Object.keys(kind === "tee" ? TEE_SIZES : LEGGINGS_SIZES);

  return (
    <div className="size-table-wrap">
      <table className="size-table">
        <caption className="sr">{kind === "tee" ? "Tops" : "Bottoms"} size chart</caption>
        <thead>
          <tr>
            <th scope="col">Size</th>
            {cols.map(([label]) => <th key={label} scope="col">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {sizes.map((s) => (
            <tr key={s}>
              <th scope="row">{s}</th>
              {cols.map(([label, get]) => <td key={label}>{fmtLen(get(s), unit)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
