import { Link } from "react-router-dom";
import { COLOURS } from "../data";

// The intention leads, its colour sits underneath. The whole card opens the shop filtered to that intention.
export default function IntentionCard({ c }: { c: (typeof COLOURS)[number] }) {
  return (
    <Link to={`/shop?intention=${encodeURIComponent(c.word)}`} className="colour-card">
      <img src={c.img} alt={c.alt} loading="lazy" style={{ objectPosition: c.pos }} />
      <div className="colour-panel" style={{ background: c.bg, color: c.fg }}>
        <span className="intention-name">{c.word}</span>
        <span>{c.name}</span>
        <span className="link-cta" style={{ marginTop: 10 }}>Explore {c.word}</span>
      </div>
    </Link>
  );
}
