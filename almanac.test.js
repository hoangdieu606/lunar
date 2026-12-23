import test from "node:test";
import assert from "node:assert/strict";
import { info, add, jobs } from "./src/calendar.js";
import { dayAdvice, rules, judge, relation } from "./src/almanac.js";
import { personal } from "./src/personal.js";
test("Đối chiếu XemLichAm ngày 17 và 18 tháng 2 năm 2026", () => {
  const r = rules(info("2026-02-17"));
  assert.equal(r.mansion.fullName, "Thất Hỏa Trư");
  assert.equal(r.i.wealth, "Chính Tây");
  assert.deepEqual(
    r.i.l.getLuckyHours().map((h) => h.name),
    ["Dần", "Thìn", "Tỵ", "Thân", "Dậu", "Hợi"],
  );
  assert.equal(r.i.officer, "Thành");
  assert.ok(r.spirits.lucky.some((t) => t.name === "Thiên Hỷ"));
  assert.ok(
    rules(info("2026-02-18")).spirits.unlucky.some(
      (t) => t.name === "Kiếp Sát",
    ),
  );
  assert.equal(judge(r, "Cưới hỏi").pass, false);
  assert.equal(judge(r, "Làm nhà, động thổ", 1984).pass, true);
  assert.equal(judge(r, "Làm nhà, động thổ", 1990).pass, false);
});
test("Các ngày kỵ và nhiều lý do đồng thời", () => {
  for (const [s, name] of [
    ["02-19", "Tam Nương"],
    ["02-21", "Nguyệt Kỵ"],
    ["02-23", "Thọ Tử"],
    ["02-24", "Sát Chủ"],
    ["03-01", "Dương Công"],
    ["08-20", "Dương Công"],
    ["09-10", "Dương Công"],
  ]) {
    const r = rules(info("2026-" + s));
    for (const j of Object.keys(jobs))
      assert.ok(
        judge(r, j).no.some((x) => x.includes(name)),
        s,
      );
  }
});
test("Phân biệt lục hợp, tam hợp, trực xung và cùng nhóm xung", () => {
  assert.equal(relation(0, 1), "Lục hợp");
  assert.equal(relation(0, 4), "Tam hợp");
  assert.equal(relation(0, 6), "Lục xung");
  assert.match(relation(0, 3), /không xung trực tiếp/);
  const result = judge(rules(info("2026-02-17")), "Cưới hỏi", 1988, 1990);
  assert.match(result.no.join(" "), /Lục xung.*Kim Lâu/);
});
test("Bát Trạch và Cửu Diệu cho tuổi Canh Ngọ", () => {
  assert.match(personal(1990, 2026, "male"), /La Hầu/);
  assert.match(personal(1990, 2026, "male"), /Khảm/);
  assert.match(personal(1990, 2026, "female"), /Kế Đô/);
  assert.match(personal(1990, 2026, "female"), /Cấn/);
});
test("Đủ 28 tú và cả 8 việc trong mỗi ngày của chu kỳ", () => {
  const stars = new Set();
  for (let n = 0; n < 28; n++) {
    const r = rules(info(add("2026-02-17", n)));
    stars.add(r.mansion.name);
    for (const job in jobs)
      assert.ok(judge(r, job).yes.length + judge(r, job).no.length >= 2);
  }
  assert.equal(stars.size, 28);
});

import { ngocHap } from "./src/almanac.js";
test("Bảng Ngọc Hạp rút gọn đủ 12 tháng, không tự gán sao mặc định", () => {
  for (let m = 1; m <= 12; m++) {
    const entries = Array.from({ length: 12 }, (_, b) => ngocHap(m, b));
    assert.equal(entries.flatMap((x) => x.good).length, 6);
    assert.equal(entries.flatMap((x) => x.bad).length, 5);
  }
  assert.deepEqual(ngocHap(1, 0), { good: [], bad: [] });
  assert.match(ngocHap(1, 10).good[0], /Lộc Khố/);
  assert.deepEqual(ngocHap(1, 1).good, ["Thiên Hỷ"]);
});

test("Gợi ý của ngày chỉ lấy việc có căn cứ và khớp bộ lọc khi chưa nhập tuổi", () => {
  const tasks = {
    "Cưới gả": ["Cưới hỏi"],
    "Động thổ": ["Làm nhà, động thổ"],
    "Khai trương": ["Khai trương", "Mở hàng"],
    "Chuyển nhà": ["Nhập trạch"],
    "Xuất hành": ["Xuất hành"],
    "Ký kết, giao dịch": ["Ký hợp đồng", "Mua xe"],
  };
  for (let n = 0; n < 365; n++) {
    const r = rules(info(add("2026-01-01", n)));
    const { suitable, avoid } = dayAdvice(r);
    assert.ok(suitable.length <= 3 && avoid.length <= 3);
    for (const name of suitable) {
      assert.ok(
        r.notes.some(
          (note) => note.name === name && note.suitable && !note.avoid,
        ),
      );
      assert.ok(!avoid.includes(name));
      for (const job of tasks[name] ?? []) assert.ok(judge(r, job).pass);
    }
    for (const name of avoid)
      assert.ok(r.notes.some((note) => note.name === name && note.avoid));
  }
  assert.ok(
    dayAdvice(rules(info("2026-12-24"))).suitable.includes("Khai trương"),
  );
  assert.equal(dayAdvice(rules(info("2026-12-28"))).suitable.length, 0);
});
