import { FABRICS } from "../data";

// A fabric's picture. If it is an animation with a still frame, visitors who ask for reduced motion get the still.
export default function FabricImage({ f }: { f: (typeof FABRICS)[number] }) {
  return (
    <picture>
      {f.still && <source srcSet={f.still} media="(prefers-reduced-motion: reduce)" />}
      <img src={f.img} alt={f.alt} loading="lazy" />
    </picture>
  );
}
