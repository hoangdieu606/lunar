import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { castZiWei, decadeLuck, nhanDienCachCuc } from "@nhatnguyet/tu-vi";
import { app } from "./server.js";
import { birthChart, overview, reading, starInfo } from "./src/tuvi.js";
import {
  currentYear,
  yearModel,
  yearReading,
  decadeReading,
} from "./src/tuvi-periods.js";
import { patternNotes, patternSection } from "./src/tuvi-patterns.js";
import { interactions, linkedReading } from "./src/tuvi-interactions.js";
import { classicNote, passages } from "./src/tuvi-classics.js";
import { glossary } from "./src/stars.js";
import { themes } from "./src/tuvi-themes.js";
import { palaceText, traits } from "./src/palace-text.js";
import { synthesis, principal, practice } from "./src/tuvi-context.js";

const input = { day: 6, month: 6, year: 1993, time: "12:00", gender: "male" };
const chart = () => birthChart(input).c;
const valid = (html) =>
  assert.doesNotMatch(html, /undefined|NaN|\[object Object\]|#null\b/);

test("Máy chủ chỉ phục vụ tệp web và không còn xử lý lá số", async (t) => {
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

test("Không cần mạng, cùng lá số âm và dương cho cùng lời luận, kể cả đổi tên", (t) => {
  t.mock.method(globalThis, "fetch", () => {
    throw Error("Đã cố gửi dữ liệu ra ngoài");
  });
  const a = chart();
  const b = birthChart({
    ...input,
    ...a.lunar,
    calendar: "lunar",
    fullName: "Người khác",
    time: "12:59",
  }).c;
  assert.equal(overview(a), overview(b));
  for (const p of a.palaces) {
    assert.equal(reading(a, p.index), reading(b, p.index));
    assert.equal(decadeReading(a, p.index), decadeReading(b, p.index));
  }
  assert.equal(yearReading(a, 2026), yearReading(b, 2026));
  assert.equal(globalThis.fetch.mock.callCount(), 0);
  assert.doesNotMatch(overview(a), /Luận giải.*bằng AI|api\/reading/);
});

test("Đủ nguồn trích 14 chính tinh và bốn hóa, đủ ví dụ theo cung cho 91 sao còn lại", () => {
  assert.equal(themes.size, 91);
  for (const name of Object.keys(glossary)) {
    const { byHouse } = themes.get(name);
    assert.equal(new Set(Object.values(byHouse)).size, 12);
    for (const p of Object.keys(palaceText)) assert.ok(byHouse[p].length > 25);
  }
  for (const name of [
    ...Object.keys(traits),
    "Hóa Khoa",
    "Hóa Lộc",
    "Hóa Quyền",
    "Hóa Kỵ",
  ]) {
    const [anchor, quote] = passages[name];
    assert.ok(classicNote(name).includes(anchor));
    assert.ok(classicNote(name).includes(quote));
    assert.doesNotMatch(classicNote(name), /href=|https?:/);
  }
  const c = chart();
  const p = c.palaces[c.lifePalace];
  assert.match(starInfo(c, p.index, 0, false), /見人難，有惻隱之心/);
  assert.match(practice(p), /Thiên Mã/);
});

test("Lá số Quý Dậu có năm cách, không gán cách ở Mệnh cho các cung khác", () => {
  const c = chart();
  const expected = [
    "Tử Phủ Vũ Tướng",
    "Tả Hữu đồng hội",
    "Không Kiếp đồng hội",
    "Mã lạc không vong",
    "Quân tử tại dã",
  ];
  assert.deepEqual(
    nhanDienCachCuc(c.raw).map((x) => x.ten),
    expected,
  );
  const section = patternSection(c, 11);
  assert.equal(patternSection(c, 8), "");
  assert.match(section, /Thiên Mã toạ thủ cung Mệnh/);
  assert.match(section, /Có dị bản/);
  assert.match(section, /马既落亡/);
  assert.match(section, /定贫贱局/);
  assert.match(synthesis(c, c.palaces[11]), /Đà La và Tuần/);
  assert.match(synthesis(c, c.palaces[5]), /Hóa Lộc.*Địa Không/);
  assert.match(overview(c), /Mệnh, Tài và Quan/);
});

test("Các ca bao phủ mọi tên cách cục của phiên bản ghim và truy đúng cung của sao hội", () => {
  const names = new Set();
  // Fixed sample indices to cover rare patterns including Tham Hỏa tương phùng.
  for (const i of [
    0, 1, 2, 3, 4, 5, 6, 9, 10, 14, 16, 17, 18, 19, 20, 28, 32, 43, 57, 73, 78,
    81, 84, 102, 121, 165, 195, 196, 219, 279, 643, 790,
  ]) {
    const date = new Date(Date.UTC(1900, 0, 1 + ((i * 7793) % 45000)))
      .toISOString()
      .slice(0, 10);
    const c = castZiWei({
      date,
      hourBranch: i % 12,
      gender: i % 2 ? "male" : "female",
      lang: "vi",
    });
    for (const x of nhanDienCachCuc(c.raw)) {
      names.add(x.ten);
      const html = patternSection(c, x.viTri);
      assert.ok(patternNotes[x.ten]);
      assert.ok(html.includes(patternNotes[x.ten]));
      if (x.chuVan) assert.ok(html.includes(x.chuVan));
      valid(html);
    }
    for (const p of c.palaces) {
      const { selected, source } = interactions(c, p);
      assert.equal(source.index, principal(c, p).source.index);
      for (const item of selected) {
        const q = c.palaces.find((q) => q.name === item.house);
        const offset = (q.index - p.index + 12) % 12;
        assert.equal(
          item.kind,
          { 0: "tọa thủ", 4: "tam hợp", 8: "tam hợp", 6: "xung chiếu" }[offset],
        );
        assert.ok(
          q.stars.some(
            (s) => s.name === item.name || s.transformation === item.name,
          ),
        );
      }
      valid(linkedReading(c, p));
    }
  }
  assert.equal(names.size, 37);
  assert.deepEqual(names, new Set(Object.keys(patternNotes)));
});

test("Vận Bính Ngọ 2026 tách Tứ Hóa năm sinh và năm xem, không làm đổi sao gốc", () => {
  const c = chart();
  const before = JSON.stringify(c);
  const { d, h, annual, minor, movingStars } = yearModel(c, 2026);
  assert.deepEqual(
    [
      h.canChiNam,
      h.tuoiMu,
      d.palace,
      d.fromAge,
      d.toAge,
      d.fromYear,
      d.toYear,
      minor.name,
      annual.name,
    ],
    ["Bính Ngọ", 34, "Tử Tức", 32, 41, 2024, 2033, "Nô Bộc", "Tật Ách"],
  );
  assert.deepEqual(
    h.luuTuHoa.map((x) => [x.sao, x.hoa, x.tenCung]),
    [
      ["Thiên Đồng", "Hóa Lộc", "Nô Bộc"],
      ["Thiên Cơ", "Hóa Quyền", "Tử Tức"],
      ["Văn Xương", "Hóa Khoa", "Nô Bộc"],
      ["Liêm Trinh", "Hóa Kỵ", "Phúc Đức"],
    ],
  );
  const html = yearReading(c, 2026);
  assert.match(html, /Tháng 1 · Phu Thê tại Dậu/);
  assert.equal(html.match(/<span>Tháng \d+ ·/g).length, 12);
  assert.equal(movingStars.length, 5);
  for (const s of movingStars)
    assert.ok(html.includes(s.ten + " · " + s.tenCung));
  assert.match(yearReading(c, 2053), /Hai lớp cùng nhấn một ý/);
  assert.equal(JSON.stringify(c), before);
});

test("Đổi năm ở Tết Việt Nam, chặn năm ngoài phạm vi và xử lý tuổi chưa vào đại vận", () => {
  assert.equal(currentYear("2026-02-16"), 2025);
  assert.equal(currentYear("2026-02-17"), 2026);
  const c = chart();
  assert.throws(() => yearModel(c, 1992), RangeError);
  assert.throws(() => yearModel(c, 2100), RangeError);
  assert.match(yearReading(c, 1993), /chưa đến đại vận đầu/);
  assert.equal(yearModel(c, 1994).d.order, 1);
  assert.equal(yearModel(c, 2003).d.order, 1);
  assert.equal(yearModel(c, 2004).d.order, 2);
  const old = birthChart({ ...input, day: 1, month: 1, year: 1900 }).c;
  assert.equal(old.lunar.year, 1899);
  assert.match(yearReading(old, 2099), /đã ngoài 12 đại vận/);
});

test("Mười hai chặng và năm xem theo cả hai chiều, không vượt năm 2099", () => {
  for (const gender of ["female", "male"]) {
    for (const year of [1900, 1993, 1994, 2020]) {
      const { c } = birthChart({ ...input, year, gender });
      const decades = decadeLuck(c);
      for (const d of decades) {
        const html = decadeReading(c, d.palaceIndex);
        valid(html);
        const list = Array.from(
          html.matchAll(/data-year="(\d+)"/g),
          (m) => +m[1],
        );
        assert.equal(
          list.length,
          Math.max(0, Math.min(2099, d.toYear) - d.fromYear + 1),
        );
        for (const y of list) {
          const { h, minor } = yearModel(c, y);
          assert.equal(h.daiVanTenCung, d.palace);
          assert.equal(h.tuoiMu, y - c.lunar.year + 1);
          const next = yearModel(c, Math.min(y + 1, 2099)).minor;
          if (y < 2099)
            assert.equal(
              (next.index - minor.index + 12) % 12,
              gender === "male" ? 1 : 11,
            );
          valid(yearReading(c, y));
        }
      }
    }
  }
});

test("Bản Expo tải tài liệu đã đóng gói, dữ liệu sinh không gắn vào địa chỉ web", () => {
  const source = readFileSync(
    new URL("./mobile/index.js", import.meta.url),
    "utf8",
  );
  assert.match(source, /calendar\.generated/);
  assert.doesNotMatch(source, /source=\{\{\s*uri|hostUri/);
});
