// Original short prompts in the Rider–Waite–Smith order.
const majors = `Kẻ Khờ|Bước đầu tiên|Thử một hướng mới bằng một bước nhỏ có thể quay lại.|Kiểm tra điều bạn đang bỏ qua vì quá hào hứng.
Nhà Ảo Thuật|Chủ động|Dùng ngay một kỹ năng hoặc công cụ bạn đã có.|Thu hẹp lời hứa về đúng khả năng thực hiện.
Nữ Tư Tế|Trực giác|Để mình một khoảng lặng trước khi trả lời.|Phân biệt cảm nhận của bạn với điều người khác mong đợi.
Hoàng Hậu|Nuôi dưỡng|Dành thời gian chăm sóc một ý tưởng đang thành hình.|Giữ lại thời gian cho chính mình khi chăm lo người khác.
Hoàng Đế|Trật tự|Xác định ai phụ trách và giới hạn của mỗi người.|Nới một quy tắc đã trở nên quá cứng.
Giáo Hoàng|Kinh nghiệm|Tìm hiểu cách người đi trước xử lý vấn đề tương tự.|Thử hỏi lý do đằng sau một thói quen lâu đời.
Đôi Tình Nhân|Lựa chọn|Đặt điều mình coi trọng lên bàn cân khi lựa chọn.|Nói rõ phần hai bên còn chưa đồng thuận.
Cỗ Xe|Định hướng|Chọn một đích đến để các nỗ lực cùng hướng về đó.|Dừng lại xem mình đang bị kéo về bao nhiêu phía.
Sức Mạnh|Điềm tĩnh|Sự mềm mỏng có thể giúp bạn giữ điều quan trọng.|Cho phép bản thân nghỉ trước khi thử thêm lần nữa.
Ẩn Sĩ|Chiêm nghiệm|Tách khỏi tiếng ồn để tự trả lời một câu hỏi.|Cân nhắc mở lời với một người đáng tin sau thời gian tự suy nghĩ.
Bánh Xe Số Phận|Chu kỳ|Quan sát thay đổi và điều chỉnh kế hoạch theo tình hình.|Nhận ra một thói quen đang kéo bạn về vòng lặp cũ.
Công Lý|Cân bằng|Cân nhắc bằng chứng và trách nhiệm của cả hai phía.|Xem lại tiêu chí có đang thiên vị điều mình thích không.
Người Treo Ngược|Góc nhìn|Thử nhìn việc đang vướng từ góc độ của một người khác.|Đặt thời hạn cho sự chờ đợi.
Cái Chết|Khép lại|Cho một thói quen cũ kết thúc để dành chỗ cho điều mới.|Tìm điều khiến mình còn ngại buông một việc đã xong.
Tiết Độ|Điều hòa|Kết hợp hai cách làm ở mức vừa đủ.|Chọn lại nhịp sinh hoạt mà mình có thể duy trì.
Ác Quỷ|Ràng buộc|Gọi tên điều đang chi phối lựa chọn của mình.|Thử tháo bỏ một cam kết không còn phù hợp.
Tòa Tháp|Thay đổi|Kiểm tra nền tảng của một dự định khi có thông tin bất ngờ.|Giải quyết một bất ổn nhỏ mình vẫn né tránh.
Ngôi Sao|Hy vọng|Nhớ lại điều từng giúp bạn đi tiếp sau giai đoạn khó.|Tìm một dấu hiệu tiến bộ nhỏ có thật trong hôm nay.
Mặt Trăng|Điều chưa rõ|Chờ thêm dữ kiện trước khi tin vào một suy đoán.|Viết riêng điều đã biết và điều còn đang lo.
Mặt Trời|Sáng rõ|Chia sẻ một niềm vui hoặc thành quả với người góp sức.|Giảm bớt áp lực phải tỏ ra vui vẻ mọi lúc.
Phán Xét|Nhìn lại|Đánh giá một lựa chọn cũ với những gì đã học được.|Đừng để một lỗi cũ định nghĩa mọi quyết định mới.
Thế Giới|Hoàn thành|Ghi nhận chặng đường đã qua và bàn giao trọn vẹn.|Hoàn tất một việc dở dang trước khi mở thêm việc mới.`;
const minor = [
  [
    "Gậy",
    "Hành động",
    "Khởi động một dự án còn nằm trên giấy",
    "Đánh giá hai hướng đi trước khi chọn",
    "Mở rộng phạm vi hợp tác",
    "Mừng một cột mốc cùng tập thể",
    "Thử sức qua khác biệt ý kiến",
    "Ghi nhận công sức phía sau thành quả",
    "Bảo vệ lập trường trước áp lực",
    "Tận dụng nhịp tiến nhanh để phản hồi",
    "Giữ sức cho đoạn cuối",
    "Chia lại gánh nặng đang ôm một mình",
    "Khám phá một sở thích mới",
    "Đưa ý tưởng thành hành động",
    "Khích lệ người khác bằng sự tự tin",
    "Dẫn dắt bằng tầm nhìn dài hạn",
  ],
  [
    "Cốc",
    "Cảm xúc",
    "Đón nhận một tình cảm vừa nảy nở",
    "Tìm sự đồng thuận giữa hai người",
    "Nối lại niềm vui cùng bạn bè",
    "Xem lại điều bạn đang thờ ơ",
    "Dành chỗ cho tiếc nuối rồi nhìn phần còn lại",
    "Tìm điều quý giá từ ký ức",
    "Phân biệt mong ước với lựa chọn khả thi",
    "Rời khỏi điều không còn nuôi dưỡng mình",
    "Trân trọng một mong muốn đã thành",
    "Cùng người thân định nghĩa hạnh phúc",
    "Lắng nghe tín hiệu cảm xúc mới",
    "Bày tỏ điều yêu mến một cách chân thành",
    "Lắng nghe với sự cảm thông",
    "Giữ bình tĩnh khi nhiều cảm xúc cùng xuất hiện",
  ],
  [
    "Kiếm",
    "Suy nghĩ",
    "Nêu câu hỏi giúp vấn đề trở nên rõ ràng",
    "Nhìn thẳng vào quyết định còn trì hoãn",
    "Thừa nhận điều từng làm mình tổn thương",
    "Dành thời gian cho đầu óc được nghỉ",
    "Xem cái giá của một cuộc tranh hơn thua",
    "Từng bước rời một tình thế căng thẳng",
    "Rà soát kế hoạch và điểm cần minh bạch",
    "Thử lại một giới hạn mình tự đặt",
    "Viết xuống nỗi lo để kiểm chứng",
    "Khép lại một giai đoạn khó",
    "Kiểm tra nguồn của thông tin mới",
    "Chọn lúc phù hợp để nói thẳng",
    "Đặt ranh giới bằng lời rõ ràng",
    "Cân nhắc chứng cứ trước khi kết luận",
  ],
  [
    "Tiền",
    "Đời sống thực tế",
    "Bắt đầu một thói quen tạo giá trị lâu dài",
    "Sắp xếp lại hai ưu tiên đang cạnh tranh",
    "Kết hợp kỹ năng của nhiều người",
    "Cân bằng giữ gìn và chia sẻ",
    "Chủ động tìm sự hỗ trợ khi thiếu nguồn lực",
    "Cân nhắc sự công bằng giữa cho và nhận",
    "Đánh giá kết quả trước khi bỏ thêm công",
    "Rèn một kỹ năng qua thực hành đều đặn",
    "Trân trọng phần tự chủ mình đã xây dựng",
    "Lập kế hoạch cho nền tảng gia đình",
    "Học một kỹ năng có thể dùng ngay",
    "Tiến từng bước đều đặn",
    "Chăm chút không gian sống và nguồn lực",
    "Quản lý nguồn lực cho lợi ích lâu dài",
  ],
];
const ranks = "Át Hai Ba Bốn Năm Sáu Bảy Tám Chín Mười"
  .split(" ")
  .concat(["Tiểu Đồng", "Kỵ Sĩ", "Hoàng Hậu", "Vua"]);
