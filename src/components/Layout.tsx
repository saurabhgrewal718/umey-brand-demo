import { useEffect, useRef, useState, FormEvent } from "react";
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../cart";
import { useCloset } from "../closet";
import { useI18n } from "../i18n";
import { img } from "../images";
import { products, money, SLOGANS } from "../data";
import { useInView } from "../useInView";
import { BagIcon, CloseIcon, GlobeIcon, HelpIcon, MenuIcon, SaveIcon, SearchIcon, UserIcon } from "./icons";
import Popup from "./Popup";

// Umey World: the brand side of the site, one panel under the header.
const WORLD = [
  { to: "/philosophy", label: "Our Philosophy" },
  { to: "/philosophy#the-practice", label: "The Practice" },
  { to: "/fabrics", label: "Our Fabrics" },
  { to: "/journal", label: "Journal" },
  { to: "/closet", label: "Umey Closet" },
];
const SEARCH_SHORTCUTS = [
  { to: "/product/1", label: "Umey T-shirt" },
  { to: "/intention", label: "Shop by Intention" },
  { to: "/fabrics", label: "Our Fabrics" },
  { to: "/size-guide", label: "Size guide" },
];

// The newsletter pop-up never shows while someone is buying or signing in.
const NO_POPUP = ["/cart", "/checkout", "/order-confirmed", "/account"];

