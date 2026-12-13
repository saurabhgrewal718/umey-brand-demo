import { ReactNode, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ACTIVITIES, CATEGORIES, COLOURS, COLOUR_WORD, FABRIC_NAMES, SIZES, intentionByWord, products } from "../data";
import { useI18n } from "../i18n";
import { img } from "../images";
import ProductCard from "../components/ProductCard";

const FOR = ["Women", "Men"] as const;
const ACTIVITY_NOUN: Record<string, string> = { Run: "running", "Court Sports": "court sports", Yoga: "yoga", Lounge: "lounging", Train: "training" };

export default function Shop() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const forWho = FOR.find((f) => f === params.get("for")) ?? "";
  const activity = ACTIVITIES.find((a) => a.name === params.get("activity"));
  const intention = intentionByWord(params.get("intention") ?? "");
  const cat = params.get("cat") ?? "";
  const fabric = params.get("fabric") ?? "";
  const q = (params.get("q") ?? "").toLowerCase();
  const [size, setSize] = useState("");
  const [sort, setSort] = useState("featured");

  // The first collection is small, so every matching product is shown at once (no "Load more").
  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (!forWho || p.for.includes(forWho)) &&
        (!activity || p.activities.includes(activity.name)) &&
        (!intention || p.colours.includes(intention.name)) &&
        (!cat || p.category === cat) &&
        (!fabric || p.fabric === fabric) &&
        (!size || p.sizes.includes(size)) &&
        (!q || [p.name, p.category, p.fabric, ...p.colours, ...p.colours.map((c) => COLOUR_WORD[c])].some((x) => x.toLowerCase().includes(q)))
    );
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [forWho, activity, intention, cat, fabric, size, sort, q]);

  const setParam = (key: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(key, v);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const anyFilter = !!(forWho || activity || intention || cat || fabric || size || q);
  const clearAll = () => {
    setSize("");
    setParams({}, { replace: true });
  };

  // The page is named after the most specific choice; "Women" or "Men" sits above it when both apply.
  const title = intention?.word || activity?.name || cat || forWho || t("Shop All");
  const eyebrow = forWho && title !== forWho ? forWho : intention ? intention.name : activity ? "Find your rhythm" : "The collection";
  const intro = intention
    ? `${intention.line} Every piece available in ${intention.name}.`
    : activity
      ? `${activity.line}. The pieces in the collection made for ${ACTIVITY_NOUN[activity.name] ?? activity.name.toLowerCase()}.`
      : "Designed for the body. Aligned with the mind. Every piece in the first Umey collection.";

  // One editorial moment in the grid: the intention you came from, or the fabric story.
  const tile: ReactNode = intention ? (
    <div key="tile" className="editorial-tile" style={{ background: intention.bg }}>
      <img src={forWho === "Men" ? intention.imgMen : intention.img} alt="" loading="lazy" style={{ objectPosition: intention.pos }} />
      <div>
        <span className="eyebrow light">{intention.name}</span>
        <h2>{intention.line}</h2>
        <Link to="/intention" className="link-cta on-dark">{t("All intentions")}</Link>
      </div>
    </div>
  ) : (
    <div key="tile" className="editorial-tile">
      <img src={img.fabricMicrofiber} alt="" loading="lazy" />
      <div>
        <span className="eyebrow light">Made with intention</span>
        <h2>Five fabrics, each chosen for how it moves.</h2>
        <Link to="/fabrics" className="link-cta on-dark">{t("Our Fabrics")}</Link>
      </div>
    </div>
  );
  const cells: ReactNode[] = list.map((p) => <ProductCard key={p.id} p={p} swatches colour={intention?.name} />);
  if (list.length >= 4) cells.splice(4, 0, tile);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/shop">{t("Shop All")}</Link>
        {intention && <> / <Link to="/intention">{t("Shop by Intention")}</Link></>}
        {anyFilter && title !== t("Shop All") && <> / <span className="ink">{title}</span></>}
      </div>
      <header className="coll-head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
        <div>
          <p className="body">{intro}</p>
          {q && (
            <p className="muted small" style={{ marginTop: 12 }}>
              Results for “{params.get("q")}” · <button className="link-btn underline small" onClick={() => setParam("q", "")}>Clear search</button>
            </p>
          )}
        </div>
      </header>

      <section className="filters" aria-label="Filters">
        <div className="filter-group">
          <label className="sr" htmlFor="f-for">Women or men</label>
          <select id="f-for" className={forWho ? "on" : ""} value={forWho} onChange={(e) => setParam("for", e.target.value)}>
            <option value="">Women & Men</option>
            {FOR.map((f) => <option key={f} value={f}>{t(f)}</option>)}
          </select>
          <label className="sr" htmlFor="f-act">Activity</label>
          <select id="f-act" className={activity ? "on" : ""} value={activity?.name ?? ""} onChange={(e) => setParam("activity", e.target.value)}>
            <option value="">Activity</option>
            {ACTIVITIES.map((a) => <option key={a.name}>{a.name}</option>)}
          </select>
          <label className="sr" htmlFor="f-int">Intention</label>
          <select id="f-int" className={intention ? "on" : ""} value={intention?.word ?? ""} onChange={(e) => setParam("intention", e.target.value)}>
            <option value="">Intention</option>
            {COLOURS.map((c) => <option key={c.word} value={c.word}>{c.word} · {c.name}</option>)}
          </select>
          <label className="sr" htmlFor="f-cat">Category</label>
          <select id="f-cat" className={cat ? "on" : ""} value={cat} onChange={(e) => setParam("cat", e.target.value)}>
            <option value="">Category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="sr" htmlFor="f-fab">Fabric</label>
          <select id="f-fab" className={fabric ? "on" : ""} value={fabric} onChange={(e) => setParam("fabric", e.target.value)}>
            <option value="">Fabric</option>
            {FABRIC_NAMES.map((f) => <option key={f}>{f}</option>)}
          </select>
          <label className="sr" htmlFor="f-size">Size</label>
          <select id="f-size" className={size ? "on" : ""} value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Size</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {anyFilter && <button className="link-btn underline small" onClick={clearAll}>Clear all</button>}
        </div>
        <div className="filter-group">
          <span className="muted small tabular">{list.length} {list.length === 1 ? "piece" : "pieces"}</span>
          <label className="sr" htmlFor="f-sort">Sort</label>
          <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          {list.length === 0 ? (
            <div className="empty">
              <h2 className="h3">Nothing matches all of these yet.</h2>
              <p className="body body-c">The first collection is small and growing. Remove a filter, or start with the piece everyone asks about.</p>
              <div className="hero-actions" style={{ justifyContent: "center", marginTop: 24 }}>
                <button className="btn dark" onClick={clearAll}>Clear all filters</button>
                <Link to="/product/1" className="link-cta">Umey T-shirt</Link>
              </div>
            </div>
          ) : (
            <div className="grid-products">{cells}</div>
          )}
        </div>
      </section>
    </>
  );
}
