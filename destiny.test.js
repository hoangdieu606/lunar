import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { directory } from "./src/destiny.js";
import { signs, birthInstant, natalSky, skyWheel } from "./src/birth-sky.js";
import { animals, numerology } from "./src/profiles.js";
import { articles } from "./src/sign-articles.js";
import { deck, draw, spread } from "./src/cards.js";
import { oracle, oracleResult } from "./src/oracle.js";
import { birthChart } from "./src/tuvi.js";
import { shortReading } from "./src/tuvi-summary.js";

test("Tách thư viện 24 bài viết khỏi hai mục tử vi hằng ngày", () => {
  const menu = directory();
  assert.equal(menu.match(/data-tool=/g).length, 9);
  for (const [group, list] of [
    ["west", signs],
    ["east", animals],
  ]) {
    assert.ok(menu.includes(`data-tool="day" data-group="${group}"`));
    assert.equal(new Set(list.map((x) => x.name)).size, 12);
    assert.equal(articles[group].length, 12);
    assert.equal(new Set(articles[group].flat()).size, 36);
    for (const paragraphs of articles[group]) {
      assert.equal(paragraphs.length, 3);
      for (const p of paragraphs) assert.ok(p.length > 90);
      assert.doesNotMatch(paragraphs.join(" "), /https?:|<a\b/);
    }
  }
  assert.equal(animals[3].animal, "Mèo");
  assert.doesNotMatch(
    readFileSync("src/destiny.js", "utf8"),
    /href=|window\.open\(|GEMINI_API_KEY/,
  );
});

test("Lá số mặc định có bốn nhận xét ngắn, từng cung mở thêm được", () => {
  for (const year of [1984, 1993, 2000, 2025]) {
    const { c } = birthChart({
      day: 6,
      month: 6,
      year,
      time: "12:00",
      gender: "male",
    });
    const html = shortReading(c);
    assert.equal(html.match(/class="summaryRow"/g).length, 4);
    assert.match(html, /Tính cách.*Công việc.*Tiền bạc.*Tình cảm/s);
    for (const idx of [null, ...c.palaces.map((p) => p.index)]) {
      const text = shortReading(c, idx);
      assert.match(text, /data-full/);
      assert.doesNotMatch(
        text,
        /Nhật Nguyệt|nhatnguyet|undefined|<a\b|https?:/i,
      );
    }
  }
});

test("Bản đồ sao Hà Nội đối chiếu kinh độ, cung Mọc, Thiên Đỉnh và nhà", () => {
  const input = {
    date: "1993-06-06",
    time: "12:00",
    offset: 7,
    lat: 21.0285,
    lon: 105.8542,
  };
  const sky = natalSky(input);
  // Swiss Ephemeris, JD UT 1993-06-06 05:00, calc_ut(0..9) and houses(..., 'W').
  const reference = [
    75.5081, 276.4255, 96.6548, 29.8052, 140.3343, 184.7975, 330.3145, 291.5431,
    290.6599, 233.5403, 166.45773, 76.63126,
  ];
  const points = [...sky.planets, sky.rising, sky.midheaven];
  assert.equal(points.length, reference.length);
  points.forEach((p, i) =>
    assert.ok(Math.abs(p.longitude - reference[i]) < 0.01, p.name),
  );
  assert.equal(signs[sky.rising.sign].name, "Xử Nữ");
  assert.equal(sky.planets[0].house, 10);
  assert.ok(sky.aspects.length && sky.aspects.every((x) => x.orb <= 5));
  const wheel = skyWheel(sky);
  assert.doesNotMatch(wheel, /NaN|undefined/);
  assert.equal(wheel.match(/class="symbol"/g).length, 12);
  assert.equal(wheel.match(/class="number"/g).length, 10);
  assert.deepEqual(natalSky({ ...input, time: "05:00", offset: 0 }), sky);
  assert.throws(() => natalSky({ ...input, lat: 90 }));
  assert.throws(() => birthInstant("1993-02-29"));
  assert.throws(() => birthInstant(input.date, "24:00"));
});

test("Thần số học bỏ dấu, đổi Đ, giữ số đặc biệt và cho phép bỏ trống tên", () => {
  const values = (name) =>
    numerology("1993-06-06", name, 2026).map((x) => x.value);
  assert.deepEqual(values("Hoàng Diệu"), [7, 6, 4, 3, 6, 6]);
  assert.deepEqual(values("Đặng Ý"), values("Dang Y"));
  assert.deepEqual(values(""), [7, 6, 4]);
  assert.equal(numerology("2000-01-08", "", 2026)[0].value, 11);
  assert.throws(() => values("<b>ABC</b>"));
});

test("Tarot có 78 lá khác nhau, rút không trùng và có hai chiều giải", () => {
  assert.equal(new Set(deck.map((card) => card[0])).size, 78);
  for (const card of deck) assert.ok(card[2] && card[3] && card[2] !== card[3]);
  for (const reversed of [true, false]) {
    const cards = draw(3, reversed, () => 0);
    assert.equal(new Set(cards.map((x) => x.index)).size, 3);
    cards.forEach((c) => assert.equal(c.reversed, reversed));
    assert.ok(spread(cards).includes(deck[0][reversed ? 3 : 2]));
  }
  assert.equal(draw(1, false).length, 1);
  assert.throws(() => draw(0, true));
});

test("384 quẻ có đủ 64 quẻ gốc, mỗi quẻ chỉ đổi đúng một hào", () => {
  const all = Array.from({ length: 384 }, (_, i) => oracle(i + 1));
  assert.equal(new Set(all.map((q) => q.primary.text[0])).size, 64);
  assert.equal(
    new Set(all.map((q) => [q.primary.bits, q.line].join("."))).size,
    384,
  );
  for (const q of all) {
    assert.equal(q.primary.bits ^ q.next.bits, 1 << (q.line - 1));
    assert.ok(q.line > 0 && q.line <= 6);
    assert.doesNotMatch(oracleResult(q.number), /undefined|NaN|https?:/);
  }
  const detail = (n) => [
    oracle(n).primary.text[0],
    oracle(n).line,
    oracle(n).next.text[0],
  ];
  assert.deepEqual(detail(1), ["Càn", 5, "Đại Hữu"]);
  assert.deepEqual(detail(384), ["Tiểu Quá", 2, "Hằng"]);
  for (const n of [0, 385, 1.5]) assert.throws(() => oracle(n));
});
