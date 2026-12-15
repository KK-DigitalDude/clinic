import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  clinic: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  city: { type: String, required: true },
  clinicType: String,
  doctors: String,
  features: String,
  message: String,
  page: String,
  ip: String,
  userAgent: String,
  status: { type: String, default: "new" }
}, { timestamps: true });

export default mongoose.model("Lead", leadSchema);