export default function Layout() {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();
  const closet = useCloset();
  const nav = useNavigate();
  const { pathname, search, hash } = useLocation();
  const [params] = useSearchParams();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [popupKey, setPopupKey] = useState(0);
  const [news, setNews] = useState("");
  const [newsDone, setNewsDone] = useState(false);
  const lastPath = useRef("");
  const [moment, momentSeen] = useInView<HTMLDivElement>(0.35);

  // The header sits on the home hero, transparent, until the page moves or a panel opens.
  const overlay = pathname === "/" && !scrolled && !drop && !searching;
  const forParam = pathname === "/shop" ? params.get("for") : null;
  const worldActive = WORLD.some((w) => w.to.split("#")[0] === pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setDrop(false);
    setSearching(false);
  }, [pathname, search, hash]);

  // A new page opens at the top (or at its #section). A #section link on the same page scrolls there smoothly.
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: samePage ? "smooth" : "instant" });
    else window.scrollTo({ top: 0, behavior: samePage ? "smooth" : "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    if (!drop && !searching && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrop(false);
      setSearching(false);
      setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drop, searching, menu]);

  useEffect(() => {
    document.body.classList.toggle("locked", menu);
    return () => document.body.classList.remove("locked");
  }, [menu]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    nav(`/shop?q=${encodeURIComponent(q.trim())}`);
    setSearching(false);
    setQ("");
  };
  const hits = (q.trim() ? products.filter((p) => `${p.name} ${p.category} ${p.fabric} ${p.colours.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase())) : products).slice(0, 4);
  const toggleLang = () => setLang(lang === "en" ? "nl" : "en");

  return (
    <>
      {/* Offer and code as on umey.world (Dec 2026). */}
      <Link to="/account?view=join" className="announce">
        <span className="d-only">{t("Subscribe and get 15% off your first purchase. Use code: UMEY15")}</span>
        <span className="m-only">{t("15% off your first order: UMEY15")}</span>
      </Link>

      <div className={`hdr-wrap ${overlay ? "overlay-on" : ""}`}>
        <header className="hdr">
          <div className="hdr-left m-only">
            <button className="icon-btn" aria-label={t("Menu")} aria-expanded={menu} aria-controls="drawer" onClick={() => setMenu(true)}><MenuIcon /></button>
            <button className="icon-btn" aria-label={t("Search")} aria-expanded={searching} onClick={() => setSearching((s) => !s)}><SearchIcon /></button>
          </div>
          <Link to="/" className="brand" aria-label="Umey, home">
            <img src={img.logoFullDark} alt="umey" />
          </Link>
          <nav className="hdr-nav" aria-label="Main">
            <Link to="/shop?for=Women" className={forParam === "Women" ? "active" : ""}>{t("Women")}</Link>
            <Link to="/shop?for=Men" className={forParam === "Men" ? "active" : ""}>{t("Men")}</Link>
            <Link to="/intention" className={pathname === "/intention" ? "active" : ""}>{t("Shop by Intention")}</Link>
            <div
              className={`nav-drop ${drop ? "open" : ""}`}
              onMouseEnter={() => setDrop(true)}
              onMouseLeave={() => setDrop(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}
            >
              <button className={worldActive ? "active" : ""} aria-expanded={drop} aria-controls="world-panel" onClick={() => setDrop((d) => !d)}>
                {t("Umey World")}
              </button>
              <div id="world-panel" className="drop-menu">
                <div className="drop-inner">
                  <div className="drop-links">
                    {WORLD.map((w) => <Link key={w.to} to={w.to} onClick={() => setDrop(false)}>{t(w.label)}</Link>)}
                  </div>
                  <div className="drop-cards">
                    <Link to="/philosophy" className="drop-card" onClick={() => setDrop(false)}>
                      <div className="frame"><img src={img.philosophy} alt="" loading="lazy" /></div>
                      <span>Where mindset meets movement</span>
                    </Link>
                    <Link to="/closet" className="drop-card" onClick={() => setDrop(false)}>
                      <div className="frame"><img src={img.ritual3} alt="" loading="lazy" style={{ objectPosition: "50% 35%" }} /></div>
                      <span>A ritual behind every piece</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <div className="hdr-icons">
            <button className="icon-btn d-only" aria-label={t("Search")} aria-expanded={searching} onClick={() => setSearching((s) => !s)}><SearchIcon /></button>
            <Link to="/account" className="icon-btn d-only" aria-label={t("Account")}><UserIcon /></Link>
            <Link to="/closet" className="icon-btn d-only" aria-label={`${t("Umey Closet")} (${closet.ids.length})`}>
              <SaveIcon />
              {closet.ids.length > 0 && <span className="badge-count">{closet.ids.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn" aria-label={`${t("Bag")} (${count})`}>
              <BagIcon />
              {count > 0 && <span className="badge-count">{count}</span>}
            </Link>
          </div>
        </header>

        {searching && (
          <div className="search-panel">
            <div className="search-inner">
              <form onSubmit={onSearch} className="search-row" role="search">
                <SearchIcon />
                <label className="sr" htmlFor="q">{t("Search")}</label>
                <input id="q" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("What are you looking for?")} autoComplete="off" />
                <button type="button" className="icon-btn" aria-label={t("Close search")} onClick={() => setSearching(false)}><CloseIcon /></button>
              </form>
              <div className="search-sugg">
                <div>
                  <span className="eyebrow">{q.trim() ? t("Suggestions") : t("Popular")}</span>
                  <ul>
                    {SEARCH_SHORTCUTS.map((s) => <li key={s.to}><Link to={s.to} className="underline">{t(s.label)}</Link></li>)}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">{t("Products")}</span>
                  {hits.length ? (
                    <div className="search-hits">
                      {hits.map((p) => (
                        <Link key={p.id} to={`/product/${p.id}`} className="search-hit">
                          <div className="frame"><img src={p.images[0]} alt="" loading="lazy" /></div>
                          <span>{p.name}<br /><span className="muted tabular">{money(p.price)}</span></span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="muted">{t("Nothing matches that yet. Try a colour, a fabric or an intention.")}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className={`drop-scrim ${drop || searching ? "on" : ""}`} onClick={() => setSearching(false)} aria-hidden="true" />

      <div className={`drawer-bg ${menu ? "open" : ""}`} onClick={() => setMenu(false)} aria-hidden="true" />
      <aside id="drawer" className={`drawer ${menu ? "open" : ""}`} aria-label={t("Menu")} aria-hidden={!menu}>
        <div className="drawer-head">
          <img src={img.logoFullDark} alt="umey" />
          <button className="icon-btn" aria-label={t("Close menu")} onClick={() => setMenu(false)}><CloseIcon /></button>
        </div>
        <nav className="drawer-nav" aria-label="Mobile">
          <Link to="/shop?for=Women">{t("Women")}</Link>
          <Link to="/shop?for=Men">{t("Men")}</Link>
          <Link to="/intention">{t("Shop by Intention")}</Link>
          <Link to="/shop">{t("Shop All")}</Link>
          <Link to="/philosophy">{t("Umey World")}</Link>
          <div className="drawer-sub">
            {WORLD.filter((w) => w.to !== "/closet").map((w) => <Link key={w.to} to={w.to} onClick={() => setMenu(false)}>{t(w.label)}</Link>)}
          </div>
        </nav>
        <div className="drawer-foot">
          <Link to="/account"><UserIcon />{t("Account")}</Link>
          <Link to="/closet"><SaveIcon />{t("Umey Closet")}{closet.ids.length > 0 && ` (${closet.ids.length})`}</Link>
          <Link to="/help"><HelpIcon />{t("Help")}</Link>
          <button onClick={toggleLang}><GlobeIcon />{lang === "en" ? "Nederlands" : "English"} · EUR</button>
        </div>
      </aside>

      <main>
        <Outlet />
      </main>

      <footer className="ftr">
        <div className="ftr-inner">
          {/* The closing brand moment: the Wave fades in, then the three messages rise one by one (styles: .ftr-moment). */}
          <div ref={moment} className={`ftr-moment ${momentSeen ? "in" : ""}`}>
            <img src={img.logoWaveLight} alt="" className="slogan-mark" />
            <div className="slogans">
              {SLOGANS.map((s) => <p key={s}>{s}</p>)}
            </div>
          </div>

          <div className="ftr-main">
            <div className="ftr-news">
              <h3>Stay in motion.</h3>
              <p>Be the first to discover new collections, stories and what’s next for Umey.</p>
              {newsDone ? (
                <p role="status" className="light">Thanks, {news} is on the list. (Demo: nothing was sent.)</p>
              ) : (
                <form className="inline-form" onSubmit={(e) => { e.preventDefault(); setNewsDone(true); }}>
                  <label className="sr" htmlFor="ftr-email">Email</label>
                  <input id="ftr-email" type="email" required placeholder="Email address" value={news} onChange={(e) => setNews(e.target.value)} />
                  <button className="btn light">{t("Subscribe")}</button>
                </form>
              )}
            </div>
            <div className="ftr-col">
              <b>{t("Shop")}</b>
              <Link to="/shop?for=Women">{t("Women")}</Link>
              <Link to="/shop?for=Men">{t("Men")}</Link>
              <Link to="/intention">{t("Shop by Intention")}</Link>
              <Link to="/shop">{t("Shop All")}</Link>
            </div>
            <div className="ftr-col">
              <b>{t("Umey World")}</b>
              {WORLD.map((w) => <Link key={w.to} to={w.to}>{t(w.label)}</Link>)}
            </div>
            <div className="ftr-col">
              <b>{t("Help")}</b>
              <Link to="/shipping-returns">{t("Shipping & Returns")}</Link>
              <Link to="/size-guide">{t("Size guide")}</Link>
              <Link to="/help">FAQ</Link>
              <Link to="/help#contact">{t("Contact")}</Link>
              <Link to="/account">{t("Account")}</Link>
            </div>
          </div>

          <div className="ftr-base">
            <span>© {new Date().getFullYear()} umey.world</span>
            <nav aria-label="Legal">
              <Link to="/legal/privacy">{t("Privacy")}</Link>
              <Link to="/legal/terms">{t("Terms")}</Link>
              <Link to="/legal/cookies">Cookies</Link>
            </nav>
            <button className="link-btn" onClick={toggleLang} aria-label="Switch language">
              {lang === "en" ? "English" : "Nederlands"} · EUR
            </button>
          </div>
          <div className="ftr-demo">
            <button className="link-btn" onClick={() => setPopupKey((k) => k + 1)}>Demo: show newsletter pop-up</button>
            <Link to="/typography" className="link-btn">Demo: typography system</Link>
          </div>
        </div>
      </footer>

      <Popup key={popupKey} forceOpen={popupKey > 0} enabled={!NO_POPUP.includes(pathname)} />
    </>
  );
}
