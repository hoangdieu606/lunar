import { famousQuotes, maxims, proverbs } from "./world-quotes.js";

// Giữ nguyên thứ tự các câu đã lưu.
const folk = [
  [
    "Bầu ơi thương lấy bí cùng,|Tuy rằng khác giống nhưng chung một giàn.",
    "Bầu và bí chung giàn gợi tình tương trợ giữa những người khác gốc gác nhưng chung cảnh sống.",
  ],
  [
    "Có công mài sắt, có ngày nên kim.",
    "Từ thanh sắt đến cây kim là cả quá trình bền bỉ làm từng chút một.",
  ],
  [
    "Nhiễu điều phủ lấy giá gương,|Người trong một nước phải thương nhau cùng.",
    "Như tấm vải quý che mặt gương, người cùng một nước cần biết chở che cho nhau.",
  ],
  [
    "Uống nước nhớ nguồn.",
    "Khi hưởng điều tốt đẹp, hãy nhớ công sức của những người đã gây dựng nên nó.",
  ],
  [
    "Một cây làm chẳng nên non,|Ba cây chụm lại nên hòn núi cao.",
    "Sức riêng có hạn, biết cùng nhau góp sức sẽ làm nên việc lớn.",
  ],
  [
    "Đi một ngày đàng, học một sàng khôn.",
    "Mỗi chuyến đi cho ta thêm kiến thức từ những con người và hoàn cảnh mới.",
  ],
  [
    "Lời nói chẳng mất tiền mua,|Lựa lời mà nói cho vừa lòng nhau.",
    "Cùng một điều cần nói, chọn lời khéo léo giúp người nghe dễ đón nhận hơn.",
  ],
  [
    "Ăn quả nhớ kẻ trồng cây.",
    "Biết ơn người trồng cây cũng là nhớ tới những người âm thầm tạo điều kiện cho mình.",
  ],
  [
    "Công cha như núi Thái Sơn,|Nghĩa mẹ như nước trong nguồn chảy ra.",
    "Núi cao và nước nguồn gợi công nuôi dưỡng lớn lao, bền bỉ của cha mẹ.",
  ],
  [
    "Lá lành đùm lá rách.",
    "Khi có điều kiện hơn, ta có thể san sẻ một phần để người khó khăn bớt chật vật.",
  ],
  [
    "Anh đi anh nhớ quê nhà,|Nhớ canh rau muống, nhớ cà dầm tương.",
    "Nỗi nhớ nhà thường hiện về qua vị của những món ăn bình dị nhất.",
  ],
  [
    "Kiến tha lâu cũng đầy tổ.",
    "Mỗi chuyến đi của kiến chỉ mang về một chút, nhưng bền bỉ rồi cũng đủ đầy.",
  ],
  [
    "Trong đầm gì đẹp bằng sen,|Lá xanh bông trắng lại chen nhị vàng.",
    "Hoa sen vươn lên từ bùn gợi vẻ đẹp thanh khiết giữa hoàn cảnh khó khăn.",
  ],
  [
    "Gần mực thì đen, gần đèn thì sáng.",
    "Môi trường và bạn bè ảnh hưởng đến thói quen, nên hãy chọn nơi giúp mình tiến bộ.",
  ],
  [
    "Ai ơi giữ chí cho bền,|Dù ai xoay hướng đổi nền mặc ai.",
    "Trước nhiều ý kiến trái chiều, hãy giữ vững mục tiêu đã cân nhắc kỹ.",
  ],
  [
    "Một điều nhịn, chín điều lành.",
    "Biết nhường một bước đúng lúc có thể ngăn chuyện nhỏ thành bất hòa lớn.",
  ],
  [
    "Ta về ta tắm ao ta,|Dù trong dù đục ao nhà vẫn hơn.",
    "Hình ảnh ao nhà nói lên tình yêu và sự gắn bó với quê hương dù còn nhiều thiếu thốn.",
  ],
  [
    "Tốt gỗ hơn tốt nước sơn.",
    "Phẩm chất bên trong mới quyết định giá trị lâu dài của một con người hay đồ vật.",
  ],
  [
    "Dù ai đi ngược về xuôi,|Nhớ ngày giỗ Tổ mùng mười tháng ba.",
    "Dù đi xa đến đâu, ngày giỗ Tổ vẫn nhắc người Việt nhớ về cội nguồn chung.",
  ],
  [
    "Thương người như thể thương thân.",
    "Hãy chăm lo cho người khác với sự ân cần mà chính mình mong nhận được.",
  ],
  [
    "Gió đưa cành trúc la đà,|Tiếng chuông Trấn Vũ, canh gà Thọ Xương.",
    "Tiếng chuông, tiếng gà và bóng trúc gợi vẻ thanh bình của Thăng Long lúc sớm mai.",
  ],
  [
    "Chớ thấy sóng cả mà ngã tay chèo.",
    "Gặp thử thách lớn, hãy bình tâm tìm cách vượt qua trước khi quyết định bỏ cuộc.",
  ],
  [
    "Rủ nhau xem cảnh Kiếm Hồ,|Xem cầu Thê Húc, xem chùa Ngọc Sơn.",
    "Lời rủ bạn đi chơi gửi gắm niềm tự hào về cảnh đẹp và di tích quanh hồ Hoàn Kiếm.",
  ],
  [
    "Có chí thì nên.",
    "Ý chí giúp ta tiếp tục tìm cách làm cho đến khi đạt điều mình theo đuổi.",
  ],
  [
    "Cá không ăn muối cá ươn,|Con cưỡng cha mẹ trăm đường con hư.",
    "Câu xưa nhắc con cái biết lắng nghe kinh nghiệm và lời khuyên chân tình của cha mẹ.",
  ],
  [
    "Đói cho sạch, rách cho thơm.",
    "Giữ lòng tự trọng và lối sống ngay thẳng càng đáng quý trong cảnh thiếu thốn.",
  ],
  [
    "Công danh gặp bước chớ quên,|Trải qua gian khổ mới nên con người.",
    "Lúc thành công, hãy nhớ những năm tháng gian khổ đã giúp mình trưởng thành.",
  ],
  [
    "Học ăn, học nói, học gói, học mở.",
    "Từ lời ăn tiếng nói đến việc nhỏ trong nhà, phép ứng xử đều cần học và luyện.",
  ],
  [
    "Muốn sang thì bắc cầu kiều,|Muốn con hay chữ thì yêu lấy thầy.",
    "Câu ca đề cao công lao người thầy và sự trân trọng dành cho việc học.",
  ],
  [
    "Một con ngựa đau, cả tàu bỏ cỏ.",
    "Nỗi đau của một thành viên khiến cả tập thể quan tâm và cùng chia sẻ.",
  ],
  [
    "Khôn ngoan đối đáp người ngoài,|Gà cùng một mẹ chớ hoài đá nhau.",
    "Anh chị em nên dành sự khéo léo để giữ hòa khí và đùm bọc nhau trong nhà.",
  ],
];
export const sayings = folk.map(([line]) => line);

