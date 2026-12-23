// Interpretations and vector glyphs from the supplied natal chart.
const ZODIAC_SVG_PATHS = {
  aries:
    '<path d="M12 20V11M12 11c0-4-2.5-6.5-5-6.5S3 6.5 3 8.8M12 11c0-4 2.5-6.5 5-6.5S21 6.5 21 8.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  taurus:
    '<path d="M6.8 5c1.1 3.1 3 4.6 5.2 4.6S16.1 8.1 17.2 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="14.6" r="5" stroke="currentColor" stroke-width="2" fill="none"/>',
  gemini:
    '<path d="M6 5c3.5 1.8 8.5 1.8 12 0M6 19c3.5-1.8 8.5-1.8 12 0M9.4 6.2v11.6M14.6 6.2v11.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  cancer:
    '<circle cx="7.4" cy="9" r="2.8" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M9.8 7.6c3.2-1.8 7.2-1.4 9.5 1.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/><circle cx="16.6" cy="15" r="2.8" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M14.2 16.4c-3.2 1.8-7.2 1.4-9.5-1.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
  leo: '<circle cx="7.5" cy="15.5" r="3" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M10.1 14c-1.7-4.5 1.1-9.2 4.4-9.2 2.8 0 3.9 2.7 3.1 7.1-.7 3.9.5 7 2.8 7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
  virgo:
    '<path d="M4.2 7.2v9.5M4.2 10.2c0-2.6 3.2-2.6 3.2 0v6.5M7.4 10.2c0-2.6 3.2-2.6 3.2 0v6.5M10.6 10.2c0-2.6 3.2-2.6 3.2 0v4.3c0 3 3.4 4.4 5.4 2.4M13.8 10.6c3.2-2.8 5.6-1 4.2 3.1-1.3 3.6-3.7 5-6.2 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  libra:
    '<path d="M4.5 17.8h15M4.5 13.8H8.6a3.4 3.4 0 1 1 6.8 0h4.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  scorpio:
    '<path d="M4.2 7.2v9.5M4.2 10.2c0-2.6 3.2-2.6 3.2 0v6.5M7.4 10.2c0-2.6 3.2-2.6 3.2 0v6.5M10.6 10.2c0-2.6 3.2-2.6 3.2 0v5.2c0 2 1.4 3 4.2 1.7M16.4 14.3l2.9 2.7-2.9 2.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  sagittarius:
    '<path d="M5.5 18.5L18.5 5.5M12.5 5.5h6v6M7.5 10.5l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  capricorn:
    '<path d="M4.2 6.5l3 10.4 3.5-9.4c1-2.4 4-2.1 4 1 0 3.3-2 6.5-.4 8.8 1.2 1.7 4 1.4 4.5-.8.6-2.2-1.7-3.7-3.5-2.4-1.7 1.2-1.9 3.9-.8 5.4" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  aquarius:
    '<path d="M4 9.5l3.1-3 3.1 3 3.1-3 3.1 3 3.6-3M4 16l3.1-3 3.1 3 3.1-3 3.1 3 3.6-3" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  pisces:
    '<path d="M6.8 4.8c3.4 4.4 3.4 10 0 14.4M17.2 4.8c-3.4 4.4-3.4 10 0 14.4M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
};

/* Handcrafted crisp vector SVG glyphs for all 10 Planets (24x24 viewBox) */
const PLANET_SVG_PATHS = {
  sun: '<circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1.9" fill="none"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/>',
  moon: '<path d="M14.8 4.8a7.4 7.4 0 1 0 0 14.4 5.8 5.8 0 0 1 0-14.4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  mercury:
    '<path d="M8.2 4.2a3.8 3.8 0 0 0 7.6 0" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" fill="none"/><circle cx="12" cy="10.6" r="3.9" stroke="currentColor" stroke-width="1.85" fill="none"/><path d="M12 14.5v5.6M9.1 17.5h5.8" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/>',
  venus:
    '<circle cx="12" cy="9" r="4.6" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M12 13.6v6.2M8.8 17h6.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  mars: '<circle cx="10" cy="14" r="4.8" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M13.5 10.5L18.8 5.2M14.4 5.2h4.4v4.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  jupiter:
    '<path d="M6.8 7.8c0-2.6 4.6-2.9 4.9.4.3 4-3.7 6.8-5.2 6.8h10.8M14.6 4.5v15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  saturn:
    '<path d="M7.2 4.2v11.8M4.6 7.2h5.4M7.2 11.4c2.2-2.2 6.2-1.8 6.2 1.3 0 3.1-2.6 4.9-.5 6.4 1.3.9 3.1.6 4-.7" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  uranus:
    '<path d="M7 5v9.8M17 5v9.8M7 9.8h10M12 5v10.6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><circle cx="12" cy="18" r="2.2" stroke="currentColor" stroke-width="1.85" fill="none"/>',
  neptune:
    '<path d="M6.5 6.2v3.6a5.5 5.5 0 0 0 11 0V6.2M12 4.4v15.2M8.4 16h7.2" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  pluto:
    '<circle cx="12" cy="7.2" r="2.4" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M7.4 9.5a4.6 4.6 0 0 0 9.2 0M12 14.1v5.8M9 17.4h6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" fill="none"/>',
};

function zodiacIcon(id, size = 16, color = "currentColor") {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" style="color:${color};display:block;" aria-hidden="true">${ZODIAC_SVG_PATHS[id]}</svg>`;
}
function planetIcon(key, size = 17, color = "currentColor") {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" style="color:${color};display:block;" aria-hidden="true">${PLANET_SVG_PATHS[key]}</svg>`;
}

