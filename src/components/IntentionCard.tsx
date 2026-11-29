import { Link } from "react-router-dom";
import { COLOURS } from "../data";

// The intention leads, its colour sits underneath. The whole card opens the shop filtered to that intention.
export default function IntentionCard({ c }: { c: (typeof COLOURS)[number] }) {
  return (
    <Link to={`/shop?intention=${encodeURIComponent(c.word)}`} className="colour-card">
      <img src={c.img} alt={c.alt} loading="lazy" />
      <div className="colour-panel" style={{ background: c.bg, color: c.fg }}>
        <div className="display intention-name">{c.word}</div>
        <div>{c.name}</div>
        <span className="underline">Shop {c.word.toLowerCase()}</span>
      </div>
    </Link>
  );
}
