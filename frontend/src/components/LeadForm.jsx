import React, { useState } from "react";
import { CONFIG } from "../config";
import { WA_URL, waWithText, track } from "../utils";
import { WaIcon } from "./Common";

const CLINIC_TYPES = ["General Clinic", "Physiotherapy Centre", "Orthopaedic / Spine Clinic", "Dental Clinic", "Multispeciality Clinic", "Other"];
const DOCTORS = ["1 Doctor", "2–5 Doctors", "6–10 Doctors", "More than 10 Doctors"];
const FEATURES = ["Clinic Website", "Online Appointments", "Patient Management", "Staff Attendance", "Visitor Registration", "Additional Custom Features", "Complete Clinic Management"];
const EMPTY = { name: "", clinic: "", phone: "", city: "", email: "", clinicType: "", doctors: "", message: "", website: "" };
const STEP1 = ["name", "phone", "clinic", "city"];
const STEP2 = ["email", "clinicType", "doctors"];

function check(f, keys) {
  const e = {};
  keys.forEach((k) => { if (!f[k].trim()) e[k] = "Required"; });
  if (keys.includes("email") && !e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email";
  if (keys.includes("phone") && !e.phone && !/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))) e.phone = "Enter a valid 10-digit mobile number";
  return e;
}

/* Two-step lead form: contact details first (short, low friction), clinic requirements second. */
export default function LeadForm({ id, dark = false }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState(EMPTY);
  const [features, setFeatures] = useState([]);
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | ok | fail
  const [waAfter, setWaAfter] = useState("");
  const [failMsg, setFailMsg] = useState("");

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: "" }); };
  const toggle = (x) => setFeatures(features.includes(x) ? features.filter((y) => y !== x) : [...features, x]);
  const fid = (k) => `${id}-${k}`;

  function next() {
    const er = check(f, STEP1);
    setErr(er);
    if (Object.keys(er).length) { document.getElementById(fid(STEP1.find((k) => er[k])))?.focus(); return; }
    setStep(2);
  }

  function submit(e) {
    e.preventDefault();
    if (step === 1) return next();
    if (f.website) return; // honeypot
    const er = check(f, STEP2);
    setErr(er);
    if (Object.keys(er).length) { document.getElementById(fid(STEP2.find((k) => er[k])))?.focus(); return; }

    const payload = JSON.stringify({ ...f, features: features.join(", "), page: location.href });
    const text = [
      "Hello Digital Dude! I came across your website and just submitted a demo request for your Clinic Management Software.",
      "",
      `Name: ${f.name}`, `Clinic: ${f.clinic}`, `City: ${f.city}`, `Clinic type: ${f.clinicType}`, `Doctors: ${f.doctors}`,
      features.length ? `Interested in: ${features.join(", ")}` : null,
      "", "Please arrange a personalised demo for my clinic."
    ].filter((l) => l !== null).join("\n");
    const link = waWithText(text);
    const send = () => fetch(CONFIG.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: payload,
      keepalive: true // survives the page navigating away to WhatsApp
    });

    track("Lead", { content_name: "Clinic Management Demo", clinic_type: f.clinicType });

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
  const select = (k, label, opts) => (
    <div className="fld">
      <label htmlFor={fid(k)}>{label}</label>
      <select id={fid(k)} value={f[k]} onChange={set(k)} className={err[k] ? "invalid" : ""} aria-invalid={!!err[k]}>
        <option value="">Select…</option>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
      <div className="err" aria-live="polite">{err[k]}</div>
    </div>
  );

  return (
    <form className={`form-card${dark ? " on-dark" : ""}`} onSubmit={submit} noValidate>
      <div className="form-head">
        <h3>Book your personalised demo</h3>
        <p>Takes about a minute. No obligation.</p>
        <div className="steps" aria-label={`Step ${step} of 2`}>
          <span className="on" /><span className={step === 2 ? "on" : ""} /><em>Step {step} of 2</em>
        </div>
      </div>

      {step === 1 && (
        <div className="fields two">
          {field("name", "Your name", { autoComplete: "name", placeholder: "Dr. / Mr. / Ms." })}
          {field("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "10-digit number" })}
          {field("clinic", "Clinic name", { autoComplete: "organization" })}
          {field("city", "City", { autoComplete: "address-level2", placeholder: "e.g. Chennai" })}
          <button className="btn btn-primary btn-block" type="submit">Continue <span aria-hidden="true">→</span></button>
        </div>
      )}

      {step === 2 && (
        <div className="fields">
          {field("email", "Email address", { type: "email", autoComplete: "email" })}
          {select("clinicType", "Clinic type", CLINIC_TYPES)}
          {select("doctors", "Number of doctors", DOCTORS)}
          <fieldset>
            <legend>What are you looking for? <small>(optional)</small></legend>
            <div className="chips">
              {FEATURES.map((x) => (
                <label key={x}><input type="checkbox" checked={features.includes(x)} onChange={() => toggle(x)} /><span>{x}</span></label>
              ))}
            </div>
          </fieldset>
          <div className="fld">
            <label htmlFor={fid("message")}>Anything specific? <small>(optional)</small></label>
            <textarea id={fid("message")} value={f.message} onChange={set("message")} rows={3} />
          </div>
          <div className="hp" aria-hidden="true"><label>Leave blank<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
          <button className="btn btn-primary btn-block" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Request My Demo"}
          </button>
          <button type="button" className="back" onClick={() => setStep(1)}>← Back</button>
        </div>
      )}

      <div role="status" aria-live="polite">
        {state === "fail" && (
          <div className="status bad">{failMsg} Please try again{WA_URL ? <> or <a href={WA_URL} target="_blank" rel="noopener">message us on WhatsApp</a></> : ""}.</div>
        )}
      </div>
    </form>
  );
}
