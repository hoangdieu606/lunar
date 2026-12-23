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
function solarDate(e, year) {
  if (e.since && year < e.since) return null;
  let day = e.day;
  if (e.sunday) {
    const first = new Date(Date.UTC(year, e.month - 1, 1)).getUTCDay();
    day = 1 + ((7 - first) % 7) + 7 * (e.sunday - 1);
  }
  const date = `${year}-${pad(e.month)}-${pad(day)}`;
  // Ngày 29/2 chỉ xuất hiện trong năm nhuận.
  return new Date(date).toISOString().startsWith(date) ? date : null;
}
export function occurs(e, s, l = lunar(s)) {
  if (e.monthly) return l.day === e.day;
  if (e.solarAnnual)
    return +s.slice(5, 7) === e.month && solarDate(e, +s.slice(0, 4)) === s;
  return e.annual
    ? +e.month === l.month && memorial(e, l.year) === s
    : e.date === s;
}
export function upcoming(e, from, limit = Infinity) {
  if (e.solarAnnual) {
    const dates = [];
    for (let y = +from.slice(0, 4); y <= 2099 && dates.length < limit; y++) {
      const date = solarDate(e, y);
      if (date && date >= from && date <= max) dates.push(date);
    }
    return dates;
  }
  if (e.monthly) {
    const dates = [];
    for (let s = from; s <= max && dates.length < Math.min(limit, 12);) {
      const day = lunar(s).day;
      if (day === e.day) dates.push(s);
      const jump = day < e.day ? e.day - day : Math.max(1, 30 - day);
      s = add(s, jump);
    }
    return dates;
  }
  if (!e.annual) return [e.date];
  const result = [];
  for (let y = lunar(from).year; y <= 2099 && result.length < limit; y++) {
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
// Mã sự kiện cũng là khóa lưu trạng thái chuông trên thiết bị.
const solarHoliday = (id, month, day, title, options) => ({
  id,
  month,
  day,
  title,
  solarAnnual: true,
  ...options,
});
const lunarHoliday = (id, month, day, title, options) => ({
  id,
  month,
  day,
  title,
  annual: true,
  ...options,
});
export const holidayEvents = [
  solarHoliday("tet_dl", 1, 1, "Tết Dương lịch"),
  solarHoliday("thanh_lap_dang", 2, 3, "Ngày thành lập Đảng"),
  solarHoliday("valentine", 2, 14, "Lễ Tình nhân (Valentine)"),
  solarHoliday("thay_thuoc", 2, 27, "Ngày Thầy thuốc Việt Nam"),
  solarHoliday("8_3", 3, 8, "Quốc tế Phụ nữ"),
  solarHoliday("hanh_phuc", 3, 20, "Ngày Quốc tế Hạnh phúc"),
  solarHoliday("thanh_lap_doan", 3, 26, "Ngày thành lập Đoàn TNCS Hồ Chí Minh"),
  solarHoliday("ca_thang_tu", 4, 1, "Ngày Cá tháng Tư"),
  solarHoliday("ngay_sach", 4, 21, "Ngày Sách và Văn hóa đọc Việt Nam"),
  solarHoliday("trai_dat", 4, 22, "Ngày Trái Đất"),
  solarHoliday("30_4", 4, 30, "Ngày Thống nhất đất nước"),
  solarHoliday("1_5", 5, 1, "Quốc tế Lao động"),
  solarHoliday("dien_bien_phu", 5, 7, "Chiến thắng Điện Biên Phủ"),
  solarHoliday("ngay_cua_me", 5, null, "Ngày của Mẹ", { sunday: 2 }),
  solarHoliday("sinh_nhat_bac", 5, 19, "Ngày sinh Chủ tịch Hồ Chí Minh"),
  solarHoliday("thieu_nhi", 6, 1, "Quốc tế Thiếu nhi"),
  solarHoliday("moi_truong", 6, 5, "Ngày Môi trường Thế giới"),
  solarHoliday("ngay_cua_cha", 6, null, "Ngày của Cha", { sunday: 3 }),
  solarHoliday("bao_chi", 6, 21, "Ngày Báo chí Cách mạng Việt Nam"),
  solarHoliday("gia_dinh", 6, 28, "Ngày Gia đình Việt Nam"),
  solarHoliday("thuong_binh", 7, 27, "Ngày Thương binh – Liệt sĩ"),
  solarHoliday("cach_mang", 8, 19, "Cách mạng Tháng Tám"),
  solarHoliday("quoc_khanh", 9, 2, "Quốc khánh"),
  solarHoliday("nguoi_cao_tuoi", 10, 1, "Ngày Quốc tế Người cao tuổi"),
  solarHoliday("thu_do", 10, 10, "Ngày Giải phóng Thủ đô"),
  solarHoliday("doanh_nhan", 10, 13, "Ngày Doanh nhân Việt Nam"),
  solarHoliday("20_10", 10, 20, "Ngày Phụ nữ Việt Nam"),
  solarHoliday("halloween", 10, 31, "Halloween"),
  solarHoliday("nam_gioi", 11, 19, "Quốc tế Nam giới"),
  solarHoliday("nha_giao", 11, 20, "Ngày Nhà giáo Việt Nam"),
  solarHoliday("van_hoa", 11, 24, "Ngày Văn hóa Việt Nam", { since: 2026 }),
  solarHoliday("quan_doi", 12, 22, "Ngày thành lập Quân đội nhân dân Việt Nam"),
  solarHoliday("noel", 12, 25, "Giáng sinh"),
  lunarHoliday("tet_al", 1, 1, "Tết Nguyên đán"),
  lunarHoliday("mung_2_tet", 1, 2, "Mùng 2 Tết"),
  lunarHoliday("mung_3_tet", 1, 3, "Mùng 3 Tết"),
  lunarHoliday("nguyen_tieu", 1, 15, "Rằm tháng Giêng"),
  lunarHoliday("han_thuc", 3, 3, "Tết Hàn thực"),
  lunarHoliday("gio_to", 3, 10, "Giỗ Tổ Hùng Vương"),
  lunarHoliday("phat_dan", 4, 15, "Lễ Phật Đản"),
  lunarHoliday("doan_ngo", 5, 5, "Tết Đoan Ngọ"),
  lunarHoliday("that_tich", 7, 7, "Lễ Thất Tịch"),
  lunarHoliday("vu_lan", 7, 15, "Vu Lan"),
  lunarHoliday("trung_thu", 8, 15, "Tết Trung thu"),
  lunarHoliday("ong_tao", 12, 23, "Ông Công Ông Táo"),
  // memorial chọn ngày cuối tháng khi tháng Chạp chỉ có 29 ngày.
  lunarHoliday("giao_thua", 12, 30, "Giao thừa", { preferLeap: true }),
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
  for (const e of holidayEvents) {
    if (e.solarAnnual) {
      const date = solarDate(e, y);
      if (date) put(date, e.title);
    } else {
      for (const yr of [y - 1, y]) put(memorial(e, yr), e.title);
    }
  }
  const { start, end } = tet(y);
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
