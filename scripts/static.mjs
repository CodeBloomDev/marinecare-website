import { readFileSync } from "node:fs";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const redirects = new Map(
  readFileSync(new URL("../public/_redirects", import.meta.url), "utf8")
    .trim()
    .split("\n")
    .map((line) => line.split(/\s+/).slice(0, 2)),
);
const root = resolve("out");
const mime = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".webp": "image/webp",
  ".xml": "application/xml",
  ".html": "text/html",
  ".txt": "text/plain",
};
export async function servePage(url, res) {
  const destination = redirects.get(url.pathname);
  if (destination) {
    res.writeHead(301, { Location: destination + url.search });
    res.end();
    return;
  }
  let file = resolve(root, "." + decodeURIComponent(url.pathname));
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    await stat(file);
  } catch {
    res.statusCode = 404;
    file = resolve(root, "404.html");
  }
  res.setHeader(
    "content-type",
    mime[extname(file)] || "application/octet-stream",
  );
  createReadStream(file)
    .on("error", () => res.destroy())
    .pipe(res);
}