const SIGNS = [
  {
    id: "aries",
    vi: "Bạch Dương",
    element: "fire",
    modality: "cardinal",
    sun: "Năng lượng tiên phong, quyết đoán và sẵn sàng hành động khi thấy cơ hội mới.",
    moon: "Cảm xúc bộc trực, đến nhanh và qua nhanh; nạp năng lượng qua vận động và thử thách.",
    asc: "Tạo ấn tượng năng động, thẳng thắn, tự tin và giàu sức sống ngay lần gặp đầu.",
  },
  {
    id: "taurus",
    vi: "Kim Ngưu",
    element: "earth",
    modality: "fixed",
    sun: "Bền bỉ, thực tế, yêu sự ổn định và trân trọng chất lượng sống tinh tế.",
    moon: "Tìm kiếm cảm giác an toàn, êm ấm và trung thành trong các mối quan hệ thân thiết.",
    asc: "Phong thái điềm đạm, chắc chắn, đáng tin và có gu thẩm mỹ dịu mắt.",
  },
  {
    id: "gemini",
    vi: "Song Tử",
    element: "air",
    modality: "mutable",
    sun: "Nhanh nhạy, ham học hỏi, giao tiếp linh hoạt và luôn đầy ắp ý tưởng mới.",
    moon: "Cần được trò chuyện, chia sẻ góc nhìn và kích thích trí tò mò để thấy nhẹ lòng.",
    asc: "Vẻ ngoài trẻ trung, hoạt ngôn, tò mò và bắt nhịp cực nhanh với môi trường mới.",
  },
  {
    id: "cancer",
    vi: "Cự Giải",
    element: "water",
    modality: "cardinal",
    sun: "Giàu tình cảm, sâu sắc, luôn hướng về gia đình và bảo vệ người thương yêu.",
    moon: "Trực giác cảm xúc mạnh, nhạy cảm và rất cần khoảng trời riêng ấm áp để hồi phục.",
    asc: "Ấn tượng dịu dàng, chu đáo, dễ gần và mang cảm giác an toàn cho người đối diện.",
  },
  {
    id: "leo",
    vi: "Sư Tử",
    element: "fire",
    modality: "fixed",
    sun: "Tỏa sáng, hào phóng, tự tin và giàu đam mê sáng tạo trong công việc lẫn tình yêu.",
    moon: "Cần được trân trọng, khích lệ chân thành và yêu rất nồng nhiệt, rộng lượng.",
    asc: "Khí chất nổi bật, đĩnh đạc, ấm áp và dễ thu hút ánh nhìn khi bước vào phòng.",
  },
  {
    id: "virgo",
    vi: "Xử Nữ",
    element: "earth",
    modality: "mutable",
    sun: "Tỉ mỉ, phân tích sắc sảo, đề cao sự hữu ích và hoàn thiện từng chi tiết nhỏ.",
    moon: "Bình yên nhất khi cuộc sống ngăn nắp, mọi kế hoạch rõ ràng và thiết thực.",
    asc: "Tác phong gọn gàng, lịch thiệp, quan sát tinh tường và tạo cảm giác rất chỉn chu.",
  },
  {
    id: "libra",
    vi: "Thiên Bình",
    element: "air",
    modality: "cardinal",
    sun: "Đề cao công bằng, hài hòa, gu thẩm mỹ đẹp và khả năng kết nối con người khéo léo.",
    moon: "Tìm kiếm sự cân bằng, lịch sự và thấu hiểu lẫn nhau để giữ tâm trí an nhiên.",
    asc: "Ấn tượng thanh lịch, dễ mến, biết lắng nghe và tạo bầu không khí dễ chịu.",
  },
  {
    id: "scorpio",
    vi: "Bọ Cạp",
    element: "water",
    modality: "fixed",
    sun: "Nội lực mạnh, sâu sắc, tập trung cao độ và luôn muốn chạm tới bản chất thật.",
    moon: "Cảm xúc sâu kín, trung thành tuyệt đối nhưng cần thời gian mới mở lòng hoàn toàn.",
    asc: "Phong thái điềm tĩnh, sắc sảo, có sức hút bí ẩn và khó bị tác động từ bên ngoài.",
  },
  {
    id: "sagittarius",
    vi: "Nhân Mã",
    element: "fire",
    modality: "mutable",
    sun: "Phóng khoáng, lạc quan, yêu tự do khám phá và luôn hướng tới tầm nhìn rộng mở.",
    moon: "Nhẹ nhõm nhất khi có không gian tự do, được đi xa hoặc học hỏi tri thức mới.",
    asc: "Vẻ ngoài cởi mở, chân thành, hài hước và tràn đầy tinh thần phiêu lưu.",
  },
  {
    id: "capricorn",
    vi: "Ma Kết",
    element: "earth",
    modality: "cardinal",
    sun: "Kỷ luật, tham vọng thực tế, kiên trì bền bỉ và coi trọng uy tín lâu dài.",
    moon: "Cảm xúc điềm tĩnh, tự lập, quen gánh vác trách nhiệm và thể hiện yêu thương qua hành động.",
    asc: "Phong thái chững chạc, chuyên nghiệp, nghiêm túc và đáng tin ngay từ ánh nhìn đầu.",
  },
  {
    id: "aquarius",
    vi: "Bảo Bình",
    element: "air",
    modality: "fixed",
    sun: "Độc đáo, tư duy cấp tiến, yêu tự do trí tuệ và quan tâm đến lợi ích chung.",
    moon: "Cần tôn trọng sự khác biệt và đôi khi lùi ra quan sát cảm xúc một cách khách quan.",
    asc: "Ấn tượng hiện đại, thú vị, độc lập và không dễ hòa tan theo số đông.",
  },
  {
    id: "pisces",
    vi: "Song Ngư",
    element: "water",
    modality: "mutable",
    sun: "Nhạy cảm, giàu trí tưởng tượng, nhân hậu và kết nối sâu sắc với nghệ thuật, trực giác.",
    moon: "Mơ mộng, giàu lòng trắc ẩn; dễ hấp thu cảm xúc xung quanh nên cần thời gian nghỉ tĩnh.",
    asc: "Vẻ ngoài hiền hòa, mềm mại, tinh tế và dễ khơi gợi thiện cảm tự nhiên.",
  },
];

const HOUSES = [
  {
    no: 1,
    title: "Bản thân & Ngoại hình",
    desc: "Cánh cửa đầu tiên người khác nhìn thấy ở bạn: thần thái, vóc dáng, cách bước vào phòng và phản xạ tự nhiên trước cuộc sống. Cung nằm ở đỉnh Nhà 1 chính là Cung Mọc (ASC), quyết định ấn tượng ban đầu rất mạnh.",
    tip: "Nuôi dưỡng sự tự tin thật sự bên trong sẽ khiến khí chất Nhà 1 tỏa sáng tự nhiên hơn bất kỳ lớp vỏ nào.",
  },
  {
    no: 2,
    title: "Tiền bạc & Giá trị",
    desc: "Phản ánh cách bạn kiếm tiền, giữ tiền và xây dựng cảm giác an toàn vật chất. Sâu hơn nữa, Nhà 2 còn cho thấy bạn đang định giá bản thân và năng lực của mình ở mức nào.",
    tip: "Tiền bạc bền vững nhất khi đến từ đúng thế mạnh mà bạn trân trọng và rèn luyện mỗi ngày.",
  },
  {
    no: 3,
    title: "Giao tiếp & Học hỏi",
    desc: "Cai quản tư duy hằng ngày, cách nói chuyện, viết lách, tiếp nhận tin tức nhanh và mối quan hệ với anh chị em, bạn bè gần gũi quanh mình. Đây cũng là nơi thể hiện sự tò mò và khả năng kết nối linh hoạt.",
    tip: "Lắng nghe chậm lại một nhịp giúp thông điệp của bạn chạm đúng lòng người hơn.",
  },
  {
    no: 4,
    title: "Gia đình & Cội nguồn",
    desc: "Nhà này gắn với tổ ấm, tuổi thơ, ký ức gia đình và điều khiến tâm hồn bạn thật sự thấy yên bình khi đóng cửa lại sau một ngày dài.",
    tip: "Dù đi xa đến đâu, giữ cho mình một góc nghỉ ngơi ấm áp luôn là nguồn nạp lại nội lực tốt nhất.",
  },
  {
    no: 5,
    title: "Sáng tạo & Tình yêu",
    desc: "Khu vườn của niềm vui thuần khiết: tình yêu lãng mạn, sở thích đam mê, nghệ thuật, con cái và cách bạn tỏa sáng khi được làm điều mình thích mà không bị áp lực phán xét.",
    tip: "Dành ít nhất một khoảng thời gian mỗi tuần cho điều khiến bạn thấy vui chẳng vì mục đích gì.",
  },
  {
    no: 6,
    title: "Công việc & Sức khỏe",
    desc: "Nhịp sống hằng ngày, kỷ luật cá nhân, chất lượng giấc ngủ và thái độ phục vụ trong công việc. Những thói quen nhỏ lặp lại ở Nhà 6 sẽ âm thầm quyết định sức bền dài hạn của bạn.",
    tip: "Chăm sóc sức khỏe thể chất đều đặn chính là cách đầu tư sinh lời cao nhất cho sự nghiệp.",
  },
  {
    no: 7,
    title: "Đối tác & Hôn nhân",
    desc: "Tấm gương đối diện với bản thân bạn: người bạn đời, mối quan hệ cam kết lâu dài và đối tác làm ăn. Những nét tính cách bạn thu hút ở người khác thường phản chiếu bài học bạn cần cân bằng.",
    tip: "Sự tôn trọng và giao tiếp thẳng thắn luôn là nền tảng bền chặt nhất của mọi sự đồng hành.",
  },
  {
    no: 8,
    title: "Chiều sâu & Chuyển hóa",
    desc: "Cai quản những điều sâu kín và mạnh mẽ: tài chính chung, thừa kế, tâm lý tiềm thức, sự gắn bó sâu sắc và khả năng đứng dậy trưởng thành hơn sau biến cố lớn.",
    tip: "Học cách tin tưởng đúng người và buông bỏ kiểm soát giúp bạn nhẹ nhõm hơn trước thay đổi.",
  },
  {
    no: 9,
    title: "Tri thức & Viễn du",
    desc: "Chân trời mở rộng: triết lý sống, học vấn cao, ngoại ngữ, niềm tin tâm linh và những chuyến đi xa làm thay đổi thế giới quan. Nơi thôi thúc bạn hỏi về ý nghĩa lớn hơn của cuộc đời.",
    tip: "Mỗi cuốn sách sâu hoặc hành trình mới đều giúp góc nhìn của bạn thêm rộng mở và bình tĩnh.",
  },
  {
    no: 10,
    title: "Sự nghiệp & Danh tiếng",
    desc: "Đỉnh cao xã hội của bản đồ sao: tham vọng dài hạn, vai trò chuyên môn, uy tín cá nhân và dấu ấn bạn muốn để lại cho cộng đồng qua công việc.",
    tip: "Thành tựu đi xa nhất khi danh tiếng bên ngoài đi cùng sự tử tế và nhất quán bên trong.",
  },
  {
    no: 11,
    title: "Cộng đồng & Ước mơ",
    desc: "Mạng lưới bạn bè cùng tần số, đội nhóm, cộng đồng và những hoài bão hướng tới tương lai. Nhà 11 cho thấy bạn kết nối và đóng góp giá trị thế nào trong một tập thể rộng lớn.",
    tip: "Ở cạnh những người cùng hệ giá trị sẽ giúp ước mơ dài hạn của bạn rút ngắn nửa chặng đường.",
  },
  {
    no: 12,
    title: "Nội tâm & Tiềm thức",
    desc: "Cõi lặng thầm sau cùng: trực giác, giấc mơ, nghệ thuật tinh tế, sự chữa lành và những góc khuất bạn thường giữ riêng cho mình. Đây là nơi khép lại chu kỳ cũ trước khi mở sang khởi đầu mới.",
    tip: "Cho phép bản thân nghỉ ngơi tĩnh lặng định kỳ để gột rửa mệt mỏi vô hình tích tụ.",
  },
];

