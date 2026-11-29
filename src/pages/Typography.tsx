import { img } from "../images";

// Demo-only reference page for the Umey type system (linked from the footer). Not part of the shop.
const SCALE = [
  { name: "Hero", cls: "t-hero", spec: "88 / 1.02 · tracking −0.035em", text: "Move with intention." },
  { name: "Headline large", cls: "t-xl", spec: "52 / 1.1 · tracking −0.03em", text: "Where mindset meets movement." },
  { name: "Headline", cls: "t-h2", spec: "40 / 1.12 · tracking −0.03em", text: "The power of balance." },
  { name: "Title", cls: "t-title", spec: "26 / 1.2 · tracking −0.02em", text: "VITA Recycled Nylon" },
];

export default function Typography() {
  return (
    <>
      <section className="section tight" style={{ paddingTop: 56 }}>
        <h1>Typography</h1>
        <p className="body">Two typefaces. Plus Jakarta Sans for headlines, chosen because its letterforms are the closest match to the wordmark. Inter for everything you read or tap.</p>
      </section>

      <section className="section two-col center-y sand">
        <div className="mark-panel"><img src={img.logoFullDark} alt="The umey logo" /></div>
        <div>
          <p className="display type-word">umey</p>
          <p className="body">Set in the headline typeface, for comparison only. The same round bowls, open “e” and curved tail on the “y” as the wordmark. The logo and The Wave are always used as supplied artwork, never typed.</p>
        </div>
      </section>

      <section className="section">
        <h2>Headlines: Plus Jakarta Sans</h2>
        <p className="body">Medium weight, tight tracking, sentence case. Free to use on the website, in campaigns and on packaging (SIL Open Font Licence).</p>
        <div className="type-scale">
          {SCALE.map((s) => (
            <div key={s.name} className="type-row">
              <div className="small muted">{s.name}<br />{s.spec}</div>
              <div className={`display ${s.cls}`}>{s.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section sand">
        <h2>Text and navigation: Inter</h2>
        <div className="type-scale">
          <div className="type-row">
            <div className="small muted">Body<br />18 / 1.65 · regular</div>
            <p className="body" style={{ margin: 0 }}>Thoughtfully selected materials, combining comfort, performance and responsible design. Every detail serves a purpose.</p>
          </div>
          <div className="type-row">
            <div className="small muted">Navigation and buttons<br />15–16 · medium, semibold</div>
            <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap", fontSize: 15, fontWeight: 500 }}>
              <span>Shop All</span><span>Shop by Intention</span><span>Our Philosophy</span><span>Journal</span>
              <span className="btn-pill dark">Shop the collection</span>
            </div>
          </div>
          <div className="type-row">
            <div className="small muted">Small text<br />13–14 · regular</div>
            <div className="small muted">Deep navy · M · €59.00 · Free shipping over €150</div>
          </div>
        </div>
      </section>
    </>
  );
}
