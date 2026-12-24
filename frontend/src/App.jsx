import React, { useState } from "react";
import { Icon, WaLink, WaIcon, DemoCta, Reveal } from "./components/Common";
import VideoDemo from "./components/VideoDemo";
import LeadForm from "./components/LeadForm";
import { DemoModalProvider } from "./components/Modal";

const TODAY = ["Appointments lost between calls, chats and walk-ins", "Reception phones that never stop ringing", "Patient files on paper, slow to find", "Staff attendance in a manual register", "Visitor and registration entries scattered", "A separate tool for every activity"];
const WITH = ["Patients request appointments from your website", "Requests collected in one list for your staff", "Patient information organised in one place", "Staff accounts and check-ins managed digitally", "Visitor entries and registrations recorded", "One connected platform for the whole clinic"];
const STRIP = ["Clinic website", "Online appointments", "Patient profiles", "Staff attendance", "Visitor tracking", "Custom modules"];
const AUDIENCE = [["steth", "General clinics"], ["run", "Physiotherapy centres"], ["bone", "Orthopaedic & spine clinics"], ["tooth", "Dental clinics"], ["hosp", "Multispeciality clinics"], ["layers", "Specialty healthcare centres"]];
const EXAMPLES = ["Extra fields on patient profiles", "A staff workflow that matches your shifts", "A report your team asks for every week", "A custom module for your speciality", "Connect a third-party tool you already use"];
const INCLUDED = ["Clinic website setup, with your branding", "Standard clinic management platform", "Available standard features", "Initial configuration", "Setup and onboarding assistance"];
const EXTRA = ["Domain registration and renewal", "Additional application features", "Custom modules and integrations", "Any work outside the agreed standard scope"];
const FAQ = [
  ["What does the ₹12,000 + GST cover?", "A one-time setup of your clinic website and the standard clinic management platform: branding, initial configuration, available standard features and setup assistance, within the agreed scope."],
  ["Is the domain name included?", "No. Domain registration and renewal are charged separately. Your website is deployed on your clinic's own domain."],
  ["Can you build features specific to my clinic?", "Yes. We can develop additional features around your workflow, subject to technical feasibility. Custom development is not free: it is quoted separately before any work begins."],
  ["Is this a hospital ERP?", "No. It is designed for private clinics and specialty healthcare centres, from single-doctor clinics to multi-doctor practices."],
  ["Is this clinic management software for dental and physiotherapy clinics?", "Yes. It is designed for general clinics, physiotherapy centres, orthopaedic and spine clinics, dental clinics, multispeciality clinics and other specialty healthcare centres. Any workflow that needs more than the standard features can be quoted separately."],
  ["What happens after I request a demo?", "Once you submit the short form, WhatsApp opens with your details prefilled so you can message our team directly. We then get in touch to understand your clinic and arrange a personalised walkthrough of the software."]
];

