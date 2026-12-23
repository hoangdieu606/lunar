import test from "node:test";
import assert from "node:assert/strict";
import { add, info, lunar, min, max } from "./src/calendar.js";
import { dayDetail } from "./src/day-detail.js";
import { dayContent, dayNotices, weekday } from "./src/day-view.js";
import { changeMonth, convertDate, monthContent } from "./src/month-view.js";
import { quoteForDay, sayings } from "./src/quotes.js";
import { famousQuotes, maxims, proverbs } from "./src/world-quotes.js";

test("327 câu quốc tế có nguồn và 39 câu cũ luân phiên đủ 366 ngày", () => {
  const groups = [famousQuotes, maxims, proverbs];
  const expected = new Map();
  for (const [i, group] of groups.entries()) {
    assert.equal(group.length, 109);
    for (const [text, author, source] of group) {
      assert.ok(text.trim() && source.trim());
      expected.set(text, {
        kind: ["Danh ngôn", "Châm ngôn", "Ngạn ngữ"][i],
        author,
        source,
      });
    }
  }

  const quotes = new Set();
  const meanings = new Set();
  const start = lunar("2028-01-01").jd;
  for (let i = 0; i < 366; i++) {
    const quote = quoteForDay(start + i);
    const { text, kind, author, source, meaning } = quote;
    assert.ok(meaning.length > 24 && meaning.length < 200);
    assert.notEqual(meaning, text);
    meanings.add(meaning);
    const key = text
      .normalize("NFC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, "");
    assert.ok(key && !quotes.has(key), text);
    quotes.add(key);
    if (expected.has(text)) {
      assert.deepEqual({ kind, author, source }, expected.get(text));
      expected.delete(text);
    }
    if (!source) assert.ok(sayings.includes(text.replace("\n", "|")));
    else assert.doesNotMatch(source, /["<>]/);
    assert.doesNotMatch(text, /[<>|]/);
    assert.deepEqual(quoteForDay(start + i + 366), quote);
  }
  assert.equal(expected.size, 0);
  assert.equal(quotes.size, 366);
  assert.equal(meanings.size, 366);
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
    const { text, kind, author, source } = quoteForDay(data.l.jd);
    kinds.add(kind);
    const html = dayContent(data);
    assert.equal(html.match(/<blockquote/g)?.length, 1);
    assert.ok(
      html.indexOf("<blockquote") < html.indexOf('class="lunar-footer"'),
    );
    assert.ok(html.includes(">" + text + "</blockquote>"));
    const figure = html.match(
      /<figure class="day-quote">([\s\S]*?)<\/figure>/,
    )[1];
    const caption = figure.match(/<figcaption[^>]*>(.*?)<\/figcaption>/)[1];
    assert.equal(caption, author ? kind + " - " + author : kind);
    if (source) assert.ok(figure.includes('title="' + source + '"'));
    assert.match(figure, /aria-haspopup="dialog"/);
    assert.doesNotMatch(figure, /<dialog|aria-pressed|onclick/);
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

test("Hiện tên tác giả thay cho nhãn, không lấy tên sách hay địa danh làm tác giả", () => {
  const entries = Array.from({ length: 366 }, (_, i) => quoteForDay(i));
  const check = (text, author, kind) => {
    const item = entries.find((q) => q.text.startsWith(text));
    assert.equal(item.author, author);
    assert.equal(item.kind, kind);
  };
  check("Chữ tâm kia", "Nguyễn Du", "Danh ngôn");
  check("Tôi tư duy", "René Descartes", "Danh ngôn");
  check("Hãy nắm lấy ngày hôm nay", "Horace", "Châm ngôn");
  check("Hãy tự biết mình", null, "Châm ngôn");
  check("Muốn sửa mình", null, "Châm ngôn");
  check("Ngã bảy lần", null, "Ngạn ngữ");
  check("Gió đưa cành trúc", null, "Ca dao");
  check("Lá lành", null, "Tục ngữ");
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
  assert.deepEqual(notices("2026-12-31"), []);
  assert.deepEqual(notices(max), []);
});

test("Ưu tiên lễ đúng ngày, ngày thường hiển thị Nên làm thay cho Sắp tới", () => {
  for (const [s, name] of [
    [min, "Tết Dương lịch"],
    ["2026-12-25", "Giáng sinh"],
    ["2026-02-17", "Tết Nguyên đán"],
    ["2026-09-02", "Quốc khánh"],
  ]) {
    const html = dayContent(info(s));
    assert.ok(
      html.includes(
        `<span>${s.slice(8)}/${s.slice(5, 7)}</span><b>${name}</b>`,
      ),
    );
    assert.match(html, /id="day-holiday"/);
    assert.doesNotMatch(html, /Nên làm|Sắp tới/);
  }
  assert.match(dayContent(info("2026-02-17")), /<strong>\+1<\/strong>/);
  const day = "2026-12-25";
  const events = [
    {
      title: "Lễ Giáng sinh (Noel)",
      cat: "holiday",
      solarAnnual: true,
      day: 25,
      month: 12,
    },
    { title: "Sinh nhật", date: day },
  ];
  const list = dayNotices(day, lunar(day), events);
  assert.deepEqual(list, [
    ["25/12", "Giáng sinh"],
    ["Nhắc lịch", "Sinh nhật"],
  ]);
  assert.match(dayContent(info(day), list.length), /<strong>\+1<\/strong>/);
  for (const s of ["2026-12-24", "2026-12-26", max]) {
    const html = dayContent(info(s));
    assert.match(html, /Nên làm/);
    assert.doesNotMatch(html, /Sắp tới/);
  }
  assert.match(
    dayContent(info("2026-12-24")),
    /Cúng tế, Xuất hành, Khai trương/,
  );
  assert.match(dayContent(info("2026-12-28")), /Không có việc nổi bật/);
});

test("Rằm và mùng 1 tự hiện trước Nên làm, kể cả tháng nhuận và khi tắt chuông", () => {
  for (const [s, title] of [
    ["2026-12-23", "Ngày Rằm 15/11 âm lịch"],
    ["2026-12-09", "Mùng 1 tháng 11 âm lịch"],
    ["2025-08-08", "Ngày Rằm 15/6 nhuận âm lịch"],
    ["2025-07-25", "Mùng 1 tháng 6 nhuận âm lịch"],
  ]) {
    const html = dayContent(info(s));
    assert.ok(html.includes(title));
    assert.doesNotMatch(html, /Nên làm|Chặt cây/);
    const l = lunar(s);
    const notices = dayNotices(s, l, []);
    assert.equal(notices[0][1], title);
    assert.deepEqual(
      dayNotices(s, l, [
        { title: "Chuông", monthly: true, day: l.day, cat: "lunar" },
      ]),
      notices,
    );
    assert.deepEqual(dayNotices(s, l, [{ title: "Giỗ", date: s }]).at(-1), [
      "Nhắc lịch",
      "Giỗ",
    ]);
  }
  assert.deepEqual(dayNotices("2026-03-03", lunar("2026-03-03"), []), [
    ["03/03", "Rằm tháng Giêng"],
  ]);
  assert.deepEqual(
    dayNotices("2026-09-25", lunar("2026-09-25"), []).map((r) => r[1]),
    ["Tết Trung thu", "Ngày Rằm 15/8 âm lịch"],
  );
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

test("Chi tiết ngày đổi theo lịch thật, kể cả tháng nhuận và hai đầu phạm vi", () => {
  const detail = dayDetail("2026-12-23");
  assert.match(detail, /23\/12\/2026/);
  assert.match(detail, /15\/11 ÂL/);
  assert.match(detail, /Tân Mùi/);
  assert.match(detail, /Đông chí/);
  assert.match(detail, /Hắc đạo · Câu Trận/);
  assert.match(detail, /Trực Nguy/);
  assert.match(detail, /Xung tuổi Sửu/);
  assert.match(detail, /Lộ Bàng Thổ/);
  assert.match(detail, /Bích Thủy Du \(Cát\)/);
  assert.equal(detail.match(/class="hour-cell"/g)?.length, 6);
  assert.match(dayDetail("2026-12-24"), /Hoàng đạo · Thanh Long/);
  assert.match(dayDetail("2025-07-25"), /1\/6 nhuận ÂL/);
  assert.match(dayDetail(min), /data-step="-1" disabled/);
  assert.match(dayDetail(max), /data-step="1" disabled/);
});

test("Lịch tháng dành đúng số hàng cho các tháng có 4, 5 và 6 tuần", () => {
  for (const [date, weeks] of [
    ["2021-02-01", 4],
    ["2026-12-23", 5],
    ["2026-08-27", 6],
  ]) {
    assert.ok(monthContent(date, []).includes("--weeks:" + weeks));
  }
});
