import { JOURNAL } from "../data";

// Journal index in the same three-column editorial layout as the homepage. Articles are placeholders.
export default function Journal() {
  return (
    <>
      <section className="section tight" style={{ paddingTop: 56 }}>
        <h1>Journal</h1>
        <p className="body">[One line on what the Journal covers]</p>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="grid-3 grid-products journal-grid">
          {JOURNAL.map((j, i) => (
            <a key={i} href="#" onClick={(e) => e.preventDefault()} className="card">
              <div className="ratio32"><img src={j.img} alt={j.alt} loading="lazy" /></div>
              <div className="display journal-title">[Article title]</div>
              <div className="muted small">[Date] · [Read time]</div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