const PLANET_META = [
  {
    key: "sun",
    name: "Mặt Trời",
    role: "Bản ngã & mục tiêu sống",
    color: "var(--gold)",
    desc: "Đại diện cho cốt lõi con người bạn, nguồn năng lượng sống và điều khiến bạn cảm thấy tự hào khi là chính mình. Cung chứa Mặt Trời cho biết con đường bạn muốn tỏa sáng và trưởng thành.",
    tip: "Hỏi bản thân: việc gì khiến bạn càng làm càng thấy tràn đầy sinh khí?",
  },
  {
    key: "moon",
    name: "Mặt Trăng",
    role: "Cảm xúc & nhu cầu an toàn",
    color: "var(--air)",
    desc: "Phản ánh thế giới nội tâm khi không còn lớp mặt nạ xã hội: cách bạn buồn, vui, phản xạ bản năng và điều bạn cần để thật sự thấy được yêu thương, che chở.",
    tip: "Hiểu Mặt Trăng giúp bạn biết cách tự xoa dịu chính mình trước khi mong người khác hiểu.",
  },
  {
    key: "mercury",
    name: "Sao Thủy",
    role: "Tư duy & cách giao tiếp",
    color: "var(--earth)",
    desc: "Chi phối tốc độ suy nghĩ, cách học hỏi, viết lách, nói chuyện và xử lý thông tin hằng ngày. Nó cho thấy bạn kết nối ý tưởng nhanh đến đâu và dễ hiểu lầm ở điểm nào.",
    tip: "Viết ra suy nghĩ trước cuộc trao đổi quan trọng giúp phát huy tối đa sức mạnh Sao Thủy.",
  },
  {
    key: "venus",
    name: "Sao Kim",
    role: "Tình yêu & gu thẩm mỹ",
    color: "var(--rose)",
    desc: "Tiết lộ ngôn ngữ yêu thương của bạn, kiểu người dễ thu hút bạn, cách bạn tận hưởng niềm vui, cái đẹp cũng như thái độ tự nhiên với tiền bạc.",
    tip: "Chăm chút không gian sống đẹp mắt và dịu dàng sẽ nuôi dưỡng năng lượng tích cực mỗi ngày.",
  },
  {
    key: "mars",
    name: "Sao Hỏa",
    role: "Động lực & cách hành động",
    color: "var(--fire)",
    desc: "Ngọn lửa bên trong bạn: cách bạn bắt tay theo đuổi mục tiêu, đối mặt áp lực, tranh luận và giải tỏa cơn giận khi mọi thứ không theo ý muốn.",
    tip: "Chuyển hóa năng lượng Sao Hỏa vào vận động và hành động cụ thể thay vì dồn nén.",
  },
  {
    key: "jupiter",
    name: "Sao Mộc",
    role: "May mắn & mở rộng tầm nhìn",
    color: "var(--gold)",
    desc: "Hành tinh của sự mở rộng, lạc quan, tri thức và cơ hội phát triển. Vị trí Sao Mộc chỉ ra lĩnh vực bạn dễ gặp thuận lợi khi dám tin tưởng và bước rộng hơn.",
    tip: "Biết ơn những cơ hội nhỏ sẽ mở đường cho những bước tiến lớn bền bỉ hơn.",
  },
  {
    key: "saturn",
    name: "Sao Thổ",
    role: "Kỷ luật & bài học trưởng thành",
    color: "var(--text-muted)",
    desc: "Người thầy nghiêm khắc nhưng công bằng: chỉ ra nơi bạn dễ thấy áp lực hoặc chậm rãi ở tuổi trẻ, nhưng khi kiên trì rèn luyện sẽ trở thành nền tảng vững chắc nhất.",
    tip: "Đừng vội nản ở điểm khó của Sao Thổ — thành quả ở đây thường bền vững cả đời.",
  },
  {
    key: "uranus",
    name: "Thiên Vương",
    role: "Đột phá & sự độc đáo",
    color: "var(--water)",
    desc: "Đại diện cho tinh thần tự do, sáng tạo khác biệt và những bước ngoặt bất ngờ giúp bạn thoát khỏi khuôn mẫu cũ. Là dấu ấn thế hệ nhưng càng rõ nét khi ở cung Nhà nổi bật.",
    tip: "Giữ nét riêng độc đáo của bạn nhưng vẫn neo vào thực tế để ý tưởng đi xa.",
  },
  {
    key: "neptune",
    name: "Hải Vương",
    role: "Trực giác & trí tưởng tượng",
    color: "var(--accent)",
    desc: "Cai quản thế giới mơ mộng, cảm hứng nghệ thuật, lòng trắc ẩn và trực giác tinh tế. Nó làm mềm ranh giới lý trí nhưng cũng nhắc bạn tránh nhìn mọi việc qua lăng kính quá lý tưởng.",
    tip: "Nuôi dưỡng cảm hứng sáng tạo đi kèm kiểm chứng thực tế để không bị thất vọng.",
  },
  {
    key: "pluto",
    name: "Diêm Vương",
    role: "Chuyển hóa & nội lực sâu",
    color: "var(--violet)",
    desc: "Biểu trưng cho sức mạnh tái sinh, khả năng nhìn xuyên thấu vấn đề và nội lực phi thường khi vượt qua thay đổi lớn. Nơi bạn buông bỏ cái cũ để trở nên bản lĩnh hơn.",
    tip: "Đón nhận thay đổi như một lần nâng cấp nội lực thay vì níu giữ điều đã hết thời.",
  },
];

