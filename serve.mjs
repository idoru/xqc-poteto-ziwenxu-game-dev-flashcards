import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const host = process.env.HOST;
if (!host) throw new Error("Set HOST to the desired preview interface.");
const port = Number(process.env.PORT || 4173);
const allowed = [host, process.env.PREVIEW_HOSTNAME].filter(Boolean);
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};
createServer(async (req, res) => {
  if (!allowed.includes(req.headers.host?.split(":")[0])) return res.writeHead(403).end();
  const path = req.url.split("?")[0].replace(/^\/$/, "/index.html");
  if (!/^\/(index\.html|app\.js|art\.js|cards\.js|style\.css|assets\/[\w.-]+)$/.test(path))
    return res.writeHead(404).end();
  try {
    const data = await readFile(new URL("." + path, import.meta.url));
    res
      .writeHead(200, {
        "Content-Type": types[extname(path)],
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-cache",
      })
      .end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, host, () => console.log("Listening on http://" + host + ":" + port));
