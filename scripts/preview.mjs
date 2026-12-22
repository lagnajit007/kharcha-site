// Local static export preview with the compression and immutable chunks used by a static host.
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { brotliCompressSync } from "node:zlib";
import { resolve, extname, sep } from "node:path";
const root = resolve("out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
};
const cache = new Map();
function send(res, file, status = 200) {
  const mime = types[extname(file)];
  if (!mime) throw Error("Unsupported file");
  const meta = statSync(file);
  const br = res.useBrotli && /text|javascript|xml|json/.test(mime);
  const key = file + ":" + br;
  let entry = cache.get(key);
  if (entry?.time !== meta.mtimeMs) {
    const buf = readFileSync(file);
    entry = { time: meta.mtimeMs, data: br ? brotliCompressSync(buf) : buf };
    cache.set(key, entry);
  }
  res.writeHead(status, {
    "Content-Type": mime,
    "Content-Length": entry.data.length,
    Vary: "Accept-Encoding",
    ...(br ? { "Content-Encoding": "br" } : {}),
    "Cache-Control": file.includes(sep + "_next" + sep)
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  });
  res.end(entry.data);
}
const port = 4190;
createServer((req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    res.useBrotli = /\bbr\b/.test(req.headers["accept-encoding"] || "");
    let file = resolve(root, "." + decodeURIComponent(url.pathname));
    if (file !== root && !file.startsWith(root + sep))
      throw Error("Outside export");
    if (statSync(file).isDirectory()) file = resolve(file, "index.html");
    send(res, file);
  } catch {
    try {
      send(res, resolve(root, "404.html"), 404);
    } catch {
      res.writeHead(503);
      res.end();
    }
  }
}).listen(port, "127.0.0.1", () =>
  console.log("Preview at http://127.0.0.1:" + port),
);
