// Đếm bằng dữ liệu của thư viện.
import { hash } from "node:crypto";
import { castZiWei } from "@nhatnguyet/tu-vi";

import { add, min, max, today } from "../src/calendar.js";

// Cấu trúc gốc, độc lập ngày dương, tên, năm xem và thứ tự sao.
function placementKey(chart) {
  return JSON.stringify([
    chart.naYin.split(" ").at(-1),
    chart.bureau.name.split(" ")[0],
    chart.palaces.map((p) => [
      p.name,
      p.branch,
      p.isBody,
      p.tuan,
      p.triet,
      p.stars.map((s) => [s.name, s.brightness, s.transformation]).sort(),
    ]),
  ]);
}

const now = today();
const end = process.argv[2] || max;
if (
  !/^\d{4}-\d{2}-\d{2}$/.test(end) ||
  end < min ||
  end > max ||
  !Number.isFinite(Date.parse(end)) ||
  add(end, 0) !== end
) {
  throw new Error(`Dùng ngày YYYY-MM-DD từ ${min} đến ${max}.`);
}

const seen = new Set();
let inputs = 0;
for (let date = min; date <= end; date = add(date, 1)) {
  // Một giờ đại diện cho mỗi địa chi. Giữ nguyên ngày sinh cả ở giờ Tý.
  for (let hourBranch = 0; hourBranch < 12; hourBranch++) {
    for (const gender of ["male", "female"]) {
      const chart = castZiWei({ date, hourBranch, gender, lang: "vi" });
      seen.add(hash("sha256", placementKey(chart)));
      inputs++;
    }
  }
  if (date === now || date === end) {
    console.log({
      from: min,
      through: date,
      inputs,
      uniqueCharts: seen.size,
    });
  } else if (date.endsWith("0-12-31")) {
    console.error("Đã đếm đến hết năm", date.slice(0, 4));
  }
}
