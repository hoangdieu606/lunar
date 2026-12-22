import { birthInstant } from "./birth-sky.js";
export const animals = [
  [
    "Tý",
    "Chuột",
    "Nhanh trí",
    "Bạn thường nhận ra cơ hội từ những chi tiết nhỏ. Chọn một cơ hội đáng theo đuổi để tránh phân tán sức lực.",
  ],
  [
    "Sửu",
    "Trâu",
    "Bền bỉ",
    "Bạn dễ tạo niềm tin bằng việc giữ lời. Khi kế hoạch thay đổi, hãy hỏi xem mục tiêu cũ còn phù hợp không.",
  ],
  [
    "Dần",
    "Hổ",
    "Can đảm",
    "Bạn sẵn lòng nhận việc khó. Mời người khác cùng góp ý sẽ giúp bạn nhìn thấy những rủi ro còn khuất.",
  ],
  [
    "Mão",
    "Mèo",
    "Tinh tế",
    "Bạn nhạy với bầu không khí xung quanh. Hãy nói ra điều mình muốn trước khi tìm cách chiều lòng mọi người.",
  ],
  [
    "Thìn",
    "Rồng",
    "Có tầm nhìn",
    "Bạn hứng thú với những dự định lớn. Chọn một mốc nhỏ ngay tuần này để biến mong muốn thành hành động.",
  ],
  [
    "Tỵ",
    "Rắn",
    "Sâu sắc",
    "Bạn thường suy nghĩ kỹ trước khi chia sẻ. Giải thích một phần lý do của mình có thể giúp người khác đồng hành.",
  ],
  [
    "Ngọ",
    "Ngựa",
    "Yêu tự do",
    "Thay đổi môi trường dễ đem lại cho bạn cảm hứng. Chừa một khoảng nghỉ sau mỗi chuyến đi hay dự án mới.",
  ],
  [
    "Mùi",
    "Dê",
    "Chu đáo",
    "Bạn để ý những nhu cầu ít được nói ra. Một câu hỏi đúng lúc giúp bạn biết sự hỗ trợ nào thật sự cần thiết.",
  ],
  [
    "Thân",
    "Khỉ",
    "Ứng biến",
    "Bạn nhanh chóng nghĩ ra cách làm khác khi gặp trở ngại. Ghi lại kết quả của từng lần thử để khỏi lặp việc.",
  ],
  [
    "Dậu",
    "Gà",
    "Chỉn chu",
    "Bạn coi trọng nề nếp và chất lượng. Khi góp ý, hãy bắt đầu từ điều đáng giữ trước khi nói đến lỗi cần sửa.",
  ],
  [
    "Tuất",
    "Chó",
    "Trọng nghĩa",
    "Bạn thường đứng về phía người mình tin cậy. Dành thời gian nghe cả hai phía khi giải quyết bất đồng.",
  ],
  [
    "Hợi",
    "Lợn",
    "Rộng lòng",
    "Bạn dễ tạo cảm giác gần gũi và thoải mái. Đặt giới hạn cho những lời nhờ để có thể giúp đỡ lâu dài.",
  ],
].map(([name, animal, quality, description]) => ({
  name,
  animal,
  quality,
  description,
}));
export const numberTraits = {
  1: [
    "Tiên phong",
    "Bạn dễ bắt đầu việc mới và thích tự quyết. Đặt một mốc để lắng nghe phản hồi trước khi đi tiếp.",
  ],
  2: [
    "Kết nối",
    "Bạn nhận ra sự thay đổi trong cảm xúc người khác. Đừng quên nói ra nhu cầu của mình.",
  ],
  3: [
    "Biểu đạt",
    "Bạn tìm được niềm vui qua kể chuyện, viết hay sáng tạo. Chọn một ý và hoàn thành nó.",
  ],
  4: [
    "Nền tảng",
    "Bạn hợp với việc xây dựng nề nếp và quy trình. Chừa một khoảng trống trong lịch cho thay đổi bất ngờ.",
  ],
  5: [
    "Trải nghiệm",
    "Sự đa dạng đem lại cảm hứng cho bạn. Thử một cách mới trong thời hạn rõ ràng rồi đánh giá.",
  ],
  6: [
    "Chăm sóc",
    "Bạn quan tâm đến gia đình và trách nhiệm chung. Hãy để người thân có cơ hội chia sẻ phần việc.",
  ],
  7: [
    "Chiêm nghiệm",
    "Bạn thường muốn hiểu bản chất vấn đề. Chia sẻ một điều đang học giúp bạn thấy thêm góc nhìn.",
  ],
  8: [
    "Điều phối",
    "Bạn chú ý đến mục tiêu và cách dùng nguồn lực. Xem xét cả chất lượng quan hệ khi đánh giá kết quả.",
  ],
  9: [
    "Cộng đồng",
    "Bạn dễ đồng cảm với những hoàn cảnh khác nhau. Chọn một đóng góp nhỏ có thể duy trì lâu dài.",
  ],
  11: [
    "Trực giác",
    "Bạn nhạy với bầu không khí và những ý tưởng mới. Kiểm tra cảm nhận bằng một cuộc trò chuyện.",
  ],
  22: [
    "Kiến tạo",
    "Bạn thích biến ý tưởng lớn thành công việc cụ thể. Hãy khởi đầu bằng một mô hình đủ nhỏ để thử.",
  ],
  33: [
    "Dìu dắt",
    "Bạn tìm ý nghĩa trong việc giúp người khác trưởng thành. Hướng dẫn một bước rồi để họ tự thử.",
  ],
};
const digits = (value) =>
  [...String(value)].reduce((sum, x) => sum + Number(x), 0);
function reduce(n, master = true) {
  while (n > 9 && !(master && [11, 22, 33].includes(n))) n = digits(n);
  return n;
}
export function numerology(date, name = "", year) {
  if (!Number.isInteger(year) || year < 1900 || year > 2099)
    throw Error("Năm cá nhân từ 1900 đến 2099.");
  birthInstant(date);
  const [y, m, d] = date.split("-").map(Number);
  const letters = name
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("Đ", "D")
    .replace(/[\s'-]/g, "");
  if (letters && /[^A-Z]/.test(letters))
    throw Error("Tên chỉ dùng chữ cái tiếng Việt hoặc A–Z.");
  const result = [
    ["Đường đời", digits(y) + digits(m) + digits(d)],
    ["Ngày sinh", d],
    ["Năm cá nhân " + year, digits(d) + digits(m) + digits(year)],
  ];
  if (letters) {
    const values = [...letters].map((c) => ((c.charCodeAt(0) - 65) % 9) + 1);
    const sum = values.reduce((a, b) => a + b, 0);
    const vowels = values.reduce(
      (s, v, i) => s + ("AEIOUY".includes(letters[i]) ? v : 0),
      0,
    );
    result.push(
      ["Sứ mệnh", sum],
      ["Linh hồn", vowels],
      ["Nhân cách", sum - vowels],
    );
  }
  return result
    .filter((row) => row[1])
    .map(([label, sum]) => ({
      label,
      sum,
      value: reduce(sum, !label.startsWith("Năm cá nhân")),
    }));
}
