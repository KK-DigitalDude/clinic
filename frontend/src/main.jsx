import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { initPixel } from "./utils";
import "./styles.css";

initPixel();
hydrateRoot(document.getElementById("root"), <App />);
