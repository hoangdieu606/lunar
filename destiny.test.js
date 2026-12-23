import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { directory } from "./src/destiny.js";
import { signs, birthInstant, natalSky } from "./src/birth-sky.js";
import { animals, numerology } from "./src/profiles.js";
import { skyReport } from "./src/sky-reading.js";
import { articles, article } from "./src/sign-articles.js";
import { deck, draw, spread, showTarot } from "./src/cards.js";
import { oracle, oracleResult } from "./src/oracle.js";
test("Tách thư viện 24 bài viết khỏi hai mục tử vi hằng ngày", () => {
  const menu = directory();
  assert.doesNotMatch(menu, /data-tool="chart"|Lá số tử vi/i);
  assert.equal(menu.match(/data-tool=/g).length, 8);
  for (const [group, list] of [
    ["west", signs],
    ["east", animals],
  ]) {
    assert.ok(menu.includes(`data-tool="day" data-group="${group}"`));
    assert.equal(new Set(list.map((x) => x.name)).size, 12);
    assert.equal(articles[group].length, 12);
    const entries = articles[group];
    assert.equal(new Set(entries.map((x) => x.poem)).size, 12);
    entries.forEach((x, i) => {
      assert.equal(x.name_vi, list[i].name);
      const page = article(group, i);
      for (const part of [
        x.glyph,
        x.summary,
        x.poem,
        x.career,
        x.love_style,
        x.advice,
        x.wealth,
        ...x.suitable_jobs,
      ])
        assert.ok(part && page.includes(part), x.name_vi);
      assert.doesNotMatch(page, /undefined|https?:|<a\b|<script|\bon\w+=/i);
    });
  }
  assert.equal(animals[3].animal, "Mèo");
  assert.doesNotMatch(
    readFileSync("src/destiny.js", "utf8"),
    /href=|window\.open\(|GEMINI_API_KEY/,
  );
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
  const wheel = skyReport(sky);
  assert.doesNotMatch(wheel, /NaN|undefined/);
  assert.equal(wheel.match(/class="symbol"/g).length, 12);
  assert.equal(wheel.match(/class="planet"/g).length, 10);
  assert.equal(wheel.match(/class="houseNo"/g).length, 12);
  assert.deepEqual(natalSky({ ...input, time: "05:00", offset: 0 }), sky);
  assert.throws(() => natalSky({ ...input, lat: 90 }));
  assert.throws(() => birthInstant("1993-02-29"));
  assert.throws(() => birthInstant(input.date, "24:00"));
});

test("Thần số học bỏ dấu, đổi Đ, giữ số đặc biệt và cho phép bỏ trống tên", () => {
  const values = (name) =>
    numerology("1993-06-06", name, 2026).map((x) => x.value);
  assert.deepEqual(values("Hoàng Diệu"), [7, 6, 3, 4, 3, 6, 6]);
  assert.deepEqual(values("Đặng Ý"), values("Dang Y"));
  assert.deepEqual(values(""), [7, 6, 3, 4]);
  assert.equal(numerology("2000-01-08", "", 2026)[0].value, 11);
  assert.throws(() => values("<b>ABC</b>"));
});

test("Tarot có 78 lá khác nhau, rút không trùng và có hai chiều giải", () => {
  assert.equal(deck.length, 78);
  assert.equal(new Set(deck.map((card) => card.vi)).size, 78);
  assert.equal(deck.filter((card) => card.suit === "major").length, 22);
  deck.forEach((card, index) => {
    assert.notDeepEqual(card.upright, card.reversed);
    for (const reversed of [true, false]) {
      const html = spread([{ index, reversed }]);
      const text = reversed ? card.reversed : card.upright;
      for (const part of [
        card.art,
        card.vi,
        card.poem,
        card.advice,
        text.overview,
        text.love,
        text.career,
        text.wealth,
      ])
        assert.ok(part && html.includes(part), card.vi);
      assert.doesNotMatch(html, /undefined|<a\b|<script|\bon\w+=|https?:/i);
    }
  });
  for (const reversed of [true, false]) {
    const cards = draw(3, reversed, () => 0);
    assert.equal(new Set(cards.map((x) => x.index)).size, 3);
    cards.forEach((c) => assert.equal(c.reversed, reversed));
    assert.equal(spread(cards).match(/data-select3=/g).length, 3);
  }
  assert.equal(draw(1, false).length, 1);
  assert.throws(() => draw(0, true));
});

test("Xáo Tarot tạo tám mặt lưng riêng biệt rồi trở về màn rút bài", (t) => {
  const shuffle = {};
  const app = {
    closest: () => ({}),
    querySelector(s) {
      if (s === "#btn-toggle-rev") return {};
      if (s.includes("#btn-reshuffle")) return shuffle;
      return null;
    },
    querySelectorAll: () => [],
  };
  const original = globalThis.matchMedia;
  globalThis.matchMedia = () => ({ matches: false });
  t.after(() => {
    if (original) globalThis.matchMedia = original;
    else delete globalThis.matchMedia;
  });
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const cleanup = showTarot(app);
  shuffle.onclick();
  assert.match(app.innerHTML, /class="shuffle-stage"/);
  const cards = app.innerHTML.match(
    /<div class="deck-card"[^>]*>\s*<svg.*?<\/svg>\s*<\/div>/gs,
  );
  assert.equal(cards?.length, 8);
  t.mock.timers.tick(2000);
  assert.match(app.innerHTML, /class="fan-stage/);
  cleanup();
});

test("384 quẻ có đủ 64 quẻ gốc, mỗi quẻ chỉ đổi đúng một hào", () => {
  const all = Array.from({ length: 384 }, (_, i) => oracle(i + 1));
  assert.equal(new Set(all.map((q) => q.primary.name)).size, 64);
  assert.equal(
    new Set(all.map((q) => [q.primary.bits, q.line].join("."))).size,
    384,
  );
  assert.equal(new Set(all.map((q) => q.item.poem)).size, 384);
  for (const [index, q] of all.entries()) {
    assert.equal(q.item.id, index + 1);
    assert.equal(q.item.hexagram_name, q.primary.name);
    assert.equal(q.line, (index % 6) + 1);
    assert.ok(q.next.name);
    assert.equal(q.primary.bits ^ q.next.bits, 1 << (q.line - 1));
    assert.ok(q.line > 0 && q.line <= 6);
    const html = oracleResult(q.item.id);
    for (const part of [
      q.item.poem,
      q.item.advice,
      q.item.name,
      q.item.rank,
      q.next.name,
      ...Object.values(q.item.meaning),
    ])
      assert.ok(part && html.includes(part), q.item.name);
    assert.doesNotMatch(html, /NaN/);
    assert.doesNotMatch(html, /undefined|https?:|<a\b|<script|\bon\w+=/i);
  }
  const detail = (n) => [
    oracle(n).primary.name,
    oracle(n).line,
    oracle(n).next.name,
  ];
  assert.deepEqual(detail(1), ["Thuần Càn", 1, "Thiên Phong Cấu"]);
  assert.deepEqual(detail(384), ["Hỏa Thủy Vị Tế", 6, "Lôi Thủy Giải"]);
  for (const n of [0, 385, 1.5]) assert.throws(() => oracle(n));
});

test("Tử vi dùng chung thanh điều hướng và nút sáng tối của lịch", () => {
  const html = readFileSync("web/index.html", "utf8");
  assert.equal(html.match(/<nav\b/g).length, 1);
  assert.equal(html.match(/id="calendar-theme"/g).length, 1);
  for (const file of ["web/index.html", "src/destiny.js"]) {
    assert.doesNotMatch(
      readFileSync(file, "utf8"),
      /tuvi_theme_v3|data-theme-toggle|Huyền Mực|Cổ Thư/i,
    );
  }
  assert.doesNotMatch(directory(), /<nav\b|href=/);
});
