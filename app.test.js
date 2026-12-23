import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { app } from "./server.js";

import { build } from "esbuild";
import { profileSigns, numerology } from "./src/profiles.js";
import { numberArticle } from "./src/numbers.js";
import { dailyReading } from "./src/destiny.js";
import { wheelMonthLength } from "./src/pickers.js";
import { monthContent, convertDate } from "./src/month-view.js";
import {
  defaults,
  notificationPlan,
  refreshAlarms,
  reminderRows,
} from "./src/reminders.js";
import { holidayEvents, holidays, upcoming, occurs } from "./src/planner.js";
import { lunar, add } from "./src/calendar.js";
import { articles } from "./src/sign-articles.js";

test("Máy chủ chỉ phục vụ tệp web và ngăn truy cập tệp riêng", async (t) => {
  const server = app().listen(0, "127.0.0.1");
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  );
  await once(server, "listening");
  const root = "http://127.0.0.1:" + server.address().port;
  for (const path of [
    "/api/reading",
    "/.env",
    "/data/readings.sqlite",
    "/server.js",
  ]) {
    assert.equal((await fetch(root + path)).status, 404);
  }
  assert.equal(
    (await fetch(root + "/api/reading", { method: "POST", body: "{}" })).status,
    405,
  );
  const index = await (await fetch(root)).text();
  assert.match(index, /connect-src 'self'/);
  assert.doesNotMatch(index, /https?:\/\/(?!www.w3.org)/);
});

test("Bản Expo tải tài liệu đã đóng gói, dữ liệu sinh không gắn vào địa chỉ web", () => {
  const source = readFileSync(
    new URL("./mobile/index.js", import.meta.url),
    "utf8",
  );
  assert.match(source, /calendar\.generated/);
  assert.doesNotMatch(source, /source=\{\{\s*uri|hostUri/);
});

test("Gói ứng dụng không còn mô-đun, giao diện và thư viện lập lá số", async () => {
  const result = await build({
    entryPoints: ["src/app.js"],
    bundle: true,
    metafile: true,
    write: false,
    charset: "utf8",
  });
  for (const name of Object.keys(result.metafile.inputs))
    assert.doesNotMatch(
      name,
      /nhatnguyet\/tu-vi|\/tuvi[.-]|\/(?:palace-text|star-elements|stars)\.js/,
    );
  assert.doesNotMatch(
    result.outputFiles[0].text,
    /Thiên Bàn|Lá số tử vi|Nội dung mang tính tham khảo và giải trí|data-tool="chart"/i,
  );
});

test("Hồ sơ nhận con giáp theo Tết và nhận cung theo mốc ngày dương", () => {
  assert.equal(profileSigns("2025-01-28").east, 4);
  assert.equal(profileSigns("2025-01-29").east, 5);
  assert.deepEqual(profileSigns("1993-06-06"), { east: 9, west: 2 });
  assert.equal(profileSigns("2000-12-22").west, 9);
  assert.equal(profileSigns("2000-01-19").west, 9);
  assert.equal(profileSigns("2000-01-20").west, 10);
  assert.equal(profileSigns("2000-02-29").west, 11);
});

test("Thần số học có đủ bài cho 6 chỉ số và 12 số, tính Y theo vị trí", () => {
  for (const key of [
    "life",
    "destiny",
    "soul",
    "personality",
    "birthday",
    "attitude",
  ]) {
    const pages = new Set();
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33]) {
      const html = numberArticle(key, n);
      assert.doesNotMatch(html, /undefined|NaN|<script|<a\b|https?:/);
      assert.ok(html.length > 130);
      pages.add(html);
    }
    assert.equal(pages.size, 12);
  }
  const soul = (name) =>
    numerology("1993-06-06", name, 2027).find((x) => x.label === "Linh hồn")
      ?.value;
  assert.equal(soul("Vy"), 7);
  assert.equal(soul("Yến"), 5);
  assert.equal(soul("Huỳnh"), 3);
});