/* Tailored domain-specific traits per zodiac sign to produce authentic Planet-in-Sign & House-in-Sign readings */
const SIGN_STYLE = {
  aries: {
    adj: "chủ động, thẳng thắn và giàu nhiệt huyết",
    mind: "suy nghĩ nhanh, phản ứng trực diện và thích đi thẳng vào trọng tâm vấn đề",
    love: "yêu mãnh liệt, chủ động bày tỏ và bị thu hút bởi sự tự tin, chân thật",
    action:
      "hành động dứt khoát, ưa khởi xướng nhanh và không thích chờ đợi quá lâu",
    growth:
      "dám thử sức tiên phong, tự tạo cơ hội thay vì đi theo lối mòn sẵn có",
    lesson: "kiểm soát sự nóng vội và rèn sự bền bỉ ở những chặng đường dài",
    spark: "phá cách táo bạo, thích mở đường mới bằng chính bản lĩnh cá nhân",
    dream:
      "nuôi dưỡng những lý tưởng sôi nổi và trực giác mách bảo hành động ngay",
    power: "tái sinh nội lực qua thử thách lớn và ý chí chiến thắng mạnh mẽ",
    houseStyle: "năng động, trực diện và luôn muốn tự mình cầm lái",
    houseTip: "tránh quyết định quá vội vàng trước khi lắng nghe đủ thông tin",
  },
  taurus: {
    adj: "điềm đạm, thực tế và bền bỉ",
    mind: "tư duy chắc chắn, cần thời gian kiểm chứng rõ ràng rồi mới tin tưởng",
    love: "yêu thủy chung, dịu dàng và thể hiện tình cảm qua sự chăm sóc thiết thực",
    action: "hành động chậm mà chắc, kiên nhẫn theo đuổi mục tiêu đến cùng",
    growth:
      "tích lũy bền vững, biết tận dụng giá trị thực và sự kiên định lâu dài",
    lesson:
      "học cách linh hoạt hơn khi hoàn cảnh đổi khác và tránh bám chặt nếp cũ",
    spark: "đổi mới theo hướng bền vững, tinh tế hóa vật chất và giá trị sống",
    dream:
      "kết nối cảm hứng qua nghệ thuật, thiên nhiên và sự bình yên hữu hình",
    power:
      "chuyển hóa sâu sắc qua cách định nghĩa lại sự an toàn và giá trị tự thân",
    houseStyle: "ổn định, thực tế và hướng tới giá trị lâu dài",
    houseTip: "mạnh dạn đón nhận thay đổi mới khi cách cũ không còn hiệu quả",
  },
  gemini: {
    adj: "linh hoạt, tò mò và hoạt ngôn",
    mind: "đầu óc nhanh nhạy, đa nhiệm tốt và tiếp thu ý tưởng mới rất nhanh",
    love: "cần sự đồng điệu trí tuệ, những cuộc trò chuyện thú vị và không gian tự do",
    action:
      "xoay xở khéo léo, giỏi làm nhiều đầu việc và kết nối thông tin hiệu quả",
    growth:
      "mở rộng cơ hội nhờ giao tiếp, học hỏi đa lĩnh vực và mạng lưới quen biết",
    lesson:
      "tập trung sâu vào một mục tiêu chính thay vì phân tán năng lượng quá nhiều",
    spark: "sáng tạo qua ngôn từ, truyền thông, công nghệ và góc nhìn đa chiều",
    dream:
      "giàu trí tưởng tượng linh động, dễ chạm cảm hứng từ sách vở và câu chuyện",
    power:
      "chuyển hóa mạnh mẽ qua sức mạnh của tư duy, câu chữ và sự thấu hiểu",
    houseStyle: "linh hoạt, hiếu kỳ và giàu sự trao đổi, kết nối",
    houseTip: "chọn lọc ưu tiên rõ ràng để tránh bị quá tải thông tin",
  },
  cancer: {
    adj: "nhạy cảm, ấm áp và giàu sự chở che",
    mind: "suy nghĩ gắn chặt với cảm xúc, trí nhớ tinh tế và rất biết lắng nghe",
    love: "yêu sâu sắc, chu đáo, trân trọng cảm giác gia đình và sự an toàn lâu dài",
    action:
      "hành động bằng trực giác và luôn ưu tiên bảo vệ những người mình thương",
    growth:
      "phát triển thuận lợi qua sự tận tâm, chăm sóc và kết nối tình cảm chân thành",
    lesson:
      "giữ ranh giới cảm xúc lành mạnh để không tự ôm nỗi lo của người khác",
    spark: "làm mới khái niệm tổ ấm, giá trị gia đình và sự chăm sóc tinh thần",
    dream:
      "trực giác cảm xúc rất sâu, dễ thấu hiểu nỗi niềm chưa nói thành lời",
    power:
      "hồi phục bền bỉ từ bên trong và trưởng thành qua những gắn bó sâu sắc",
    houseStyle: "ấm áp, giàu tình cảm và đề cao sự an toàn nội tâm",
    houseTip: "chia sẻ cảm xúc thành lời thay vì im lặng tự giữ trong lòng",
  },
  leo: {
    adj: "tự tin, hào phóng và rạng rỡ",
    mind: "suy nghĩ phóng khoáng, thích nhìn bức tranh lớn và diễn đạt đầy sức sống",
    love: "yêu nồng nhiệt, lãng mạn, hào phóng và mong được người thương trân trọng",
    action:
      "hành động bằng đam mê, bản lĩnh và tinh thần muốn tạo dấu ấn riêng",
    growth:
      "thu hút may mắn khi dám bước ra thể hiện tài năng và sáng tạo tự nhiên",
    lesson:
      "lắng nghe khiêm tốn và đặt cái tôi sang một bên khi phối hợp cùng tập thể",
    spark:
      "đột phá trong nghệ thuật, biểu diễn và cách thể hiện cá tính độc bản",
    dream:
      "lãng mạn, giàu lý tưởng đẹp và tràn đầy cảm hứng sáng tạo nghệ thuật",
    power: "tỏa sáng nội lực bền bỉ sau khi học cách làm chủ lòng tự trọng",
    houseStyle: "tự tin, sáng tạo và muốn để lại dấu ấn riêng biệt",
    houseTip: "cân bằng giữa sự tỏa sáng cá nhân và lắng nghe người đồng hành",
  },
  virgo: {
    adj: "tỉ mỉ, sắc sảo và thực tế",
    mind: "phân tích logic mạch lạc, để ý chi tiết tinh vi và giải quyết vấn đề gọn gàng",
    love: "thể hiện yêu thương qua sự quan tâm nhỏ bé, chỉn chu và hành động thiết thực",
    action:
      "làm việc có quy trình, kỷ luật cao và luôn cố gắng tối ưu hiệu quả",
    growth:
      "mở rộng nhờ chuyên môn sâu, tính chuẩn xác và thái độ làm việc tận tâm",
    lesson:
      "bớt khắt khe với bản thân và chấp nhận rằng sự hoàn hảo không cần vội vàng",
    spark:
      "cải tiến thói quen, công nghệ sức khỏe và phương pháp làm việc thông minh",
    dream:
      "muốn biến lý tưởng cao đẹp thành những hành động tử tế, hữu ích mỗi ngày",
    power:
      "tái tạo mạnh mẽ nhờ kỷ luật tự rèn luyện và khả năng nhìn thấu bản chất",
    houseStyle: "ngăn nắp, chỉn chu và hướng đến hiệu quả thực tế",
    houseTip: "thả lỏng bớt kỳ vọng quá cao để mọi việc vận hành nhẹ nhàng hơn",
  },
  libra: {
    adj: "thanh lịch, hài hòa và khéo léo",
    mind: "cân nhắc nhiều góc nhìn trước khi kết luận, giao tiếp lịch thiệp và công tâm",
    love: "yêu tinh tế, lãng mạn, đề cao sự tôn trọng, bình đẳng và thẩm mỹ chung",
    action:
      "ưu tiên giải pháp hòa bình, hợp tác ăn ý và giữ nhịp cân bằng cho các bên",
    growth:
      "gặp thuận lợi qua đối tác, nghệ thuật, ngoại giao và sự công bằng minh bạch",
    lesson:
      "học cách dứt khoát chọn lựa thay vì chần chừ quá lâu vì sợ mất lòng",
    spark:
      "đổi mới cách con người kết nối, hợp tác và cảm nhận vẻ đẹp hiện đại",
    dream:
      "trực giác hướng về sự hòa hợp, cái đẹp dịu dàng và lý tưởng công bằng",
    power: "chuyển hóa sâu sắc qua các mối quan hệ đối tác và bài học cân bằng",
    houseStyle: "hài hòa, thẩm mỹ và gắn liền với sự hợp tác công bằng",
    houseTip:
      "quyết đoán hơn khi đứng trước lựa chọn quan trọng của riêng mình",
  },
  scorpio: {
    adj: "sâu sắc, quyết liệt và kín đáo",
    mind: "quan sát xuyên thấu bề mặt, suy tư có chiều sâu và khó bị đánh lạc hướng",
    love: "yêu chân thành, mãnh liệt và đề cao sự tin cậy, chung thủy tuyệt đối",
    action:
      "hành động tập trung cao độ, bền bỉ ngầm và dứt khoát khi đã quyết định",
    growth:
      "mạnh lên rõ rệt khi dám đối diện sự thật và khai mở sức mạnh tâm lý",
    lesson:
      "học cách buông nhẹ nhu cầu kiểm soát và mở lòng tin tưởng đúng người",
    spark: "phá bỏ giới hạn tâm lý cũ, chạm tới chiều sâu ít ai dám khám phá",
    dream: "trực giác sắc bén, giàu chiều sâu nội tâm và sự đồng cảm mãnh liệt",
    power:
      "sức mạnh tái sinh phi thường, càng qua thử thách lớn càng vững vàng",
    houseStyle: "sâu sắc, kín đáo và mang sức mạnh chuyển hóa cao",
    houseTip: "chia sẻ thẳng thắn thay vì giữ nghi ngờ trong lòng quá lâu",
  },
  sagittarius: {
    adj: "phóng khoáng, lạc quan và ham khám phá",
    mind: "tư duy cởi mở, hướng tới triết lý lớn và học nhanh qua trải nghiệm thực tế",
    love: "yêu tự nhiên, vui vẻ và cần người bạn đời cùng tôn trọng sự tự do, mở mang",
    action:
      "hành động theo lý tưởng lớn, thích thử hướng mới và không ngại đi xa",
    growth:
      "may mắn đến từ việc học lên cao, ngoại ngữ, du lịch và tầm nhìn rộng mở",
    lesson:
      "bám sát chi tiết thực tế để biến lý tưởng đẹp thành kết quả cầm nắm được",
    spark:
      "mở rộng biên giới tư tưởng, văn hóa và tri thức vượt khung quen thuộc",
    dream:
      "giàu niềm tin nhân văn, hướng về chân trời rộng lớn và ý nghĩa cuộc sống",
    power: "lột xác mạnh mẽ khi thay đổi niềm tin cũ và mở rộng thế giới quan",
    houseStyle: "rộng mở, lạc quan và luôn hướng tới chân trời mới",
    houseTip: "kiên nhẫn hoàn thiện từng bước nhỏ để lý tưởng không bị dang dở",
  },
  capricorn: {
    adj: "kỷ luật, chín chắn và thực tế",
    mind: "suy nghĩ có chiến lược, nhìn xa thực tế và coi trọng tính khả thi lâu dài",
    love: "tình cảm sâu nặng, nghiêm túc, thể hiện qua sự cam kết và che chở bền bỉ",
    action:
      "làm việc kiên trì, có mục tiêu rõ ràng và chịu áp lực rất vững vàng",
    growth:
      "thành công đến vững chắc nhờ nỗ lực bền bỉ, uy tín và quản trị bài bản",
    lesson:
      "dành thời gian tận hưởng hiện tại thay vì chỉ đo giá trị bằng thành tích",
    spark: "cách tân những cấu trúc, nghề nghiệp và chuẩn mực truyền thống",
    dream: "biến ước mơ thành kế hoạch có kỷ luật để đứng vững trong đời thực",
    power:
      "chuyển hóa mạnh qua vai trò lãnh đạo, trách nhiệm và thành tựu lâu dài",
    houseStyle: "nghiêm túc, bài bản và xây dựng nền móng vững chắc",
    houseTip: "cho phép bản thân nghỉ ngơi và linh hoạt hơn khi cần thiết",
  },
  aquarius: {
    adj: "độc đáo, cấp tiến và độc lập tư duy",
    mind: "tư duy sáng tạo, khác biệt, nhạy với công nghệ và xu hướng tương lai",
    love: "cần một tình yêu bình đẳng, tôn trọng cá tính riêng và đồng điệu như tri kỷ",
    action:
      "hành động theo cách riêng, ủng hộ tinh thần đội nhóm và đổi mới cộng đồng",
    growth:
      "phát triển mạnh qua sáng tạo, mạng lưới cộng đồng và công nghệ mới",
    lesson:
      "biến ý tưởng độc đáo thành cấu trúc thực tế thay vì chỉ dừng ở lý thuyết",
    spark:
      "tự do bứt phá, đi trước thời đại và kết nối giá trị cho tập thể rộng lớn",
    dream:
      "lý tưởng nhân văn hướng tới tương lai văn minh và sự tự do tinh thần",
    power:
      "thay đổi sâu sắc cách mình đóng góp cho cộng đồng và xu thế thời đại",
    houseStyle: "độc lập, hiện đại và mang tinh thần đổi mới khác biệt",
    houseTip: "giữ sự kết nối ấm áp với cảm xúc cá nhân bên cạnh lý tưởng lớn",
  },
  pisces: {
    adj: "nhân hậu, mơ mộng và giàu trực giác",
    mind: "tiếp nhận thông tin bằng trực giác, giàu hình ảnh sáng tạo và lòng thấu cảm",
    love: "yêu dịu dàng, lãng mạn, sẵn sàng bao dung và gắn kết sâu về tinh thần",
    action:
      "hành động uyển chuyển theo cảm hứng và dễ chạm tới trái tim người khác",
    growth:
      "may mắn đến từ sự tử tế, nghệ thuật, chữa lành và niềm tin vào điều lành",
    lesson:
      "giữ ranh giới rõ ràng và kiểm chứng thực tế để không bị cuốn theo ảo mộng",
    spark:
      "khơi nguồn cảm hứng sáng tạo mềm mại, nghệ thuật và chữa lành tinh thần",
    dream: "trực giác nghệ thuật và khả năng đồng cảm cực kỳ sâu lắng, tinh tế",
    power:
      "trưởng thành qua lòng vị tha, sự buông bỏ nhẹ nhàng và chiều sâu tâm hồn",
    houseStyle: "mềm mại, giàu cảm hứng và kết nối sâu với trực giác",
    houseTip:
      "đặt thêm neo thực tế rõ ràng để biến cảm hứng thành kết quả cụ thể",
  },
};

