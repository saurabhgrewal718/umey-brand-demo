import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { COLOUR_HEX, COLOUR_WORD, FABRICS, money, pairsFor, products } from "../data";
import { useCart } from "../cart";
import { useCloset } from "../closet";
import { SaveIcon } from "../components/icons";
import { useI18n } from "../i18n";
import Accordion from "../components/Accordion";
import ProductCard from "../components/ProductCard";
import SizeTable from "../components/SizeTable";
import FabricImage from "../components/FabricImage";

// Loaded only when opened, so MediaPipe isn't in the main bundle.
const TryOn = lazy(() => import("../components/TryOn"));

// Remount per product and per requested colour, so the selection never carries over from the previous product.
export default function ProductPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  return <ProductView key={`${id}-${params.get("colour") ?? ""}`} />;
}

function ProductView() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const { add } = useCart();
  const closet = useCloset();
  const { t } = useI18n();
  const nav = useNavigate();
  // ?colour= preselects a colour (links from Shop by Intention and from "Pairs well with").
  const [params] = useSearchParams();
  const asked = params.get("colour") ?? "";
  const [colour, setColour] = useState(p?.colours.includes(asked) ? asked : p?.colours[0] ?? "");
  const [size, setSize] = useState("");
  const [imgIdx, setImgIdx] = useState(0);
  const [error, setError] = useState("");
  const [guide, setGuide] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [buyVisible, setBuyVisible] = useState(true);
  const buyRef = useRef<HTMLDivElement>(null);

  // The mobile buy bar appears only once the main Add to bag button has scrolled out of view.
  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setBuyVisible(e.isIntersecting || e.boundingClientRect.top > window.innerHeight));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!p) {
    return (
      <section className="section notfound">
        <h1>Product not found</h1>
        <Link to="/shop" className="btn dark">{t("Shop All")}</Link>
      </section>
    );
  }

  const addToCart = () => {
    if (!size) {
      setError("Select a size to continue.");
      buyRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add({ pid: p.id, colour, size, qty: 1 });
    nav("/cart");
  };

  // The pieces made to go with this one come first.
  const related = pairsFor([{ pid: p.id, colour }]).map((s) => s.product);
  const fabric = FABRICS.find((f) => f.name === p.fabric);
  // An even number of frames keeps the two-column gallery free of a lonely last image.
  const shots = p.images.slice(0, p.images.length - (p.images.length % 2));
  const saved = closet.has(p.id);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/shop">{t("Shop All")}</Link> / <Link to={`/shop?cat=${encodeURIComponent(p.category)}`}>{p.category}</Link> / <span className="ink">{p.name}</span>
      </div>

      <section className="pdp">
        <div className="gallery-wrap">
          <div
            className="gallery"
            onScroll={(e) => {
              const el = e.currentTarget;
              setImgIdx(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {shots.map((src, i) => (
              <div key={i} className="ratio45">
                <img src={src} alt={i === 0 ? p.alt : `${p.name}, image ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
          <span className="gallery-count" aria-hidden="true">{imgIdx + 1} / {shots.length}</span>
        </div>

        <div className="buybox">
          <div>
            <span className="eyebrow">{p.category} · {p.fabric}</span>
            <h1>{p.name}</h1>
            <div className="price">{money(p.price)}</div>
          </div>
          <p className="body">[Short product description, two or three lines]</p>

          <div>
            <div className="label"><span>Colour: <b>{colour}</b></span><span className="muted">{COLOUR_WORD[colour]}</span></div>
            <div className="swatches">
              {p.colours.map((c) => (
                <button key={c} aria-label={`${c}, ${COLOUR_WORD[c]}`} title={`${c} · ${COLOUR_WORD[c]}`} aria-pressed={colour === c} className={`swatch ${colour === c ? "on" : ""}`} style={{ background: COLOUR_HEX[c] }} onClick={() => setColour(c)} />
              ))}
            </div>
          </div>

          <div ref={buyRef}>
            <div className="label">
              <span>Size{size && <>: <b>{size}</b></>}</span>
              <button className="link-btn underline" onClick={() => setGuide((g) => !g)} aria-expanded={guide}>{t("Size guide")}</button>
            </div>
            <div className="sizes" role="group" aria-label="Size">
              {p.sizes.map((s) => (
                <button key={s} className={`size ${size === s ? "on" : ""}`} aria-pressed={size === s} onClick={() => { setSize(s); setError(""); }}>{s}</button>
              ))}
            </div>
            {error && <p role="alert" className="error">{error}</p>}
            {p.tryOn && (
              <div className="fit-row">
                <span>Not sure? Two measurements, or one photo.</span>
                <button className="link-cta" onClick={() => setTryOnOpen(true)}>{t("Find your size")}</button>
              </div>
            )}
            {guide && (
              <div className="guide">
                {(p.tryOn ? [p.tryOn] : (["tee", "leggings"] as const)).map((k) => (
                  <div key={k}>
                    {!p.tryOn && <b>{k === "tee" ? "Top" : "Bottom"}</b>}
                    <SizeTable kind={k} />
                  </div>
                ))}
                <p className="muted small">Demo values. <Link to="/size-guide" className="underline">Full size guide</Link></p>
              </div>
            )}
          </div>

          <div>
            <div className="buy-row">
              <button className="btn dark tall grow" onClick={addToCart}>{t("Add to bag")}</button>
              <button className={`icon-btn ${saved ? "on" : ""}`} aria-pressed={saved} aria-label={saved ? "Remove from your Umey Closet" : "Save to your Umey Closet"} onClick={() => closet.toggle(p.id)}><SaveIcon /></button>
            </div>
            <div className="delivery" style={{ marginTop: 14 }}>
              <span>[Delivery estimate NL/EU]</span>
              <span>[Returns window]</span>
            </div>
          </div>

          <Accordion
            items={[
              { id: "d", label: "Details and fit", body: "[Details and fit copy]" },
              { id: "m", label: "Materials and care", body: <><b>{p.fabric}.</b> {fabric?.text} [Care instructions] <Link to={`/fabrics#${fabric?.slug}`} className="underline">About this fabric</Link></> },
              { id: "s", label: "Shipping and returns", body: <>[Shipping and returns copy] <Link to="/shipping-returns" className="underline">Shipping &amp; Returns</Link> · <Link to="/help" className="underline">FAQ</Link></> },
              { id: "u", label: "Sustainability", body: "[Sustainability copy]" },
            ]}
          />
        </div>
      </section>

      {fabric && (
        <section className="labs sand">
          <div className="labs-img"><FabricImage f={fabric} /></div>
          <div>
            <span className="eyebrow">The fabric</span>
            <h2>{fabric.name}</h2>
            <p className="body" style={{ marginBottom: 28 }}>{fabric.text} {fabric.why}</p>
            <Link to={`/fabrics#${fabric.slug}`} className="link-cta">{t("About the fabric")}</Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Pairs well with</h2><Link to="/shop" className="link-cta">{t("Shop All")}</Link></div>
          <div className="grid-products">
            {related.slice(0, 4).map((r) => <ProductCard key={r.id} p={r} swatches />)}
          </div>
        </div>
      </section>

      <div className="sticky-spacer" aria-hidden="true" />
      <div className={`sticky-buy ${buyVisible ? "" : "show"}`} aria-hidden={buyVisible}>
        <span><span className="card-name">{p.name}</span><br /><b>{money(p.price)}</b>{size && <span className="muted"> · {size}</span>}</span>
        <button className="btn dark" onClick={addToCart} tabIndex={buyVisible ? -1 : 0}>{size ? t("Add to bag") : "Select a size"}</button>
      </div>

      {tryOnOpen && p.tryOn && (
        <Suspense fallback={null}>
          <TryOn
            productName={p.name}
            kind={p.tryOn}
            size={size}
            onClose={() => setTryOnOpen(false)}
            onChoose={(s) => {
              setSize(s);
              setError("");
              setTryOnOpen(false);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
