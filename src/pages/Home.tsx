import { CSSProperties, useState } from "react";
import { Link } from "react-router-dom";
import { ACTIVITIES, COLOURS, COLOUR_HEX, FABRICS, fabricSlug, money, products } from "../data";
import { useI18n } from "../i18n";
import { img } from "../images";
import FabricImage from "../components/FabricImage";

// Homepage, in the live store's order (umey.world, Dec 2026) and with its copy. The rhythm of the page:
// campaign → activities → the product → intentions (colour moment) → philosophy → ritual → join → fabrics → closing footer.
export default function Home() {
  const { t } = useI18n();
  const tee = products[0];
  const teeFabric = FABRICS.find((f) => f.name === tee.fabric);
  const [active, setActive] = useState(0);
  const c = COLOURS[active];

  return (
    <>
      {/* Campaign: two frames on desktop, the portrait frame alone on mobile. The header sits on top of it. */}
      <section className="hero" aria-label="New collection">
        <div className="hero-frame">
          <img src={img.campaignStreet} alt="Woman in a pale yellow jacket and skirt on a palm-lined street" style={{ objectPosition: "58% 50%" }} />
        </div>
        <div className="hero-frame">
          <img src={img.campaignDoor} alt="Woman in a pale yellow jacket and skirt standing in an open car door" style={{ objectPosition: "50% 30%" }} />
        </div>
        <div className="hero-text">
          <span className="eyebrow light">New collection</span>
          <h1 className="t-hero"><span>Designed for the body.</span> <span>Aligned with the mind.</span></h1>
          <div className="hero-actions">
            <Link to="/shop" className="btn light">{t("Explore the collection")}</Link>
            <Link to="/philosophy" className="link-cta on-dark">{t("Discover Umey World")}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Find your rhythm</h2>
            <Link to="/shop" className="link-cta">{t("Shop All")}</Link>
          </div>
          <div className="rhythm rail">
            {ACTIVITIES.map((a) => (
              <Link key={a.name} to={`/shop?activity=${encodeURIComponent(a.name)}`} className="tile">
                <img src={a.img} alt={a.alt} loading="lazy" style={{ objectPosition: a.pos }} />
                <span className="tile-label">
                  <span className="title">{a.name}</span>
                  <span>{a.line}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* One product, presented at the scale it deserves instead of alone in a grid built for twelve. */}
      <section className="section pt0">
        <div className="wrap spotlight">
          <div className="spot-media">
            <Link to={`/product/${tee.id}`} className="ratio45" tabIndex={-1} aria-hidden="true"><img src={tee.images[0]} alt="" loading="lazy" /></Link>
            <Link to={`/product/${tee.id}`} className="ratio45" tabIndex={-1} aria-hidden="true"><img src={tee.images[1]} alt="" loading="lazy" /></Link>
          </div>
          <div className="spot-info">
            <span className="eyebrow">New collection</span>
            <h2>{tee.name}</h2>
            <div className="spot-price">{money(tee.price)}</div>
            {teeFabric && <p className="body">{teeFabric.name}. {teeFabric.text}</p>}
            <div className="spot-swatches" aria-label="Colours">
              {tee.colours.map((col) => (
                <Link key={col} to={`/product/${tee.id}?colour=${encodeURIComponent(col)}`} className="swatch" style={{ background: COLOUR_HEX[col] }} title={col} aria-label={col} />
              ))}
            </div>
            <div className="spot-actions">
              <Link to={`/product/${tee.id}`} className="btn dark">{t("Shop the T-shirt")}</Link>
              <Link to={`/fabrics#${fabricSlug(tee.fabric)}`} className="link-cta">{t("About the fabric")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signature: the page takes on the colour of the intention you point at. Mobile gets a rail of colour panels instead. */}
      <section className="section intent" style={{ "--int-bg": c.bg, "--int-fg": c.fg } as CSSProperties}>
        <div className="wrap intent-grid">
          <div className="intent-copy">
            <h2 className="eyebrow">Shop by intention</h2>
            <ul className="intent-list">
              {COLOURS.map((x, i) => (
                <li key={x.word}>
                  <button className="intent-word" aria-pressed={i === active} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                    {x.word}
                    <small>{x.name}</small>
                  </button>
                </li>
              ))}
            </ul>
            <div className="intent-detail" aria-live="polite">
              <p className="intent-line">{c.line}</p>
              <div className="intent-actions">
                <Link to={`/shop?intention=${encodeURIComponent(c.word)}`} className="btn">Explore {c.word}</Link>
                <Link to="/intention" className="link-cta">{t("All intentions")}</Link>
              </div>
            </div>
          </div>
          <div className="intent-media">
            {COLOURS.map((x, i) => (
              <img key={x.word} src={x.img} alt={i === active ? x.alt : ""} aria-hidden={i !== active} className={i === active ? "on" : ""} style={{ objectPosition: x.pos }} loading="lazy" />
            ))}
          </div>
        </div>

        <div className="intent-head section-head">
          <h2>Shop by intention</h2>
          <Link to="/intention" className="link-cta">{t("All intentions")}</Link>
        </div>
        <div className="intent-rail rail">
          {COLOURS.map((x) => (
            <Link key={x.word} to={`/shop?intention=${encodeURIComponent(x.word)}`} className="intent-card" style={{ background: x.bg, color: x.fg }}>
              <div className="ratio45"><img src={x.img} alt={x.alt} loading="lazy" style={{ objectPosition: x.pos }} /></div>
              <div className="intent-card-body">
                <small>{x.name}</small>
                <span className="t-h3">{x.word}</span>
                <p>{x.line}</p>
                <span className="link-cta">Explore {x.word}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap philo">
          <div className="philo-media ratio45">
            <img src={img.philosophy} alt="Woman in a black bodysuit resting on a sunlit terrace above the city" loading="lazy" style={{ objectPosition: "60% 50%" }} />
          </div>
          <div className="philo-copy">
            <span className="eyebrow">Our philosophy</span>
            <h2>Where mindset meets movement.</h2>
            <p className="lead">Umey exists to help people reconnect with their inner vision.</p>
            <p className="body">
              We transform personal goals, dreams, and intentions into wearable expressions of identity. By merging luxury sportswear, performance design, and mindfulness, we empower individuals to move through life with clarity, confidence, and purpose — both physically and mentally.
            </p>
            <Link to="/philosophy" className="link-cta">{t("Explore the philosophy")}</Link>
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <div className="section-head">
            <h2>A ritual behind every piece</h2>
          </div>
          <ol className="ritual">
            {[
              { n: "01", title: "Choose your goal", src: img.ritual1, pos: "50% 30%", alt: "Man in a charcoal hoodie and shorts on a coastal path" },
              { n: "02", title: "Set your intention", src: img.ritual2, pos: "50% 30%", alt: "Woman in a grey knit set tying back her hair in a sunlit bathroom" },
              { n: "03", title: "Save it in your Umey Closet", src: img.ritual3, pos: "50% 30%", alt: "Two women in pink tennis dresses leaning on a court net" },
            ].map((s, i) => (
              <li key={s.n} className="step">
                <div className="ratio45"><img src={s.src} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos }} /></div>
                <div>
                  <span className="step-num">{s.n}</span>
                  <h3 className="title">{s.title}</h3>
                  {i === 2 && <Link to="/closet" className="link-cta">{t("Open your Umey Closet")}</Link>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="join">
        <div className="join-media">
          <img src={img.joinWoman} alt="Woman in a navy crop top and shorts seated on a court" loading="lazy" style={{ objectPosition: "50% 20%" }} />
        </div>
        <div className="join-copy">
          <h2>New to Umey?</h2>
          <p className="body">Join our community and enjoy 15% off your first order.</p>
          <div className="hero-actions">
            <Link to="/account?view=join" className="btn light">{t("Join Umey")}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Made with intention</h2>
            <Link to="/fabrics" className="link-cta">{t("Our Fabrics")}</Link>
          </div>
          <div className="fabric-row5 rail">
            {FABRICS.map((f) => (
              <Link key={f.slug} to={`/fabrics#${f.slug}`} className="fabric-tile">
                <div className="ratio11"><FabricImage f={f} /></div>
                <div className="title">{f.name}</div>
                <p>{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
