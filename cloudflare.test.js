import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { render } from "./cloudflare/worker.js";

test("Worker Lunar chỉ nhận đường dẫn lịch trên IQViet", async () => {
  const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
  assert.deepEqual(
    config.routes.map((r) => r.pattern),
    ["iqviet.net/lich-am", "iqviet.net/lich-am/*"],
  );
  const request = (path, method = "GET") =>
    worker.fetch(new Request("https://iqviet.net" + path, { method }));
  for (const path of ["/", "/test", "/lich-am-khac", "/lich-am/not-found"])
    assert.equal(request(path).status, 404);
  assert.equal(
    request("/lich-am/").headers.get("Location"),
    "https://iqviet.net/lich-am",
  );
  assert.equal(request("/lich-am", "POST").status, 405);
  assert.equal(await request("/lich-am", "HEAD").text(), "");
});

test("HTML trước JavaScript hiển thị đúng ngày Tết, Can Chi, giờ hoàng đạo và URL chuẩn", () => {
  const html = render("<!--head--><!--calendar-->", "2026-02-17");
  for (const text of [
    "17/02/2026",
    "1 tháng Giêng",
    "Bính Ngọ",
    "Giờ hoàng đạo",
    'href="/lich-am/favicon.svg"',
    'href="/lich-am/apple-touch-icon.png"',
    'rel="canonical" href="https://iqviet.net/lich-am"',
    'name="description"',
  ])
    assert.ok(html.includes(text), text);
});
