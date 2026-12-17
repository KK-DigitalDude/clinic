import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import React from "react";

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const htmlPath = new URL("../dist/index.html", import.meta.url);
  const html = await readFile(htmlPath, "utf8");
  const content = renderToString(React.createElement(App));
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("Expected an empty #root element in dist/index.html");
  }
  await writeFile(htmlPath, html.replace('<div id="root"></div>', `<div id="root">${content}</div>`));
} finally {
  await vite.close();
}
