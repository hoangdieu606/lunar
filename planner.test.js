import test from "node:test";
import assert from "node:assert/strict";
import {
  holidays,
  holidayEvents,
  tet,
  upcoming,
  memorial,
  occurs,
  ics,
  solar,
} from "./src/planner.js";
import { lunar, add } from "./src/calendar.js";
const e = { annual: true, month: 6, day: 1, preferLeap: true };
test("Giỗ chỉ một lần trong năm có tháng nhuận", () => {
  assert.equal(memorial(e, 2025), "2025-07-25");
  assert.equal(memorial({ ...e, preferLeap: false }, 2025), "2025-06-25");
  assert.equal(occurs(e, "2025-06-25"), false);
  assert.equal(occurs(e, "2025-07-25"), true);
  assert.equal(upcoming(e, "2025-07-26")[0], memorial(e, 2026));
  assert.equal(upcoming(e, "2025-07-25").length, 75);
  assert.equal(occurs({ date: "2025-07-25" }, "2025-07-25"), true);
});
test("Tháng thiếu nhắc giỗ 30 vào ngày cuối tháng", () => {
  const d = memorial({ ...e, day: 30 }, 2025);
  assert.equal(lunar(d).day, 29);
  assert.equal(lunar(add(d, 1)).day, 1);
  assert.throws(() => solar({ day: 30, month: 6, year: 2025, leap: true }));
});
test("Lịch lễ và nghỉ Tết đúng năm", () => {
  assert.equal(tet(2027).d, "2027-02-06");
  for (const [year, count] of [
    [2025, 9],
    [2026, 9],
    [2027, 7],
    [2028, 0],
  ])
    assert.equal(
      [...holidays(year).values()].filter((v) =>
        v.some((t) => t.startsWith("Nghỉ Tết")),
      ).length,
      count,
    );
  assert.ok(holidays(2026).get("2026-04-26").includes("Giỗ Tổ Hùng Vương"));
  assert.ok(holidays(2026).get("2026-02-10").includes("Ông Công Ông Táo"));
  assert.ok(holidays(2027).get("2027-02-05").includes("Giao thừa"));
});
test("Giao thừa là ngày cuối năm âm, Ngày của Mẹ và Cha theo Chủ nhật mỗi năm", () => {
  const find = (id) => holidayEvents.find((e) => e.id === id);
  const eve = find("giao_thua");
  const dates = upcoming(eve, "1900-01-01");
  for (let y = 1900; y <= 2099; y++) {
    const date = add(tet(y).d, -1);
    assert.equal(dates[y - 1900], date);
    assert.ok(holidays(y).get(date).includes(eve.title));
    assert.ok(occurs(eve, date));
  }
  assert.deepEqual(upcoming(find("ngay_cua_me"), "2026-05-11", 1), [
    "2027-05-09",
  ]);
  assert.deepEqual(upcoming(find("ngay_cua_cha"), "2026-06-22", 1), [
    "2027-06-20",
  ]);
  assert.deepEqual(upcoming(find("van_hoa"), "2025-01-01", 1), ["2026-11-24"]);
  assert.equal(occurs(find("van_hoa"), "2025-11-24"), false);
  assert.deepEqual(upcoming(find("valentine"), "2099-02-15"), []);
});
test("Tệp lịch có ngày cụ thể, nhắc trước và không lặp theo dương lịch", () => {
  const file = ics("Giỗ, ông", upcoming(e, "2098-01-01"), 1);
  assert.equal(file.match(/BEGIN:VEVENT/g).length, 2);
  assert.ok(
    file.includes("Giỗ\\, ông") &&
      file.includes("BEGIN:VALARM") &&
      !file.includes("RRULE"),
  );
});
