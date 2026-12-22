import test from "node:test";
import assert from "node:assert/strict";
import { birthChart, reading, category, board, starInfo } from "./src/tuvi.js";
import { elementOf, elements } from "./src/star-elements.js";
const example = {
  day: 19,
  month: 9,
  year: 1990,
  time: "20:00",
  gender: "male",
};
test("Nhật Nguyệt 19/09/1990, nam, giờ Tuất", () => {
  const { c } = birthChart(example);
  assert.equal(c.lifePalace, 11);
  assert.equal(c.bureau.number, 5);
  assert.equal(c.palaces[11].stars[0].name, "Thái Âm");
  assert.equal(c.palaces.length, 12);
  assert.equal(
    c.palaces.flatMap((p) => p.stars.filter((s) => s.kind === "major")).length,
    14,
  );
  for (let k = 0; k < 12; k++) assert.doesNotMatch(reading(c, k), /undefined/);
});
test("Ngày âm nhuận và ngày dương tương ứng lập cùng lá số", () => {
  const v = {
    ...example,
    year: 2025,
    month: 6,
    day: 1,
    leap: "yes",
    calendar: "lunar",
  };
  const { c, date } = birthChart(v);
  assert.equal(date, "2025-07-25");
  assert.deepEqual(
    c.palaces,
    birthChart({ ...example, day: 25, month: 7, year: 2025 }).c.palaces,
  );
  assert.throws(() => birthChart({ ...v, day: 30 }));
  assert.throws(() => birthChart({ ...v, month: 3 }));
  assert.throws(() => birthChart({ ...example, day: 31 }));
});
test("Ranh giới giờ Tý giữ ngày dương", () => {
  for (const [time, k] of [
    ["22:59", 11],
    ["23:00", 0],
    ["00:59", 0],
    ["01:00", 1],
  ]) {
    const { c } = birthChart({ ...example, time });
    assert.equal(c.hour.index, k);
    assert.equal(c.lunar.day, 1);
  }
});

test("Lá số mẫu có 12 cung, đại vận và các sao có thể tra cứu", () => {
  const { c, date } = birthChart({
    year: 1993,
    month: 6,
    day: 6,
    time: "12:00",
    gender: "male",
  });
  const html = board(c, date);
  assert.equal(c.lifePalace, 11);
  assert.equal(c.bodyPalace, 11);
  assert.equal(html.match(/data-palace=/g).length, 12);
  assert.equal(
    html.match(/data-star=/g).length,
    c.palaces.flatMap((p) => p.stars).length + 4,
  );
  assert.match(starInfo(c, 11, 0, false), /Thiên Tướng/);
  assert.doesNotMatch(html, /undefined/);
});
test("Tra cứu chính tinh, phụ tinh, vòng sao và Tứ Hóa trong 60 năm sinh", () => {
  for (let i = 0; i < 60; i++) {
    const { c } = birthChart({
      year: 1960 + i,
      month: (i % 12) + 1,
      day: (i % 28) + 1,
      time: String(i % 24).padStart(2, "0") + ":00",
      gender: i % 2 ? "male" : "female",
    });
    for (const p of c.palaces) {
      assert.doesNotMatch(reading(c, p.index), /undefined/);
      p.stars.forEach((s, j) => {
        assert.doesNotMatch(
          starInfo(c, p.index, j, false),
          /undefined/,
          s.name,
        );
        if (s.transformation)
          assert.doesNotMatch(starInfo(c, p.index, j, true), /undefined/);
      });
    }
  }
});

test("Cát và hung tinh được xếp theo tính chất, độc lập thứ tự sao", () => {
  for (const name of ["Thiên Việt", "Thiên Phúc", "Thiên Hỷ", "Long Đức"])
    assert.equal(category({ name }), "good");
  for (const name of ["Địa Không", "Địa Kiếp", "Tang Môn", "Cô Thần"])
    assert.equal(category({ name }), "bad");
  assert.equal(category({ name: "Đào Hoa" }), "other");
  assert.equal(category({ transformation: "Hóa Kỵ" }, true), "bad");
  assert.equal(category({ transformation: "Hóa Lộc" }, true), "good");
  const { c, date } = birthChart({
    year: 1993,
    month: 6,
    day: 6,
    time: "12:00",
    gender: "male",
  });
  const html = board(c, date);
  const expected = new Map();
  for (const p of c.palaces) {
    p.stars.forEach((s, j) => {
      if (!["major", "growth"].includes(s.kind))
        expected.set(
          [p.index, j, false].join(),
          category(s) === "bad" ? "starRight" : "starLeft",
        );
      if (s.transformation)
        expected.set(
          [p.index, j, true].join(),
          s.transformation === "Hóa Kỵ" ? "starRight" : "starLeft",
        );
    });
  }
  for (const side of ["starLeft", "starRight"]) {
    const cols = [
      ...html.matchAll(
        new RegExp('<div class="' + side + '"[^>]*>(.*?)</div>', "gs"),
      ),
    ];
    assert.equal(cols.length, 12);
    for (const col of cols) {
      for (const [, j, k, change] of col[1].matchAll(
        /data-star="(\d+)" data-k="(\d+)" data-change="(true|false)"/g,
      )) {
        const key = [k, j, change].join();
        assert.equal(expected.get(key), side, key);
        expected.delete(key);
      }
    }
  }
  assert.equal(expected.size, 0);
});
test("Màu ngũ hành của sao và Tứ Hóa không phụ thuộc cột", () => {
  for (const [name, element] of Object.entries({
    "Vũ Khúc": "Kim",
    "Bạch Hổ": "Kim",
    "Thiên Cơ": "Mộc",
    "Đào Hoa": "Mộc",
    "Tang Môn": "Mộc",
    "Thái Âm": "Thủy",
    "Thái Dương": "Hỏa",
    "Thiên Việt": "Hỏa",
    "Địa Không": "Hỏa",
    "Tử Vi": "Thổ",
    "Thiên Phủ": "Thổ",
    "Đế Vượng": "Kim",
    "Hóa Lộc": "Mộc",
    "Hóa Kỵ": "Thủy",
    "Hóa Khoa": "Thủy",
    "Hóa Quyền": "Thủy",
  }))
    assert.equal(elementOf(name), element, name);
  const { c, date } = birthChart(example);
  const html = board(c, date);
  const found = new Set();
  for (const [, el, j, k, change] of html.matchAll(
    /class="astroStar" data-element="([^"]+)"[^>]+data-star="(\d+)" data-k="(\d+)" data-change="(true|false)"/g,
  )) {
    const s = c.palaces[k].stars[j];
    const name = change === "true" ? s.transformation : s.name;
    assert.equal(el, elementOf(name));
    assert.ok(elements.includes(el), name);
    assert.ok(starInfo(c, +k, +j, change === "true").includes("Hành " + el));
    found.add(name);
  }
  assert.equal(found.size, 109);
});
