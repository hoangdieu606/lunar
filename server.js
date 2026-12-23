import { createForecast } from "./server/forecast.js";
import { cleanFeed } from "./src/forecast.js";
import { loadPublicFeed, loadWeather } from "./mobile/feed.mjs";
import { validWeather } from "./src/weather.js";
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
// Keep the web client same-origin. Concurrent visitors share one public JSON fetch.
export function githubFeed(fallback, load = loadPublicFeed, clean = cleanFeed) {
  let pending,
    expires = 0,
    data;
  return {
    async read() {
      if (Date.now() >= expires) {
        pending ??= load()
          .then((raw) => {
            const next = clean(raw);
            if (Object.keys(next).length) data = next;
          })
          .catch(() => {})
          .finally(() => {
            expires = Date.now() + (data ? 300000 : 60000);
            pending = undefined;
          });
        await pending;
      }
      return data ?? fallback.read();
    },
  };
}
export function app(
  forecast,
  weather = githubFeed({ read: () => ({}) }, loadWeather, (raw) =>
    validWeather(raw) ? raw : {},
  ),
) {
  return createServer(async (req, res) => {
    try {
      if (!["GET", "HEAD"].includes(req.method)) return send(res, 405);
      if (req.url === "/favicon.ico") return send(res, 204);
      const path = req.url.split("?")[0];
      if (path === "/van.json" || path === "/weather.json") {
        const data = await (
          path === "/weather.json" ? weather : forecast
        )?.read();
        if (!data || !Object.keys(data).length) return send(res, 204);
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=300",
          "X-Content-Type-Options": "nosniff",
        });
        return res.end(JSON.stringify(data));
      }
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
  const forecast = createForecast({
    key: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL,
  });
  const stop = await forecast
    .start()
    .catch(() =>
      console.warn(
        "Không đọc được bản tin. Lịch vẫn chạy với nội dung có sẵn.",
      ),
    );
  const server = app(
    process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL
      ? forecast
      : githubFeed(forecast),
  );
  if (stop) server.once("close", stop);
  server.listen(port, "0.0.0.0", () =>
    console.log("Lịch Việt · http://localhost:" + port),
  );
}