function getPlanetInSignText(planetKey, sign) {
  const s = SIGN_STYLE[sign.id];
  const map = {
    sun: `Bản ngã của bạn mang sắc thái ${s.adj}. Bạn tỏa sáng rõ rệt nhất khi được sống đúng với năng lượng ${sign.vi} — chủ động khẳng định dấu ấn riêng và giữ sự nhất quán với giá trị cốt lõi.`,
    moon: `Thế giới cảm xúc của bạn vận hành theo cách ${s.adj}. Khi áp lực hoặc mỏi mệt, bạn dễ tìm lại bình yên qua những điều quen thuộc, chân thành đúng tinh thần ${sign.vi}.`,
    mercury: `Tại ${sign.vi}, tư duy và cách giao tiếp của bạn có nét ${s.mind}. Đây là lợi thế giúp bạn diễn đạt đúng phong cách riêng trong học tập lẫn công việc hằng ngày.`,
    venus: `Trong tình yêu và gu thẩm mỹ, bạn ${s.love}. Năng lượng ${sign.vi} cũng ảnh hưởng trực tiếp tới cách bạn tận hưởng cái đẹp và tạo cảm giác hài lòng về tài chính.`,
    mars: `Nguồn động lực và cách theo đuổi mục tiêu của bạn thể hiện qua việc ${s.action}. Khi biết điều tiết nhịp năng lượng ${sign.vi}, bạn sẽ biến sức bật thành kết quả rất bền.`,
    jupiter: `Ở ${sign.vi}, cơ hội và sự may mắn mở ra khi bạn ${s.growth}. Đây là khu vực bạn dễ tiến nhanh nếu giữ tinh thần lạc quan đi kèm sự chuẩn bị thực tế.`,
    saturn: `Sao Thổ tại ${sign.vi} đặt ra bài học rèn luyện: ${s.lesson}. Càng kiên trì kỷ luật ở lĩnh vực này, về lâu dài nó càng trở thành điểm tựa vững chắc nhất của bạn.`,
    uranus: `Dấu ấn đột phá của bạn ở ${sign.vi} nghiêng về việc ${s.spark}. Năng lượng này tạo nên nét riêng khó hòa lẫn trong thế hệ và mở ra những bước ngoặt bất ngờ.`,
    neptune: `Khi Hải Vương nằm ở ${sign.vi}, bạn ${s.dream}. Hãy kết hợp trực giác tinh tế này với thực tế rõ ràng để cảm hứng luôn dẫn đường đúng hướng.`,
    pluto: `Diêm Vương tại ${sign.vi} cho thấy bạn ${s.power}. Đây là vùng nội lực sâu kín giúp bạn lột xác bản lĩnh hơn sau những cột mốc thay đổi lớn.`,
  };
  return map[planetKey] || "";
}

