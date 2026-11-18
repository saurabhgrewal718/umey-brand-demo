import { Link } from "react-router-dom";
import { img } from "../images";

const PILLARS = [
  { title: "Who it is for", bg: "#0A1A2A", fg: "#F4F2EE", text: "A new generation of modern performers who see movement as a mindset, not just a physical act: athletes, creatives and entrepreneurs who train body and mind with intention." },
  { title: "How we speak", bg: "#C7D4E1", fg: "#0A1A2A", text: "Grounded, clear and intentional. In a world of noise, we speak with clarity and purpose." },
  { title: "What we make", bg: "#1E3A32", fg: "#F4F2EE", text: "Premium sportswear where performance meets intention: technical functionality, refined design and a mindset rooted in clarity and discipline." },
];

export default function About() {
  return (
    <>
      <section className="section center about-intro">
        <h1 className="xl" style={{ maxWidth: 980, margin: "0 auto" }}>Umey exists to help people reconnect with their inner vision.</h1>
      </section>

      <section className="section pt0">
        <div className="wide-img"><img src={img.heroFlatlay} alt="Umey fabrics and folded leggings on a stone table in a palm-lined sanctuary" /></div>
      </section>

      <section className="section two-col">
        <h2>Mission and vision</h2>
        <div className="body stack gap24">
          <p>We transform personal goals, dreams and intentions into wearable expressions of identity. By merging luxury sportswear, performance design and mindfulness, we help people move through life with clarity, confidence and purpose, both physically and mentally.</p>
          <p>Umey is the future of sportswear: a movement where clothing becomes a tool for self-belief, clarity and growth. To create the future of sportswear, for the body and the mind.</p>
        </div>
      </section>

      <section className="section sand">
        <h2 className="center" style={{ marginBottom: 40 }}>What we stand for</h2>
        <div className="scroll-m grid-3 gap24">
          {PILLARS.map((p) => (
            <div key={p.title} className="pillar" style={{ background: p.bg, color: p.fg }}>
              <div className="serif pillar-title">{p.title}</div>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section two-col center-y">
        <div className="mark-panel"><img src={img.logoWaveDark} alt="The umey wave mark" /></div>
        <div>
          <h2>One continuous wave</h2>
          <p className="body">The mark is the visual signature of harmony between mind and body. It can be read in several ways, and each points back to balance.</p>
          <ul className="body list">
            <li>The “U” of uméy, echoing the brand’s own initial</li>
            <li>Two curves in tension, yet completing one another</li>
            <li>Nothing overpowers, nothing is excessive</li>
            <li>Wings: lightness and movement, rising rather than pushing</li>
          </ul>
          <p className="body">The name is built around “you” and “me”: the space where your inner world meets the outer one.</p>
        </div>
      </section>

      <section className="section sand two-col center-y">
        <div>
          <h2>Umey Labs</h2>
          <p className="body" style={{ marginBottom: 24 }}>The research and development core of the brand, where every product is designed and refined with intention. We balance sustainability, high-end design, quality and performance, so pieces feel luxurious, perform at the highest level and are built to last.</p>
          <Link to="/fabric/bamboo" className="btn-pill outline">See the fabrics</Link>
        </div>
        <div className="labs-wall"><img src={img.cropWall} alt="Stone wall with the umey wave mark and a monstera leaf" /></div>
      </section>

      <section className="section navy center">
        <h2 className="xl">Your mind — Your world.</h2>
        <Link to="/shop" className="btn-pill light">Shop the collection</Link>
      </section>
    </>
  );
}
