import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { app } from "./server.js";
import { createForecast } from "./server/forecast.js";
import { forecast, monday, plus, validLine, vnDay } from "./src/forecast.js";
import { signs } from "./src/birth-sky.js";
import { animals } from "./src/profiles.js";

const date = "2026-02-16",
  now = Date.parse(date + "T06:00:00+07:00");
async function fixture(t, mutate) {
  const dir = await mkdtemp(join(tmpdir(), "lunar-forecast-"));
  t.after(() => rm(dir, { recursive: true, force: true, maxRetries: 3 }));
  const calls = [],
    logs = [];
  const opts = {
    key: "mock-key",
    model: "mock",
    dir,
    log: (x) => logs.push(x),
    request: async (url, { headers, body }) => {
      const { contents, generationConfig } = JSON.parse(body);
      const prompt = contents[0].parts[0].text;
      const fields = generationConfig.responseSchema.items.required;
      const list = prompt.includes("Bạch Dương") ? signs : animals;
      calls.push({ url, headers, fields, prompt });
      const rows = list
        .map(({ name }) => ({
          name,
          day: `${name} dành thời gian cho gia đình ngày thứ ${calls.length}.`,
          ...(fields.includes("week")
            ? { week: `${name} hưởng một tuần yên tĩnh, số ${calls.length}.` }
            : {}),
        }))
        .reverse();
      const response = mutate?.(rows, calls.length);
      return (
        response ??
        Response.json({
          candidates: [
            {
              finishReason: "STOP",
              content: { parts: [{ text: JSON.stringify(rows) }] },
            },
          ],
        })
      );
    },
  };
  return { opts, calls, logs };
}
async function serve(t, api) {
  const s = app(api).listen(0, "127.0.0.1");
  await once(s, "listening");
  t.after(
    () =>
      new Promise((done) => {
        s.close(done);
        s.closeAllConnections();
      }),
  );
  const root = "http://127.0.0.1:" + s.address().port;
  return (path = "/van.json", o) => fetch(root + path, o);
}

test("Bản tin dùng ngày Việt Nam, chỉ sử dụng đúng ngày và tuần từ thứ Hai", () => {
  assert.equal(vnDay(Date.parse("2026-02-15T16:59:59Z")), "2026-02-15");
  assert.equal(vnDay(Date.parse("2026-02-15T17:00:00Z")), date);
  assert.equal(monday("2026-01-01"), "2025-12-29");
  assert.equal(monday(plus(date, 6)), date);
  for (const group of ["east", "west"]) {
    for (const week of [true, false]) {
      const lines = Array.from(
        { length: 12 },
        (_, i) => forecast(null, group, i, date, week).line,
      );
      assert.equal(new Set(lines).size, 12);
      assert.ok(lines.every(validLine));
      assert.equal(
        forecast(null, group, 0, plus(date, 1), week).line === lines[0],
        week,
      );
    }
  }
});
test("Hai lượt cho 24 mục dù chạy đồng thời, khởi động lại hoặc đọc nhiều lần", async (t) => {
  const { opts, calls, logs } = await fixture(t);
  const api = createForecast(opts);
  await Promise.all([
    api.run(now),
    api.run(now),
    createForecast(opts).run(now),
  ]);
  const restored = createForecast(opts);
  await restored.run(now);
  const data = restored.read();
  assert.equal(calls.length, 2);
  assert.deepEqual(logs, []);
  for (const { url, headers, prompt, fields } of calls) {
    assert.ok(!url.includes(opts.key));
    assert.equal(headers["x-goog-api-key"], opts.key);
    assert.ok(prompt.includes(date));
    assert.doesNotMatch(prompt, /1993|Hoàng Diệu|mock-key/);
    assert.deepEqual(fields, ["name", "day", "week"]);
  }
  for (const [group, list] of [
    ["west", signs],
    ["east", animals],
  ]) {
    for (const [i, item] of list.entries()) {
      const daily = forecast(data, group, i, date, false);
      assert.ok(daily.generated && daily.line.startsWith(item.name));
      assert.ok(forecast(data, group, i, plus(date, 6), true).generated);
      assert.ok(!forecast(data, group, i, plus(date, 7), true).generated);
      assert.ok(!forecast(data, group, i, plus(date, 1), false).generated);
    }
  }
  const cached = createForecast({ ...opts, key: undefined });
  await cached.start();
  const get = await serve(t, cached);
  const responses = await Promise.all(Array.from({ length: 32 }, () => get()));
  for (const r of responses) {
    assert.match(r.headers.get("cache-control"), /public/);
    assert.deepEqual(await r.json(), data);
  }
  assert.equal((await get("/van.json", { method: "POST" })).status, 405);
  assert.equal((await get("/data/forecast/current.json")).status, 404);
  assert.equal(calls.length, 2);
  await restored.run(now + 86400000);
  assert.equal(calls.length, 4);
  assert.deepEqual(calls[2].fields, ["name", "day"]);
  assert.deepEqual(restored.read().east.week, data.east.week);
  assert.notDeepEqual(restored.read().east.day, data.east.day);
  await restored.run(now + 7 * 86400000);
  assert.equal(calls.length, 6);
  assert.equal(restored.read().west.week.date, plus(date, 7));
});

test("Lỗi, trùng tên, phản hồi dở dang hoặc chứa liên kết đều chuyển về nội dung tại máy", async (t) => {
  const { opts, calls, logs } = await fixture(t, (rows, n) => {
    if (n === 1) rows[0].name = rows[1].name;
    if (n === 2) rows[1].day += " https://example.com";
    if (n === 3) throw Error("mock-key");
    if (n === 4)
      return Response.json({ candidates: [{ finishReason: "MAX_TOKENS" }] });
    if (n === 5) return new Response("error", { status: 429 });
  });
  const api = createForecast(opts);
  for (let i = 0; i < 3; i++) {
    await api.run(now + i * 86400000);
    await api.run(now + i * 86400000);
  }
  assert.equal(calls.length, 6);
  assert.equal(logs.length, 5);
  assert.doesNotMatch(logs.join(" "), /mock-key/);
  assert.equal(api.read().west, undefined);
  assert.equal(api.read().east.day.values.length, 12);
  assert.ok(!validLine("Chèn vào một đường dẫn <a>lừa đảo</a>."));
});

test("Thiếu khóa hoặc tên mô hình giữ máy chủ ở chế độ đọc, tệp lỗi không chặn lịch", async (t) => {
  const { opts, calls } = await fixture(t);
  await writeFile(join(opts.dir, "current.json"), "{");
  for (const missing of ["key", "model"]) {
    const api = createForecast({ ...opts, [missing]: undefined });
    await api.start();
    await api.run(now);
    const get = await serve(t, api);
    assert.equal((await get()).status, 204);
    assert.equal((await get("/")).status, 200);
  }
  assert.equal(calls.length, 0);
});

test("Hẹn lúc 05:00 theo giờ Việt Nam, không chạy lại các phút sau", async (t) => {
  const { opts, calls } = await fixture(t);
  t.mock.timers.enable({
    apis: ["Date", "setInterval"],
    now: Date.parse("2026-02-16T04:59:00+07:00"),
  });
  const service = createForecast(opts);
  const stop = await service.start();
  try {
    t.mock.timers.tick(59999);
    assert.equal(calls.length, 0);
    t.mock.timers.tick(1);
    await t.waitFor(() => assert.equal(service.read().east?.day?.date, date));
    assert.equal(calls.length, 2);
    t.mock.timers.tick(3600000);
    assert.equal(calls.length, 2);
  } finally {
    stop();
  }
});
