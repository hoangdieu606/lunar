import { SolarDate } from "lunar-date-vn";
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
const gods =
  "Thanh Long|Minh Đường|Thiên Hình|Chu Tước|Kim Quỹ|Kim Đường|Bạch Hổ|Ngọc Đường|Thiên Lao|Huyền Vũ|Tư Mệnh|Câu Trần".split(
    "|",
  );
const starts =
  "Tiểu hàn|Lập xuân|Kinh trập|Thanh minh|Lập hạ|Mang chủng|Tiểu thử|Lập thu|Bạch lộ|Hàn lộ|Lập đông|Đại tuyết".split(
    "|",
  );
const elements =
  "Hải Trung Kim|Lư Trung Hỏa|Đại Lâm Mộc|Lộ Bàng Thổ|Kiếm Phong Kim|Sơn Đầu Hỏa|Giản Hạ Thủy|Thành Đầu Thổ|Bạch Lạp Kim|Dương Liễu Mộc|Tuyền Trung Thủy|Ốc Thượng Thổ|Tích Lịch Hỏa|Tùng Bách Mộc|Trường Lưu Thủy|Sa Trung Kim|Sơn Hạ Hỏa|Bình Địa Mộc|Bích Thượng Thổ|Kim Bạch Kim|Phú Đăng Hỏa|Thiên Hà Thủy|Đại Trạch Thổ|Thoa Xuyến Kim|Tang Đố Mộc|Đại Khê Thủy|Sa Trung Thổ|Thiên Thượng Hỏa|Thạch Lựu Mộc|Đại Hải Thủy".split(
    "|",
  );
export function lunar(s) {
  const [year, month, day] = s.split("-").map(Number);
  return new SolarDate({ year, month, day }).toLunarDate();
}
export function info(s) {
  const l = lunar(s),
    stem = (l.jd + 9) % 10,
    branch = (l.jd + 1) % 12;
  const g = (branch + 12 - 2 * ((l.month - 1) % 6)) % 12;
  const good = [0, 1, 4, 5, 7, 10].includes(g);
  const term = l.getSolarTerm();
  let solarMonth = Number(s.slice(5, 7));
  if (!starts.includes(term) && Number(s.slice(8)) < 12) solarMonth--;
  const officer =
    "Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế".split(" ")[
      (branch + 12 - solarMonth) % 12
    ];
  const conflict = (branch + 6) % 12;
  const joy = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Chính Nam", "Đông Nam"][
    stem % 5
  ];
  const wealth = [
    "Đông Nam",
    "Đông Nam",
    "Chính Đông",
    "Chính Đông",
    "Chính Bắc",
    "Chính Nam",
    "Tây Nam",
    "Tây Nam",
    "Tây Bắc",
    "Tây Bắc",
  ][stem];
  return {
    l,
    good,
    god: gods[g],
    term,
    officer,
    conflict,
    joy,
    wealth,
    element: elements[Math.floor(((l.jd + 49) % 60) / 2)],
  };
}
export function matches(i, job, year) {
  return (
    i.good &&
    jobs[job].includes(i.officer) &&
    (!year || (+year + 8) % 12 !== i.conflict)
  );
}
