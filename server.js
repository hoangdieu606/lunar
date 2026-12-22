import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { createReader } from "./server/reading.js";

const types = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  woff2: "font/woff2",
  txt: "text/plain; charset=utf-8",
};
function send(res, status, body = "", type = "text/plain") {
  res.writeHead(status, {
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": type === "application/json" ? "no-store" : "no-cache",
  });
  res.end(body);
}
export function app(options = {}) {
  const reader = createReader(options);
  const server = createServer(async (req, res) => {
    try {
      if (req.url === "/api/reading") {
        if (req.method === "GET")
          return send(
            res,
            200,
            JSON.stringify({
              enabled: !!options.key,
              hasSaved: reader.hasSaved(),
            }),
            "application/json",
          );
        if (req.method !== "POST") return send(res, 405);
        if (req.headers["content-type"]?.split(";")[0] !== "application/json")
          return send(res, 415);
        const site = req.headers["sec-fetch-site"];
        if (
          (site && site !== "same-origin") ||
          (!site &&
            req.headers.origin &&
            new URL(req.headers.origin).host !== req.headers.host)
        )
          return send(res, 403);
        const parts = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 16000) return send(res, 413);
          parts.push(chunk);
        }
        const { status, ...result } = await reader.read(
          JSON.parse(Buffer.concat(parts).toString()),
        );
        return send(res, status, JSON.stringify(result), "application/json");
      }
      if (!["GET", "HEAD"].includes(req.method)) return send(res, 405);
      if (req.url === "/favicon.ico") return send(res, 204);
      const path = req.url.split("?")[0];
      const file = path === "/" ? "index.html" : path.slice(1);
      const match = /^[\w-]+\.(html|js|css|woff2|txt)$/.exec(file);
      if (!match) return send(res, 404);
      const body = await readFile(new URL("./web/" + file, import.meta.url));
      return send(res, 200, body, types[match[1]]);
    } catch (err) {
      return send(res, err.code === "ENOENT" ? 404 : 400);
    }
  });
  server.on("close", reader.dispose);
  return server;
}
export function appFromEnv() {
  return app({
    key: process.env.OPENAI_API_KEY,
    database: process.env.READING_DB_PATH || undefined,
    model: process.env.OPENAI_MODEL || undefined,
  });
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const port = Number(process.env.PORT || 3000);
  appFromEnv().listen(port, "0.0.0.0", () =>
    console.log("Lịch Việt · http://localhost:" + port),
  );
}