export default function App() {
  return (
    <DemoModalProvider>
      <header className="top" id="top">
        <div className="wrap nav">
          <a className="logo" href="https://digital-dude.com/" aria-label="Digital Dude home">
            <span className="logo-text">Digital Dude</span>
          </a>
          <nav className="nav-links" aria-label="Page sections">
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Home</a><a href="#demo">Demo</a><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
          </nav>
          <div className="nav-cta">
            <WaLink source="header" className="btn btn-wa btn-sm hide-sm"><WaIcon />WhatsApp</WaLink>
            <DemoCta className="btn btn-primary btn-sm">Book a Demo</DemoCta>
          </div>
        </div>
      </header>

      <main>
        {/* ============ HERO ============ */}
        <section className="hero" aria-labelledby="h-hero">
          <div className="hero-bg" aria-hidden="true" style={{ backgroundImage: "url(./assets/hero-bg.svg)" }} />
          <div className="wrap hero-grid">
            <div className="hero-copy">
                            <h1 id="h-hero">Clinic management software to run your clinic <span className="mark">smarter.</span> Your&nbsp;way.</h1>
              <p className="lead">Clinic management software that brings appointments, patient information, staff operations and your clinic website into one customised platform.</p>
              <div className="price-line">
                <div><small>Starting setup price</small><b>₹12,000 <span>+ GST</span></b></div>
                <div className="sep" />
                <small>One-time setup.<br />Domain &amp; custom features extra.</small>
              </div>
              <div className="hero-links">
                <a className="btn btn-ghost" href="#demo"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>Watch the product demo</a>
                <WaLink source="hero" className="textlink"><WaIcon />Chat on WhatsApp</WaLink>
              </div>
            </div>
            <div className="hero-form" id="quick">
              <LeadForm id="hero" />
            </div>
          </div>
        </section>

        <div className="strip" aria-label="What the platform covers">
          <div className="marquee" aria-hidden="true">
            {[0, 1].map((n) => (
              <ul className="marquee-track" key={n}>
                {STRIP.map((x) => <li key={x}>{x}</li>)}
              </ul>
            ))}
          </div>
          <ul className="sr-only">{STRIP.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>

        {/* ============ DEMO ============ */}
        <section className="demo" id="demo" aria-labelledby="h-demo">
          <div className="demo-bg" aria-hidden="true">
            <div className="pattern" style={{ backgroundImage: "url(./assets/clinic-pattern.svg)" }} />
            <div className="spot" />
            <svg viewBox="0 0 1400 200" preserveAspectRatio="none"><path d="M0 120 H420 l22 -40 l30 100 l30 -140 l26 80 h80 l20 -30 l20 30 H1400" /></svg>
          </div>
          <div className="wrap">
            <div className="sec-head split">
              <div>
                <h2 id="h-demo">See how your clinic can work smarter.</h2>
                <p className="watch"><span aria-hidden="true">▼</span> Watch the video below</p>
              </div>
            </div>
            <div className="video-box">
              <VideoDemo />
            </div>
            <div className="demo-cta">
              <DemoCta>Book a Personalised Demo</DemoCta>
              <WaLink source="demo" className="btn btn-ghost-d"><WaIcon />Ask us on WhatsApp</WaLink>
            </div>
          </div>
        </section>

        {/* ============ PROBLEM ============ */}
        <section className="compare" aria-labelledby="h-problem">
          <div className="wrap">
            <div className="sec-head"><h2 id="h-problem">Still managing your clinic manually?</h2></div>
            <div className="vs">
              <Reveal className="vs-col bad">
                <h3>Today</h3>
                <ul>{TODAY.map((x) => <li key={x}><i aria-hidden="true">✕</i>{x}</li>)}</ul>
              </Reveal>
              <Reveal className="vs-col good">
                <h3>With Digital Dude</h3>
                <ul>{WITH.map((x) => <li key={x}><i aria-hidden="true">✓</i>{x}</li>)}</ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ FEATURES ============ */}
        <section className="features" id="features" aria-labelledby="h-sol">
          <div className="wrap">
            <div className="sec-head split">
              <div><h2 id="h-sol">Everything your clinic needs. In one digital platform.</h2></div>
              <p>Standard features that come with your setup — plus the option to build more around your workflow.</p>
            </div>
            <div className="bento">
              <Reveal className="tile t-over">
                <div>
                  <Icon n="layers" />
                  <h3>One connected system</h3>
                  <p>Website, appointment requests, patients, staff and visitors — managed together instead of in separate tools.</p>
                </div>
                <figure><img src="./assets/clinic-management-dashboard.svg" alt="Clinic management software dashboard showing today's appointments, new patients, staff attendance, visitor count and a list of appointment requests (sample data)" width="800" height="500" loading="lazy" /><figcaption>Illustrative sample data</figcaption></figure>
              </Reveal>

              <Reveal className="tile t-web">
                <Icon n="globe" />
                <h3>Clinic website</h3>
                <p>A professional site with your branding, services and doctor profiles, on your own domain.</p>
              </Reveal>

              <Reveal className="tile t-appt">
                <Icon n="cal" />
                <h3>Online appointment booking</h3>
                <p>Patients submit appointment requests online. Your staff manage them in one place.</p>
                <ul className="mini" aria-hidden="true">
                  <li><b>AR</b>Asha R.<em>Request</em></li>
                  <li><b>KS</b>Karthik S.<em className="ok">Confirmed</em></li>
                  <li><b>MD</b>Meena D.<em>Request</em></li>
                </ul>
              </Reveal>

              <Reveal className="tile t-pat">
                <Icon n="user" />
                <h3>Patient profiles</h3>
                <p>Keep patient information organised in one digital platform.</p>
              </Reveal>
              <Reveal className="tile t-staff">
                <Icon n="clock" />
                <h3>Staff attendance</h3>
                <p>Manage staff accounts and check-ins without relying only on paper registers.</p>
              </Reveal>
              <Reveal className="tile t-vis">
                <Icon n="list" />
                <h3>Visitor &amp; registration tracking</h3>
                <p>Better visibility into visitor entries and registrations at reception.</p>
              </Reveal>

              <Reveal className="tile t-custom">
                <div>
                  <h3>Need something specific? We'll build it around your workflow.</h3>
                  <p>Quoted separately, subject to technical feasibility.</p>
                </div>
                <DemoCta className="btn btn-light">Tell Us What Your Clinic Needs</DemoCta>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ CUSTOMISATION ============ */}
        <section className="custom" aria-labelledby="h-custom">
          <div className="wrap custom-grid">
            <div>
              
              <h2 id="h-custom">One clinic doesn't fit all. Why should your software?</h2>
              <p className="lead">Every clinic has its own workflow. We understand that a standard application may not meet every requirement. Tell us what your clinic needs — we'll build it around your workflow.</p>
              <p className="fine">Custom development is subject to technical feasibility and is quoted separately.</p>
              <DemoCta>Tell Us What Your Clinic Needs</DemoCta>
            </div>
            <Reveal className="ex">
              <small>Examples of what we can build</small>
              <ul>{EXAMPLES.map((x, i) => <li key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</li>)}</ul>
            </Reveal>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section className="pricing" id="pricing" aria-labelledby="h-price">
          <div className="wrap">
            <div className="sec-head"><h2 id="h-price">Professional clinic software. Without the enterprise price tag.</h2></div>
            <Reveal className="plan">
              <div className="plan-l">
                <small>One-time setup</small>
                <div className="amt">₹12,000<span>+ GST</span></div>
                <p>Everything to get your clinic website and standard platform running, within the agreed scope.</p>
                <DemoCta className="btn btn-light btn-block">Book a Personalised Demo</DemoCta>
                <WaLink source="pricing" className="btn btn-ghost-d btn-block"><WaIcon />Ask on WhatsApp</WaLink>
              </div>
              <div className="plan-r">
                <div>
                  <h3>Included</h3>
                  <ul className="ticks">{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div>
                  <h3>Charged separately</h3>
                  <ul className="ticks plus">{EXTRA.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="fine">Domain registration and additional customisation are charged separately. We quote before we build.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ AUDIENCE ============ */}
        <section className="who" aria-labelledby="h-who">
          <div className="wrap">
            <div className="sec-head"><h2 id="h-who">Clinic management software for private clinics and specialty centres.</h2></div>
            <ul className="chips-lg">
              {AUDIENCE.map(([i, t]) => <li key={t}><Icon n={i} />{t}</li>)}
            </ul>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section className="how" aria-labelledby="h-how">
          <div className="wrap">
            <div className="sec-head"><h2 id="h-how">From enquiry to a working clinic platform.</h2></div>
            <ol className="steps-l">
              <li><b>1</b><h3>Tell us about your clinic</h3><p>Fill in the short form with your name, mobile number, clinic and city. WhatsApp opens with your details ready to send.</p></li>
              <li><b>2</b><h3>See a personalised demo</h3><p>Our team walks you through the software and discusses what your clinic needs, including any customisation.</p></li>
              <li><b>3</b><h3>We set it up for you</h3><p>Website, branding and initial configuration, with setup assistance from our team.</p></li>
            </ol>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="faq" id="faq" aria-labelledby="h-faq">
          <div className="wrap faq-grid">
            <div className="sec-head"><h2 id="h-faq">Clear answers, before you ask.</h2></div>
            <div className="acc">
              {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>

        {/* ============ FINAL CTA + FORM ============ */}
        <section className="final" id="book" aria-labelledby="h-final">
          <div className="wrap final-grid">
            <div>
              <h2 id="h-final">Ready to digitise your clinic?</h2>
              <p className="lead">Tell us about your clinic and our team will help you understand how Digital Dude can build a solution around your requirements.</p>
              <div className="final-points">
                <span>₹12,000 + GST one-time setup</span><span>Customised to your workflow</span><span>Personalised demo, no obligation</span>
              </div>
              <WaLink source="final" className="btn btn-wa-solid"><WaIcon />Chat with Us on WhatsApp</WaLink>
            </div>
            <LeadForm id="final" dark />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <p><a href="https://digital-dude.com/" target="_blank" rel="noopener"><b>Digital Dude</b></a> · LASQUARE DIGITAL SOLUTIONS PRIVATE LIMITED</p>
        </div>
      </footer>

      {/* Mobile action bar + desktop floating WhatsApp */}
      <div className="bar">
        <DemoCta className="btn btn-primary">Book a Demo</DemoCta>
        <WaLink source="mobile-bar" className="btn btn-wa-solid" aria-label="Chat on WhatsApp"><WaIcon />WhatsApp</WaLink>
      </div>
      <WaLink source="floating" className="fab" aria-label="Chat with Digital Dude on WhatsApp"><WaIcon /></WaLink>
    </DemoModalProvider>
  );
}
