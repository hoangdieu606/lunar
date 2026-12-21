import {
  toLunar,
  toJd,
  format,
  solarTerm,
  luckyHours,
  dayStar,
  dayCanChi,
} from "@pockrew/vannien";
import { dayOfficer, travelDirections } from "@pockrew/vannien/almanac";
export const min = "1900-01-01",
  max = "2099-12-31";
export const iso = (d) => d.toISOString().slice(0, 10);
export const today = () => iso(new Date(Date.now() + 7 * 3600000));
export const add = (s, n) => iso(new Date(Date.parse(s) + 86400000 * n));
export const branches =
  "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ");
export const jobs = {
  "Làm nhà, động thổ": ["Định", "Thành", "Khai"],
  "Cưới hỏi": ["Thành", "Định", "Mãn"],
  "Khai trương": ["Khai", "Thành", "Mãn"],
  "Mua xe": ["Thành", "Khai", "Thu"],
  "Nhập trạch": ["Định", "Khai", "Thành"],
  "Xuất hành": ["Khai", "Thành", "Kiến"],
  "Ký hợp đồng": ["Định", "Thành", "Thu"],
  "Mở hàng": ["Khai", "Mãn", "Thành"],
};
const elements =
  "Hải Trung Kim|Lư Trung Hỏa|Đại Lâm Mộc|Lộ Bàng Thổ|Kiếm Phong Kim|Sơn Đầu Hỏa|Giản Hạ Thủy|Thành Đầu Thổ|Bạch Lạp Kim|Dương Liễu Mộc|Tuyền Trung Thủy|Ốc Thượng Thổ|Tích Lịch Hỏa|Tùng Bách Mộc|Trường Lưu Thủy|Sa Trung Kim|Sơn Hạ Hỏa|Bình Địa Mộc|Bích Thượng Thổ|Kim Bạch Kim|Phú Đăng Hỏa|Thiên Hà Thủy|Đại Trạch Thổ|Thoa Xuyến Kim|Tang Đố Mộc|Đại Khê Thủy|Sa Trung Thổ|Thiên Thượng Hỏa|Thạch Lựu Mộc|Đại Hải Thủy".split(
    "|",
  );
export function lunar(s) {
  const d = toLunar(s);
  return {
    ...d,
    leap_month: d.leap,
    jd: toJd(s),
    getDayName: () => dayCanChi(s).name,
    getMonthName: () => format(d, "CM"),
    getYearName: () => format(d, "CY"),
    getLuckyHours: () =>
      luckyHours(s).map((h) => ({
        name: branches[h.chi],
        time: [h.start, h.end],
      })),
  };
}
export function info(s) {
  const l = lunar(s),
    star = dayStar(s),
    { joy, wealth } = travelDirections(s);
  return {
    s,
    l,
    good: star.lucky,
    god: star.name,
    term: solarTerm(s).name,
    officer: dayOfficer(s).name,
    conflict: (dayCanChi(s).chi + 6) % 12,
    joy,
    wealth,
    element: elements[Math.floor(((l.jd + 49) % 60) / 2)],
  };
}
