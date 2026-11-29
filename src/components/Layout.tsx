import { useEffect, useRef, useState, FormEvent } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../cart";
import { useI18n } from "../i18n";
import { img } from "../images";
import Popup from "./Popup";

type NavItem = { to: string; label: string; sub?: { to: string; label: string }[] };

const LINKS: NavItem[] = [
  { to: "/shop", label: "Shop All" },
  { to: "/intention", label: "Shop by Intention" },
  {
    to: "/philosophy",
    label: "Our Philosophy",
    sub: [
      { to: "/philosophy", label: "Our Story" },
      { to: "/philosophy#the-wave", label: "The Wave" },
      { to: "/fabrics", label: "Our Fabrics" },
    ],
  },
  { to: "/journal", label: "Journal" },
];

// The newsletter pop-up never shows while someone is buying or signing in.
const NO_POPUP = ["/cart", "/checkout", "/order-confirmed", "/account"];

export default function Layout() {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();
  const nav = useNavigate();
  const { pathname, hash } = useLocation();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [popupKey, setPopupKey] = useState(0);
  const lastPath = useRef("");
  const overlay = pathname === "/";

  // A new page opens at the top (or at its #section). A #section link on the same page scrolls there smoothly.
  useEffect(() => {
    setMenu(false);
    setDrop(false);
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: samePage ? "smooth" : "instant" });
    else window.scrollTo({ top: 0, behavior: samePage ? "smooth" : "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    if (!drop) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrop(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drop]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    nav(`/shop?q=${encodeURIComponent(q.trim())}`);
    setSearching(false);
    setQ("");
  };

  return (
    <>
      <div className="announce">Free shipping over €150 · demo content</div>

      <div className={`hdr-wrap ${overlay ? "overlay" : ""}`}>
        <header className="hdr">
          <button className="hamburger" aria-label={t("Menu")} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            {menu ? "✕" : "☰"}
          </button>
          <Link to="/" className="brand" aria-label="umey home">
            <img src={img.logoFullDark} alt="umey" />
          </Link>
          <nav className="hdr-nav" aria-label="Main">
            {LINKS.map((l) =>
              l.sub ? (
                <div
                  key={l.to}
                  className={`nav-drop ${drop ? "open" : ""}`}
                  onMouseEnter={() => setDrop(true)}
                  onMouseLeave={() => setDrop(false)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}
                >
                  <NavLink to={l.to} className={l.sub.some((s) => s.to.split("#")[0] === pathname) ? "active" : ""}>
                    {t(l.label)}
                  </NavLink>
                  <button className="drop-toggle" aria-label={`${t(l.label)}: submenu`} aria-expanded={drop} aria-controls="nav-sub" onClick={() => setDrop((d) => !d)}>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
                  </button>
                  <div id="nav-sub" className="drop-menu">
                    <div className="drop-panel">
                      {l.sub.map((s) => (
                        <Link key={s.label} to={s.to} onClick={() => setDrop(false)}>{t(s.label)}</Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "active" : "")}>
                  {t(l.label)}
                </NavLink>
              )
            )}
          </nav>
          <div className="hdr-right">
            {searching ? (
              <form onSubmit={onSearch} className="search" role="search">
                <label className="sr" htmlFor="q">{t("Search")}</label>
                <input id="q" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" onBlur={() => !q && setSearching(false)} />
              </form>
            ) : (
              <button className="link-btn hide-sm" onClick={() => setSearching(true)}>{t("Search")}</button>
            )}
            <button className="link-btn hide-sm" onClick={() => setLang(lang === "en" ? "nl" : "en")} aria-label="Switch language">
              {lang === "en" ? "EN (EUR)" : "NL (EUR)"}
            </button>
            <Link to="/account" className="hide-sm">{t("Account")}</Link>
            <Link to="/cart" className="bag-link">{t("Bag")} ({count})</Link>
          </div>
        </header>
        {menu && (
          <div className="mobile-menu">
            {LINKS.map((l) => (
              <div key={l.to} className="mobile-group">
                <Link to={l.to}>{t(l.label)}</Link>
                {l.sub?.slice(1).map((s) => (
                  <Link key={s.label} to={s.to} className="mobile-sub" onClick={() => setMenu(false)}>{t(s.label)}</Link>
                ))}
              </div>
            ))}
            <Link to="/account">{t("Account")}</Link>
            <Link to="/help">{t("Help")}</Link>
            <button className="link-btn" onClick={() => setLang(lang === "en" ? "nl" : "en")}>
              {lang === "en" ? "Nederlands" : "English"}
            </button>
          </div>
        )}
      </div>

      <main>
        <Outlet />
      </main>

      <footer className="ftr">
        <div>
          <img src={img.logoStackedLight} alt="umey.world" className="ftr-logo" />
          <p className="ftr-line">Designed for the body. Aligned with the mind.</p>
        </div>
        <div className="ftr-col">
          <b>{t("Shop")}</b>
          <Link to="/shop">{t("Shop All")}</Link>
          <Link to="/intention">{t("Shop by Intention")}</Link>
          <Link to="/shop?cat=Sets">Sets</Link>
        </div>
        <div className="ftr-col">
          <b>Umey</b>
          <Link to="/philosophy">{t("Our Philosophy")}</Link>
          <Link to="/fabrics">{t("Our Fabrics")}</Link>
          <Link to="/journal">{t("Journal")}</Link>
          <Link to="/account?view=join">{t("Join Umey")}</Link>
        </div>
        <div className="ftr-col">
          <b>{t("Help")}</b>
          <Link to="/shipping-returns">{t("Shipping & Returns")}</Link>
          <Link to="/size-guide">{t("Size guide")}</Link>
          <Link to="/help">FAQ</Link>
          <Link to="/help#contact">{t("Contact")}</Link>
        </div>
        <div className="ftr-col">
          <b>{t("Legal")}</b>
          <Link to="/legal/privacy">{t("Privacy")}</Link>
          <Link to="/legal/terms">{t("Terms")}</Link>
          <Link to="/legal/cookies">Cookies</Link>
        </div>
        <div className="ftr-demo">
          <button className="link-btn" onClick={() => setPopupKey((k) => k + 1)}>Demo: show newsletter pop-up</button>
          <Link to="/typography" className="link-btn">Demo: typography system</Link>
        </div>
      </footer>

      <Popup key={popupKey} forceOpen={popupKey > 0} enabled={!NO_POPUP.includes(pathname)} />
    </>
  );
}