test("Vận ngày và tuần có đủ 24 biểu tượng, điểm và lời giải, giữ cùng kỳ trong tuần", () => {
  for (const group of ["east", "west"])
    for (let i = 0; i < 12; i++) {
      const read = (s, weekly) => dailyReading(group, i, s, weekly);
      assert.deepEqual(read("2026-06-01", true), read("2026-06-07", true));
      for (const weekly of [false, true]) {
        const { item, detail } = read("2026-06-07", weekly);
        assert.equal(item.name, articles[group][i].name_vi);
        assert.doesNotMatch(item.svg, /script|href=|on\w+=|https?:/i);
        assert.ok(detail.score > 0 && detail.score <= 100);
        for (const k of [
          "overview",
          "career",
          "wealth",
          "love",
          "health",
          "advice",
          "luckyNumber",
          "luckyColor",
          "luckyHour",
        ])
          assert.ok(detail[k], k);
        assert.doesNotMatch(
          JSON.stringify(detail),
          /undefined|<script|https?:/,
        );
      }
    }
});

test("Nhắc và lịch dùng chung ngày lễ, giữ mã chuông cũ và các ngày trùng nhau", () => {
  const ids = new Set(defaults.map((e) => e.id));
  assert.equal(ids.size, defaults.length);
  assert.equal(defaults.length, holidayEvents.length + 2);
  for (const id of [
    "ram_next",
    "mung1_next",
    "noel",
    "tet_dl",
    "ong_tao",
    "tet_al",
    "gio_to",
    "30_4",
    "vu_lan",
    "trung_thu",
  ])
    assert.ok(ids.has(id), id);
  const data = { events: [] };
  const rows = reminderRows(data, "2026-01-01");
  for (const { e, dates } of rows.filter((r) => r.e.cat === "holiday")) {
    assert.ok(holidays(2026).get(dates[0])?.includes(e.title), e.title);
    assert.ok(occurs(e, dates[0]), e.title);
  }
  const names = (d) =>
    rows.filter((r) => r.dates[0] === d).map((r) => r.e.title);
  assert.deepEqual(names("2026-02-14"), ["Lễ Tình nhân (Valentine)"]);
  assert.deepEqual(names("2026-03-08"), ["Quốc tế Phụ nữ"]);
  assert.deepEqual(names("2026-05-10"), ["Ngày của Mẹ"]);
  assert.deepEqual(names("2026-06-21"), [
    "Ngày của Cha",
    "Ngày Báo chí Cách mạng Việt Nam",
  ]);
  assert.deepEqual(notificationPlan(data, "2026-02-13").events, []);
  data.bells = { valentine: true, "8_3": true };
  assert.deepEqual(notificationPlan(data, "2026-02-13").events.slice(0, 2), [
    { date: "2026-02-13", title: "Lễ Tình nhân (Valentine)" },
    { date: "2026-03-07", title: "Quốc tế Phụ nữ" },
  ]);
});

test("Các ngày nhắc hằng tháng bao gồm tháng nhuận, ngày 29/2 chỉ lặp khi hợp lệ", () => {
  for (const e of defaults.filter((e) => e.monthly)) {
    const dates = upcoming(e, "2025-06-01");
    assert.equal(dates.length, 12);
    assert.ok(dates.some((s) => lunar(s).leap));
    let index = 0;
    for (let s = "2025-06-01"; s <= dates.at(-1); s = add(s, 1)) {
      assert.equal(occurs(e, s), dates[index] === s, s);
      if (s === dates[index]) index++;
    }
  }
  const leap = { day: 29, month: 2, solarAnnual: true };
  assert.deepEqual(upcoming(leap, "2025-01-01").slice(0, 2), [
    "2028-02-29",
    "2032-02-29",
  ]);
  assert.equal(occurs(leap, "2025-03-01"), false);
  assert.equal(occurs(leap, "2028-02-29"), true);
});

test("Mỗi kỳ mùng 1, rằm có một dòng nhưng chỉ dùng một chuông cho mỗi loại", () => {
  const data = { events: [], bells: {} };
  const from = "2026-12-23";
  const rows = reminderRows(data, from).filter(({ e }) => e.monthly);
  assert.equal(rows.length, 24);
  assert.deepEqual(
    rows.slice(0, 3).map((r) => r.dates[0]),
    ["2026-12-23", "2027-01-08", "2027-01-22"],
  );
  assert.equal(new Set(rows.map((r) => r.dates[0])).size, 24);
  for (const [index, { e, dates, n }] of rows.entries()) {
    assert.equal(lunar(dates[0]).day, index % 2 === 0 ? 15 : 1);
    assert.equal(e.cat, "lunar");
    assert.ok(index === 0 ? n === 0 : n > rows[index - 1].n);
  }
  assert.deepEqual(notificationPlan(data, from).events, []);
  data.bells.mung1_next = true;
  const plan = notificationPlan(data, from).events;
  assert.equal(plan.length, 12);
  assert.deepEqual(
    plan.map((r) => r.date),
    rows.filter((r) => r.e.day === 1).map((r) => add(r.dates[0], -1)),
  );
  const leap = reminderRows(data, "2025-06-25").filter(
    (r) => r.e.id === "mung1_next",
  );
  assert.deepEqual(
    leap.slice(0, 2).map((r) => r.dates[0]),
    ["2025-06-25", "2025-07-25"],
  );
  assert.equal(
    notificationPlan(data, "2025-07-24").events[0].title,
    "Mùng 1 tháng 6 nhuận",
  );
  assert.equal(
    reminderRows(data, "2099-12-31").some((r) => r.e.monthly),
    false,
  );
});

