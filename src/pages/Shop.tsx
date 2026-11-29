import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, COLOURS, COLOUR_WORD, FABRIC_NAMES, SIZES, intentionByWord, products } from "../data";
import { useI18n } from "../i18n";
import { img } from "../images";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") ?? "";
  const intention = intentionByWord(params.get("intention") ?? "");
  const fabric = params.get("fabric") ?? "";
  const q = (params.get("q") ?? "").toLowerCase();
  const [size, setSize] = useState("");
  const [sort, setSort] = useState("featured");

  // The first collection is small, so every matching product is shown at once (no "Load more").
  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!intention || p.colours.includes(intention.name)) &&
        (!size || p.sizes.includes(size)) &&
        (!fabric || p.fabric === fabric) &&
        (!q || [p.name, p.category, p.fabric, ...p.colours, ...p.colours.map((c) => COLOUR_WORD[c])].some((x) => x.toLowerCase().includes(q)))
    );
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, intention, size, fabric, sort, q]);

  const setParam = (key: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(key, v);
    else next.delete(key);
    setParams(next);
  };

  const title = intention?.word || cat || "Shop All";
  const rowA = list.slice(0, 3);
  const rowB = list.slice(3);
  // Opened from an intention, a product starts in that intention's colour.
  const card = (p: (typeof products)[number]) => <ProductCard key={p.id} p={p} swatches colour={intention?.name} />;

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/shop">{t("Shop All")}</Link>
        {intention && <> / <Link to="/intention">{t("Shop by Intention")}</Link></>}
        {(intention || cat) && <> / <span className="ink">{title}</span></>}
      </div>
      <section className="section tight">
        <h1>{title}</h1>
        {intention ? (
          <p className="body">
            <span className="dot inline" style={{ background: intention.bg }} /> Every piece available in {intention.name}.
          </p>
        ) : (
          <p className="body">Explore the Umey collection. Thoughtfully designed sportswear made to move with you.</p>
        )}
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
          <select id="f-size" value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Size</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <label className="sr" htmlFor="f-int">Intention</label>
          <select id="f-int" value={intention?.word ?? ""} onChange={(e) => setParam("intention", e.target.value)}>
            <option value="">Intention</option>
            {COLOURS.map((c) => <option key={c.word} value={c.word}>{c.word} · {c.name}</option>)}
          </select>
          <label className="sr" htmlFor="f-fab">Fabric</label>
          <select id="f-fab" value={fabric} onChange={(e) => setParam("fabric", e.target.value)}>
            <option value="">Fabric</option>
            {FABRIC_NAMES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <span className="muted small">{list.length} {list.length === 1 ? "product" : "products"}</span>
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
            <div className="grid-3 grid-products">{rowA.map(card)}</div>
            {rowB.length > 0 && (
              <>
                <div className="editorial">
                  <img src={img.waveLounge} alt="A sculpted wave-shaped lounger beside still water" />
                  <div>
                    <h2>Made with tactility, precision and long-term quality.</h2>
                    <p className="body">Close-ups of fabric and material detail guide every piece, from bamboo to recycled performance blends.</p>
                    <Link to="/fabrics" className="btn-pill outline">Learn about the fabrics</Link>
                  </div>
                </div>
                <div className="grid-3 grid-products">{rowB.map(card)}</div>
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
