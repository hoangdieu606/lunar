import test from "node:test";
import assert from "node:assert/strict";
import {
  birthChart,
  reading,
  category,
  board,
  starInfo,
  overview,
} from "./src/tuvi.js";
import { elementOf, elements } from "./src/star-elements.js";
import { major } from "./src/tuvi-reading.js";
import { palaceText, pairText, changeNuance } from "./src/palace-text.js";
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
    "Hóa Khoa": "Mộc",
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

const ngo1993 = {
  year: 1993,
  month: 6,
  day: 6,
  time: "12:00",
  gender: "male",
};

test("Hóa Khoa lấy Mộc đới Thủy, chỉ thay màu và lời giải", () => {
  const { c, date } = birthChart(ngo1993);
  const p = c.palaces[8];
  const j = p.stars.findIndex((s) => s.transformation === "Hóa Khoa");
  assert.equal(p.name, "Tử Tức");
  assert.equal(p.stars[j].name, "Thái Âm");
  assert.equal(elementOf("Thái Âm"), "Thủy");
  assert.equal(elementOf("Hóa Khoa"), "Mộc");
  const html = starInfo(c, 8, j, true);
  assert.match(html, /Hành Mộc/);
  assert.match(html, /Mộc đới Thủy/);
  assert.match(html, /Dương Thủy/);
  assert.match(html, /tuvivietnam.vn/);
  assert.match(html, /Sao.py#L192/);
  assert.match(
    board(c, date),
    /data-element="Mộc" title="Hóa Khoa · hành Mộc · Cát tinh"/,
  );
  assert.match(
    reading(c, 8),
    /Thái Âm<\/b> mang <b data-element="Mộc">Hóa Khoa/,
  );
  assert.match(overview(c), /data-element="Mộc">Hóa Khoa<\/b> · Tử Tức/);
});

test("Ô giữa dẫn tới tổng quan theo Mệnh, Thân, Mệnh–Cục và đúng cung của bốn hóa", () => {
  const { c, date } = birthChart(ngo1993);
  assert.match(board(c, date), /class="sky" data-overview/);
  const full = overview(c);
  assert.match(full, /Mệnh tại Hợi · Thân cư Mệnh/);
  assert.match(full, /Mệnh sinh Cục/);
  assert.match(full, /Kim sinh Thủy/);
  assert.match(full, /Tham khảo Tử Vi, Tham Lang từ cung Phu Thê/);
  for (const [k, name] of [
    [5, "Hóa Lộc"],
    [10, "Hóa Quyền"],
    [8, "Hóa Khoa"],
    [9, "Hóa Kỵ"],
  ]) {
    const p = c.palaces[k];
    const button = full
      .split('<details class="changes">')[1]
      .split("</button>")
      .find((t) => t.includes('data-read="' + k + '"'));
    assert.ok(button.includes(name + "</b> · " + p.name));
    assert.ok(
      button.includes(
        p.stars.find((s) => s.transformation === name).name + "</b> mang",
      ),
    );
  }
  const { c: second } = birthChart({ ...example, time: "03:00" });
  const alternate = overview(second);
  assert.match(alternate, /Mệnh tại Mùi · Thân cư Quan Lộc/);
  assert.match(alternate, /Vô chính diệu · Tham khảo Thiên Di/);
  assert.match(alternate, /Mộc khắc Thổ/);
  assert.doesNotMatch(alternate, /Thân cư Mệnh|undefined/);
});

test("Luận giải tách sao tọa thủ, sao mượn và ba cung liên hệ", () => {
  const { c } = birthChart(ngo1993);
  const career = reading(c, 3);
  assert.match(career, /Vô chính diệu/);
  assert.match(career, /Phu Thê đối diện/);
  assert.match(career, /Tử Vi thích nắm thế chủ động/);
  assert.match(career, /Thiên Khôi/);
  assert.doesNotMatch(career.split("Tam phương tứ chính")[0], /Hóa Kỵ/);
  assert.match(career, /Xung chiếu · Phu Thê.*Hóa Kỵ/);
  assert.match(reading(c, 11), /Thiên Mã và Đà La đồng cung/);
  assert.match(reading(c, 11), /Tuần án ngữ/);
  assert.match(reading(c, 0), /Triệt án ngữ/);
  assert.match(reading(c, 7), /Tả Phù và Hữu Bật đồng cung/);
  assert.match(reading(c, 6), /Không dùng cung này để suy đoán bệnh/);
  for (const p of c.palaces) {
    const html = reading(c, p.index);
    assert.deepEqual(
      [...html.matchAll(/data-read="(\d+)"/g)].map((m) => +m[1]),
      [4, 8, 6].map((n) => (p.index + n) % 12),
    );
    assert.equal(html.includes("Vô chính diệu.</b>"), !major(p).length);
  }
});

test("12 cung có lời giải riêng cho 14 chính tinh, 4 hóa và 24 cặp chính tinh đồng cung", () => {
  const houses = Object.values(palaceText);
  assert.equal(houses.length, 12);
  const { c } = birthChart(ngo1993);
  const names = c.palaces.flatMap((p) => major(p).map((s) => s.name));
  for (const name of [...names, "Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"]) {
    const texts = houses.map((h) => h[name]);
    assert.ok(texts.every(Boolean), name);
    assert.equal(new Set(texts).size, 12, name);
  }
  const found = new Set();
  const bodies = new Set();
  for (let i = 0; i < 180; i++) {
    const { c } = birthChart({
      year: 1900 + (i % 110),
      month: 1 + (i % 11),
      day: 1 + (i % 28),
      time: String(i % 24).padStart(2, "0") + ":05",
      gender: i % 3 ? "male" : "female",
    });
    assert.doesNotMatch(overview(c), /undefined|<span><\/span>/);
    bodies.add(c.palaces[c.bodyPalace].name);
    for (const p of c.palaces) {
      const stars = major(p);
      if (stars.length !== 2) continue;
      const key = stars.map((s) => s.name).join(" + ");
      assert.ok(pairText[key], key);
      assert.ok(reading(c, p.index).includes(pairText[key]));
      found.add(key);
    }
  }
  assert.equal(bodies.size, 6);
  assert.equal(found.size, 24);
});

test("Tứ Hóa được giải nghĩa theo sao mang hóa của cả mười thiên can", () => {
  const found = new Set();
  for (let year = 1984; year <= 1993; year++) {
    const { c } = birthChart({ ...ngo1993, year });
    for (const p of c.palaces) {
      p.stars.forEach((s, j) => {
        if (!s.transformation) return;
        const line = changeNuance[s.transformation][s.name];
        assert.ok(line);
        assert.ok(reading(c, p.index).includes(line));
        assert.ok(starInfo(c, p.index, j, true).includes(line));
        found.add(line);
      });
    }
  }
  assert.equal(found.size, 39);
});
