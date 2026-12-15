# Digital Dude – Clinic Management Landing Page (React + Vite)

```
clinic/
├─ README.md
├─ backend/             Node + Express + MongoDB API (POST /api/leads), also serves frontend/dist
└─ frontend/            all frontend code
   ├─ index.html        SEO / Open Graph metadata
   ├─ src/              App.jsx, components/, config.js, styles.css, utils.js
   └─ public/assets/    logo, dashboard screenshot, favicon, og-image
```

## Run / build
```
npm run install:all   # once, from the project root
npm run dev           # starts the API (:5000) AND the site (:5173) together
npm start             # production-style: builds the site, then serves it + API on :5000
```
**The form needs the API running.** If you start only `frontend` (`npm run dev` inside it), submitting shows "We couldn't reach the server".

## Before going live (required)
1. **WhatsApp** – `src/config.js` → `whatsappNumber` (set to 919787097006) and `whatsappMessage`.
2. **Lead form / database** – `backend/.env` → `MONGODB_URI` (copy `.env.example`; `.env` is git-ignored, never commit it). Enquiries are saved to the `leads` collection of database `clinic_landing`. In MongoDB Atlas, allow your server's IP under Network Access. After a successful submit the visitor is sent to WhatsApp with a prefilled "I came across your website…" message containing their details.
3. **Videos** – `src/config.js` → `videos`: `ta` (Tamil) = Vimeo 1255427678, `en` (English) = Vimeo 1255427679. Visitors switch language with the toggle above the player. Videos must allow embedding on digital-dude.com (Vimeo → Settings → Privacy → "Where can this be embedded": allow your domain). Private/unlisted videos need the hash in the id.
4. **Meta Pixel** – `src/config.js` → `metaPixelId`. Fires PageView, Lead (successful submit), Contact (WhatsApp clicks), custom DemoRequest (demo CTAs).
5. **Assets** in `public/assets/`: `digital-dude-logo.png`, `dashboard.jpg` (synthetic data only), `favicon.png`, `og-image.jpg` (1200×630).

## Editing
Text and sections: `src/App.jsx`. Price: search `12,000` (App.jsx, index.html meta + JSON-LD). Colours: CSS variables at top of `src/styles.css`.

## Deploy on Render + Vercel

The repository is configured for a split deployment:

- **Render** runs the Express/MongoDB API from `backend/` using `render.yaml`.
- **Vercel** builds the Vite frontend from `frontend/` using `frontend/vercel.json`.

### 1. Deploy the API on Render

1. Create a Render Blueprint from this repository. Render reads `render.yaml`.
2. Set `MONGODB_URI` to the MongoDB Atlas connection string.
3. Set `CORS_ORIGINS` to a comma-separated list of frontend origins, for example:
   `https://your-project.vercel.app,https://digital-dude.com`
4. Deploy and copy the generated API URL (for example, `https://clinic-api.onrender.com`).
5. Confirm `https://clinic-api.onrender.com/api/health` returns `{"ok":true,"db":true}`.

MongoDB Atlas Network Access must allow Render's outbound connections. Keep the database credentials in Render environment variables; never commit them.

### 2. Deploy the frontend on Vercel

1. Import the repository and set the project **Root Directory** to `frontend`.
2. Add `VITE_API_URL` as an environment variable:
   `https://clinic-api.onrender.com/api/leads`
3. Deploy the project. Add the final Vercel domain to Render's `CORS_ORIGINS` and redeploy the API if it differs from the value used above.

The frontend is built with `npm ci && npm run build`. Vite embeds `VITE_API_URL` at build time, so redeploy the frontend after changing it.

### 3. Custom domain

For `https://digital-dude.com/clinic-management/`, keep the existing relative asset base and deploy the frontend to that path, or deploy it at the domain root and update the canonical/Open Graph URLs. Add every final frontend origin to `CORS_ORIGINS`.

Assets: dashboard is a sample SVG (`public/assets/dashboard.svg`) to be replaced by a real screenshot.
