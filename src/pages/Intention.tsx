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
      <header className="coll-head">
        <div>
          <span className="eyebrow">Five colours, five intentions</span>
          <h1>Shop by Intention</h1>
        </div>
        <div>
          <p className="body">Find the colour that reflects your intention.</p>
          <nav className="chips" aria-label="Intentions" style={{ marginTop: 20, marginBottom: 0 }}>
            {COLOURS.map((c) => (
              <Link key={c.word} to={`/intention#${c.word.toLowerCase()}`} className="chip">
                <span className="dot inline" style={{ background: c.bg }} /> {c.word}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {COLOURS.map((c, i) => {
        const pieces = products.filter((p) => p.colours.includes(c.name));
        return (
          <section key={c.word} id={c.word.toLowerCase()} className={`section anchor ${i % 2 ? "sand" : ""}`}>
            <div className="wrap intention-page">
              <IntentionCard c={c} />
              <div>
                <div className="section-head">
                  <div>
                    <span className="eyebrow">{c.name}</span>
                    <h2>{c.word}</h2>
                    <p className="intent-line" style={{ margin: 0 }}>{c.line}</p>
                  </div>
                  <Link to={`/shop?intention=${encodeURIComponent(c.word)}`} className="link-cta">
                    All {pieces.length} in {c.name}
                  </Link>
                </div>
                <div className="grid-3 scroll-m">
                  {pieces.slice(0, 3).map((p) => <ProductCard key={p.id} p={p} colour={c.name} swatches />)}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
