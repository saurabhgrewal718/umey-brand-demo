import { Link } from "react-router-dom";
import { products } from "../data";
import { useCloset } from "../closet";
import { useI18n } from "../i18n";
import ProductCard from "../components/ProductCard";

// The Umey Closet: step three of the ritual ("Save it in your Umey Closet"). Saved in this browser for the demo.
export default function Closet() {
  const { t } = useI18n();
  const { ids } = useCloset();
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter((p): p is (typeof products)[number] => !!p);

  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/philosophy">{t("Umey World")}</Link> / <span className="ink">{t("Umey Closet")}</span>
      </div>
      <header className="coll-head">
        <div>
          <span className="eyebrow">A ritual behind every piece</span>
          <h1>{t("Umey Closet")}</h1>
        </div>
        <p className="body">Choose your goal. Set your intention. Save it here, and come back to it when you are ready.</p>
      </header>

      <section className="section tight">
        <div className="wrap">
          {saved.length === 0 ? (
            <div className="empty">
              <h2 className="h3">Nothing saved yet.</h2>
              <p className="body body-c">Tap the bookmark on any piece and it waits for you here.</p>
              <div className="hero-actions" style={{ justifyContent: "center", marginTop: 24 }}>
                <Link to="/intention" className="btn dark">{t("Shop by Intention")}</Link>
                <Link to="/shop" className="link-cta">{t("Shop All")}</Link>
              </div>
            </div>
          ) : (
            <>
              <p className="muted small" style={{ marginBottom: 24 }}>{saved.length} saved · Demo: kept in this browser. In the live store your closet is part of your account.</p>
              <div className="grid-products">
                {saved.map((p) => <ProductCard key={p.id} p={p} swatches />)}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
