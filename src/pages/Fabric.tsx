import { Link, useParams } from "react-router-dom";
import { FABRICS, products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Fabric() {
  const { slug } = useParams();
  const f = FABRICS.find((x) => x.slug === slug);

  if (!f) {
    return (
      <section className="section center">
        <h1>Fabric not found</h1>
        <Link to="/shop" className="btn-pill dark">Shop</Link>
      </section>
    );
  }

  const used = products.filter((p) => p.fabric === f.name);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <span className="ink">Fabrics</span> / <span className="ink">{f.name}</span>
      </div>
      <section className="section two-col center-y" style={{ paddingTop: 24 }}>
        <div className="ratio34 max640"><img src={f.img} alt={f.alt} /></div>
        <div>
          <h1>{f.name}</h1>
          <p className="body">{f.text}</p>
          <p className="body">{f.long}</p>
          <div className="chips" style={{ marginTop: 24 }}>
            {FABRICS.map((x) => (
              <Link key={x.slug} to={`/fabric/${x.slug}`} className={`chip ${x.slug === f.slug ? "on" : ""}`}>{x.name}</Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section sand">
        <h2>Made with {f.name}</h2>
        <div className="scroll-m grid-4">
          {used.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </>
  );
}
