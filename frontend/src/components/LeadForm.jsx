import React, { useState } from "react";
import { CONFIG } from "../config";
import { WA_URL, waWithText, track } from "../utils";
import { WaIcon } from "./Common";

const EMPTY = { name: "", phone: "", clinic: "", city: "", website: "" };
const REQUIRED = ["name", "phone", "clinic", "city"];

function check(f) {
  const e = {};
  REQUIRED.forEach((k) => { if (!f[k].trim()) e[k] = "Required"; });
  if (!e.phone && !/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))) e.phone = "Enter a valid 10-digit mobile number";
  return e;
}

/* Single-step lead form: name, mobile, clinic, city. */
export default function LeadForm({ id, dark = false }) {
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | ok | fail
  const [waAfter, setWaAfter] = useState("");
  const [failMsg, setFailMsg] = useState("");

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: "" }); };
  const fid = (k) => `${id}-${k}`;

  function submit(e) {
    e.preventDefault();
    if (f.website) return; // honeypot
    const er = check(f);
    setErr(er);
    if (Object.keys(er).length) { document.getElementById(fid(REQUIRED.find((k) => er[k])))?.focus(); return; }

    const payload = JSON.stringify({ ...f, page: location.href });
    const text = [
      "Hello Digital Dude! I came across your website and just submitted a demo request for your Clinic Management Software.",
      "",
      `Name: ${f.name}`, `Clinic: ${f.clinic}`, `City: ${f.city}`,
      "", "Please arrange a personalised demo for my clinic."
    ].join("\n");
    const link = waWithText(text);
    const send = () => fetch(CONFIG.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: payload,
      keepalive: true // survives the page navigating away to WhatsApp
    });

    track("Lead", { content_name: "Clinic Management Demo" });

    if (link) {
      // Fast path: go to WhatsApp immediately; the lead is saved in the background.
      // Opened synchronously inside the click so browsers don't block it.
      send().catch((err) => console.error("Lead save failed:", err));
      setWaAfter(link);
      setState("ok");
      if (!window.open(link, "_blank")) window.location.href = link;
      return;
    }

    // No WhatsApp number configured: wait for the save and confirm on the page.
    setState("sending");
    send()
      .then((r) => { if (!r.ok) throw new Error("Server responded " + r.status); setState("ok"); })
      .catch((err) => {
        console.error("Lead submit failed:", err);
        setFailMsg(err instanceof TypeError ? "We couldn't reach the server." : "The server couldn't save your request.");
        setState("fail");
      });
  }

  if (state === "ok") {
    return (
      <div className={`form-card${dark ? " on-dark" : ""}`} role="status" aria-live="polite">
        <div className="done">
          <span className="done-ico" aria-hidden="true">✓</span>
          <h3>Thank you — request received.</h3>
          <p>{waAfter ? "WhatsApp should have opened with your details. If it didn't, tap the button below." : "Our team will contact you shortly to arrange your personalised demo."}</p>
          {waAfter && <a className="btn btn-wa btn-block" href={waAfter}><WaIcon />Open WhatsApp now</a>}
        </div>
      </div>
    );
  }

  const field = (k, label, props = {}) => (
    <div className="fld">
      <label htmlFor={fid(k)}>{label}</label>
      <input id={fid(k)} value={f[k]} onChange={set(k)} className={err[k] ? "invalid" : ""} aria-invalid={!!err[k]} {...props} />
      <div className="err" aria-live="polite">{err[k]}</div>
    </div>
  );

  return (
    <form className={`form-card${dark ? " on-dark" : ""}`} onSubmit={submit} noValidate>
      <div className="form-head">
        <h3>Book your personalised demo</h3>
        <p>Takes under a minute. No obligation.</p>
      </div>

      <div className="fields two">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "10-digit number" })}
        {field("clinic", "Clinic name", { autoComplete: "organization" })}
        {field("city", "City", { autoComplete: "address-level2", placeholder: "e.g. Chennai" })}
        <div className="hp" aria-hidden="true"><label>Leave blank<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
        <button className="btn btn-primary btn-block" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Request My Demo"}
        </button>
      </div>

      <div role="status" aria-live="polite">
        {state === "fail" && (
          <div className="status bad">{failMsg} Please try again{WA_URL ? <> or <a href={WA_URL} target="_blank" rel="noopener">message us on WhatsApp</a></> : ""}.</div>
        )}
      </div>
    </form>
  );
}