function getHouseInSignText(houseNo, sign) {
  const s = SIGN_STYLE[sign.id];
  const areas = {
    1: "Khí chất và ấn tượng ban đầu bạn tạo ra",
    2: "Cách kiếm tiền, giữ tài sản và cảm nhận giá trị bản thân",
    3: "Tư duy hằng ngày, giao tiếp và cách tiếp thu tri thức",
    4: "Không khí tổ ấm, cội nguồn và nhu cầu an toàn nội tâm",
    5: "Tình yêu lãng mạn, sở thích đam mê và sức sáng tạo",
    6: "Thói quen sinh hoạt, kỷ luật công việc và chăm sóc sức khỏe",
    7: "Phong cách hợp tác, chọn bạn đời và mối quan hệ cam kết",
    8: "Tài chính chung, tâm lý sâu kín và sức mạnh hồi phục",
    9: "Triết lý sống, học vấn cao và những hành trình mở mang",
    10: "Định hướng sự nghiệp, uy tín xã hội và mục tiêu dài hạn",
    11: "Cách kết bạn, hoạt động cộng đồng và ước mơ tương lai",
    12: "Thế giới nội tâm ẩn sâu, trực giác và nhu cầu chữa lành",
  };
  return `${areas[houseNo]} mang màu sắc ${s.houseStyle} của ${sign.vi}. Lời khuyên cho nhà này là ${s.houseTip}.`;
}

const ASPECT_GUIDE = [
  {
    deg: 0,
    name: "Trùng tụ",
    color: "var(--gold)",
    short: "Hòa làm một — năng lượng hai hành tinh khuếch đại lẫn nhau.",
  },
  {
    deg: 60,
    name: "Lục hợp",
    color: "var(--air)",
    short: "Cơ hội mở — hai yếu tố dễ hỗ trợ nhau khi bạn chủ động.",
  },
  {
    deg: 90,
    name: "Vuông góc",
    color: "var(--fire)",
    short: "Lực ma sát — tạo áp lực nhưng thúc đẩy bạn hành động trưởng thành.",
  },
  {
    deg: 120,
    name: "Tam hợp",
    color: "var(--earth)",
    short: "Dòng chảy thuận — tài năng phối hợp tự nhiên, ít gặp trở ngại.",
  },
  {
    deg: 180,
    name: "Đối góc",
    color: "var(--fire)",
    short: "Gương soi — hai thái cực cần học cách dung hòa và cân bằng.",
  },
];

function getAspectText(as) {
  const domain = {
    sun: "bản ngã và mục tiêu sống",
    moon: "cảm xúc và nhu cầu an toàn",
    mercury: "cách tư duy và giao tiếp",
    venus: "tình yêu và gu thẩm mỹ",
    mars: "động lực và cách hành động",
    jupiter: "cơ hội và tầm nhìn mở rộng",
    saturn: "kỷ luật và bài học trưởng thành",
    uranus: "tinh thần đổi mới, khác biệt",
    neptune: "trực giác và trí tưởng tượng",
    pluto: "nội lực chuyển hóa sâu sắc",
  };
  const aD = domain[as.a.key] || as.a.name;
  const bD = domain[as.b.key] || as.b.name;
  const templates = {
    0: `Năng lượng giữa ${aD} và ${bD} hòa quyện làm một, khiến cả hai nét tính cách này biểu hiện rất đậm và đồng thời trong cuộc sống của bạn.`,
    60: `Tạo cơ hội thuận lợi để ${aD} hỗ trợ ${bD}. Khi bạn chủ động kết hợp, đây sẽ là một lợi thế mềm rất đáng giá.`,
    90: `Giữa ${aD} và ${bD} dễ nảy sinh giằng co nhỏ buộc bạn phải điều chỉnh nhịp sống — nhưng chính lực đẩy này giúp bạn bứt phá và trưởng thành rõ rệt.`,
    120: `${aD.charAt(0).toUpperCase() + aD.slice(1)} và ${bD} phối hợp vô cùng ăn ý, tạo nên dòng chảy năng khiếu tự nhiên và dễ dàng đạt trạng thái thoải mái.`,
    180: `Hai cực ${aD} và ${bD} soi chiếu trực diện nhau. Bài học đẹp nhất là lắng nghe cả hai phía để tìm điểm cân bằng vững vàng thay vì nghiêng hẳn về một bên.`,
  };
  return templates[as.deg] || "";
}

const rad = (d) => (d * Math.PI) / 180;
function arcWedgePath(cx, cy, rOuter, rInner, a1Deg, a2Deg) {
  const a1 = rad(a1Deg),
    a2 = rad(a2Deg);
  const x1o = cx + rOuter * Math.cos(a1),
    y1o = cy - rOuter * Math.sin(a1);
  const x2o = cx + rOuter * Math.cos(a2),
    y2o = cy - rOuter * Math.sin(a2);
  const x2i = cx + rInner * Math.cos(a2),
    y2i = cy - rInner * Math.sin(a2);
  const x1i = cx + rInner * Math.cos(a1),
    y1i = cy - rInner * Math.sin(a1);
  return `M${x1o.toFixed(1)},${y1o.toFixed(1)} A${rOuter},${rOuter} 0 0,0 ${x2o.toFixed(1)},${y2o.toFixed(1)} L${x2i.toFixed(1)},${y2i.toFixed(1)} A${rInner},${rInner} 0 0,1 ${x1i.toFixed(1)},${y1i.toFixed(1)} Z`;
}

