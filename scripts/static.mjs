import { createReadStream, readFileSync } from "node:fs";
import { stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { parseRange } from "./range.mjs";
export const redirects = new Map(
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
export async function servePage(url, res, rangeHeader) {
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
  let size;
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    size = (await stat(file)).size;
  } catch {
    res.statusCode = 404;
    file = resolve(root, "404.html");
    size = (await stat(file)).size;
  }
  // Browsers need byte ranges to seek in, and loop, the hero video.
  const range =
    res.statusCode === 200 ? parseRange(rangeHeader, size) : undefined;
  res.setHeader("accept-ranges", "bytes");
  if (range === null) {
    res.writeHead(416, { "content-range": "bytes */" + size });
    res.end();
    return;
  }
  if (range) {
    res.statusCode = 206;
    res.setHeader(
      "content-range",
      "bytes " + range.start + "-" + range.end + "/" + size,
    );
  }
  res.setHeader("content-length", range ? range.end - range.start + 1 : size);
  res.setHeader(
    "content-type",
    mime[extname(file)] || "application/octet-stream",
  );
  createReadStream(file, range)
    .on("error", () => res.destroy())
    .pipe(res);
}
