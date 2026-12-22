import test from "node:test";
import assert from "node:assert/strict";
import { add, info, lunar, min, max } from "./src/calendar.js";
import { dayContent, dayNotices, weekday } from "./src/day-view.js";
import { changeMonth, convertDate, monthContent } from "./src/month-view.js";
import { quoteForDay, sayings } from "./src/quotes.js";

test("Mỗi ngày có một câu trong tờ lịch, nhãn ngắn và không có nút lưu", () => {
  const kinds = new Set();
  const quotes = new Set();
  const start = "2026-12-22";
  for (let i = 0; i < 160; i++) {
    const data = info(add(start, i));
    const { text, kind, source } = quoteForDay(data.l.jd);
    if (kind === "Danh ngôn") assert.ok(source);
    kinds.add(kind);
    quotes.add(text);
    const html = dayContent(data);
    assert.equal(html.match(/<blockquote/g)?.length, 1);
    assert.ok(
      html.indexOf("<blockquote") < html.indexOf('class="lunar-footer"'),
    );
    assert.ok(html.includes(">" + text + "</blockquote>"));
    assert.ok(html.includes("<figcaption>" + kind + "</figcaption>"));
    assert.doesNotMatch(
      html,
      /[♥♡❤]|id="like"|data-week-day|Quyết đoán|Vững vàng|Ca dao Việt Nam/,
    );
  }
  assert.deepEqual(kinds, new Set(["Ca dao", "Danh ngôn", "Tục ngữ"]));
  assert.equal(quotes.size, sayings.length + 8);
});

test("Đổi ngày đổi màu theo thứ, kể cả khi sang năm khác", () => {
  const start = "2026-12-28";
  assert.equal(weekday(start).name, "Thứ hai");
  const week = Array.from({ length: 7 }, (_, i) => weekday(add(start, i)));
  for (const key of ["lightBg", "darkBg", "motif"])
    assert.equal(new Set(week.map((d) => d[key])).size, 7);
  assert.equal(weekday(add(start, 7)), week[0]);
  assert.match(dayContent(info(min)), /data-step="-1" disabled/);
  assert.match(dayContent(info(max)), /data-step="1" disabled/);
});

test("Lời nhắc âm lịch hiện trước 7 ngày, 1 ngày và đúng ngày cùng với lễ", () => {
  const events = [{ title: "Giỗ", annual: true, day: 1, month: 1 }];
  const notices = (s) => dayNotices(s, lunar(s), events);
  assert.deepEqual(notices("2026-02-10").at(-1), ["Còn 7 ngày", "Giỗ"]);
  assert.deepEqual(notices("2026-02-16").at(-1), ["Ngày mai", "Giỗ"]);
  assert.deepEqual(notices("2026-02-17").at(-1), ["Nhắc lịch", "Giỗ"]);
  assert.match(notices("2026-02-17")[0][1], /Tết Nguyên đán/);
  assert.deepEqual(notices("2026-12-31"), [
    ["Sắp tới", "01/01 · Tết Dương lịch"],
  ]);
  assert.deepEqual(notices(max), []);
});

test("Lịch tháng chuyển đúng ngày cuối tháng và các năm nhuận", () => {
  assert.equal(changeMonth("2024-01-31", 1), "2024-02-29");
  assert.equal(changeMonth("2023-03-31", -1), "2023-02-28");
  assert.equal(changeMonth("2026-12-22", 1), "2027-01-22");
  const html = monthContent("2024-02-29", []);
  assert.equal(html.match(/aria-pressed=/g)?.length, 29);
  assert.match(html, /data-day="2024-02-29"/);
});

test("Đổi lịch từ ba ô ngày, tháng, năm và tùy chọn tháng nhuận", () => {
  assert.equal(
    convertDate({ year: 2024, month: 2, day: 29 }, false),
    "2024-02-29",
  );
  assert.throws(() => convertDate({ year: 2025, month: 2, day: 29 }, false));
  assert.equal(
    convertDate({ year: 2025, month: 6, day: 1, leap: true }, true),
    "2025-07-25",
  );
  assert.throws(() =>
    convertDate({ year: 2025, month: 6, day: 30, leap: true }, true),
  );
});