const prompts = [
  "Điều gì đang giữ bạn ở bước đầu?",
  "Bạn đã bỏ qua lựa chọn nào?",
  "Đâu là phần bạn khó chia sẻ?",
  "Thói quen nào cần được thay đổi?",
  "Có thể dừng bất đồng ở đâu?",
  "Bạn còn đang vướng điều gì?",
  "Mục tiêu nào thực sự cần giữ?",
  "Điều gì đang làm bạn phân tâm?",
  "Bạn có đang đòi hỏi quá nhiều ở mình?",
  "Việc gì cần được khép lại?",
  "Bạn đang ngại học điều gì?",
  "Tốc độ nào phù hợp với bạn?",
  "Bạn đã dành đủ sự quan tâm cho mình chưa?",
  "Quyền quyết định nên được chia sẻ ra sao?",
];
export const deck = majors
  .split("\n")
  .map((row) => row.split("|"))
  .concat(
    minor.flatMap(([suit, domain, ...lines]) =>
      lines.map((line, i) => [
        ranks[i] + " " + suit,
        domain,
        line + ".",
        `Hãy xem lại điều còn vướng khi muốn ${line[0].toLowerCase() + line.slice(1)}. ${prompts[i]}`,
      ]),
    ),
  );
export function draw(count, reverse, random = Math.random) {
  if (![1, 3].includes(count)) throw Error("Chọn một hoặc ba lá.");
  const pile = Array.from(deck.keys());
  return Array.from({ length: count }, () => {
    const [index] = pile.splice(Math.floor(random() * pile.length), 1);
    return { index, reversed: reverse && random() < 0.5 };
  });
}
const illustrations = [
  "M12 6a6 6 0 1 1-.01 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  "M16 2A10 10 0 1 0 22 17A10 10 0 0 1 16 2Z",
  "M12 1L14 9L22 12L14 15L12 23L10 15L2 12L10 9ZM19 2V6M17 4H21",
  "M12 1L21 12L12 23L3 12ZM12 8L15 12L12 16L9 12Z",
  "M6 22L16 4M10 15Q3 14 5 7Q10 9 10 15M13 9Q14 2 21 2Q21 9 13 9M11 13Q18 10 19 14Q16 17 11 13",
  "M5 3H19Q19 14 12 14Q5 14 5 3ZM12 14V21M6 21H18M5 5Q-2 6 7 11M19 5Q26 6 17 11",
  "M12 1L14 5V16H10V5ZM5 16H19M12 16V22M10 22H14",
  "M12 2A10 10 0 1 0 12.01 2ZM12 5L16 17L5 10H19L8 17Z",
];
export function spread(cards) {
  const labels =
    cards.length === 1
      ? ["Thông điệp"]
      : ["Hoàn cảnh", "Điều cần chú ý", "Gợi ý hành động"];
  return cards
    .map(({ index, reversed }, i) => {
      const [title, theme, up, down] = deck[index];
      const sigil =
        illustrations[
          index < 22 ? index % 4 : 4 + Math.floor((index - 22) / 14)
        ];
      const rank =
        index < 22 ? String(index).padStart(2, "0") : ((index - 22) % 14) + 1;
      return `<div class="drawn"><div class="cardFace ${reversed ? "upside" : ""}" aria-hidden="true"><small>${rank}</small><svg viewBox="0 0 24 24"><path d="${sigil}"/></svg></div>
    <div><small>${labels[i]} · ${reversed ? "Ngược" : "Xuôi"}</small><h3>${title}</h3><p>${reversed ? down : up}</p><small>${theme}</small></div></div>`;
    })
    .join("");
}
