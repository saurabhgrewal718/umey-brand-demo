import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { img } from "../images";
import Accordion from "../components/Accordion";

const TOPICS = ["Shipping", "Returns", "Sizing", "Care"];
const QS = TOPICS.flatMap((t) => [1, 2].map((n) => ({ topic: t, id: `${t}-${n}`, label: `[${t} question ${n}]` })));

export default function Help() {
  const { t } = useI18n();
  const [topic, setTopic] = useState("Shipping");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="section center" style={{ paddingTop: 88, paddingBottom: 48 }}>
        <h1>Help and contact</h1>
        <p className="body body-c">[One line: typical reply time]</p>
      </section>

      <section className="section help pt0">
        <div>
          <h2 className="h3">Frequently asked questions</h2>
          <div className="chips">
            {TOPICS.map((c) => (
              <button key={c} className={`chip ${topic === c ? "on" : ""}`} aria-pressed={topic === c} onClick={() => setTopic(c)}>{c}</button>
            ))}
          </div>
          <Accordion key={topic} items={QS.filter((q) => q.topic === topic).map((q) => ({ id: q.id, label: q.label, body: "[Answer copy]" }))} />
          <p className="small" style={{ marginTop: 20 }}>
            More detail: <Link to="/shipping-returns" className="underline">Shipping &amp; Returns</Link> · <Link to="/size-guide" className="underline">Size guide</Link>
          </p>
        </div>

        <div id="contact" className="panel blue anchor">
          <h2 className="h3">Send us a message</h2>
          {sent ? (
            <p role="status" className="strong">Message received. (Demo: nothing was sent.)</p>
          ) : (
            <form onSubmit={submit} className="stack">
              <label htmlFor="n">Name</label>
              <input id="n" required className="field" />
              <label htmlFor="e">Email</label>
              <input id="e" type="email" required className="field" />
              <label htmlFor="o">Order number (optional)</label>
              <input id="o" className="field" />
              <label htmlFor="m">Message</label>
              <textarea id="m" rows={5} required className="field area" />
              <button className="btn-pill dark">{t("Send message")}</button>
              <p className="small">[Consent line + link to privacy policy]</p>
            </form>
          )}
        </div>
      </section>

      <section className="section sand center">
        <img src={img.logoWaveDark} alt="" className="help-mark" />
        <div className="grid-3">
          <div><b>Email</b><p className="muted">[email address]</p></div>
          <div><b>Social</b><p className="muted">[Instagram handle]</p></div>
          <div><b>Business details</b><p className="muted">[Company name · KvK · VAT]</p></div>
        </div>
      </section>
    </>
  );
}
