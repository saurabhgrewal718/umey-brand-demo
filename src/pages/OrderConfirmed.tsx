import { Link } from "react-router-dom";
import { img } from "../images";

export default function OrderConfirmed() {
  return (
    <section className="section center" style={{ minHeight: 440 }}>
      <img src={img.logoWaveDark} alt="" className="confirm-mark" />
      <h1>Order confirmed</h1>
      <p className="body body-c" style={{ marginBottom: 24 }}>Demo order #DEMO-1001. In the real build a confirmation email goes out from Shopify.</p>
      <Link to="/" className="btn-pill dark">Back to home</Link>
    </section>
  );
}
