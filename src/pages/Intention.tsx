import { Link } from "react-router-dom";
import { COLOURS, products } from "../data";
import ProductCard from "../components/ProductCard";
import IntentionCard from "../components/IntentionCard";

// Shop by Intention: one section per intention, with the pieces available in its colour.
export default function Intention() {
  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <span className="ink">Shop by Intention</span>
      </div>
      <section className="section tight">
        <h1>Shop by Intention</h1>
        <p className="body">Find the colour that reflects your intention.</p>
        <div className="chips" style={{ marginTop: 24, marginBottom: 0 }}>
          {COLOURS.map((c) => (
            <Link key={c.word} to={`/intention#${c.word.toLowerCase()}`} className="chip">
              <span className="dot inline" style={{ background: c.bg }} /> {c.word}
            </Link>
          ))}
        </div>
      </section>

      {COLOURS.map((c, i) => {
        const pieces = products.filter((p) => p.colours.includes(c.name));
        return (
          <section key={c.word} id={c.word.toLowerCase()} className={`section intention anchor ${i % 2 ? "sand" : ""}`}>
            <IntentionCard c={c} />
            <div>
              <div className="row-between">
                <h2>{c.word}</h2>
                <Link to={`/shop?intention=${encodeURIComponent(c.word)}`} className="underline">
                  View all in {c.name} ({pieces.length})
                </Link>
              </div>
              {/* Placeholder until the client writes one line per intention. */}
              <p className="body">[One line on what {c.word.toLowerCase()} means at Umey]</p>
              <div className="scroll-m grid-3">
                {pieces.slice(0, 3).map((p) => <ProductCard key={p.id} p={p} colour={c.name} />)}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
