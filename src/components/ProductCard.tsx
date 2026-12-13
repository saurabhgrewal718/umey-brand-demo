import { Link } from "react-router-dom";
import { Product, COLOUR_HEX, money } from "../data";
import { useCloset } from "../closet";
import { SaveIcon } from "./icons";

// `colour` opens the product with that colour selected; `note` is a short line under the price (e.g. which cart item it matches).
// Hovering shows the second image. The save button sits beside the link, not inside it, so both stay usable with a keyboard.
export default function ProductCard({ p, swatches = false, colour, note }: { p: Product; swatches?: boolean; colour?: string; note?: string }) {
  const closet = useCloset();
  const saved = closet.has(p.id);
  return (
    <div className="card">
      <Link to={`/product/${p.id}${colour ? `?colour=${encodeURIComponent(colour)}` : ""}`} className="card-link">
        <div className="card-img">
          <img src={p.images[0]} alt={p.alt} loading="lazy" />
          {p.images[1] && <img src={p.images[1]} alt="" loading="lazy" className="alt" />}
          {p.badge && <span className="badge">{p.badge}</span>}
        </div>
        <div className="card-meta">
          <span className="card-name">{p.name}</span>
          <span className="card-price">{money(p.price)}</span>
          {note && <span className="card-note">{note}</span>}
        </div>
      </Link>
      {swatches && (
        <div className="dots" aria-label={`${p.colours.length} colours`}>
          {p.colours.slice(0, 5).map((c) => (
            <span key={c} className="dot" style={{ background: COLOUR_HEX[c] }} title={c} />
          ))}
        </div>
      )}
      <button className={`icon-btn save ${saved ? "on" : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${p.name} from your Umey Closet` : `Save ${p.name} to your Umey Closet`} onClick={() => closet.toggle(p.id)}>
        <SaveIcon />
      </button>
    </div>
  );
}
