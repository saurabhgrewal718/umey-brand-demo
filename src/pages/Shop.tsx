import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, COLOURS, FABRIC_NAMES, SIZES, products } from "../data";
import { useI18n } from "../i18n";
import { img } from "../images";
import ProductCard from "../components/ProductCard";

const PAGE = 6;

export default function Shop() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") ?? "";
  const colour = params.get("colour") ?? "";
  const q = (params.get("q") ?? "").toLowerCase();
  const [size, setSize] = useState("");
  const [fabric, setFabric] = useState("");
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!colour || p.colours.includes(colour)) &&
        (!size || p.sizes.includes(size)) &&
        (!fabric || p.fabric === fabric) &&
        (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q))
    );
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, colour, size, fabric, sort, q]);

  const setParam = (key: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(key, v);
    else next.delete(key);
    setParams(next);
    setShown(PAGE);
  };

  const visible = list.slice(0, shown);
  const rowA = visible.slice(0, 3);
  const rowB = visible.slice(3);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/shop">{t("Shop")}</Link> / <span className="ink">{colour || cat || "All products"}</span>
      </div>
      <section className="section tight">
        <h1>{colour || cat || "All products"}</h1>
        <p className="body">Premium sportswear where performance meets intention, in bamboo, recycled polyester and recycled nylon.</p>
        {q && (
          <p className="muted">
            Results for “{params.get("q")}”{" "}
            <button className="link-btn underline" onClick={() => setParams({})}>Clear</button>
          </p>
        )}
      </section>

      <section className="filters">
        <div className="filter-group">
          <label className="sr" htmlFor="f-cat">Category</label>
          <select id="f-cat" value={cat} onChange={(e) => setParam("cat", e.target.value)}>
            <option value="">Category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="sr" htmlFor="f-size">Size</label>
          <select id="f-size" value={size} onChange={(e) => { setSize(e.target.value); setShown(PAGE); }}>
            <option value="">Size</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <label className="sr" htmlFor="f-col">Colour</label>
          <select id="f-col" value={colour} onChange={(e) => setParam("colour", e.target.value)}>
            <option value="">Colour</option>
            {COLOURS.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
          <label className="sr" htmlFor="f-fab">Fabric</label>
          <select id="f-fab" value={fabric} onChange={(e) => { setFabric(e.target.value); setShown(PAGE); }}>
            <option value="">Fabric</option>
            {FABRIC_NAMES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <span className="muted small">{list.length} products</span>
          <label className="sr" htmlFor="f-sort">Sort</label>
          <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </section>

      <section className="section">
        {list.length === 0 ? (
          <p className="center body body-c">No products match these filters. Remove a filter to see more.</p>
        ) : (
          <>
            <div className="grid-3 grid-products">
              {rowA.map((p) => <ProductCard key={p.id} p={p} swatches />)}
            </div>
            {rowB.length > 0 && (
              <>
                <div className="editorial">
                  <img src={img.waveLounge} alt="A sculpted wave-shaped lounger beside still water" />
                  <div>
                    <h2>Made with tactility, precision and long-term quality.</h2>
                    <p className="body">Close-ups of fabric and material detail guide every piece, from bamboo to recycled performance blends.</p>
                    <Link to="/fabric/bamboo" className="btn-pill outline">Learn about the fabrics</Link>
                  </div>
                </div>
                <div className="grid-3 grid-products">
                  {rowB.map((p) => <ProductCard key={p.id} p={p} swatches />)}
                </div>
              </>
            )}
          </>
        )}
        {list.length > 0 && (
          <div className="center" style={{ marginTop: 56 }}>
            <p className="muted small">Showing {Math.min(shown, list.length)} of {list.length}</p>
            {shown < list.length && (
              <button className="btn-pill outline" onClick={() => setShown((s) => s + PAGE)}>{t("Load more")}</button>
            )}
          </div>
        )}
      </section>
    </>
  );
}
