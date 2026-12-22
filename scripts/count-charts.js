// Đếm bằng dữ liệu của thư viện, không đọc SQLite hay gửi yêu cầu AI.
import { hash } from "node:crypto";
import { castZiWei } from "@nhatnguyet/tu-vi";
import { chartRequest, readingIdentity } from "../src/ai-contract.js";
import { add, min, max, today } from "../src/calendar.js";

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
      // Giữ cố định mục Tổng quan để chỉ đếm cấu trúc khác nhau.
      // Mỗi cấu trúc có 12 tên cung khác nhau và Tổng quan.
      const id = readingIdentity(chartRequest(chart, null));
      seen.add(hash("sha256", id));
      inputs++;
    }
  }
  if (date === now || date === end) {
    console.log({
      from: min,
      through: date,
      inputs,
      uniqueCharts: seen.size,
      readingSlots: seen.size * 13,
    });
  } else if (date.endsWith("0-12-31")) {
    console.error("Đã đếm đến hết năm", date.slice(0, 4));
  }
}
