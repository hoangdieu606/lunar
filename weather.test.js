import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { app } from "./server.js";
import { dayContent } from "./src/day-view.js";
import { dayDetail } from "./src/day-detail.js";
import { info } from "./src/calendar.js";
import { vnDay, plus } from "./src/forecast.js";
import { places, validWeather, weatherFor } from "./src/weather.js";
import { weatherDisplay } from "./src/weather-ui.js";
import { loadWeather } from "./mobile/feed.mjs";
import { getWeather, publishWeather } from "./scripts/publish-weather.js";

const now = Date.parse("2026-12-31T05:17:00+07:00");
const today = vnDay(now);
function response(change = () => {}) {
  return async (url) => {
    assert.equal(url.origin, "https://api.open-meteo.com");
    assert.equal(url.searchParams.get("timezone"), "Asia/Ho_Chi_Minh");
    for (const [key, index] of [
      ["latitude", 2],
      ["longitude", 3],
    ])
      assert.deepEqual(
        url.searchParams.get(key).split(",").map(Number),
        places.map((p) => p[index]),
      );
    const data = places.map(([, , latitude, longitude], i) => ({
      location_id: i || undefined,
      latitude,
      longitude,
      utc_offset_seconds: 25200,
      daily: {
        time: Array.from({ length: 7 }, (_, i) => plus(today, i)),
        temperature_2m_min: Array(7).fill(i / 2),
        temperature_2m_max: Array(7).fill(30.7),
        weather_code: [61, 81, 95, 1, 2, 3, 0],
        precipitation_probability_max: [56, 80, 90, 10, 20, 30, null],
      },
    }));
    change(data);
    return { ok: true, json: async () => data.reverse() };
  };
}
test("Một yêu cầu lấy 34 địa điểm, ghép theo mã vị trí và đúng ngày Việt Nam", async () => {
  const feed = await getWeather(now, response());
  assert.equal(today, "2026-12-31");
  assert.equal(new Set(places.map((p) => p[0])).size, 34);
  assert.equal(validWeather(feed, now), true);
  assert.deepEqual(weatherFor(feed, "An Giang", today, now), [61, 0, 31, 56]);
  assert.deepEqual(
    weatherFor(feed, "Hà Nội", "2027-01-01", now),
    [81, 6, 31, 80],
  );
  assert.equal(weatherFor(feed, "Hà Nội", "2027-01-07", now), undefined);
  assert.equal(weatherFor(feed, "Hà Nội", today, now + 86400000), undefined);
  assert.equal(
    weatherFor(feed, "Hà Nội", "2027-01-02", now + 37 * 3600000),
    undefined,
  );
  assert.match(dayContent(info(today)), /id="weather"/);
  assert.doesNotMatch(dayContent(info(today)), /Ngũ hành/);
  assert.match(dayDetail(today), /Ngũ hành/);
});
test("Từ chối dự báo sai ngày, nhiệt độ, vị trí và mã thời tiết", async () => {
  for (const change of [
    (d) => d.pop(),
    (d) => (d[2].location_id = 1),
    (d) => (d[1].daily.time[2] = "2026-01-01"),
    (d) => (d[1].daily.temperature_2m_min[1] = null),
    (d) => (d[1].daily.weather_code[1] = "<script>"),
    (d) => (d[1].daily.precipitation_probability_max[1] = 101),
  ])
    await assert.rejects(getWeather(now, response(change)));
  await assert.rejects(
    getWeather(now, async () => ({ ok: false, status: 429 })),
    /429/,
  );
});
test("Xuất hai kỳ lên nhánh thoi-tiet, chạy lại không gọi thêm và lỗi không ghi đè dữ liệu", async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), "lich-viet-weather-"));
  t.after(() => rm(cwd, { recursive: true, force: true, maxRetries: 3 }));
  const git = (...args) =>
    execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "--bare", "--quiet", "public.git");
  git("init", "--quiet");
  git("remote", "add", "origin", join(cwd, "public.git"));
  let calls = 0;
  const request = async (url) => {
    calls++;
    return response()(url);
  };
  assert.equal(await publishWeather({ cwd, now, request }), "published");
  assert.equal(
    await publishWeather({ cwd, now: now + 3600000, request }),
    "skipped",
  );
  const read = () =>
    JSON.parse(git("--git-dir=public.git", "show", "thoi-tiet:weather.json"));
  assert.equal(read().updated, now);
  const pm = now + 11 * 3600000;
  await assert.rejects(
    publishWeather({ cwd, now: pm, request: response((d) => d.pop()) }),
  );
  assert.equal(read().updated, now);
  assert.equal(await publishWeather({ cwd, now: pm, request }), "published");
  assert.equal(read().updated, pm);
  assert.equal(calls, 2);
});
test("Expo và web chỉ đọc bản tin công khai, không gửi lựa chọn của người dùng", async (t) => {
  const feed = await getWeather(now, response());
  const actual = await loadWeather(async (url, opts) => {
    assert.equal(
      url,
      "https://raw.githubusercontent.com/hoangdieu606/lunar/thoi-tiet/weather.json",
    );
    assert.equal(opts.credentials, "omit");
    return { status: 200, json: async () => feed };
  });
  const server = app(undefined, { read: () => actual }).listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const res = await fetch(
    `http://127.0.0.1:${server.address().port}/weather.json`,
  );
  assert.deepEqual(await res.json(), feed);
});

test("Chọn địa điểm lần đầu và xem ngày ngoài dự báo vẫn thấy thời tiết hôm nay", async () => {
  const feed = await getWeather(now, response());
  for (const date of [plus(today, -1), plus(today, 8)]) {
    assert.equal(
      weatherDisplay(null, "An Giang", date, true, now).label,
      "Đang tải…",
    );
    const result = weatherDisplay(feed, "An Giang", date, false, now);
    assert.equal(result.displayDate, today);
    assert.equal(result.sub, "Hôm nay");
    assert.equal(result.label, "0–31°C");
  }
  const tomorrow = plus(today, 1);
  const result = weatherDisplay(feed, "An Giang", tomorrow, false, now);
  assert.equal(result.displayDate, tomorrow);
  assert.equal(result.sub, "Mưa rào");
  assert.equal(
    weatherDisplay(feed, "An Giang", today, false, now + 37 * 3600000).label,
    "Chưa có tin",
  );
});
