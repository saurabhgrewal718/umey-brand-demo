import { FormEvent, useEffect, useRef, useState } from "react";
import { img } from "../images";
import { useI18n } from "../i18n";
import { CloseIcon, LayersIcon, StarIcon, TicketIcon } from "./icons";

const BENEFITS = [
  { Icon: TicketIcon, a: "15% off", b: "your first order" },
  { Icon: LayersIcon, a: "Early access", b: "to collections" },
  { Icon: StarIcon, a: "Exclusive", b: "benefits" },
];

const KEY = "umey-brand-demo-popup-seen";
const DELAY_MS = 15000;

// Shows once per visitor, after 15 seconds of browsing or on exit intent (desktop), and never on the cart, checkout or account pages
// (`enabled` is false there, which also restarts the timer). Closes with X, Esc or a click outside.
export default function Popup({ forceOpen, enabled }: { forceOpen: boolean; enabled: boolean }) {
  const [open, setOpen] = useState(forceOpen);
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (forceOpen || !enabled) return;
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {
      /* ignore */
    }
    if (seen) return;
    const show = () => setOpen(true);
    const timer = window.setTimeout(show, DELAY_MS);
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) show();
    };
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [forceOpen, enabled]);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  // The two-column pop-up (photo left, copy right) with the Umey Circle copy from the client's reference (13 Dec).
  // Everything must fit in one view: spacing tightens on short desktop windows, and on phones the photo gives up height first.
  return (
    <div className="popup-bg" onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="pop-title" className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup-img">
          <img src={img.joinWoman} alt="Woman in a navy crop top and shorts seated on a court" style={{ objectPosition: "50% 20%" }} />
        </div>
        <button ref={closeRef} className="icon-btn popup-close" aria-label={t("Close")} onClick={close}><CloseIcon /></button>
        <div className="popup-body">
          <img src={img.logoWaveDark} alt="" className="popup-mark" />
          <h2 id="pop-title">{t("Join Umey Circle.")}</h2>
          <p className="body">{t("Become part of our world and enjoy 15% off your first order, early access to new collections and exclusive member benefits.")}</p>
          <ul className="popup-perks">
            {BENEFITS.map(({ Icon, a, b }) => (
              <li key={a}><Icon /><span>{t(a)}<br />{t(b)}</span></li>
            ))}
          </ul>
          {done ? (
            <p role="status" className="popup-done">{t("Welcome to Umey Circle. Your welcome code is on its way to")} {email}. <span className="muted">(Demo: nothing was sent.)</span></p>
          ) : (
            <form onSubmit={submit} className="popup-form">
              <label htmlFor="pop-email">{t("Email address")}</label>
              <input id="pop-email" type="email" required autoComplete="email" className="field" placeholder={t("Enter your email")} value={email} onChange={(e) => setEmail(e.target.value)} />
              <p className="small muted">[Consent line] Unsubscribe at any time.</p>
              <button className="btn dark tall">{t("Become a member")}</button>
            </form>
          )}
          <p className="popup-note">{t("Complimentary membership. More than what you wear.")}</p>
        </div>
      </div>
    </div>
  );
}
