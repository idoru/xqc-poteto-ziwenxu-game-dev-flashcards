// Package the deck as one portable HTML file, including its font and artwork.
import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(path, import.meta.url));
const url = (path, mime) => "data:" + mime + ";base64," + read(path).toString("base64");
const images = Object.fromEntries(
  ["lake", "valley", "sprites", "materials"].map((name) => [
    name,
    url("assets/" + name + ".webp", "image/webp"),
  ]),
);
const scripts = ["cards", "art", "app"].map((name) => read(name + ".js").toString()).join("\n");
const html = read("index.html")
  .toString()
  .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + read("style.css") + "</style>")
  .replace(/<link[^>]+rel="preload"[^>]*>/g, "")
  .replace(/<script defer[^>]*><\/script>/g, "")
  .replaceAll("assets/inter.woff2", url("assets/inter.woff2", "font/woff2"))
  .replaceAll("assets/pad.svg", url("assets/pad.svg", "image/svg+xml"))
  .replace(
    "</body>",
    () =>
      "<script>window.embeddedImages=" +
      JSON.stringify(images) +
      ";\n" +
      scripts +
      "</script>\n<!--\n" +
      read("assets/inter-LICENSE.txt") +
      "\n-->\n</body>",
  );
writeFileSync(new URL("Game Dev Deck.html", import.meta.url), html);
