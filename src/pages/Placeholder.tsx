import { Link } from "react-router-dom";
import { img } from "../images";

// Not found and not-yet-built pages: quiet, on brand, and always with a way forward.
export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <section className="section notfound">
      <img src={img.logoWaveDark} alt="" />
      <h1>{title}</h1>
      <p className="body body-c">{note}</p>
      <div className="hero-actions">
        <Link to="/shop" className="btn dark">Shop the collection</Link>
        <Link to="/" className="link-cta">Back to home</Link>
      </div>
    </section>
  );
}
