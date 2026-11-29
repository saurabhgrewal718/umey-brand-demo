import { FormEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { img } from "../images";

// Join Umey / Sign in. Demo only: nothing is created or sent. In the real build this is Shopify customer accounts.
export default function Account() {
  const [params, setParams] = useSearchParams();
  const join = params.get("view") === "join";
  const [name, setName] = useState("");
  // Which form was submitted. Opening the other one (or the Account link again) shows a form, not the confirmation.
  const [submitted, setSubmitted] = useState<"join" | "signin" | null>(null);
  const done = submitted === (join ? "join" : "signin");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(join ? "join" : "signin");
  };
  const show = (view: "join" | "signin") => {
    setSubmitted(null);
    setParams(view === "join" ? { view } : {}, { replace: true });
  };

  return (
    <section className="split account">
      <img src={img.spaPool} alt="A quiet spa pool lit by a circular wall light" className="split-img" />
      <div className="split-text">
        <div className="chips" role="tablist" aria-label="Account" style={{ marginBottom: 0 }}>
          <button role="tab" aria-selected={join} className={`chip ${join ? "on" : ""}`} onClick={() => show("join")}>Join Umey</button>
          <button role="tab" aria-selected={!join} className={`chip ${join ? "" : "on"}`} onClick={() => show("signin")}>Sign in</button>
        </div>

        {done ? (
          <div role="status" className="stack">
            <h1>{join ? `Welcome to Umey${name ? `, ${name}` : ""}.` : "Welcome back."}</h1>
            <p className="body">Demo: no account was created and nothing was sent. In the real build you would now see your orders and details.</p>
            <Link to="/shop" className="btn-pill dark" style={{ alignSelf: "flex-start" }}>Shop the collection</Link>
          </div>
        ) : join ? (
          <>
            <h1>Join Umey</h1>
            <p className="body">Create your account to save your details, follow your orders and be the first to hear what’s next.</p>
            <form onSubmit={submit} className="stack form">
              <div className="two">
                <div><label htmlFor="a-fn">First name</label><input id="a-fn" required autoComplete="given-name" className="field" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div><label htmlFor="a-ln">Last name</label><input id="a-ln" required autoComplete="family-name" className="field" /></div>
              </div>
              <div><label htmlFor="a-em">Email</label><input id="a-em" type="email" required autoComplete="email" className="field" /></div>
              <div><label htmlFor="a-pw">Password</label><input id="a-pw" type="password" required minLength={8} autoComplete="new-password" className="field" aria-describedby="a-pw-hint" /><p id="a-pw-hint" className="small muted">At least 8 characters.</p></div>
              <label className="radio"><input type="checkbox" /> Email me about new collections and stories</label>
              <button className="btn-pill dark">Create account</button>
              <p className="small muted">[Consent line] Terms of Use · Privacy Policy.</p>
            </form>
          </>
        ) : (
          <>
            <h1>Sign in</h1>
            <p className="body">View your orders and update your details.</p>
            <form onSubmit={submit} className="stack form">
              <div><label htmlFor="s-em">Email</label><input id="s-em" type="email" required autoComplete="email" className="field" /></div>
              <div><label htmlFor="s-pw">Password</label><input id="s-pw" type="password" required autoComplete="current-password" className="field" /></div>
              <button className="btn-pill dark">Sign in</button>
              <p className="small">
                <a href="#" onClick={(e) => e.preventDefault()} className="underline">Forgot your password?</a>
              </p>
            </form>
            <p className="small">
              New to Umey? <button className="link-btn underline" onClick={() => show("join")}>Create an account</button>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
