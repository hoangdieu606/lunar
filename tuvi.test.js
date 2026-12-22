import test from "node:test";
import assert from "node:assert/strict";
import { birthChart, reading } from "./src/tuvi.js";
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
