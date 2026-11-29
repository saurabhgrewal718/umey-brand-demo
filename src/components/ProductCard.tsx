import { Link } from "react-router-dom";
import { Product, COLOUR_HEX, money } from "../data";

// `colour` opens the product with that colour selected; `note` is a short line under the price (e.g. which cart item it matches).
export default function ProductCard({ p, swatches = false, colour, note }: { p: Product; swatches?: boolean; colour?: string; note?: string }) {
  return (
    <Link to={`/product/${p.id}${colour ? `?colour=${encodeURIComponent(colour)}` : ""}`} className="card">
      <div className="card-img">
        <img src={p.images[0]} alt={p.alt} loading="lazy" />
        {p.badge && <span className="badge">{p.badge}</span>}
      </div>
      <div className="card-name">{p.name}</div>
      <div className="muted">{money(p.price)}</div>
      {note && <div className="card-note">{note}</div>}
      {swatches && (
        <div className="dots">
          {p.colours.slice(0, 4).map((c) => (
            <span key={c} className="dot" style={{ background: COLOUR_HEX[c] }} title={c} />
          ))}
        </div>
      )}
    </Link>
  );
}
