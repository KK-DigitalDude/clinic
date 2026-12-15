/* ==========================================================
   EDIT THIS FILE to change contact details, videos, API and Meta Pixel.
   ========================================================== */
export const CONFIG = {
  // Digital Dude WhatsApp number: country code + number, digits only.
  whatsappNumber: "919787097006",

  // Prefilled message for the WhatsApp buttons / floating widget.
  whatsappMessage:
    "Hello Digital Dude! I came across your website and I'm interested in your Clinic Management Software. I would like to know more and book a personalised demo for my clinic.",

  // Demo video (Vimeo). Visitor picks a language; the matching video plays.
  videos: {
    ta: { id: "1255427678", label: "தமிழ் (Tamil)" },
    en: { id: "1255427679", label: "English" }
  },
  defaultVideoLang: "en",

  // Lead API (Node + MongoDB backend in /backend).
  // Dev: proxied to localhost:5000. Production: served from the same server, or set VITE_API_URL at build time.
  apiUrl: import.meta.env.VITE_API_URL || "/api/leads",

  // Meta Pixel ID (digits). Leave empty to disable tracking.
  metaPixelId: ""
};
