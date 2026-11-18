import { Link } from "react-router-dom";
import { Product, COLOUR_HEX, money } from "../data";

export default function ProductCard({ p, swatches = false }: { p: Product; swatches?: boolean }) {
  return (
    <Link to={`/product/${p.id}`} className="card">
      <div className="card-img">
        <img src={p.images[0]} alt={p.alt} loading="lazy" />
        {p.badge && <span className="badge">{p.badge}</span>}
      </div>
      <div className="card-name">{p.name}</div>
      <div className="muted">{money(p.price)}</div>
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
