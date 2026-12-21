import test from "node:test";
import assert from "node:assert/strict";
import { assess } from "./src/house.js";
test("Tuổi mụ và kết luận cả ba hạn", () => {
  assert.equal(assess(1984, 2026).age, 43);
  assert.deepEqual(assess(1984, 2026).failed, []);
  assert.deepEqual(assess(1987, 2025).failed, [
    "Kim Lâu",
    "Hoang Ốc",
    "Tam Tai",
  ]);
  assert.equal(assess(2027, 2026), null);
});
test("Kim Lâu theo số dư tuổi mụ", () => {
  for (let age = 36; age < 45; age++)
    assert.equal(
      assess(1990, 1989 + age).checks[0][1],
      [37, 39, 42, 44].includes(age),
    );
});
test("Hoang Ốc chuyển mốc chục và lặp vòng sáu cung", () => {
  for (const [age, name] of [
    [39, "Lục Hoang Ốc"],
    [40, "Tứ Tấn Tài"],
    [60, "Lục Hoang Ốc"],
    [70, "Nhất Cát"],
    [100, "Tứ Tấn Tài"],
  ])
    assert.ok(assess(1900, 1899 + age).checks[1][2].includes("được " + name));
});
test("Tam Tai theo bốn nhóm tam hợp", () => {
  for (const [birth, start] of [
    [1984, 2022],
    [1985, 2031],
    [1986, 2028],
    [1987, 2025],
  ])
    for (let offset = -1; offset <= 3; offset++)
      assert.equal(
        assess(birth, start + offset).checks[2][1],
        offset >= 0 && offset < 3,
      );
});
