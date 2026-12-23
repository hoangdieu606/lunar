import { hashStr } from "./forecast.js";
export const SIGNS = [
  {
    id: "aries",
    name: "Bạch Dương",
    range: "21/03 – 19/04",
    element: "Lửa",
    rulingDay: "Thứ Ba",
    svg: '<path d="M5 10c0-3.5 3-5.5 5-3 1.2 1.5 2 5 2 11M19 10c0-3.5-3-5.5-5-3-1.2 1.5-2 5-2 11"/>',
  },
  {
    id: "taurus",
    name: "Kim Ngưu",
    range: "20/04 – 20/05",
    element: "Đất",
    rulingDay: "Thứ Sáu",
    svg: '<circle cx="12" cy="14" r="5"/><path d="M6 6c0 3 2.5 5 6 5s6-2 6-5"/>',
  },
  {
    id: "gemini",
    name: "Song Tử",
    range: "21/05 – 20/06",
    element: "Khí",
    rulingDay: "Thứ Tư",
    svg: '<path d="M6 5c4 1.5 8 1.5 12 0M6 19c4-1.5 8-1.5 12 0M9 6v12M15 6v12"/>',
  },
  {
    id: "cancer",
    name: "Cự Giải",
    range: "21/06 – 22/07",
    element: "Nước",
    rulingDay: "Thứ Hai",
    svg: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="15" r="3"/><path d="M11 9c4-1.5 7 0 8 2M13 15c-4 1.5-7 0-8-2"/>',
  },
  {
    id: "leo",
    name: "Sư Tử",
    range: "23/07 – 22/08",
    element: "Lửa",
    rulingDay: "Chủ Nhật",
    svg: '<circle cx="8" cy="15" r="3"/><path d="M10.5 13c1.5-5 7.5-7 7.5-2.5 0 3-2 4.5-2 6.5 0 1.5 1 2.2 2.5 2"/>',
  },
  {
    id: "virgo",
    name: "Xử Nữ",
    range: "23/08 – 22/09",
    element: "Đất",
    rulingDay: "Thứ Tư",
    svg: '<path d="M5 7v9M5 9.5c0-3 4-3 4 0V16M9 9.5c0-3 4-3 4 0V16M13 9.5c0-3 4-3 4 0 0 5-1.5 8.5-4.5 9.5M17 13c2 0 3 1.5 2 3.5-1 1.5-2.5 2-4 1.5"/>',
  },
  {
    id: "libra",
    name: "Thiên Bình",
    range: "23/09 – 22/10",
    element: "Khí",
    rulingDay: "Thứ Sáu",
    svg: '<path d="M4 18h16M4 14h5a3 3 0 1 1 6 0h5"/>',
  },
  {
    id: "scorpio",
    name: "Bọ Cạp",
    range: "23/10 – 21/11",
    element: "Nước",
    rulingDay: "Thứ Ba",
    svg: '<path d="M4 7v9M4 9.5c0-3 4-3 4 0V16M8 9.5c0-3 4-3 4 0V16M12 9.5c0-3 4-3 4 0v6.5c0 2 1.2 2.8 3 2l-1.5-2.5"/>',
  },
  {
    id: "sagittarius",
    name: "Nhân Mã",
    range: "22/11 – 21/12",
    element: "Lửa",
    rulingDay: "Thứ Năm",
    svg: '<path d="M6 18L18 6M11 6h7v7M7 11l6 6"/>',
  },
  {
    id: "capricorn",
    name: "Ma Kết",
    range: "22/12 – 19/01",
    element: "Đất",
    rulingDay: "Thứ Bảy",
    svg: '<path d="M5 7c2 0 3 2 3 5v6M8 10c1.5-3 4.5-3 4.5 1v4c0 2 1.5 3.5 3.5 3.5s3-1.2 3-3-1.5-2.8-3.2-2.2c-1.2.4-1.8 1.5-1.5 2.7"/>',
  },
  {
    id: "aquarius",
    name: "Bảo Bình",
    range: "20/01 – 18/02",
    element: "Khí",
    rulingDay: "Thứ Bảy",
    svg: '<path d="M4 10l3-3 3 3 3-3 3 3 4-3M4 16l3-3 3 3 3-3 3 3 4-3"/>',
  },
  {
    id: "pisces",
    name: "Song Ngư",
    range: "19/02 – 20/03",
    element: "Nước",
    rulingDay: "Thứ Năm",
    svg: '<path d="M6 5c3 4 3 10 0 14M18 5c-3 4-3 10 0 14M5 12h14"/>',
  },
];
const COLORS = [
  "Vàng ấm",
  "Xanh ngọc",
  "Trắng ngà",
  "Đỏ trầm",
  "Xanh dương dịu",
  "Tím khói",
  "Cam đất",
  "Xanh rêu",
];
const HOURS = [
  "07:00 – 09:00",
  "09:00 – 11:00",
  "13:30 – 15:30",
  "15:30 – 17:30",
  "19:00 – 21:00",
];
const MOODS = [
  "Chủ động, sáng suốt",
  "Ấm áp, dễ đồng cảm",
  "Bình tĩnh, tập trung",
  "Lạc quan, cởi mở",
  "Thận trọng, vững vàng",
];
export function weeklyReading(sign, wKey) {
  const seed = hashStr(sign.id + "_" + wKey);
  const goodDays = [
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
  ];
  return {
    score: 72 + (seed % 23),
    mood: `Nhịp tuần ổn định · Ngày đẹp: ${goodDays[seed % goodDays.length]}`,
    overview: `Tuần này năng lượng nguyên tố ${sign.element} giúp ${sign.name} điềm tĩnh sắp xếp lại ưu tiên. Đầu tuần hợp xử lý việc tồn đọng, cuối tuần hợp nghỉ ngơi và nạp lại năng lượng.`,
    love: "Một cuộc trò chuyện thẳng thắn vào giữa tuần giúp giải tỏa hiểu lầm nhỏ và làm không khí ấm lại rõ rệt.",
    career:
      "Đừng ôm quá nhiều việc cùng lúc; tập trung hoàn thiện dứt điểm một mục tiêu chính sẽ được ghi nhận tốt hơn.",
    wealth:
      "Chi tiêu tuần này nên giữ theo ngân sách dự kiến, tránh phát sinh mua sắm bốc đồng dịp cuối tuần.",
    health:
      "Duy trì ngủ đúng giờ và vận động nhẹ 3 buổi trong tuần để tinh thần nhẹ nhàng hơn.",
    luckyNumber: `${(seed % 9) + 1}, ${((seed + 19) % 70) + 10}`,
    luckyColor: COLORS[seed % COLORS.length],
    luckyHour: goodDays[seed % goodDays.length],
    bestMatch: SIGNS[(seed + 4) % SIGNS.length].name,
    advice:
      "Lên 3 ưu tiên rõ ràng đầu tuần — bạn sẽ thấy mọi việc nhẹ đi một nửa.",
  };
}
export function dayReading(sign, dateKey) {
  const seed = hashStr(sign.id + "_" + dateKey);
  const score = 68 + (seed % 28);
  const match = SIGNS[(seed + 4) % SIGNS.length].name;
  return {
    score,
    mood: MOODS[seed % MOODS.length],
    overview: `Năng lượng nguyên tố ${sign.element} giúp ${sign.name} giữ nhịp rõ ràng hơn. Ưu tiên giải quyết dứt điểm một việc quan trọng trước khi mở thêm đầu việc mới.`,
    love:
      seed % 2 === 0
        ? "Lời hỏi thăm ngắn gọn và chân thành sẽ kéo hai người lại gần nhau nhanh hơn bất kỳ kế hoạch cầu kỳ nào."
        : "Dành chút khoảng lặng lắng nghe đối phương, tránh vội kết luận khi cả hai đều đang mệt.",
    career: `Phù hợp trao đổi ngắn, chốt tiến độ và rà lại chi tiết nhỏ. Nên tránh trì hoãn những email hoặc cuộc hẹn quan trọng trong khung ${HOURS[seed % HOURS.length]}.`,
    wealth:
      "Chi tiêu giữ ở mức cân bằng; nên kiểm tra lại các khoản nhỏ lặp lại hằng tháng trước khi mua thêm món đồ không thật sự gấp.",
    health:
      "Chú ý nghỉ mắt giữa giờ, uống đủ nước và giữ giấc ngủ đều hơn vào buổi tối.",
    luckyNumber:
      String((seed % 9) + 1) + ", " + String(((seed + 13) % 80) + 10),
    luckyColor: COLORS[seed % COLORS.length],
    luckyHour: HOURS[seed % HOURS.length],
    bestMatch: match,
    advice: "Một bước gọn gàng và đúng hẹn tạo đà nhẹ nhàng cho cả tuần tới.",
  };
}
