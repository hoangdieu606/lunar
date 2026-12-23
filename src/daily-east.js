import { hashStr } from "./forecast.js";
export const ANIMALS = [
  {
    id: "ty",
    name: "Tý",
    animal: "Chuột",
    element: "Thủy",
    svg: '<path d="M7 11a5 5 0 1 1 10 0c0 3-2.5 5-5 7-2.5-2-5-4-5-7Z"/><circle cx="7.5" cy="7.5" r="2.2"/><circle cx="16.5" cy="7.5" r="2.2"/>',
  },
  {
    id: "suu",
    name: "Sửu",
    animal: "Trâu",
    element: "Thổ",
    svg: '<path d="M5 7c1 3 3 4 5 4h4c2 0 4-1 5-4M8 11v4a4 4 0 0 0 8 0v-4M10 15h4"/>',
  },
  {
    id: "dan",
    name: "Dần",
    animal: "Hổ",
    element: "Mộc",
    svg: '<path d="M6 9a6 6 0 1 1 12 0c0 4-3 7-6 9-3-2-6-5-6-9Z"/><path d="M9 7l3 2 3-2M9 12h6M12 9v5"/>',
  },
  {
    id: "mao",
    name: "Mão",
    animal: "Mèo",
    element: "Mộc",
    svg: '<path d="M6 12l1-6 4 3h2l4-3 1 6a6 6 0 1 1-12 0Z"/><circle cx="10" cy="13" r="0.8" fill="currentColor"/><circle cx="14" cy="13" r="0.8" fill="currentColor"/>',
  },
  {
    id: "thin",
    name: "Thìn",
    animal: "Rồng",
    element: "Thổ",
    svg: '<path d="M5 16c2-5 5-8 9-8 2.5 0 4.5 1.5 5 4-2 0-3.5 1-4 3-1.5-2-4-2-6 1-1.2 1.8-2.5 2-4 0Z"/><path d="M12 5l2 3M16 5l1 3"/>',
  },
  {
    id: "ti",
    name: "Tỵ",
    animal: "Rắn",
    element: "Hỏa",
    svg: '<path d="M14 5c2.5 0 4 1.5 4 3.5S16 12 12 12s-6 1.5-6 3.5S8 19 12 19c3 0 5-1 6-2.5"/><circle cx="15" cy="8" r="0.8" fill="currentColor"/>',
  },
  {
    id: "ngo",
    name: "Ngọ",
    animal: "Ngựa",
    element: "Hỏa",
    svg: '<path d="M8 19V9c0-3 2-5 5-5l3 2-1.5 3.5c1 2 1.5 5.5 1.5 9.5M10 10h3"/>',
  },
  {
    id: "mui",
    name: "Mùi",
    animal: "Dê",
    element: "Thổ",
    svg: '<path d="M8 8c-2.5-1.5-4 0-3 2.5M16 8c2.5-1.5 4 0 3 2.5M8 11a4 4 0 1 0 8 0c0-2-2-3-4-3s-4 1-4 3Z"/>',
  },
  {
    id: "than",
    name: "Thân",
    animal: "Khỉ",
    element: "Kim",
    svg: '<circle cx="12" cy="12" r="5.5"/><circle cx="5.5" cy="11.5" r="2"/><circle cx="18.5" cy="11.5" r="2"/><path d="M9.5 14c1.5 1.2 3.5 1.2 5 0"/>',
  },
  {
    id: "dau",
    name: "Dậu",
    animal: "Gà",
    element: "Kim",
    svg: '<path d="M9 9a4 4 0 0 1 6 0l3 2-3 1.5V16a4 4 0 0 1-8 0v-3c0-2 .8-3.2 2-4Z"/><path d="M10 6l1-2 1.5 2 1.5-1.5"/>',
  },
  {
    id: "tuat",
    name: "Tuất",
    animal: "Chó",
    element: "Thổ",
    svg: '<path d="M7 9l-2 5 2 1M17 9l2 5-2 1M7.5 10a4.5 4.5 0 0 1 9 0v3.5a4.5 4.5 0 0 1-9 0V10Z"/><path d="M10 14h4"/>',
  },
  {
    id: "hoi",
    name: "Hợi",
    animal: "Heo",
    element: "Thủy",
    svg: '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="13.5" rx="2.8" ry="1.8"/><path d="M7 7l2 1.5M17 7l-2 1.5"/>',
  },
];
const COLORS = [
  "Xanh ngọc",
  "Vàng đất",
  "Đỏ son",
  "Trắng ngà",
  "Xanh lam",
  "Nâu ấm",
  "Bạc sáng",
];
const DIRS = ["Đông Nam", "Chính Nam", "Chính Đông", "Tây Bắc", "Đông Bắc"];
const HOURS = [
  "Tý (23h–01h)",
  "Mão (05h–07h)",
  "Tỵ (09h–11h)",
  "Ngọ (11h–13h)",
  "Thân (15h–17h)",
  "Dậu (17h–19h)",
];
const RANKS = ["Thuận lợi", "Khá tốt", "Bình hòa", "Cần giữ nhịp"];
export function weeklyReading(a, wKey) {
  const seed = hashStr(a.id + "_" + wKey);
  const score = 70 + (seed % 25);
  const goodDays = [
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
  ];
  return {
    score,
    rank:
      score >= 85
        ? "Tuần thuận lợi"
        : score >= 76
          ? "Tuần khá tốt"
          : "Tuần bình hòa",
    overview: `Tuần này tuổi ${a.name} (${a.animal} · hành ${a.element}) gặp nhịp khá êm. Đầu tuần hợp chốt kế hoạch, giữa tuần thuận giao tiếp và cuối tuần nên ưu tiên nghỉ ngơi cùng gia đình.`,
    career:
      "Tiến độ đều tay nếu làm gọn từng việc một; rất hợp hoàn tất hồ sơ tồn hoặc trao đổi với cộng sự cũ.",
    wealth:
      "Thu chi ổn định, phù hợp tích lũy nhỏ và giữ chắc dòng tiền thay vì mạo hiểm ngắn hạn.",
    love: "Gia đạo ấm áp khi hai bên chịu lắng nghe và bớt vội vàng trong lời nói.",
    health:
      "Chú ý nghỉ ngơi hợp lý, uống đủ nước ấm và hạn chế thức khuya nhiều ngày liền.",
    luckyHour: `Ngày đẹp: ${goodDays[seed % goodDays.length]}`,
    luckyColor: COLORS[seed % COLORS.length],
    goodDirection: DIRS[seed % DIRS.length],
    pairGood: `${ANIMALS[(seed + 4) % 12].name}, ${ANIMALS[(seed + 8) % 12].name}`,
    pairAvoid: ANIMALS[(seed + 6) % 12].name,
    luckyNumber: `${(seed % 9) + 1}, ${((seed + 17) % 80) + 10}`,
    advice:
      "Giữ tâm vững và đi đều mỗi ngày — việc lớn trong tuần sẽ tự khắc hanh thông.",
  };
}
export function dayReading(a, dateKey) {
  const seed = hashStr(a.id + "_" + dateKey);
  const score = 66 + (seed % 30);
  const rank =
    score >= 85
      ? RANKS[0]
      : score >= 76
        ? RANKS[1]
        : score >= 70
          ? RANKS[2]
          : RANKS[3];
  const g1 = ANIMALS[(seed + 4) % 12].name;
  const g2 = ANIMALS[(seed + 8) % 12].name;
  const avoid = ANIMALS[(seed + 6) % 12].name;
  return {
    score,
    rank,
    overview: `Tuổi ${a.name} (${a.animal} · hành ${a.element}) nên giữ nhịp đều đặn, việc nào chắc tay thì hoàn thành sớm để buổi chiều nhẹ nhàng hơn.`,
    career:
      "Thuận lợi khi phối hợp gọn gàng với người quen hoặc hoàn tất hồ sơ tồn đọng. Tránh ôm thêm việc gấp ngoài kế hoạch vào cuối ngày.",
    wealth:
      "Tài lộc ở mức ổn định; ưu tiên giữ tiền mặt an toàn và cân nhắc kỹ trước các lời mời chi tiêu hoặc góp vốn vội.",
    love: "Gia đạo và tình cảm hài hòa hơn khi bạn chủ động nhường một câu nhỏ và dành thời gian cho bữa cơm ấm cúng.",
    health:
      "Nên hạn chế thức khuya, uống thêm nước ấm và đi bộ nhẹ 15–20 phút sau giờ làm.",
    luckyHour: HOURS[seed % HOURS.length],
    luckyColor: COLORS[seed % COLORS.length],
    goodDirection: DIRS[seed % DIRS.length],
    pairGood: `${g1}, ${g2}`,
    pairAvoid: avoid,
    luckyNumber: `${(seed % 9) + 1}, ${((seed + 17) % 80) + 10}`,
    advice:
      "Lấy sự điềm tĩnh làm gốc — chuyện nhỏ giữ yên thì chuyện lớn tự khắc hanh thông.",
  };
}
