import { lazy, Suspense, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { COLOUR_HEX, COLOUR_WORD, FABRICS, money, pairsFor, products } from "../data";
import { useCart } from "../cart";
import { useI18n } from "../i18n";
import { img } from "../images";
import Accordion from "../components/Accordion";
import ProductCard from "../components/ProductCard";
import SizeTable from "../components/SizeTable";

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
  const { t } = useI18n();
  const nav = useNavigate();
  // ?colour= preselects a colour (links from Shop by Intention and from "Pairs well with").
  const [params] = useSearchParams();
  const asked = params.get("colour") ?? "";
  const [colour, setColour] = useState(p?.colours.includes(asked) ? asked : p?.colours[0] ?? "");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [error, setError] = useState("");
  const [guide, setGuide] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);

  if (!p) {
    return (
      <section className="section center">
        <h1>Product not found</h1>
        <Link to="/shop" className="btn-pill dark">{t("Shop")}</Link>
      </section>
    );
  }

  const addToCart = () => {
    if (!size) {
      setError("Select a size to continue.");
      return;
    }
    add({ pid: p.id, colour, size, qty });
    nav("/cart");
  };

  // The pieces made to go with this one come first.
  const related = pairsFor([{ pid: p.id, colour }]).map((s) => s.product);
  const fabric = FABRICS.find((f) => f.name === p.fabric);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/shop">{t("Shop")}</Link> / <Link to={`/shop?cat=${encodeURIComponent(p.category)}`}>{p.category}</Link> / <span className="ink">{p.name}</span>
      </div>

      <section className="pdp">
        <div className="gallery">
          <div className="thumbs">
            {p.images.map((src, i) => (
              <button key={i} className={`thumb ${imgIdx === i ? "on" : ""}`} onClick={() => setImgIdx(i)} aria-label={`Image ${i + 1}`}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
          <div className="main-img"><img src={p.images[imgIdx]} alt={p.alt} /></div>
        </div>

        <div className="buybox">
          <div className="muted small">{p.category} · {p.fabric}</div>
          <h1 style={{ margin: "6px 0" }}>{p.name}</h1>
          <div className="price">{money(p.price)}</div>
          <p className="body">[Short product description, two or three lines]</p>

          <div>
            <div className="label">Intention: <b>{COLOUR_WORD[colour]}</b> · {colour}</div>
            <div className="swatches">
              {p.colours.map((c) => (
                <button key={c} aria-label={`${COLOUR_WORD[c]}, ${c}`} title={`${COLOUR_WORD[c]} · ${c}`} aria-pressed={colour === c} className={`swatch ${colour === c ? "on" : ""}`} style={{ background: COLOUR_HEX[c] }} onClick={() => setColour(c)} />
              ))}
            </div>
          </div>

          <div>
            <div className="row-between label">
              <span>Size</span>
              <button className="link-btn underline" onClick={() => setGuide((g) => !g)}>{t("Size guide")}</button>
            </div>
            <div className="sizes">
              {p.sizes.map((s) => (
                <button key={s} className={`size ${size === s ? "on" : ""}`} aria-pressed={size === s} onClick={() => { setSize(s); setError(""); }}>{s}</button>
              ))}
            </div>
            {error && <p role="alert" className="error">{error}</p>}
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

          <div className="buy-row">
            <div className="qty">
              <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button className="btn-pill dark grow" onClick={addToCart}>{t("Add to cart")}</button>
          </div>
          {p.tryOn && (
            <button className="btn-pill outline" onClick={() => setTryOnOpen(true)}>{t("Find your size")}</button>
          )}
          <div className="muted small">[Delivery estimate NL/EU] · [Returns window]</div>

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

      <section className="labs sand">
        <div className="labs-img"><img src={img.cropMaterials} alt="Recycled pellets, yarn spool and material cards on a stone table" /></div>
        <div>
          <h2>Designed with intention</h2>
          <p className="body">Every product is designed and refined until sustainability, design, quality and performance are in balance. Responsible material choices never compromise comfort, durability or function.</p>
        </div>
      </section>

      <section className="section">
        <h2>You may also like</h2>
        <div className="scroll-m grid-4">
          {related.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>

      <div className="sticky-buy">
        <b>{money(p.price)}</b>
        <button className="btn-pill dark grow" onClick={addToCart}>{t("Add to cart")}</button>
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