// Keep the ascendant on the left. House 1 begins at the start of its sign.
function renderWheelSvg(chart) {
  const cx = 180,
    cy = 180;
  const rOuter = 166,
    rTicks = 158,
    rSignInner = 128,
    rHouseInner = 108,
    rPlanetRing = 88,
    rAspect = 64;
  const ascOffset = chart.asc;
  const lonToAngle = (lon) => 180 + (lon - ascOffset);
  const toXY = (lon, r) => {
    const a = rad(lonToAngle(lon));
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  };
  const elemColor = {
    fire: "var(--fire)",
    earth: "var(--earth)",
    air: "var(--air)",
    water: "var(--water)",
  };
  const elemFill = {
    fire: "rgba(190, 70, 51, 0.085)",
    earth: "rgba(78, 117, 64, 0.085)",
    air: "rgba(63, 106, 178, 0.085)",
    water: "rgba(34, 121, 135, 0.085)",
  };

  // Fine degree tick marks around outer bezel (every 5°)
  let ticks = "";
  for (let dg = 0; dg < 360; dg += 5) {
    const isMajor = dg % 30 === 0;
    const isMid = dg % 10 === 0;
    const rStart = isMajor ? rOuter : isMid ? rTicks + 4 : rTicks + 6;
    const rEnd = rTicks;
    const [x1, y1] = toXY(dg, rStart);
    const [x2, y2] = toXY(dg, rEnd);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? "var(--border-strong)" : "var(--border-soft)"}" stroke-width="${isMajor ? "1.1" : "0.65"}"/>`;
  }

  // 12 Zodiac Sign sectors with subtle element tint + crisp vector SVG glyphs
  const signSectors = SIGNS.map((s, idx) => {
    const startLon = idx * 30;
    const endLon = startLon + 30;
    const a1 = lonToAngle(startLon);
    const a2 = lonToAngle(endLon);
    const dPath = arcWedgePath(cx, cy, rTicks, rSignInner, a1, a2);
    const [x1, y1] = toXY(startLon, rTicks);
    const [x2, y2] = toXY(startLon, rSignInner);
    const [gx, gy] = toXY(startLon + 15, (rTicks + rSignInner) / 2);
    return `
          <path d="${dPath}" fill="${elemFill[s.element]}" stroke="none"/>
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.95"/>
          <g class="symbol" transform="translate(${(gx - 9).toFixed(1)}, ${(gy - 9).toFixed(1)}) scale(0.75)" style="color:${elemColor[s.element]};">
            ${ZODIAC_SVG_PATHS[s.id]}
          </g>
        `;
  }).join("");

  // 12 Houses ring
  const housesSvg = Array.from({ length: 12 })
    .map((_, i) => {
      const hStart = ((chart.ascSignIdx + i) % 12) * 30;
      const [x1, y1] = toXY(hStart, rSignInner);
      const [x2, y2] = toXY(hStart, rHouseInner);
      const [hx, hy] = toXY(hStart + 15, (rSignInner + rHouseInner) / 2);
      return `
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-soft)" stroke-width="0.85"/>
          <text x="${hx.toFixed(1)}" y="${(hy + 3).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="600" fill="var(--text-muted)">${i + 1}</text>
        `;
    })
    .join("");

  // Delicate aspect web inside center
  const aspectLines = chart.aspects
    .map((as) => {
      const [x1, y1] = toXY(as.a.lon, rAspect);
      const [x2, y2] = toXY(as.b.lon, rAspect);
      return `
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${as.color}" stroke-width="1" stroke-opacity="0.52" ${as.deg === 90 || as.deg === 180 ? 'stroke-dasharray="3 2"' : ""}/>
          <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="1.8" fill="${as.color}" opacity="0.8"/>
          <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="1.8" fill="${as.color}" opacity="0.8"/>
        `;
    })
    .join("");

  // Planet medallions with crisp SVG planet glyphs (smart radial separation)
  const sortedP = [...chart.planets].sort((a, b) => a.lon - b.lon);
  const placed = [];
  const planetNodes = sortedP
    .map((p) => {
      // Keep the exact longitude at the end of the leader line. Find a
      // free label position for close conjunctions, including across 0°.
      let px, py;
      outer: for (const shift of [0, 14, -14, 28, -28, 42, -42, 56, -56]) {
        for (const r of [rPlanetRing, 65, 42, 19]) {
          [px, py] = toXY(p.lon + shift, r);
          if (placed.every(([x, y]) => Math.hypot(x - px, y - py) > 22))
            break outer;
        }
      }
      placed.push([px, py]);
      const [dx, dy] = toXY(p.lon, rHouseInner);
      return `
          <line x1="${dx.toFixed(1)}" y1="${dy.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.color}" stroke-width="0.65" opacity="0.45"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="10.5" fill="var(--bg-card)" stroke="${p.color}" stroke-width="1.3"/>
          <g class="planet" transform="translate(${(px - 6.6).toFixed(1)}, ${(py - 6.6).toFixed(1)}) scale(0.55)" style="color:${p.color};">
            ${PLANET_SVG_PATHS[p.key]}
          </g>
        `;
    })
    .join("");

  // MC axis line
  const [mcx1, mcy1] = toXY(chart.mc, rSignInner);
  const [mcx2, mcy2] = toXY(chart.mc, rAspect);
  const [mclx, mcly] = toXY(chart.mc, rOuter + 7);

  return `
        <svg viewBox="0 0 360 360" class="skyWheel" role="img" aria-label="Bánh xe bản đồ sao cá nhân với ký hiệu 12 cung và 10 hành tinh">
          <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="var(--wheel-bg)" stroke="var(--gold)" stroke-width="1.4" opacity="0.96"/>
          <circle cx="${cx}" cy="${cy}" r="${rTicks}" fill="none" stroke="var(--border-strong)" stroke-width="0.8"/>
          ${ticks}
          ${signSectors}
          <circle cx="${cx}" cy="${cy}" r="${rSignInner}" fill="none" stroke="var(--border-strong)" stroke-width="1.15"/>
          ${housesSvg}
          <circle cx="${cx}" cy="${cy}" r="${rHouseInner}" fill="var(--bg-card)" stroke="var(--border-soft)" stroke-width="0.9"/>
          <circle cx="${cx}" cy="${cy}" r="${rAspect}" fill="none" stroke="var(--border-strong)" stroke-width="0.75" stroke-dasharray="2.5 3"/>

          <line x1="${cx - rSignInner}" y1="${cy}" x2="${cx - rAspect}" y2="${cy}" stroke="var(--gold)" stroke-width="1.6"/>
          <line x1="${cx + rAspect}" y1="${cy}" x2="${cx + rSignInner}" y2="${cy}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
          <line x1="${mcx1.toFixed(1)}" y1="${mcy1.toFixed(1)}" x2="${mcx2.toFixed(1)}" y2="${mcy2.toFixed(1)}" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.85"/>
          <text x="8" y="${cy - 5}" font-size="8.2" font-weight="700" letter-spacing="0.06em" fill="var(--gold)">ASC</text>
          <text x="${mclx.toFixed(1)}" y="${(mcly + 3).toFixed(1)}" text-anchor="middle" font-size="7.6" font-weight="700" fill="var(--accent)">MC</text>

          ${aspectLines}
          ${planetNodes}
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--gold)" opacity="0.65"/>
        </svg>`;
}

