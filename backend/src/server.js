import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import Lead from "./Lead.js";

const app = express();
const PORT = process.env.PORT || 5000;
const origins = (process.env.CORS_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
const isProduction = process.env.NODE_ENV === "production";

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is required");
  process.exit(1);
}

if (isProduction && origins.length === 0) {
  console.error("CORS_ORIGINS is required in production");
  process.exit(1);
}

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin(origin, callback) {
    if (!origin || origins.includes(origin) || (!isProduction && origins.length === 0)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS"));
  }
}));
app.use(express.json({ limit: "20kb" }));

const CLINIC_TYPES = ["General Clinic", "Physiotherapy Centre", "Orthopaedic / Spine Clinic", "Dental Clinic", "Multispeciality Clinic", "Other"];
const DOCTORS = ["1 Doctor", "2–5 Doctors", "6–10 Doctors", "More than 10 Doctors"];
const str = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

app.get("/api/health", (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }));

app.post("/api/leads", rateLimit({ windowMs: 10 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false }), async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot: pretend success to bots
  const d = {
    name: str(b.name, 100), clinic: str(b.clinic, 150), phone: str(b.phone, 20), email: str(b.email, 150).toLowerCase(),
    city: str(b.city, 100), clinicType: str(b.clinicType), doctors: str(b.doctors),
    features: str(b.features, 400), message: str(b.message, 2000), page: str(b.page, 300)
  };
  const phone = d.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  const errors = {};
  if (!d.name) errors.name = "required";
  if (!d.clinic) errors.clinic = "required";
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "invalid";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.email = "invalid";
  if (!d.city) errors.city = "required";
  if (d.clinicType && !CLINIC_TYPES.includes(d.clinicType)) errors.clinicType = "invalid";
  if (d.doctors && !DOCTORS.includes(d.doctors)) errors.doctors = "invalid";
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });
  try {
    const lead = await Lead.create({ ...d, phone, userAgent: str(req.get("user-agent"), 300), ip: req.ip });
    res.status(201).json({ ok: true, id: lead._id });
  } catch (e) {
    console.error("Lead save failed:", e.message);
    res.status(500).json({ ok: false, error: "Could not save enquiry" });
  }
});

// Serve the built frontend if present (single-server deploy)
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../frontend/dist");
if (fs.existsSync(dist)) app.use(express.static(dist));

mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 })
  .then(() => { console.log("MongoDB connected"); app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`)); })
  .catch((e) => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
