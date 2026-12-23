const DAY = 86400000;
export function vnDay(now = Date.now()) {
  return new Date(+now + 7 * 3600000).toISOString().slice(0, 10);
}
export function plus(date, days) {
  return new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
}
export function monday(date) {
  return plus(date, -((new Date(date).getUTCDay() + 6) % 7));
}
function validText(line, min) {
  return (
    typeof line === "string" &&
    line.trim().length >= min &&
    line.length <= 520 &&
    !/[<>]|https?:|www\.|@\w|\b\w+\.(?:com|vn|net|org|io)\b/i.test(line)
  );
}

export const validLine = (line) => validText(line, 24);
export const topics = ["love", "career", "wealth", "health", "advice"];
export const dailyRanges = ["day", "prev", "next"];

// Only carry public reading fields through the server, device cache and UI.
// Keep support for the original summary-only feeds.
export function cleanBlock(block) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(block?.date) ||
    !Array.isArray(block.values) ||
    block.values.length !== 12 ||
    !block.values.every(validLine)
  )
    return;
  const values = block.values.map((line) => line.trim());
  if (new Set(values).size !== 12) return;
  const clean = { date: block.date, values };
  if (block.sections !== undefined) {
    if (!Array.isArray(block.sections) || block.sections.length !== 12) return;
    const sections = [];
    for (const row of block.sections) {
      const entry = {};
      for (const name of topics) {
        const line = row?.[name];
        if (!validText(line, 10)) return;
        entry[name] = line.trim();
      }
      sections.push(entry);
    }
    clean.sections = sections;
  }
  return clean;
}

export function cleanFeed(feed) {
  const clean = {};
  for (const group of ["west", "east"]) {
    for (const period of [...dailyRanges, "week"]) {
      const block = cleanBlock(feed?.[group]?.[period]);
      if (block) {
        clean[group] ??= {};
        clean[group][period] = block;
      }
    }
  }
  return clean;
}

export function dailyBlock(group, date) {
  return dailyRanges
    .map((range) => group?.[range])
    .find((block) => block?.date === date);
}

const ideas = [
  [
    "Ưu tiên",
    "Chọn việc nếu làm xong sẽ giúp những việc còn lại nhẹ đi.",
    "Trao đổi trước khi nhận thêm một lời hẹn.",
  ],
  [
    "Kết nối",
    "Nhắn cho người bạn muốn hợp tác và nói rõ một điều mình cần.",
    "Lắng nghe trọn câu trước khi đưa ra giải pháp.",
  ],
  [
    "Rà soát",
    "Đọc lại phần điều kiện của một thỏa thuận còn dang dở.",
    "Xác nhận điều cả hai đang hiểu khác nhau.",
  ],
  [
    "Khoảng nghỉ",
    "Chừa một khoảng trống giữa hai việc đòi hỏi tập trung.",
    "Dành một buổi trò chuyện không bị màn hình ngắt quãng.",
  ],
  [
    "Khởi động",
    "Dành mười phút đầu để làm thử điều vẫn còn trên giấy.",
    "Kể với người thân một dự định bạn đang ấp ủ.",
  ],
  [
    "Học hỏi",
    "Nhờ người có kinh nghiệm xem qua một bước mình còn ngại.",
    "Hỏi một người bạn về cách họ vượt qua trở ngại tương tự.",
  ],
  [
    "Ranh giới",
    "Chia đầu việc lớn thành phần có thể tự làm và phần cần trợ giúp.",
    "Nói rõ khi nào bạn có thể giúp, nhất là nếu bạn đang bận.",
  ],
  [
    "Thử nghiệm",
    "Thay một bước nhỏ trong cách làm quen thuộc và quan sát kết quả.",
    "Rủ người thân thử một hoạt động cả hai chưa từng làm.",
  ],
  [
    "Hoàn thiện",
    "Hoàn tất một đầu việc trước khi mở thêm một hướng mới.",
    "Giữ một lời hứa nhỏ bị gác lại vì lịch bận.",
  ],
  [
    "Ghi nhận",
    "Nhìn lại điều đã làm được để chọn bước tiếp theo vừa sức.",
    "Cảm ơn người đã hỗ trợ bạn bằng một lời cụ thể.",
  ],
  [
    "Sắp xếp",
    "Đặt những việc dùng cùng một kỹ năng vào cùng một khung giờ.",
    "Chọn thời điểm cả hai đều rảnh để bàn chuyện khó.",
  ],
  [
    "Linh hoạt",
    "Chuẩn bị một cách làm khác nếu lịch dự kiến bị xáo trộn.",
    "Cho người bên cạnh cơ hội tự chọn phần việc phù hợp.",
  ],
  [
    "Chia sẻ",
    "Viết lại một bài học vừa rút ra để người khác có thể dùng.",
    "Kể về cảm xúc của mình trước khi nhận xét người khác.",
  ],
];
export function forecast(feed, group, index, date, weekly) {
  const start = weekly ? monday(date) : date;
  const block = weekly ? feed?.[group]?.week : dailyBlock(feed?.[group], start);
  const line = block?.values?.[index];
  if (block?.date === start && validLine(line))
    return { line, generated: true, sections: block.sections?.[index] };
  const n = Date.parse(start) / DAY;
  const seed =
    (weekly ? Math.floor(n / 7) + 3 : n) + (group === "east" ? 7 : 0);
  const idea = ideas[(seed + index * 5) % ideas.length];
  const tip =
    ideas[
      (seed * 3 + Math.floor(seed / ideas.length) + index * 7 + 4) %
        ideas.length
    ];
  return {
    line: `${weekly ? "Chủ đề tuần này" : "Chủ đề hôm nay"} · ${idea[0]}. ${idea[1]} ${tip[2]}`,
    generated: false,
  };
}

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}
