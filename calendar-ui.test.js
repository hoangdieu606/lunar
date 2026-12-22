import test from "node:test";
import assert from "node:assert/strict";
import { add, info, lunar, min, max } from "./src/calendar.js";
import { dayContent, dayNotices, weekday } from "./src/day-view.js";
import { changeMonth, convertDate, monthContent } from "./src/month-view.js";
import { quoteForDay, sayings } from "./src/quotes.js";
import { famousQuotes, maxims, proverbs } from "./src/world-quotes.js";

test("327 câu quốc tế có nguồn và 39 câu cũ luân phiên đủ 366 ngày", () => {
  const groups = [famousQuotes, maxims, proverbs];
  const expected = new Map();
  for (const [i, group] of groups.entries()) {
    assert.equal(group.length, 109);
    for (const [text, source] of group) {
      assert.ok(text.trim() && source.trim());
      expected.set(text, {
        kind: ["Danh ngôn", "Châm ngôn", "Ngạn ngữ"][i],
        source,
      });
    }
  }

  const quotes = new Set();
  const start = lunar("2028-01-01").jd;
  for (let i = 0; i < 366; i++) {
    const quote = quoteForDay(start + i);
    const { text, kind, source } = quote;
    const key = text
      .normalize("NFC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, "");
    assert.ok(key && !quotes.has(key), text);
    quotes.add(key);
    if (expected.has(text)) {
      assert.deepEqual({ kind, source }, expected.get(text));
      expected.delete(text);
    }
    if (!source) assert.ok(sayings.includes(text.replace("\n", "|")));
    else assert.doesNotMatch(source, /["<>]/);
    assert.doesNotMatch(text, /[<>|]/);
    assert.deepEqual(quoteForDay(start + i + 366), quote);
  }
  assert.equal(expected.size, 0);
  assert.equal(quotes.size, 366);
});

test("Không lặp trong 366 ngày bất kỳ, kể cả qua giao thừa và 29/2", () => {
  const seen = new Map();
  const last = lunar(max).jd;
  for (let jd = lunar(min).jd; jd <= last; jd++) {
    const { text } = quoteForDay(jd);
    if (seen.has(text)) assert.equal(jd - seen.get(text), 366);
    seen.set(text, jd);
  }
  assert.equal(seen.size, 366);
});

test("Mỗi tờ lịch chỉ có một câu, nhãn ngắn và không có nút lưu", () => {
  const kinds = new Set();
  const start = "2026-12-22";
  for (let i = 0; i < 366; i++) {
    const data = info(add(start, i));
    const { text, kind, source } = quoteForDay(data.l.jd);
    kinds.add(kind);
    const html = dayContent(data);
    assert.equal(html.match(/<blockquote/g)?.length, 1);
    assert.ok(
      html.indexOf("<blockquote") < html.indexOf('class="lunar-footer"'),
    );
    assert.ok(html.includes(">" + text + "</blockquote>"));
    if (source) {
      assert.ok(html.includes('title="' + source + '"'));
      assert.ok(html.includes(">" + kind + "</button></figcaption>"));
    } else assert.ok(html.includes("<figcaption>" + kind + "</figcaption>"));
    assert.doesNotMatch(
      html,
      /[♥♡❤]|id="like"|data-week-day|Quyết đoán|Vững vàng|Ca dao Việt Nam/,
    );
  }
  assert.deepEqual(
    kinds,
    new Set(["Ca dao", "Danh ngôn", "Tục ngữ", "Ngạn ngữ", "Châm ngôn"]),
  );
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
