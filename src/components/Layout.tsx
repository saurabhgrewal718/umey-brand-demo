import { useEffect, useState, FormEvent } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../cart";
import { useI18n } from "../i18n";
import { img } from "../images";
import Popup from "./Popup";

export default function Layout() {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [popupKey, setPopupKey] = useState(0);
  const overlay = pathname === "/";

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
  }, [pathname]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    nav(`/shop?q=${encodeURIComponent(q.trim())}`);
    setSearching(false);
    setQ("");
  };

  const links = [
    { to: "/shop", label: "Shop" },
    { to: "/meditation", label: "Meditation" },
    { to: "/about", label: "About" },
    { to: "/journal", label: "Journal" },
  ];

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
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "active" : "")}>
                {t(l.label)}
              </NavLink>
            ))}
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
            {links.map((l) => (
              <Link key={l.to} to={l.to}>{t(l.label)}</Link>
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
          <p className="ftr-line">Designed for the body, aligned with the mind.</p>
        </div>
        <div className="ftr-col">
          <b>{t("Shop")}</b>
          <Link to="/shop">{t("All products")}</Link>
          <Link to="/shop?cat=Sets">Sets</Link>
        </div>
        <div className="ftr-col">
          <b>{t("Help")}</b>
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
        </div>
      </footer>

      <Popup key={popupKey} forceOpen={popupKey > 0} enabled={pathname === "/"} />
    </>
  );
}
