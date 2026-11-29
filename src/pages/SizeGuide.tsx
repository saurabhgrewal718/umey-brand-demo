import { useState } from "react";
import { Link } from "react-router-dom";
import SizeTable from "../components/SizeTable";
import { Unit } from "../tryon/units";

export default function SizeGuide() {
  const [unit, setUnit] = useState<Unit>("cm");
  return (
    <>
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to="/help">Help</Link> / <span className="ink">Size guide</span>
      </div>
      <section className="section tight">
        <h1>Size guide</h1>
        <p className="body">Compare your measurements with the chart, or open any top or bottom and use Find your size to get a recommendation.</p>
        <div className="chips" role="group" aria-label="Units" style={{ marginTop: 24, marginBottom: 0 }}>
          {(["cm", "in"] as Unit[]).map((u) => (
            <button key={u} className={`chip ${unit === u ? "on" : ""}`} aria-pressed={unit === u} onClick={() => setUnit(u)}>{u === "cm" ? "Centimetres" : "Inches"}</button>
          ))}
        </div>
      </section>
      <div className="demo-banner">Demo note: the measurements below are placeholder values until the final size charts are supplied.</div>

      <section className="section two-col">
        <div>
          <h2>Tops</h2>
          <p className="body">Garment measurements. Chest is measured all the way round, length from the shoulder at the neck to the hem.</p>
        </div>
        <SizeTable kind="tee" unit={unit} />
      </section>
      <section className="section two-col sand">
        <div>
          <h2>Bottoms</h2>
          <p className="body">Choose by your hip measurement, taken around the fullest part. Inseam runs from the crotch to the ankle.</p>
        </div>
        <SizeTable kind="leggings" unit={unit} />
      </section>
      <section className="section center">
        <h2>Between sizes?</h2>
        <p className="body body-c" style={{ marginBottom: 24 }}>[Fit advice per product type]</p>
        <Link to="/help#contact" className="btn-pill outline">Ask us</Link>
      </section>
    </>
  );
}
