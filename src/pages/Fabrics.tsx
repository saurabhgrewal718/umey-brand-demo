import { Link } from "react-router-dom";
import { FABRICS, products } from "../data";
import FabricImage from "../components/FabricImage";

// Our Fabrics: what each material is, its properties and why it was chosen. Copy comes from the brand deck and is not verified yet.
export default function Fabrics() {
  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/philosophy">Our Philosophy</Link> / <span className="ink">Our Fabrics</span>
      </div>
      <section className="section tight">
        <h1>Our Fabrics</h1>
        <p className="body">Thoughtfully selected materials, combining comfort, performance and responsible design. Every detail serves a purpose.</p>
        <div className="chips" style={{ marginTop: 24, marginBottom: 0 }}>
          {FABRICS.map((f) => (
            <Link key={f.slug} to={`/fabrics#${f.slug}`} className="chip">{f.name}</Link>
          ))}
        </div>
      </section>
      <div className="demo-banner">Demo note: fabric specifications and sustainability claims are provisional and must be verified before launch.</div>

      {FABRICS.map((f, i) => {
        const count = products.filter((p) => p.fabric === f.name).length;
        return (
          <section key={f.slug} id={f.slug} className={`section two-col center-y anchor fabric-row ${i % 2 ? "sand flip" : ""}`}>
            <div className="ratio34 max640"><FabricImage f={f} /></div>
            <div>
              <h2>{f.name}</h2>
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
              <Link to={`/shop?fabric=${encodeURIComponent(f.name)}`} className="btn-pill outline">
                Shop {count} {count === 1 ? "piece" : "pieces"} in {f.name}
              </Link>
            </div>
          </section>
        );
      })}
    </>
  );
}
