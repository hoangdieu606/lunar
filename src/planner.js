import { toSolar, leapMonth, daysInMonth } from "@pockrew/vannien";
import { min, max, lunar, add } from "./calendar.js";
const pad = (n) => String(n).padStart(2, "0");
export function solar(d) {
  const { year, month, day } = toSolar(d);
  return [year, pad(month), pad(day)].join("-");
}
export function memorial(e, year) {
  const month = +e.month,
    leap = e.preferLeap && leapMonth(year) === month;
  const d = { year, month, day: 1, leap: !!leap };
  d.day = Math.min(+e.day, daysInMonth(d));
  return solar(d);
}
export function occurs(e, s, l = lunar(s)) {
  if (e.monthly) return l.day === e.day;
  if (e.solarAnnual) return +s.slice(5, 7) === e.month && +s.slice(8) === e.day;
  return e.annual
    ? +e.month === l.month && memorial(e, l.year) === s
    : e.date === s;
}
export function upcoming(e, from) {
  if (e.solarAnnual) {
    const dates = [];
    for (let y = +from.slice(0, 4); y <= 2099; y++) {
      const date = `${y}-${pad(e.month)}-${pad(e.day)}`;
      if (
        date >= from &&
        date <= max &&
        new Date(date).toISOString().startsWith(date)
      )
        dates.push(date);
    }
    return dates;
  }
  if (e.monthly) {
    const dates = [];
    for (let s = from; s <= max && dates.length < 12;) {
      const day = lunar(s).day;
      if (day === e.day) dates.push(s);
      const jump = day < e.day ? e.day - day : Math.max(1, 30 - day);
      s = add(s, jump);
    }
    return dates;
  }
  if (!e.annual) return [e.date];
  const result = [];
  for (let y = lunar(from).year; y <= 2099; y++) {
    const s = memorial(e, y);
    if (s >= from && s <= max) result.push(s);
  }
  return result;
}
export const breaks = {
  2025: ["01-25", "02-02"],
  2026: ["02-14", "02-22"],
  2027: ["02-04", "02-10"],
};
export function tet(y) {
  const d = solar({ year: +y, month: 1, day: 1, leap: false }),
    b = breaks[y];
  return {
    d,
    start: b && y + "-" + b[0],
    end: b && y + "-" + b[1],
  };
}
const fixed = {
  "01-01": "Tết Dương lịch",
  "02-03": "Ngày thành lập Đảng",
  "03-08": "Quốc tế Phụ nữ",
  "04-30": "Ngày Thống nhất đất nước",
  "05-01": "Quốc tế Lao động",
  "05-07": "Chiến thắng Điện Biên Phủ",
  "05-19": "Ngày sinh Chủ tịch Hồ Chí Minh",
  "06-01": "Quốc tế Thiếu nhi",
  "06-28": "Ngày Gia đình Việt Nam",
  "07-27": "Ngày Thương binh – Liệt sĩ",
  "08-19": "Cách mạng Tháng Tám",
  "09-02": "Quốc khánh",
  "10-10": "Ngày Giải phóng Thủ đô",
  "10-20": "Ngày Phụ nữ Việt Nam",
  "11-20": "Ngày Nhà giáo Việt Nam",
  "12-22": "Ngày thành lập Quân đội nhân dân Việt Nam",
  "12-25": "Giáng sinh",
};
const festivals = [
  [1, 1, "Tết Nguyên đán"],
  [1, 2, "Mùng 2 Tết"],
  [1, 3, "Mùng 3 Tết"],
  [1, 15, "Rằm tháng Giêng"],
  [3, 3, "Tết Hàn thực"],
  [3, 10, "Giỗ Tổ Hùng Vương"],
  [4, 15, "Lễ Phật Đản"],
  [5, 5, "Tết Đoan Ngọ"],
  [7, 15, "Vu Lan"],
  [8, 15, "Tết Trung thu"],
  [12, 23, "Ông Công Ông Táo"],
];
const cache = new Map();
export function holidays(year) {
  const y = +year;
  if (cache.has(y)) return cache.get(y);
  const map = new Map();
  function put(s, name) {
    if (s >= min && s <= max && +s.slice(0, 4) === y)
      map.set(s, [...(map.get(s) || []), name]);
  }
  for (const [md, name] of Object.entries(fixed)) put(y + "-" + md, name);
  if (y >= 2026) put(y + "-11-24", "Ngày Văn hóa Việt Nam");
  for (const yr of [y - 1, y])
    for (const [month, day, name] of festivals)
      put(solar({ year: yr, month, day, leap: false }), name);
  const { d, start, end } = tet(y);
  put(add(d, -1), "Giao thừa");
  if (start)
    for (let s = start; s <= end; s = add(s, 1))
      put(s, "Nghỉ Tết · công chức, viên chức");
  const sorted = new Map([...map].sort(([a], [b]) => a.localeCompare(b)));
  cache.set(y, sorted);
  return sorted;
}
// RFC 5545 lines are limited to 75 octets, including the continuation space.
function fold(line) {
  const encoder = new TextEncoder();
  let out = "",
    length = 0;
  for (const c of line) {
    const bytes = encoder.encode(c).length;
    if (length + bytes > 75) {
      out += "\r\n ";
      length = 1;
    }
    out += c;
    length += bytes;
  }
  return out;
}
export function ics(title, dates, id) {
  const clean = title
    .replace(/\\/g, "\\\\")
    .replace(/[\r\n]+/g, " ")
    .replace(/[,;]/g, "\\$&");
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lich Viet//VN",
    ...dates.flatMap((s) => {
      const day = s.replaceAll("-", "");
      return [
        "BEGIN:VEVENT",
        "UID:" + id + "-" + day + "@lichviet.local",
        "DTSTAMP:" + stamp,
        "DTSTART;VALUE=DATE:" + day,
        "SUMMARY:" + clean,
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:" + clean,
        "TRIGGER:-PT15H",
        "END:VALARM",
        "END:VEVENT",
      ];
    }),
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}
