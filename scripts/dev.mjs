import { redirects, servePage } from "./static.mjs";
import { createServer } from "node:http";
import { Readable } from "node:stream";
import { handle } from "../server/handler.mjs";
const hostname = "127.0.0.1",
  port = Number(process.env.PORT || 3030);
let renderLive;
if (process.argv.includes("--live")) {
  const { default: next } = await import("next");
  const app = next({ dev: true, webpack: true, hostname, port });
  await app.prepare();
  renderLive = app.getRequestHandler();
}
createServer(async (req, res) => {
  const url = new URL(req.url, "http://" + hostname + ":" + port);
  try {
    if (url.pathname !== "/api/contact") {
      if (renderLive && !redirects.has(url.pathname))
        return await renderLive(req, res);
      return await servePage(url, res, req.headers.range);
    }
    const body = req.method === "POST" ? Readable.toWeb(req) : undefined;
    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body,
      duplex: "half",
    });
    const result = await handle(request, process.env, req.socket.remoteAddress);
    res.writeHead(result.status, Object.fromEntries(result.headers));
    res.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    res.writeHead(500);
    res.end("Unable to read the request.");
  }
}).listen(port, hostname, () =>
  console.info("Marinecare at http://" + hostname + ":" + port),
);
