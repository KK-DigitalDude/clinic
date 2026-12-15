import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { initPixel } from "./utils";
import "./styles.css";

initPixel();
createRoot(document.getElementById("root")).render(<App />);
