import { FormEvent, useEffect, useState } from "react";
import { img } from "../images";

const KEY = "umey-brand-demo-popup-seen";
const DELAY_MS = 15000;

// Shows once per visitor, after 15 seconds of browsing or on exit intent (desktop), and never on the cart, checkout or account pages
// (`enabled` is false there, which also restarts the timer). Closes with X, Esc or a click outside.
export default function Popup({ forceOpen, enabled }: { forceOpen: boolean; enabled: boolean }) {
  const [open, setOpen] = useState(forceOpen);
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <div className="popup-bg" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label="Welcome offer" className="popup" onClick={(e) => e.stopPropagation()}>
        <img src={img.waveLounge} alt="A sculpted wave-shaped lounger beside still water" className="popup-img" />
        <div className="popup-body">
          <button className="popup-close" aria-label="Close" onClick={close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
          <img src={img.logoWaveDark} alt="" className="popup-mark" />
          <h2>Welcome to Umey.</h2>
          <p className="body">Join our community and enjoy 15% off your first order.</p>
          {done ? (
            <p role="status" className="strong">Welcome. Your offer is on its way to {email}. (Demo: nothing was sent.)</p>
          ) : (
            <form onSubmit={submit} className="stack">
              <label htmlFor="pop-email" className="strong">Email address</label>
              <input id="pop-email" type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
              <p className="small muted">[Consent line] Terms of Use · Privacy Policy. Unsubscribe at any time.</p>
              <button className="btn-pill dark">Unlock your welcome offer</button>
              <p className="small muted">[Offer fine print, e.g. valid for 14 days]</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
