export const sayings =
  `Bầu ơi thương lấy bí cùng,|Tuy rằng khác giống nhưng chung một giàn.
Có công mài sắt, có ngày nên kim.
Nhiễu điều phủ lấy giá gương,|Người trong một nước phải thương nhau cùng.
Uống nước nhớ nguồn.
Một cây làm chẳng nên non,|Ba cây chụm lại nên hòn núi cao.
Đi một ngày đàng, học một sàng khôn.
Lời nói chẳng mất tiền mua,|Lựa lời mà nói cho vừa lòng nhau.
Ăn quả nhớ kẻ trồng cây.
Công cha như núi Thái Sơn,|Nghĩa mẹ như nước trong nguồn chảy ra.
Lá lành đùm lá rách.
Anh đi anh nhớ quê nhà,|Nhớ canh rau muống, nhớ cà dầm tương.
Kiến tha lâu cũng đầy tổ.
Trong đầm gì đẹp bằng sen,|Lá xanh bông trắng lại chen nhị vàng.
Gần mực thì đen, gần đèn thì sáng.
Ai ơi giữ chí cho bền,|Dù ai xoay hướng đổi nền mặc ai.
Một điều nhịn, chín điều lành.
Ta về ta tắm ao ta,|Dù trong dù đục ao nhà vẫn hơn.
Tốt gỗ hơn tốt nước sơn.
Dù ai đi ngược về xuôi,|Nhớ ngày giỗ Tổ mùng mười tháng ba.
Thương người như thể thương thân.
Gió đưa cành trúc la đà,|Tiếng chuông Trấn Vũ, canh gà Thọ Xương.
Chớ thấy sóng cả mà ngã tay chèo.
Rủ nhau xem cảnh Kiếm Hồ,|Xem cầu Thê Húc, xem chùa Ngọc Sơn.
Có chí thì nên.
Cá không ăn muối cá ươn,|Con cưỡng cha mẹ trăm đường con hư.
Đói cho sạch, rách cho thơm.
Công danh gặp bước chớ quên,|Trải qua gian khổ mới nên con người.
Học ăn, học nói, học gói, học mở.
Muốn sang thì bắc cầu kiều,|Muốn con hay chữ thì yêu lấy thầy.
Một con ngựa đau, cả tàu bỏ cỏ.
Khôn ngoan đối đáp người ngoài,|Gà cùng một mẹ chớ hoài đá nhau.`.split("\n");

// Giữ nguyên thứ tự sayings vì các câu đã lưu dùng chỉ số của mảng này.
const quotations = [
  ["Chữ tâm kia mới bằng ba chữ tài.", "Nguyễn Du, Truyện Kiều"],
  [
    "Không có việc gì khó,|Chỉ sợ lòng không bền.",
    "Hồ Chí Minh, Tặng thanh niên xung phong",
  ],
  [
    "Hiền tài là nguyên khí của quốc gia.",
    "Thân Nhân Trung, Bài kí đề danh tiến sĩ khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba",
  ],
  ["Việc nhân nghĩa cốt ở yên dân.", "Nguyễn Trãi, Bình Ngô đại cáo"],
  [
    "Dân ta phải biết sử ta,|Cho tường gốc tích nước nhà Việt Nam.",
    "Hồ Chí Minh, Lịch sử nước ta",
  ],
  ["Học, học nữa, học mãi.", "V. I. Lenin"],
  [
    "Có tài mà cậy chi tài,|Chữ tài liền với chữ tai một vần.",
    "Nguyễn Du, Truyện Kiều",
  ],
  [
    "Một dân tộc dốt là một dân tộc yếu.",
    "Hồ Chí Minh, Những nhiệm vụ cấp bách của Nhà nước Việt Nam Dân chủ Cộng hòa",
  ],
];

export function quoteForDay(jd) {
  if (jd % 5 === 0) {
    const [text, source] = quotations[Math.floor(jd / 5) % quotations.length];
    return { text: text.replace("|", "\n"), kind: "Danh ngôn", source };
  }
  const text = sayings[jd % sayings.length];
  return {
    text: text.replace("|", "\n"),
    kind: text.includes("|") ? "Ca dao" : "Tục ngữ",
  };
}