test("Chỉ gửi lời nhắc đã bật trước một ngày, giữ nguyên lời nhắc cũ", () => {
  const data = {
    daily: true,
    events: [
      { id: 17, date: "2027-01-01", title: "Kỷ niệm" },
      { id: 18, date: "2026-12-31", title: "Hôm nay" },
    ],
    bells: { 17: true, 18: true },
  };
  assert.deepEqual(notificationPlan(data, "2026-12-31"), {
    events: [{ date: "2026-12-31", title: "Kỷ niệm" }],
  });
  data.bells[17] = false;
  assert.deepEqual(notificationPlan(data, "2026-12-31").events, []);
  data.bells.tet_dl = true;
  const items = notificationPlan(data, "2026-12-31").events;
  assert.equal(items.length, 60);
  assert.equal(items[0].date, "2026-12-31");
  assert.equal(items[0].title, "Tết Dương lịch");
});

test("Bộ chọn ngày giới hạn tháng ngắn và phân biệt tháng nhuận", () => {
  assert.equal(wheelMonthLength(2, 1900), 28);
  assert.equal(wheelMonthLength(2, 2000), 29);
  assert.equal(wheelMonthLength(2), 29);
  assert.equal(wheelMonthLength(4, 2099), 30);
  assert.equal(wheelMonthLength(2, undefined, true), 30);
  const date = { year: 2025, month: 6, day: 1 };
  assert.equal(convertDate({ ...date, leap: true }, true), "2025-07-25");
  assert.equal(convertDate({ ...date, leap: false }, true), "2025-06-25");
  const month = monthContent("2025-07-25", []);
  assert.match(month, /id="convert"/);
  assert.doesNotMatch(month, /id="holidays"|lịch nghỉ Tết/i);
});

test("Nâng cấp hồ sơ có chuông sáng không tạo lại lịch hằng ngày hay xóa dữ liệu cá nhân", async (t) => {
  const original = globalThis.window;
  t.after(() => {
    if (original === undefined) delete globalThis.window;
    else globalThis.window = original;
  });
  const plans = [];
  globalThis.window = Object.assign(new EventTarget(), {
    ReactNativeWebView: {
      postMessage(message) {
        const plan = JSON.parse(message);
        plans.push(plan);
        window.dispatchEvent(
          new CustomEvent("alarm", {
            detail: { seq: plan.seq, ok: plans.length > 1 },
          }),
        );
      },
    },
  });
  const data = {
    daily: true,
    dailyTime: "09:15",
    events: [],
    profile: { name: "Diệu" },
  };
  let saves = 0;
  const save = () => {
    saves++;
  };
  await refreshAlarms(data, save);
  assert.equal(saves, 0);
  await refreshAlarms(data, save);
  await refreshAlarms(data, save);
  assert.equal(plans.length, 2);
  assert.deepEqual(plans[0], { seq: plans[0].seq, ask: false, events: [] });
  assert.equal(saves, 1);
  assert.deepEqual(data, { events: [], profile: { name: "Diệu" } });
});

test("Nhắc nhở xếp sự kiện hôm nay trước sự kiện sắp tới và đã qua", () => {
  const rows = reminderRows(
    {
      events: [
        { date: "2025-07-24", title: "Cũ" },
        { date: "2025-07-25", title: "Hôm nay" },
        { date: "2025-07-26", title: "Sắp tới" },
      ],
    },
    "2025-07-25",
  );
  const own = rows.filter((r) => r.e.cat === "personal");
  assert.deepEqual(
    own.map((r) => r.n),
    [0, 1, -1],
  );
  assert.equal(rows[0].n, 0);
});
