import { FormEvent, useRef, useState } from "react";
import { useInView } from "../useInView";
import { Link } from "react-router-dom";
import { COLOURS, FABRICS, JOURNAL, POSTS, SLOGANS, money, products } from "../data";
import { useI18n } from "../i18n";
import { img } from "../images";
import ProductCard from "../components/ProductCard";
import IntentionCard from "../components/IntentionCard";
import FabricImage from "../components/FabricImage";

function InstaGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}

export default function Home() {
  const { t } = useI18n();
  const [paused, setPaused] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [spot, setSpot] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [brandRef, brandSeen] = useInView<HTMLElement>();

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  return (
    <>
      <section className="hero">
        <img className="hero-img" src={img.heroFlatlay} alt="Umey fabrics and folded leggings on a stone table in a palm-lined sanctuary" />
        <div className="hero-scrim" />
        <div className="hero-text">
          <h1>Move with intention.</h1>
          <p>Designed for the body. Aligned with the mind.</p>
          <Link to="/shop" className="btn-pill light">{t("Shop the collection")}</Link>
        </div>
        <button className="pause" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((p) => !p)}>
          {paused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><line x1="8" y1="4" x2="8" y2="20" /><line x1="16" y1="4" x2="16" y2="20" /></svg>
          )}
        </button>
        <div className="progress" />
      </section>

      <section className="section center statement">
        <h2 className="xl">Where mindset meets movement.</h2>
      </section>

      <section className="section pt0">
        <div className="row-between">
          <h2>Featured</h2>
          <Link to="/shop" className="underline">{t("View all")}</Link>
        </div>
        <div className="scroll-m grid-3 featured">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="section sand">
        <div className="row-between">
          <h2>Shop by Intention</h2>
          <Link to="/intention" className="underline">Explore all intentions</Link>
        </div>
        <p className="body">Find the colour that reflects your intention.</p>
        <div className="scroll-m grid-5">
          {COLOURS.map((c) => <IntentionCard key={c.word} c={c} />)}
        </div>
      </section>

      <section className="section">
        <h2>The fabrics</h2>
        <p className="body" style={{ marginBottom: 32 }}>Thoughtfully selected materials, combining comfort, performance and responsible design. Every detail serves a purpose.</p>
        <div className="scroll-m grid-3 fabric-cards">
          {FABRICS.map((f) => (
            <Link key={f.slug} to={`/fabrics#${f.slug}`} className="card">
              <div className="ratio34"><FabricImage f={f} /></div>
              <div className="display fabric-name">{f.name}</div>
              <p className="muted">{f.text}</p>
              <span className="underline">Learn about this fabric</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="split blue">
        <img src={img.waveLounge} alt="A sculpted wave-shaped lounger beside still water" className="split-img" />
        <div className="split-text">
          <h2 className="xl">The power of balance.</h2>
          <p className="body">Between ambition and awareness. Movement and recovery. Strength and stillness. We believe finding your balance is essential to moving forward.</p>
          <Link to="/philosophy" className="btn-pill outline">{t("Discover our philosophy")}</Link>
        </div>
      </section>

      <section className="section">
        <div className="banner">
          <img src={img.flatlaySet} alt="Umey tote, tee and swing tags laid out on stone" />
          <img src={img.spaPool} alt="A quiet spa pool lit by a circular wall light" />
          <div className="banner-scrim" />
          <div className="banner-text">
            <h2 className="xxl">New to Umey?</h2>
            <Link to="/account?view=join" className="btn-pill light">{t("Join Umey")}</Link>
          </div>
        </div>
      </section>

      {/* The Wave fades in when the section scrolls into view, then the three messages rise in one by one (styles: .slogans). */}
      <section ref={brandRef} className={`section navy center slogans ${brandSeen ? "in" : ""}`}>
        <img src={img.logoWaveLight} alt="" className="slogan-mark" />
        <div className="grid-3 gap64">
          {SLOGANS.map((s) => (
            <p key={s} className="display">{s}</p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="center" style={{ marginBottom: 40 }}>
          <h2>As seen on you</h2>
          <p className="muted body-c">Real looks, styled by you. Tag @[brand handle] to be featured.</p>
        </div>
        <div className="ugc">
          <div className="ugc-track" ref={track}>
            {POSTS.map((p, i) => (
              <figure key={i} className="ugc-card">
                <div className="ugc-img">
                  <img src={p.img} alt={p.alt} loading="lazy" />
                  {p.spots.map((s, j) => {
                    const id = `${i}-${j}`;
                    const prod = products.find((x) => x.id === s.pid)!;
                    return (
                      <div key={id} className="spot" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                        <button aria-label="Shop this item" aria-expanded={spot === id} onClick={() => setSpot(spot === id ? null : id)}>+</button>
                        {spot === id && (
                          <Link to={`/product/${prod.id}`} className="spot-pop">
                            <img src={prod.images[0]} alt="" />
                            <span>{prod.name}<br /><span className="muted">{money(prod.price)}</span></span>
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
                <blockquote>[Caption from the Instagram post]</blockquote>
                <figcaption><InstaGlyph /> <a href="#" onClick={(e) => e.preventDefault()} className="underline">@[username]</a></figcaption>
              </figure>
            ))}
          </div>
          <button className="ugc-arrow left" aria-label="Previous posts" onClick={() => scroll(-1)}>‹</button>
          <button className="ugc-arrow right" aria-label="Next posts" onClick={() => scroll(1)}>›</button>
        </div>
        <div className="steps">
          <ol>
            <li><span>1</span>Post a photo and tag @[brand handle]</li>
            <li><span>2</span>We review it and ask your permission</li>
            <li><span>3</span>It appears here</li>
          </ol>
          <a href="#" onClick={(e) => e.preventDefault()} className="btn-pill dark">Follow on Instagram</a>
        </div>
      </section>

      <section className="section sand">
        <div className="row-between">
          <h2>Journal</h2>
          <Link to="/journal" className="underline">Read more</Link>
        </div>
        <div className="scroll-m grid-3">
          {JOURNAL.slice(0, 3).map((j, i) => (
            <Link key={i} to="/journal" className="card">
              <div className="ratio32"><img src={j.img} alt={j.alt} loading="lazy" /></div>
              <div className="display journal-title">[Article title]</div>
              <div className="muted small">[Date] · [Read time]</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section char center">
        <h2>Stay in motion.</h2>
        <p className="light">Be the first to discover new collections, stories and what’s next for Umey.</p>
        {done ? (
          <p role="status" className="strong">Thanks, {email} is on the list. (Demo: nothing was sent.)</p>
        ) : (
          <form className="inline-form" onSubmit={subscribe}>
            <label className="sr" htmlFor="nl-email">Email</label>
            <input id="nl-email" type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn-pill light">{t("Subscribe")}</button>
          </form>
        )}
      </section>
    </>
  );
}
