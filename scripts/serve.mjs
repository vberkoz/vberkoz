import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { GENERATED_SITE_DIR } from "../src/config/paths.mjs";

const port = Number(process.env.PORT || 4173);

function getMimeTypeForFilePath(filePath) {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".js")) return "text/javascript; charset=utf-8";
  if (filePath.endsWith(".json")) return "application/json; charset=utf-8";
  if (filePath.endsWith(".svg")) return "image/svg+xml";
  if (filePath.endsWith(".txt")) return "text/plain; charset=utf-8";
  if (filePath.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) return "image/jpeg";
  if (filePath.endsWith(".png")) return "image/png";
  if (filePath.endsWith(".webp")) return "image/webp";
  return "application/octet-stream";
}

const host = "127.0.0.1";

const server = createServer((req, res) => {
  const urlPath = new URL(req.url || "/", "http://localhost").pathname;
  const safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const candidates = [
    path.join(GENERATED_SITE_DIR, safePath),
    path.join(GENERATED_SITE_DIR, safePath, "index.html"),
  ];
  const filePath = candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile());

  if (!filePath) {
    const fallback = path.join(GENERATED_SITE_DIR, "index.html");
    if (existsSync(fallback)) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      createReadStream(fallback).pipe(res);
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const contentType = getMimeTypeForFilePath(filePath);
  res.writeHead(200, { "Content-Type": contentType });
  createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Serving generated site at http://${host}:${port}`);
});
