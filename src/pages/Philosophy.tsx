import { Link } from "react-router-dom";
import { img } from "../images";

// Copy on this page is a DRAFT for the client to review: one story, told once (why, mission, vision, values, symbol, product).
const VALUES = [
  { title: "Intention", bg: "#0A1A2A", fg: "#F4F2EE", text: "We do things on purpose. From the colour you choose to the seam you never notice, every detail has a reason to be there." },
  { title: "Balance", bg: "#C7D4E1", fg: "#0A1A2A", text: "Effort and rest belong together. We design for the training session and for the hours around it." },
  { title: "Responsibility", bg: "#1E3A32", fg: "#F4F2EE", text: "We choose our materials with care and make pieces that are built to last." },
];

export default function Philosophy() {
  return (
    <>
      <section className="section center about-intro">
        <h1 className="xl" style={{ maxWidth: 980, margin: "0 auto 20px" }}>Umey exists to help you reconnect body and mind.</h1>
        <p className="body body-c">Life moves fast, and it is easy to lose touch with why we move at all. We make performance sportswear that brings you back to that reason, so every session starts with intention.</p>
      </section>

      <section className="section pt0">
        <div className="wide-img"><img src={img.heroFlatlay} alt="Umey fabrics and folded leggings on a stone table in a palm-lined sanctuary" /></div>
      </section>

      <section className="section two-col">
        <h2>Mission and vision</h2>
        <div className="body stack gap24">
          <div>
            <h3>Our mission</h3>
            <p>To design premium sportswear that supports how you move and how you feel, made to perform in training and to carry your intention into the rest of the day.</p>
          </div>
          <div>
            <h3>Our vision</h3>
            <p>To grow into an international performance and wellbeing brand, and a community around it, where caring for the mind is as natural as training the body.</p>
          </div>
        </div>
      </section>

      <section className="section sand">
        <h2 className="center" style={{ marginBottom: 40 }}>What we stand for</h2>
        <div className="scroll-m grid-3 gap24">
          {VALUES.map((p) => (
            <div key={p.title} className="pillar" style={{ background: p.bg, color: p.fg }}>
              <div className="display pillar-title">{p.title}</div>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="the-wave" className="section two-col center-y anchor">
        <div className="mark-panel"><img src={img.logoWaveDark} alt="The Wave, the umey symbol" /></div>
        <div>
          <h2>One continuous wave</h2>
          <p className="body">The Wave is our symbol: a single unbroken line that stands for the balance between body and mind.</p>
          <ul className="body list">
            <li>It traces the “U” of Umey</li>
            <li>Two curves pull in opposite directions and complete each other</li>
            <li>Neither side dominates</li>
            <li>It rises like a pair of wings, light and in motion</li>
          </ul>
          <p className="body">The name works the same way. Umey is “you” and “me”: the point where your inner world meets the world around you.</p>
        </div>
      </section>

      <section className="section sand two-col center-y">
        <div>
          <h2>Designed with intention</h2>
          <p className="body" style={{ marginBottom: 24 }}>Every product is designed and refined until sustainability, design, quality and performance are in balance. The result should feel luxurious, perform at the highest level and last.</p>
          <Link to="/fabrics" className="btn-pill outline">Discover our fabrics</Link>
        </div>
        <div className="labs-wall"><img src={img.cropWall} alt="Stone wall with the umey wave mark and a monstera leaf" /></div>
      </section>

      {/* Headline to be finalised by the client. */}
      <section className="section navy center">
        <h2 className="xl">Your mind — Your world.</h2>
        <Link to="/shop" className="btn-pill light">Shop the collection</Link>
      </section>
    </>
  );
}