export function skyReport({ planets: positions, aspects, rising, midheaven }) {
  const planets = positions.map((p, i) => ({
    ...PLANET_META[i],
    lon: p.longitude,
    sign: SIGNS[p.sign],
    degree: p.degree,
    house: p.house,
  }));
  const byPosition = new Map(positions.map((p, i) => [p, planets[i]]));
  const links = aspects.map(({ a, b, angle, orb }) => ({
    a: byPosition.get(a),
    b: byPosition.get(b),
    orb,
    ...ASPECT_GUIDE.find((g) => g.deg === angle),
  }));
  const chart = {
    planets,
    aspects: links,
    asc: rising.longitude,
    ascSignIdx: rising.sign,
    mc: midheaven.longitude,
  };

  chart.ascSign = SIGNS[rising.sign];
  chart.ascDeg = rising.degree;
  chart.elements = { fire: 0, earth: 0, air: 0, water: 0 };
  for (const sign of [...planets.map((p) => p.sign), chart.ascSign])
    chart.elements[sign.element]++;
  const sunP = chart.planets.find((p) => p.key === "sun");
  const moonP = chart.planets.find((p) => p.key === "moon");
  const totalPts = 11;
  const elemColor = {
    fire: "var(--fire)",
    earth: "var(--earth)",
    air: "var(--air)",
    water: "var(--water)",
  };

  return `
        <div class="space-y-3 reveal-up">

          <section class="surface-card px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="skyName text-[14.5px] font-bold" style="color: var(--text-primary);"></div>
              <div class="skyBirth text-[11px]" style="color: var(--text-muted);"></div>
            </div>
            <button id="btn-edit" type="button"
                    class="px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer"
                    style="background: var(--bg-card-soft); color: var(--text-primary); border: 1px solid var(--border-soft);">
              Đổi ngày giờ
            </button>
          </section>

          <section class="surface-card p-3.5 text-center">
            <div class="text-[10px] font-bold uppercase tracking-[0.16em] mb-1.5" style="color: var(--gold);">
              Bánh xe 12 Cung · 12 Nhà · 10 Hành tinh
            </div>
            ${renderWheelSvg(chart)}

            <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-2 pt-2 border-t text-[10px]" style="border-color: var(--border-soft); color: var(--text-muted);">
              <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full inline-block" style="background:var(--fire);"></i>Lửa</span>
              <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full inline-block" style="background:var(--earth);"></i>Đất</span>
              <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full inline-block" style="background:var(--air);"></i>Khí</span>
              <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full inline-block" style="background:var(--water);"></i>Nước</span>
              <span class="inline-flex items-center gap-1"><i class="w-3 h-[1.5px] inline-block" style="background:var(--gold);"></i>Trùng tụ</span>
              <span class="inline-flex items-center gap-1"><i class="w-3 h-[1.5px] inline-block" style="background:var(--earth);"></i>Hợp góc</span>
              <span class="inline-flex items-center gap-1"><i class="w-3 border-t border-dashed inline-block" style="border-color:var(--fire);"></i>Xung góc</span>
            </div>
          </section>

          <div class="grid grid-cols-3 gap-2">
            <div class="surface-card p-2.5 text-center">
              <div class="text-[9.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">Mặt Trời</div>
              <div class="glyph-medallion">${zodiacIcon(sunP.sign.id, 18, "var(--gold)")}</div>
              <div class="text-[13px] font-bold mt-1 leading-tight" style="color: var(--text-primary);">${sunP.sign.vi}</div>
              <div class="text-[10px] mt-0.5" style="color: var(--text-muted);">${sunP.degree} · Nhà ${sunP.house}</div>
            </div>
            <div class="surface-card p-2.5 text-center">
              <div class="text-[9.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--air);">Mặt Trăng</div>
              <div class="glyph-medallion">${zodiacIcon(moonP.sign.id, 18, "var(--air)")}</div>
              <div class="text-[13px] font-bold mt-1 leading-tight" style="color: var(--text-primary);">${moonP.sign.vi}</div>
              <div class="text-[10px] mt-0.5" style="color: var(--text-muted);">${moonP.degree} · Nhà ${moonP.house}</div>
            </div>
            <div class="surface-card p-2.5 text-center">
              <div class="text-[9.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--accent);">Cung Mọc</div>
              <div class="glyph-medallion">${zodiacIcon(chart.ascSign.id, 18, "var(--accent)")}</div>
              <div class="text-[13px] font-bold mt-1 leading-tight" style="color: var(--text-primary);">${chart.ascSign.vi}</div>
              <div class="text-[10px] mt-0.5" style="color: var(--text-muted);">${chart.ascDeg} · ASC</div>
            </div>
          </div>

          <section class="surface-card p-3.5 space-y-2.5">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--gold);">Mặt Trời tại ${sunP.sign.vi} (Bản ngã cốt lõi)</div>
              <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${sunP.sign.sun}</p>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--air);">Mặt Trăng tại ${moonP.sign.vi} (Cảm xúc nội tâm)</div>
              <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${moonP.sign.moon}</p>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--accent);">Cung Mọc ${chart.ascSign.vi} (Ấn tượng bên ngoài)</div>
              <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${chart.ascSign.asc}</p>
            </div>
          </section>

          <section class="surface-card p-3.5 space-y-2">
            <div class="text-[10px] font-bold uppercase tracking-wider" style="color: var(--text-muted);">Cân bằng 4 nguyên tố (10 hành tinh + ASC)</div>
            ${[
              { k: "fire", label: "Lửa", color: "var(--fire)" },
              { k: "earth", label: "Đất", color: "var(--earth)" },
              { k: "air", label: "Khí", color: "var(--air)" },
              { k: "water", label: "Nước", color: "var(--water)" },
            ]
              .map((el) => {
                const cnt = chart.elements[el.k];
                const pct = Math.round((cnt / totalPts) * 100);
                return `
                <div class="flex items-center gap-2 text-[11.5px]">
                  <span class="w-10 font-semibold" style="color:${el.color};">${el.label}</span>
                  <div class="flex-1 h-2 rounded-full overflow-hidden" style="background: var(--bg-card-soft);">
                    <div class="h-full rounded-full" style="width:${pct}%; background:${el.color};"></div>
                  </div>
                  <span class="w-6 text-right font-semibold" style="color: var(--text-muted);">${cnt}</span>
                </div>`;
              })
              .join("")}
          </section>

          <div class="section-divider-label">
            <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">Vị trí 10 hành tinh</span>
          </div>
          <div class="space-y-2.5">
            ${chart.planets
              .map(
                (p) => `
              <article class="surface-card p-3 space-y-1.5">
                <div class="flex items-center gap-2.5">
                  <div class="planet-badge">${planetIcon(p.key, 19, p.color)}</div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[13.5px] font-bold" style="color: var(--text-primary);">${p.name}</span>
                      <span class="inline-flex items-center gap-1 text-[11px] font-semibold shrink-0" style="color:${elemColor[p.sign.element]};">
                        ${zodiacIcon(p.sign.id, 13, elemColor[p.sign.element])}
                        <span>${p.sign.vi} ${p.degree} · N${p.house}</span>
                      </span>
                    </div>
                    <div class="text-[10.5px] font-semibold" style="color: ${p.color};">${p.role}</div>
                  </div>
                </div>
                <div class="text-[11.5px] font-bold" style="color: var(--text-primary);">${p.name} ở ${p.sign.vi} (Nhà ${p.house})</div>
                <p class="text-[12px] leading-relaxed m-0" style="color: var(--text-body);">${getPlanetInSignText(p.key, p.sign)}</p>
                <div class="text-[11px] italic pt-1 border-t" style="border-color: var(--border-soft); color: var(--text-muted);">
                  Vai trò gốc: ${p.desc.split(".")[0]}.
                </div>
              </article>
            `,
              )
              .join("")}
          </div>

          <div class="section-divider-label">
            <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">Ý nghĩa 12 Nhà trên bản đồ</span>
          </div>
          <div class="space-y-2">
            ${HOUSES.map((h) => {
              const cuspSign = SIGNS[(chart.ascSignIdx + h.no - 1) % 12];
              return `
                <article class="surface-card p-3 space-y-1.5">
                  <div class="flex items-center gap-2.5">
                    <div class="planet-badge text-[13px] font-bold" style="color: var(--gold); width:32px; height:32px;"><span class="houseNo">${h.no}</span></div>
                    <div class="min-w-0 flex-1 flex items-center justify-between gap-2">
                      <span class="text-[13px] font-bold" style="color: var(--text-primary);">Nhà ${h.no} · ${h.title}</span>
                      <span class="inline-flex items-center gap-1 text-[10.5px] font-semibold shrink-0" style="color:${elemColor[cuspSign.element]};">
                        ${zodiacIcon(cuspSign.id, 13, elemColor[cuspSign.element])}
                        <span>${cuspSign.vi}</span>
                      </span>
                    </div>
                  </div>
                  <div class="text-[11.5px] font-bold" style="color: var(--text-primary);">Nhà ${h.no} có ${cuspSign.vi}</div>
                  <p class="text-[12px] leading-relaxed m-0" style="color: var(--text-body);">${getHouseInSignText(h.no, cuspSign)}</p>
                  <div class="pt-1.5 mt-1 border-t space-y-1 text-[11px] leading-snug" style="border-color: var(--border-soft); color: var(--text-muted);">
                    <div><strong style="color: var(--text-primary);">Vai trò gốc:</strong> ${h.desc}</div>
                    <div class="italic">Gợi ý: ${h.tip}</div>
                  </div>
                </article>`;
            }).join("")}
          </div>

          <div class="section-divider-label">
            <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">Góc chiếu nổi bật</span>
          </div>
          <section class="surface-card p-3 space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">Cẩm nang 5 góc chiếu chính</div>
            ${ASPECT_GUIDE.map(
              (g) => `
              <div class="flex items-baseline gap-2 text-[11.5px] leading-snug">
                <span class="font-bold shrink-0 w-[86px]" style="color:${g.color};">${g.name} (${g.deg}°)</span>
                <span style="color: var(--text-body);">${g.short}</span>
              </div>
            `,
            ).join("")}
          </section>
          ${
            chart.aspects.length
              ? `
            <div class="space-y-2">
              ${chart.aspects
                .map(
                  (as) => `
                <article class="surface-card p-3 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 text-[12.5px] font-bold" style="color: var(--text-primary);">
                      ${planetIcon(as.a.key, 14, as.a.color)}
                      <span>${as.a.name} — ${as.b.name}</span>
                      ${planetIcon(as.b.key, 14, as.b.color)}
                    </span>
                    <span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full shrink-0" style="color:${as.color}; background:var(--bg-card-soft); border:1px solid var(--border-soft);">${as.name} ${as.deg}°</span>
                  </div>
                  <p class="text-[12px] leading-relaxed m-0" style="color: var(--text-body);">${getAspectText(as)}</p>
                </article>
              `,
                )
                .join("")}
            </div>
          `
              : `
            <section class="surface-card p-3 text-[12px] text-center" style="color: var(--text-muted);">
              Không có góc chiếu chính nổi bật trong ngưỡng sai số hẹp của lá số này.
            </section>
          `
          }

</div>`;
}
