import { Link } from "react-router-dom";
import { img } from "../images";

// Copy on this page is a DRAFT for the client to review: one story, told once (why, mission, vision, values, symbol, product).
const VALUES = [
  { title: "Intention", bg: "#22364A", fg: "#F7F5F1", text: "We do things on purpose. From the colour you choose to the seam you never notice, every detail has a reason to be there." },
  { title: "Balance", bg: "#C9D8F3", fg: "#0A1A2A", text: "Effort and rest belong together. We design for the training session and for the hours around it." },
  { title: "Responsibility", bg: "#4B3432", fg: "#F7F5F1", text: "We choose our materials with care and make pieces that are built to last." },
];

// Step titles from umey.world. The one-line descriptions are placeholders for the client.
const PRACTICE = [
  { n: "01", title: "Choose your goal", text: "[What choosing a goal looks like at Umey]", src: img.ritual1, alt: "Man in a charcoal hoodie and shorts on a coastal path" },
  { n: "02", title: "Set your intention", text: "[How the colour of a piece carries the intention]", src: img.ritual2, alt: "Woman in a grey knit set tying back her hair in a sunlit bathroom" },
  { n: "03", title: "Save it in your Umey Closet", text: "[What the Umey Closet keeps for you]", src: img.ritual3, alt: "Two women in pink tennis dresses leaning on a court net" },
];

export default function Philosophy() {
  return (
    <>
      {/* Intro copy from umey.world (Our Philosophy). The rest of the page is a DRAFT for the client to review. */}
      <header className="coll-head about-intro">
        <div>
          <span className="eyebrow">Our philosophy</span>
          <h1 className="xl">Where mindset meets movement.</h1>
        </div>
        <div>
          <p className="lead-text">Umey exists to help people reconnect with their inner vision.</p>
          <p className="body">We transform personal goals, dreams, and intentions into wearable expressions of identity. By merging luxury sportswear, performance design, and mindfulness, we empower individuals to move through life with clarity, confidence, and purpose — both physically and mentally.</p>
        </div>
      </header>

      <section className="section pt0">
        <div className="wrap wide-img"><img src={img.philosophy} alt="Woman in a black bodysuit resting on a sunlit terrace above the city" style={{ objectPosition: "50% 45%" }} /></div>
      </section>

      <section className="section two-col wrap">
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
        <div className="wrap">
        <h2 style={{ marginBottom: 40 }}>What we stand for</h2>
        <div className="scroll-m grid-3">
          {VALUES.map((p) => (
            <div key={p.title} className="pillar" style={{ background: p.bg, color: p.fg }}>
              <div className="display pillar-title">{p.title}</div>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* The Practice: the ritual from the homepage, told in full. Session and community details are for the client to add. */}
      <section id="the-practice" className="section anchor">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">The practice</span>
              <h2>A ritual behind every piece</h2>
            </div>
            <Link to="/closet" className="link-cta">Open your Umey Closet</Link>
          </div>
          <ol className="ritual">
            {PRACTICE.map((s) => (
              <li key={s.n} className="step">
                <div className="ratio45"><img src={s.src} alt={s.alt} loading="lazy" style={{ objectPosition: "50% 30%" }} /></div>
                <div>
                  <span className="step-num">{s.n}</span>
                  <h3 className="title">{s.title}</h3>
                  <p className="muted small" style={{ marginTop: 8 }}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="the-wave" className="section sand two-col center-y anchor wrap-inner">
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

      <section className="section two-col center-y wrap-inner">
        <div>
          <h2>Designed with intention</h2>
          <p className="body" style={{ marginBottom: 24 }}>Every product is designed and refined until sustainability, design, quality and performance are in balance. The result should feel luxurious, perform at the highest level and last.</p>
          <Link to="/fabrics" className="btn outline">Discover our fabrics</Link>
        </div>
        <div className="labs-wall"><img src={img.cropWall} alt="Stone wall with the umey wave mark and a monstera leaf" /></div>
      </section>

    </>
  );
}
