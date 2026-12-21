import { rules, judge } from "./src/almanac.js";
import test from "node:test";
import assert from "node:assert/strict";
import { info, add, min, max } from "./src/calendar.js";
test("Tết, tháng nhuận, Tết tương lai", () => {
  for (const [date, month, leap] of [
    ["2024-02-10", 1, false],
    ["2025-07-25", 6, true],
    ["2026-02-17", 1, false],
    ["2027-02-06", 1, false],
  ]) {
    const { l } = info(date);
    assert.deepEqual([l.day, l.month, l.leap_month], [1, month, leap]);
  }
});
test("Lọc tuổi xung ngày Tuất", () => {
  const i = info("2026-02-17");
  assert.ok(judge(rules(i), "Làm nhà, động thổ", "").pass);
  assert.ok(
    judge(rules(i), "Làm nhà, động thổ", "1988").no.some((x) =>
      x.includes("Lục xung"),
    ),
  );
});
test("Ngày âm liên tục và đủ sáu giờ hoàng đạo từ 1900 đến 2099", () => {
  let last;
  for (let s = min; s <= max; s = add(s, 1)) {
    const { l, term, officer } = info(s);
    assert.ok(term && officer && l.month >= 1 && l.month <= 12, s);
    assert.ok(l.day >= 1 && l.day <= 30, s);
    if (last) assert.ok(l.day === last + 1 || (l.day === 1 && last >= 29), s);
    assert.equal(l.getLuckyHours().length, 6);
    last = l.day;
  }
});
