// Use the prerendered app shell and inline the client bundle for file:// review.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { build } from "vite";
const client = await build({
  build: {
    write: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const js = (Array.isArray(client) ? client[0] : client).output.find(
  (entry) => entry.type === "chunk" && entry.isEntry,
).code;
const data = (path) => {
  const type = path.endsWith("webp")
    ? "image/webp"
    : "font/" + path.split(".").pop();
  return (
    "data:" + type + ";base64," + readFileSync("dist" + path).toString("base64")
  );
};
const inline = (source) =>
  source.replace(/(?<![a-z0-9.])\/assets\/[\w.-]+\.(webp|woff2?)/gi, data);
const credits = readdirSync("licenses")
  .filter((f) => f.endsWith(".txt"))
  .map((f) => readFileSync("licenses/" + f, "utf8"))
  .join("\n");
const html = readFileSync("dist/index.html", "utf8")
  .replace(
    /<script type="module"[^>]*><\/script>/,
    () =>
      '<script type="module">' +
      js.replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
    (_, path) => "<style>" + readFileSync("dist" + path, "utf8") + "</style>",
  )
  .replace(
    "</body>",
    () =>
      '<script type="text/plain" id="licenses">' + credits + "</script></body>",
  );
writeFileSync("dist/Strive.html", inline(html));
