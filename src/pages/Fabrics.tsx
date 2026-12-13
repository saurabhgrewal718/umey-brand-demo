import { Link } from "react-router-dom";
import { FABRICS, products } from "../data";
import FabricImage from "../components/FabricImage";

// Our Fabrics: what each material is, its properties and why it was chosen. Names and one-liners from umey.world; the rest is not verified yet.
export default function Fabrics() {
  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/philosophy">Umey World</Link> / <span className="ink">Our Fabrics</span>
      </div>
      <header className="coll-head">
        <div>
          <span className="eyebrow">Made with intention</span>
          <h1>Our Fabrics</h1>
        </div>
        <div>
          <p className="body">Thoughtfully selected materials, combining comfort, performance and responsible design. Every detail serves a purpose.</p>
          <nav className="chips" aria-label="Fabrics" style={{ marginTop: 20, marginBottom: 0 }}>
            {FABRICS.map((f) => (
              <Link key={f.slug} to={`/fabrics#${f.slug}`} className="chip">{f.name}</Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="demo-banner">Demo note: fabric specifications and sustainability claims are provisional and must be verified before launch.</div>

      {FABRICS.map((f, i) => {
        const count = products.filter((p) => p.fabric === f.name).length;
        return (
          <section key={f.slug} id={f.slug} className={`section anchor ${i % 2 ? "sand" : ""}`}>
            <div className={`wrap two-col center-y fabric-row ${i % 2 ? "flip" : ""}`}>
              <div className="ratio11 max640"><FabricImage f={f} /></div>
              <div>
                <span className="eyebrow">{String(i + 1).padStart(2, "0")} / {String(FABRICS.length).padStart(2, "0")}</span>
                <h2>{f.name}</h2>
                <p className="intent-line" style={{ marginBottom: 16 }}>{f.text}</p>
                <p className="body">{f.why}</p>
                <dl className="specs">
                  <div><dt>Composition</dt><dd>{f.composition}</dd></div>
                  <div>
                    <dt>Properties</dt>
                    <dd>
                      <ul className="list">{f.properties.map((x) => <li key={x}>{x}</li>)}</ul>
                    </dd>
                  </div>
                  <div><dt>Care</dt><dd>[Care instructions]</dd></div>
                </dl>
                {count > 0 ? (
                  <Link to={`/shop?fabric=${encodeURIComponent(f.name)}`} className="btn outline">
                    Shop {count} {count === 1 ? "piece" : "pieces"}
                  </Link>
                ) : (
                  <span className="muted small">Coming to the collection soon.</span>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
