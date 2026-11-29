import { Link } from "react-router-dom";
import { FREE_SHIPPING_THRESHOLD } from "../data";

// Structure only: the bracketed lines are for the client to supply. In Shopify these are the store's shipping and refund policies.
const SECTIONS = [
  {
    title: "Shipping",
    rows: [
      ["Delivery time", "[Delivery times for the Netherlands, the EU and other countries]"],
      ["Cost", `Free shipping on orders over €${FREE_SHIPPING_THRESHOLD} (threshold to be confirmed). [Rates below the threshold]`],
      ["Tracking", "[Carrier and how tracking is sent]"],
    ],
  },
  {
    title: "Returns",
    rows: [
      ["Return window", "[Number of days after delivery]"],
      ["How to return", "[Steps, return label and address]"],
      ["Refunds", "[When and how the refund is paid]"],
      ["Exchanges", "[Whether sizes and colours can be exchanged]"],
    ],
  },
];

export default function ShippingReturns() {
  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/help">Help</Link> / <span className="ink">Shipping &amp; Returns</span>
      </div>
      <section className="section tight">
        <h1>Shipping &amp; Returns</h1>
        <p className="body">[One line: the promise in plain words, e.g. delivery time and return window]</p>
      </section>
      {SECTIONS.map((s, i) => (
        <section key={s.title} className={`section two-col ${i % 2 ? "sand" : ""}`}>
          <h2>{s.title}</h2>
          <dl className="specs">
            {s.rows.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
      ))}
      <section className="section center">
        <h2>Still have a question?</h2>
        <div className="chips" style={{ justifyContent: "center", marginBottom: 0 }}>
          <Link to="/help" className="btn-pill outline">Read the FAQ</Link>
          <Link to="/help#contact" className="btn-pill dark">Contact us</Link>
        </div>
      </section>
    </>
  );
}
