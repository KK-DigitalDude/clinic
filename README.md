# Digital Dude – Clinic Management Landing Page (React + Vite)

A static, frontend-only landing page. There is no backend and no database. Form submissions open WhatsApp with the visitor's details prefilled.

```
clinic/
├─ README.md
└─ frontend/            the whole site
   ├─ index.html        SEO, Open Graph and structured data
   ├─ src/              App.jsx, components/, config.js, styles.css, utils.js
   ├─ public/           robots.txt, sitemap.xml, og-image.png, assets/
   └─ vercel.json       Vercel build settings
```

## Run / build
```
cd frontend
npm install
npm run dev       # local dev server
npm run build     # outputs frontend/dist (also prerenders the page HTML)
```

## Before going live
1. **WhatsApp** – `frontend/src/config.js` → `whatsappNumber` (currently 919787097006) and `whatsappMessage`. If it is empty, the form shows a "not configured" message instead of opening WhatsApp.
2. **Enquiries are not stored.** The WhatsApp chat is the only record of a submission. If you need a database or a CRM, it has to be added back.
3. **Videos** – `frontend/src/config.js` → `videos`: `ta` (Tamil) = Vimeo 1255427678, `en` (English) = Vimeo 1255427679. Allow embedding on your domain in Vimeo's privacy settings.
4. **Meta Pixel** – `frontend/src/config.js` → `metaPixelId`. Fires PageView, Lead (form submit), Contact (WhatsApp clicks) and DemoRequest (demo buttons).
5. **Domain** – canonical, Open Graph and sitemap URLs in `frontend/index.html` and `frontend/public/sitemap.xml` point to the current Vercel domain. Update them when the final domain is set.

## Editing
Text and sections: `frontend/src/App.jsx`. Price: search `12,000` (App.jsx, index.html meta and JSON-LD). Colours: CSS variables at the top of `frontend/src/styles.css`.

## Deploy (Vercel)
Import the repository in Vercel and set the **Root Directory** to `frontend`. Vercel uses `vercel.json` (Vite build, output `dist`). No environment variables are needed.
