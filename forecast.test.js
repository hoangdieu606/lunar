import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { app, githubFeed } from "./server.js";
import { execFileSync } from "node:child_process";
import { publish } from "./scripts/publish-forecast.js";
import { loadPublicFeed } from "./mobile/feed.mjs";
import { dailyReading } from "./src/destiny.js";
import { createForecast } from "./server/forecast.js";
import {
  cleanFeed,
  forecast,
  monday,
  plus,
  topics,
  validLine,
  vnDay,
} from "./src/forecast.js";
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
      calls.push({
        url,
        headers,
        fields,
        prompt,
        schema: generationConfig.responseSchema.items.properties,
      });
      const rows = list
        .map(({ name }) => ({
          name,
          ...Object.fromEntries(
            fields
              .slice(1)
              .map((range) => [
                range,
                Object.fromEntries(
                  ["overview", ...topics].map((field) => [
                    field,
                    `${name} dành thời gian cho gia đình, mục ${field} kỳ ${range} số ${calls.length}.`,
                  ]),
                ),
              ]),
          ),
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
  for (const { url, headers, prompt, fields, schema } of calls) {
    assert.ok(!url.includes(opts.key));
    assert.equal(headers["x-goog-api-key"], opts.key);
    assert.ok(prompt.includes(date));
    assert.doesNotMatch(prompt, /1993|Hoàng Diệu|mock-key/);
    assert.deepEqual(fields, ["name", "day", "next", "week"]);
    assert.deepEqual(schema.day.required, ["overview", ...topics]);
    assert.deepEqual(schema.name, { type: "STRING" });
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
      assert.ok(forecast(data, group, i, plus(date, 1), false).generated);
      assert.ok(!forecast(data, group, i, plus(date, 2), false).generated);
      const { detail, generated } = dailyReading(group, i, date, false, data);
      assert.ok(generated);
      assert.equal(detail.overview, daily.line);
      for (const topic of topics)
        assert.ok(
          detail[topic].startsWith(item.name) && detail[topic].includes(topic),
        );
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
  assert.deepEqual(calls[2].fields, ["name", "next"]);
  assert.deepEqual(restored.read().east.prev, data.east.day);
  assert.deepEqual(restored.read().east.day, data.east.next);
  assert.deepEqual(restored.read().east.week, data.east.week);
  assert.notDeepEqual(restored.read().east.day, data.east.day);
  await restored.run(now + 7 * 86400000);
  assert.equal(calls.length, 6);
  assert.equal(restored.read().west.week.date, plus(date, 7));
});

test("Lỗi, trùng tên, phản hồi dở dang hoặc chứa liên kết đều chuyển về nội dung tại máy", async (t) => {
  const { opts, calls, logs } = await fixture(t, (rows, n) => {
    if (n === 1) rows[0].name = rows[1].name;
    if (n === 2) rows[1].day.wealth += " https://example.com";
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

test("Chỉ lưu văn bản hợp lệ, nhánh lỗi hoặc bản tin sai kỳ dùng nội dung có sẵn", async (t) => {
  const { opts } = await fixture(t);
  const service = createForecast(opts);
  await service.run(now);
  const feed = service.read();
  feed.east.day.sections[0].advice = "<img src=x onerror=alert(1)>";
  feed.west.week.sections[0].extra = "Nội dung thừa";
  feed.west.day.values[0] = "https://example.com/invalid-data";
  const safe = cleanFeed(feed);
  assert.ok(!safe.east.day && !safe.west.day);
  assert.equal(safe.west.week.sections[0].extra, undefined);
  assert.ok(!dailyReading("east", 0, date, false, safe).generated);
  assert.ok(dailyReading("west", 0, date, true, safe).generated);
  assert.ok(!dailyReading("west", 0, plus(date, 7), true, safe).generated);
  assert.ok(!dailyReading("west", 0, plus(date, -1), false, safe).generated);
  const legacy = {
    west: { day: { date, values: service.read().east.day.values } },
  };
  assert.ok(forecast(cleanFeed(legacy), "west", 0, date, false).generated);
});

async function githubFixture(t, mutate) {
  const { opts, calls, logs } = await fixture(t, mutate);
  const waits = [];
  const git = (args, cwd = opts.dir) =>
    execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git(["init", "--bare", "--quiet", "origin.git"]);
  function checkout(path) {
    git(["init", "--quiet", "--initial-branch=main", path]);
    const cwd = join(opts.dir, path);
    git(["remote", "add", "origin", join(opts.dir, "origin.git")], cwd);
    return cwd;
  }
  const cwd = checkout("runner1");
  const params = {
    cwd,
    now,
    key: opts.key,
    request: opts.request,
    log: opts.log,
    wait: async (ms) => waits.push(ms),
  };
  const bare = join(opts.dir, "origin.git");
  const read = () => JSON.parse(git(["show", "tu-vi:van.json"], bare));
  return { opts, calls, logs, waits, params, git, checkout, bare, read };
}

test("GitHub Actions chỉ tạo hai nhóm một lần khi đã đủ bản tin", async (t) => {
  const { opts, calls, params, git, checkout, bare, read, waits } =
    await githubFixture(t);
  assert.equal(await publish({ ...params, key: "" }), "disabled");
  assert.equal(await publish(params), "published");
  assert.equal(
    await publish({ ...params, cwd: checkout("runner2") }),
    "skipped",
  );
  assert.equal(calls.length, 2);
  assert.ok(calls[0].url.endsWith("/gemini-3.5-flash-lite:generateContent"));
  assert.equal(
    git(["ls-tree", "--name-only", "tu-vi"], bare),
    "last-run.txt\nvan.json",
  );
  const first = read();
  assert.doesNotMatch(JSON.stringify(first), /mock-key|GEMINI_API_KEY|1993/);
  const next = { ...params, cwd: checkout("runner3"), now: now + 86400000 };
  assert.equal(await publish(next), "published");
  assert.deepEqual(read().west.day, first.west.next);
  assert.equal(calls.length, 4);
  const error = {
    ...params,
    now: now + 2 * 86400000,
    request: async () => {
      calls.push({});
      return new Response("", { status: 429 });
    },
  };
  await assert.rejects(publish(error), /Thiếu bản tin/);
  assert.equal(await publish(error), "skipped");
  assert.equal(calls.length, 6);
  assert.equal(read().east.day.date, plus(date, 1));
  const recovery = { ...params, now: error.now, retryMissing: true };
  assert.equal(await publish(recovery), "published");
  assert.equal(calls.length, 8);
  assert.equal(await publish(recovery), "skipped");
  assert.equal(calls.length, 8);
  const partial = { ...recovery, now: now + 3 * 86400000 };
  await assert.rejects(
    publish({
      ...partial,
      request: (url, options) =>
        options.body.includes("Bạch Dương")
          ? new Response("", { status: 400 })
          : opts.request(url, options),
    }),
    /Thiếu bản tin/,
  );
  assert.equal(calls.length, 9);
  assert.equal(await publish(partial), "published");
  assert.equal(calls.length, 10);
  assert.ok(calls.at(-1).prompt.includes("Bạch Dương"));
  assert.deepEqual(waits, []);
});

test("HTTP 503 chỉ thử lại nhóm lỗi và tôn trọng Retry-After của Gemini", async (t) => {
  const { params, calls, logs, waits, read } = await githubFixture(t, (_, n) => {
    if (n === 2)
      return new Response("mock-key", {
        status: 503,
        headers: { "Retry-After": "15" },
      });
    if (n === 3) return new Response("mock-key", { status: 502 });
  });
  assert.equal(await publish(params), "published");
  assert.deepEqual(waits, [15000, 30000]);
  assert.equal(calls.length, 4);
  assert.match(calls[0].prompt, /Bạch Dương/);
  assert.match(calls[1].prompt, /12 con giáp/);
  assert.deepEqual(calls[1], calls[2]);
  assert.deepEqual(calls[1], calls[3]);
  assert.equal(read().east.day.sections.length, 12);
  assert.equal(read().west.day.sections.length, 12);
  assert.match(logs.join(" "), /HTTP 503.*24\/24/);
  assert.doesNotMatch(logs.join(" "), /mock-key/);
});

test("Hết hai lần thử lại vẫn giữ kết quả tốt, chạy bù chỉ lấy kỳ còn thiếu", async (t) => {
  const { params, calls, waits, read, checkout } = await githubFixture(t, (_, n) => {
    if (n >= 4 && n <= 6) return new Response("", { status: 503 });
  });
  await publish(params);
  const original = read();
  const tomorrow = { ...params, now: now + 86400000 };
  await assert.rejects(
    publish(tomorrow),
    /Thiếu bản tin 12 con giáp · ngày 2026-02-18\./,
  );
  assert.equal(calls.length, 6);
  assert.deepEqual(waits, [10000, 30000]);
  const partial = read();
  assert.deepEqual(partial.east, original.east);
  assert.equal(partial.west.next.date, "2026-02-18");
  const retry = { ...tomorrow, retryMissing: true, cwd: checkout("retry") };
  assert.equal(await publish(retry), "published");
  assert.equal(calls.length, 7);
  assert.match(calls[6].prompt, /12 con giáp/);
  assert.deepEqual(calls[6].fields, ["name", "next"]);
  assert.deepEqual(read().west, partial.west);
  assert.deepEqual(read().east.day, original.east.next);
  assert.deepEqual(read().east.week, original.east.week);
  assert.equal(await publish(retry), "skipped");
  assert.equal(calls.length, 7);
});

test("Expo và máy chủ đọc cùng tệp công khai, không gửi khóa và gộp lượt tải", async (t) => {
  const { opts } = await fixture(t);
  const api = createForecast(opts);
  await api.run(now);
  let loads = 0;
  const load = () =>
    loadPublicFeed(undefined, async (url, init) => {
      loads++;
      assert.equal(
        url,
        "https://raw.githubusercontent.com/hoangdieu606/lunar/tu-vi/van.json",
      );
      assert.equal(init.credentials, "omit");
      assert.equal(init.headers, undefined);
      return Response.json(api.read());
    });
  const get = await serve(t, githubFeed({ read: () => ({}) }, load));
  const results = await Promise.all(
    Array.from({ length: 20 }, async () => (await get()).json()),
  );
  assert.equal(loads, 1);
  assert.deepEqual(results[0], api.read());
  assert.equal(await loadPublicFeed("http://invalid"), undefined);
  assert.equal(
    await loadPublicFeed(
      undefined,
      async () => new Response(null, { status: 404 }),
    ),
    undefined,
  );
});

test("Kiểm tra mô hình chỉ dùng GET, không ghi nhánh hoặc in khóa và lỗi gốc", async (t) => {
  const { opts, logs } = await fixture(t);
  const check = (result) =>
    publish({
      ...opts,
      checkOnly: true,
      request: async (url, options) => {
        assert.ok(url.endsWith("/models/mock"));
        assert.equal(options.method, "GET");
        assert.equal(options.headers["x-goog-api-key"], opts.key);
        return result;
      },
    });
  assert.equal(
    await check(
      Response.json({ supportedGenerationMethods: ["generateContent"] }),
    ),
    "checked",
  );
  await assert.rejects(
    check(
      Response.json(
        { error: { message: "API key not valid mock-key" } },
        { status: 400 },
      ),
    ),
    (e) =>
      e.message.includes("HTTP 400") &&
      e.message.includes("Khóa API") &&
      !e.message.includes("mock-key"),
  );
  assert.doesNotMatch(logs.join(" "), /mock-key/);
});

test("Không nhân bản cấu trúc JSON 12 lần trong yêu cầu, vẫn từ chối thiếu tên", async (t) => {
  const { opts, logs } = await fixture(t, (rows, n) => {
    if (n === 1)
      return Response.json(
        {
          error: {
            status: "INVALID_ARGUMENT",
            message: "too many states in response schema mock-key",
          },
        },
        { status: 400 },
      );
    rows.pop();
  });
  const api = createForecast({
    ...opts,
    request: (url, params) => {
      const { responseSchema } = JSON.parse(params.body).generationConfig;
      assert.equal(responseSchema.minItems, undefined);
      assert.equal(responseSchema.maxItems, undefined);
      return opts.request(url, params);
    },
  });
  await api.run(now);
  assert.deepEqual(api.read(), {});
  assert.match(logs[0], /cấu trúc JSON/);
  assert.doesNotMatch(logs.join(" "), /mock-key/);
});
