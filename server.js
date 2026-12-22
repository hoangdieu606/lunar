import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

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
    "Cache-Control": "no-cache",
  });
  res.end(body);
}
export function app() {
  return createServer(async (req, res) => {
    try {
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
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const port = Number(process.env.PORT || 3000);
  app().listen(port, "0.0.0.0", () =>
    console.log("Lịch Việt · http://localhost:" + port),
  );
}
