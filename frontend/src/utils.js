import { CONFIG } from "./config";

const num = (CONFIG.whatsappNumber || "").replace(/\D/g, "");
export const WA_URL = num
  ? `https://wa.me/${num}?text=${encodeURIComponent(CONFIG.whatsappMessage || "")}`
  : "";

export const waWithText = (text) => (num ? `https://wa.me/${num}?text=${encodeURIComponent(text)}` : "");

export function initPixel() {
  if (!CONFIG.metaPixelId || window.fbq) return;
  /* eslint-disable */
  !function (f, b, e, v, n, t, s) { n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", CONFIG.metaPixelId);
  window.fbq("track", "PageView");
}

// std events: Lead, Contact. custom: DemoRequest
export function track(name, data = {}, custom = false) {
  if (window.fbq) window.fbq(custom ? "trackCustom" : "track", name, data);
}
