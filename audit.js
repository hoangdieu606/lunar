import { solarToLunar } from "@nhatnguyet/am-lich";
import { SolarDate } from "lunar-date-vn";
import { toSolar } from "@pockrew/vannien";
import { info, min, max, add } from "./src/calendar.js";
import { rules, judge } from "./src/almanac.js";
import { jobs } from "./src/calendar.js";
import assert from "node:assert/strict";
const key = (d) => [d.year, d.month, d.day, d.leap ?? d.leap_month].join("/");
const sources = ["lunar-date-vn 1.0.6", "@nhatnguyet/am-lich 0.4.0"].map(
  (name) => ({ name, count: 0, ranges: [] }),
);
let count = 0;
for (let s = min; s <= max; s = add(s, 1)) {
  const [year, month, day] = s.split("-").map(Number);
  const i = info(s);
  const d = { year, month, day };
  assert.deepEqual(toSolar(i.l), d, s);
  const compare = [
    new SolarDate(d).toLunarDate(),
    solarToLunar(day, month, year),
  ];
  compare.forEach((v, k) => {
    const source = sources[k];
    if (key(v) === key(i.l)) return;
    source.count++;
    const prev = source.ranges.at(-1);
    if (prev && add(prev.end, 1) === s) prev.end = s;
    else source.ranges.push({ start: s, end: s, app: key(i.l), other: key(v) });
  });
  if (process.argv.includes("--full")) {
    const r = rules(i);
    for (const job of Object.keys(jobs))
      assert.equal(typeof judge(r, job).pass, "boolean", s);
  }
  count++;
}
console.log("# Đối chiếu âm lịch UTC+7\n");
console.log(
  "Đổi dương → âm → dương khớp cả " +
    count +
    " ngày với @pockrew/vannien 0.2.0. Đây là kiểm tra tính nhất quán. Bảng dưới so sánh từng nguồn với ứng dụng. Cột giá trị ghi ngày đầu mỗi khoảng theo năm/tháng/ngày/nhuận.\n",
);
for (const source of sources) {
  console.log("## " + source.name + " · " + source.count + " ngày khác\n");
  console.log("| Từ | Đến | Lịch Việt | Nguồn so sánh |\n|---|---|---|---|");
  for (const x of source.ranges)
    console.log("| " + [x.start, x.end, x.app, x.other].join(" | ") + " |");
  if (source !== sources.at(-1)) console.log();
}
