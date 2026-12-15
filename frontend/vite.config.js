import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" so the built folder works when uploaded to /clinic-management/
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:5000" } }
});
