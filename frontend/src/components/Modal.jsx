import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";

const ModalCtx = createContext(() => {});
export const useDemoModal = () => useContext(ModalCtx);

/* Provides openDemo() to any "Book a Demo" button and renders the popup. */
export function DemoModalProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openDemo = useCallback(() => setOpen(true), []);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    // focus the first field once the form has rendered
    const t = setTimeout(() => document.querySelector(".modal input")?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    };
  }, [open]);

  return (
    <ModalCtx.Provider value={openDemo}>
      {children}
      {open && (
        <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Book your personalised demo">
            <button className="modal-x" type="button" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            <LeadForm id="modal" />
          </div>
        </div>
      )}
    </ModalCtx.Provider>
  );
}
