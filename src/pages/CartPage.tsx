import { Link, useNavigate } from "react-router-dom";
import { FREE_SHIPPING_THRESHOLD, money, pairsFor, products } from "../data";
import { useCart } from "../cart";
import { useI18n } from "../i18n";
import ProductCard from "../components/ProductCard";

export default function CartPage() {
  const { lines, subtotal, setQty, remove } = useCart();
  const { t } = useI18n();
  const nav = useNavigate();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  // The matching piece for each item in the cart comes first, in the same colour where it exists.
  const cross = pairsFor(lines);

  return (
    <>
      <section className="section tight">
        <h1>{t("Your cart")}</h1>
      </section>

      {lines.length === 0 ? (
        <section className="section center">
          <p className="body body-c">Your cart is empty. Add a product to see it here.</p>
          <Link to="/shop" className="btn-pill dark">{t("Shop")}</Link>
        </section>
      ) : (
        <section className="cart">
          <div className="cart-lines">
            <div className="cart-head"><span>Product</span><span>Quantity</span><span className="right">Total</span></div>
            {lines.map((l, i) => {
              const p = products.find((x) => x.id === l.pid)!;
              return (
                <div key={`${l.pid}-${l.colour}-${l.size}`} className="cart-line">
                  <div className="cart-prod">
                    <Link to={`/product/${p.id}?colour=${encodeURIComponent(l.colour)}`} className="cart-img"><img src={p.images[0]} alt={p.alt} /></Link>
                    <div>
                      <Link to={`/product/${p.id}?colour=${encodeURIComponent(l.colour)}`}>{p.name}</Link>
                      <div className="muted">{l.colour} · {l.size}</div>
                      <div className="muted">{money(p.price)}</div>
                      <button className="link-btn underline small muted" onClick={() => remove(i)}>{t("Remove")}</button>
                    </div>
                  </div>
                  <div className="qty">
                    <button aria-label="Decrease quantity" onClick={() => setQty(i, l.qty - 1)}>−</button>
                    <span>{l.qty}</span>
                    <button aria-label="Increase quantity" onClick={() => setQty(i, l.qty + 1)}>+</button>
                  </div>
                  <div className="right">{money(p.price * l.qty)}</div>
                </div>
              );
            })}
            <Link to="/shop" className="underline" style={{ display: "inline-block", marginTop: 24 }}>← {t("Continue shopping")}</Link>
          </div>

          <aside className="summary">
            <h2 className="h3">Order summary</h2>
            <div className="row-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="row-between"><span>Shipping</span><span>Calculated at checkout</span></div>
            <div className="small">{remaining > 0 ? `${money(remaining)} to go for free shipping` : "You have free shipping"}</div>
            <div className="bar"><div style={{ width: `${pct}%` }} /></div>
            <label htmlFor="note" className="small">Order note (optional)</label>
            <input id="note" className="field" />
            <div className="row-between total"><span>Total</span><span>{money(subtotal)}</span></div>
            <button className="btn-pill dark" onClick={() => nav("/checkout")}>{t("Checkout")}</button>
            <div className="small center">Secure checkout · iDEAL, cards, Apple Pay (placeholder)</div>
          </aside>
        </section>
      )}

      <section className="section sand">
        <h2>Pairs well with</h2>
        <div className="scroll-m grid-4">
          {cross.map(({ product, match }) => (
            <ProductCard
              key={product.id}
              p={product}
              colour={match?.colour}
              note={match && (match.colour ? `Matches your ${match.with.name} in ${match.colour}` : `Goes with your ${match.with.name}`)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
