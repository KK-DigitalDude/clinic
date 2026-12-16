import React, { useEffect, useRef } from "react";
import { WA_URL, track } from "../utils";
import { useDemoModal } from "./Modal";

const PATHS = {
  globe: "M3 12a9 9 0 1018 0 9 9 0 10-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  cal: "M3 8a3 3 0 013-3h12a3 3 0 013 3v10a3 3 0 01-3 3H6a3 3 0 01-3-3zM8 3v4M16 3v4M3 10h18",
  user: "M8 8a4 4 0 108 0 4 4 0 10-8 0M4 21c0-4 4-6 8-6s8 2 8 6",
  clock: "M3 12a9 9 0 1018 0 9 9 0 10-18 0M12 7v5l3 2",
  list: "M7 3h10a3 3 0 013 3v12a3 3 0 01-3 3H7a3 3 0 01-3-3V6a3 3 0 013-3zM8 8h8M8 12h8M8 16h5",
  cog: "M9 12a3 3 0 106 0 3 3 0 10-6 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  file: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  tooth: "M7 3c-2 0-4 2-4 5 0 4 2 5 2 9 0 2 1 4 2 4s1.500-4 3-4 2 4 3 4 2-2 2-4c0-4 2-5 2-9 0-3-2-5-4-5-2 0-2 1-3 1S9 3 7 3z",
  bone: "M8 7a2.500 2.500 0 10-4 2 2.500 2.500 0 003 3l6 6a2.500 2.500 0 003 4 2.500 2.500 0 004-2 2.500 2.500 0 00-3-3l-6-6A2.500 2.500 0 008 7z",
  run: "M12 5a2 2 0 104 0 2 2 0 10-4 0M5 21l4-6 3 2 2-6-4-2-3 3M14 11l4 2 2-1M12 17l3 4",
  hosp: "M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2zM12 8v6M9 11h6M10 21v-3h4v3",
  steth: "M6 3v6a4 4 0 008 0V3M10 13v2a5 5 0 0010 0v-1M18 12a2 2 0 104 0 2 2 0 10-4 0"
};

export const Icon = ({ n }) => (
  <div className="ico">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>
  </div>
);

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";
export const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d={WA_PATH} /></svg>
);

/* WhatsApp link: functional once whatsappNumber is set in config.js */
export function WaLink({ source, className = "btn btn-wa", children, ...rest }) {
  const on = !!WA_URL;
  return (
    <a
      className={`${className}${on ? "" : " wa-off"}`}
      href={on ? WA_URL : "#"}
      target={on ? "_blank" : undefined}
      rel={on ? "noopener" : undefined}
      title={on ? undefined : "WhatsApp number not configured yet (see src/config.js)"}
      onClick={(e) => {
        if (!on) { e.preventDefault(); alert("WhatsApp number is not configured yet. Set whatsappNumber in src/config.js."); return; }
        track("Contact", { source });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/* Demo CTA: opens the booking popup and fires DemoRequest */
export function DemoCta({ children, className = "btn btn-primary", href = "#book" }) {
  const openDemo = useDemoModal();
  return (
    <a
      className={className}
      href={href}
      onClick={(e) => { e.preventDefault(); track("DemoRequest", { source: String(children) }, true); openDemo(); }}
    >
      {children}
    </a>
  );
}

/* Fade-in on scroll */
export function Reveal({ as: Tag = "div", className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { el && el.classList.add("in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}
