import { renderToString } from "react-dom/server";
import { readFileSync, writeFileSync } from "node:fs";
import { App } from "./App";
const html = readFileSync("dist/index.html", "utf8");
writeFileSync(
  "dist/index.html",
  html.replace("<!--app-html-->", renderToString(<App />)),
);
console.log("Prerendered Strive landing page for SEO and first paint.");
