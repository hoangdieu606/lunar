import test from "node:test";
import assert from "node:assert/strict";
import { assess, borrowingOptions, report } from "./src/house.js";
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

test("Gợi ý mượn tuổi chỉ xuất hiện khi gia chủ phạm hạn", () => {
  assert.doesNotMatch(report(1984, 2026), /Gợi ý mượn tuổi/);
  assert.doesNotMatch(report(2027, 2026), /Gợi ý mượn tuổi/);
  const html = report(1990, 2026);
  assert.match(html, /1984 · Giáp Tý/);
  assert.match(html, /43 chia 9 dư 7/);
  assert.doesNotMatch(html, /<summary>1990/);
});
test("Mỗi tuổi gợi ý đều vượt qua ba kiểm tra trong đúng năm âm lịch", () => {
  for (let year = 1900; year <= 2099; year++) {
    const options = borrowingOptions(year);
    assert.ok(options.length);
    assert.equal(new Set(options.map((o) => o.birth)).size, options.length);
    for (const o of options) {
      assert.equal(o.age, year - o.birth + 1);
      assert.ok(o.age >= 21 && o.age <= 90);
      assert.equal(o.checks.length, 3);
      assert.ok(o.checks.every(([, bad, why]) => !bad && why));
    }
  }
});
