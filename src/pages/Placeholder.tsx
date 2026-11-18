import { Link } from "react-router-dom";

export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <section className="section center" style={{ minHeight: 400 }}>
      <h1>{title}</h1>
      <p className="body body-c" style={{ marginBottom: 24 }}>{note}</p>
      <Link to="/" className="btn-pill dark">Back to home</Link>
    </section>
  );
}