const quotations = [
  [
    "Chữ tâm kia mới bằng ba chữ tài.",
    "Nguyễn Du",
    "Truyện Kiều",
    "Tấm lòng nhân hậu và cách dùng tài để giúp đời quyết định giá trị của người có tài.",
  ],
  [
    "Không có việc gì khó,|Chỉ sợ lòng không bền.",
    "Hồ Chí Minh",
    "Tặng thanh niên xung phong",
    "Việc lớn thường khó vì phải bền lòng qua nhiều lần thử, kể cả khi chưa thấy kết quả.",
  ],
  [
    "Hiền tài là nguyên khí của quốc gia.",
    "Thân Nhân Trung",
    "Bài kí đề danh tiến sĩ khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba",
    "Người vừa có đức vừa có tài góp phần tạo nên sức sống lâu dài của đất nước.",
  ],
  [
    "Việc nhân nghĩa cốt ở yên dân.",
    "Nguyễn Trãi",
    "Bình Ngô đại cáo",
    "Lợi ích và cuộc sống yên ổn của dân là gốc để xét một việc có hợp nghĩa hay không.",
  ],
  [
    "Dân ta phải biết sử ta,|Cho tường gốc tích nước nhà Việt Nam.",
    "Hồ Chí Minh",
    "Lịch sử nước ta",
    "Hiểu lịch sử giúp ta biết cộng đồng mình đã đi qua những gì và vì sao có ngày hôm nay.",
  ],
  [
    "Học, học nữa, học mãi.",
    "V. I. Lenin",
    "Một khuynh hướng thụt lùi trong Đảng Dân chủ Xã hội Nga",
    "Việc học cần tiếp tục cả sau khi rời trường, qua công việc và kinh nghiệm sống mỗi ngày.",
  ],
  [
    "Có tài mà cậy chi tài,|Chữ tài liền với chữ tai một vần.",
    "Nguyễn Du",
    "Truyện Kiều",
    "Tài năng dễ trở thành nguồn rắc rối khi đi cùng sự tự phụ và coi thường người khác.",
  ],
  [
    "Một dân tộc dốt là một dân tộc yếu.",
    "Hồ Chí Minh",
    "Những nhiệm vụ cấp bách của Nhà nước Việt Nam Dân chủ Cộng hòa",
    "Cơ hội học hành của từng người góp phần quyết định khả năng tự chủ của cả dân tộc.",
  ],
];

function entries(kind, rows) {
  return rows.map(([text, author, source, meaning]) => ({
    meaning,
    kind,
    author,
    text: text.replace("|", "\n"),
    source,
  }));
}

const cycle = [
  ...entries("Châm ngôn", maxims),
  ...entries("Ngạn ngữ", proverbs),
  ...entries("Danh ngôn", famousQuotes),
  ...entries("Danh ngôn", quotations),
  ...folk.map(([line, meaning]) => ({
    meaning,
    author: null,
    kind: line.includes("|") ? "Ca dao" : "Tục ngữ",
    text: line.replace("|", "\n"),
  })),
];

// 131 và 366 nguyên tố cùng nhau. Mỗi bước đổi nhóm, đi đủ 366 câu
// mới trở về câu đầu. Dùng số ngày liên tục để không lặp khi qua Tết hay 1/1.
export function quoteForDay(jd) {
  return cycle[(jd * 131) % cycle.length];
}
