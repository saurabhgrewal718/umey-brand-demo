import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { money, products } from "../data";
import { useCart } from "../cart";

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const nav = useNavigate();
  const [pay, setPay] = useState("ideal");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    clear();
    nav("/order-confirmed");
  };

  if (lines.length === 0) {
    return (
      <section className="section center">
        <h1>Nothing to check out</h1>
        <p className="body body-c">Your cart is empty.</p>
        <Link to="/shop" className="btn-pill dark">Shop</Link>
      </section>
    );
  }

  return (
    <>
      <div className="demo-banner">Demo screen. In the real build this step is Shopify's hosted checkout, so its layout is configured in Shopify, not in the theme.</div>
      <section className="cart">
        <form className="cart-lines" onSubmit={submit}>
          <h1>Checkout</h1>
          <h2 className="h3">Contact</h2>
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" required className="field" />
          <h2 className="h3">Delivery</h2>
          <div className="two">
            <div><label htmlFor="c-fn">First name</label><input id="c-fn" required className="field" /></div>
            <div><label htmlFor="c-ln">Last name</label><input id="c-ln" required className="field" /></div>
          </div>
          <label htmlFor="c-ad">Address</label>
          <input id="c-ad" required className="field" />
          <div className="two">
            <div><label htmlFor="c-pc">Postcode</label><input id="c-pc" required className="field" /></div>
            <div><label htmlFor="c-ct">City</label><input id="c-ct" required className="field" /></div>
          </div>
          <label htmlFor="c-co">Country</label>
          <select id="c-co" className="field" defaultValue="NL">
            <option value="NL">Netherlands</option>
            <option value="BE">Belgium</option>
            <option value="DE">Germany</option>
          </select>
          <h2 className="h3">Payment (demo, no real payment)</h2>
          <div className="radios">
            {[["ideal", "iDEAL"], ["card", "Card"], ["apple", "Apple Pay"]].map(([v, l]) => (
              <label key={v} className="radio"><input type="radio" name="pay" value={v} checked={pay === v} onChange={() => setPay(v)} /> {l}</label>
            ))}
          </div>
          <button className="btn-pill dark" style={{ marginTop: 24 }}>Pay {money(subtotal)}</button>
          <div><Link to="/cart" className="underline small">← Back to cart</Link></div>
        </form>

        <aside className="summary">
          <h2 className="h3">Order summary</h2>
          {lines.map((l) => {
            const p = products.find((x) => x.id === l.pid)!;
            return (
              <div key={`${l.pid}-${l.colour}-${l.size}`} className="row-between">
                <span>{p.name} × {l.qty}<br /><span className="small">{l.colour} · {l.size}</span></span>
                <span>{money(p.price * l.qty)}</span>
              </div>
            );
          })}
          <div className="row-between"><span>Shipping</span><span>[Calculated]</span></div>
          <div className="row-between total"><span>Total</span><span>{money(subtotal)}</span></div>
        </aside>
      </section>
    </>
  );
}
