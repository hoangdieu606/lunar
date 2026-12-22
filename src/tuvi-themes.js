// Editorial examples, separate from the engine's traditional classifications.
// Each row follows the explicit palace order below. A motif can be shared by
// different stars. Keep the individual meaning and actual position visible.
const order = [
  "Mệnh",
  "Quan Lộc",
  "Tài Bạch",
  "Phu Thê",
  "Tử Tức",
  "Phụ Mẫu",
  "Phúc Đức",
  "Điền Trạch",
  "Nô Bộc",
  "Thiên Di",
  "Tật Ách",
  "Huynh Đệ",
];
export const themes = new Map();
function theme(label, stars, examples) {
  const byHouse = Object.fromEntries(
    order.map((house, i) => [house, examples[i]]),
  );
  for (const name of stars.split("|")) themes.set(name, { label, byHouse });
}

theme(
  "Người đồng hành",
  "Thiên Khôi|Thiên Việt|Tả Phù|Hữu Bật|Thai Phụ|Thiên Quan|Ân Quang|Thiên Quý|Thiên Phúc",
  [
    "Khi đang tự xoay xở, thử nhờ một người hiểu bạn chỉ ra điều bạn hay bỏ sót.",
    "Chọn một người có kinh nghiệm để góp ý ở bước khó nhất của dự án, trước khi cả nhóm đã đi quá xa.",
    "Trong việc góp chung, phân biệt rõ phần được tặng, phần được mượn và phần cần hoàn lại.",
    "Khi một người quá tải, đôi bên có thể thỏa thuận việc nào nhờ người ngoài và việc nào cần tự bàn với nhau.",
    "Đứa trẻ có thể dễ tiếp thu một kỹ năng qua người hướng dẫn khác. Hãy để con kể xem cách dạy nào giúp con hiểu.",
    "Có việc cha mẹ cần người đi cùng, có việc chỉ cần ai đó giải thích. Nên hỏi trước khi sắp xếp thay.",
    "Nhắc lại một lần gia đình được giúp đỡ cũng là cách tìm ra điều mình muốn làm cho thế hệ sau.",
    "Khi sửa sang nhà, hỏi người đã sống trong không gian tương tự về những bất tiện chỉ lộ ra sau vài tháng.",
    "Nhóm làm việc bền hơn khi người hỗ trợ cũng có quyền báo quá tải và được ghi nhận phần đóng góp.",
    "Một lời giới thiệu giúp bạn bước vào môi trường mới. Hãy chủ động tìm hiểu quy tắc của nơi đó để tự đứng vững.",
    "Nếu khó có thời gian nghỉ, thử nhờ người thân thay một ca việc cụ thể trong tuần.",
    "Trong việc gia đình, người ở xa có thể phụ trách thông tin và lịch hẹn cho người trực tiếp có mặt.",
  ],
);

theme(
  "Học và diễn đạt",
  "Văn Xương|Văn Khúc|Tấu Thư|Lưu Niên Văn Tinh|Bác Sỹ|Thiên Tài|Hoa Cái|Phượng Các|Long Trì|Thiếu Âm",
  [
    "Cách bạn trình bày một điều mới học thường cho thấy mình hiểu thật sự đến đâu. Hãy thử giải thích mà không nhìn tài liệu.",
    "Một hồ sơ ghi lại cách giải quyết vấn đề giúp người khác nhận ra năng lực khó thấy trong chức danh.",
    "Thử diễn giải một khoản chi phức tạp bằng vài dòng dễ hiểu trước khi đồng ý với các điều khoản.",
    "Nếu khó nói ngay khi đang xúc động, hãy viết điều mình muốn người kia hiểu rồi chọn lúc cùng đọc.",
    "Để trẻ kể lại bài học bằng câu chuyện hoặc hình vẽ của mình trước khi sửa từng lỗi.",
    "Khi hai thế hệ dùng cùng một từ theo nghĩa khác nhau, thử xin một ví dụ từ thời cha mẹ còn trẻ.",
    "Một cuốn sổ ghi công thức, lời kể hay chuyện họ hàng có thể lưu được những chi tiết sắp bị quên.",
    "Hãy vẽ lại lối đi và góc sử dụng nhiều nhất trước khi sắp xếp đồ đạc theo sở thích.",
    "Người diễn đạt tốt có thể giúp cả nhóm hiểu nhau bằng cách tóm tắt cả phần đã thống nhất lẫn phần còn mở.",
    "Tìm hiểu cách xưng hô và thói quen giao tiếp của nơi sắp đến giúp bạn tránh những hiểu lầm nhỏ.",
    "Ghi ngắn thời điểm dễ mất tập trung có thể giúp bạn đặt khoảng nghỉ đúng lúc hơn.",
    "Một lời giải thích viết chung cho cả nhà giúp giảm sai khác khi tin tức truyền qua nhiều người.",
  ],
);

theme(
  "Chuyển động",
  "Thiên Mã|Thanh Long|Thiếu Dương|Phi Liêm|Tuế Phá|Thiên Không|Địa Không|Địa Kiếp|Phá Toái|Kiếp Sát",
  [
    "Hãy phân biệt lúc bạn muốn đổi cách làm vì đã thấy điểm nghẽn với lúc chỉ muốn thoát cảm giác chán.",
    "Trước khi đổi vai trò, thử làm một nhiệm vụ của vị trí mới và hỏi rõ điều kiện quay lại nếu chưa phù hợp.",
    "Nếu nguồn thu thay đổi, hãy xem khoản chi cố định nào vẫn phải trả trong giai đoạn chuyển tiếp.",
    "Một thay đổi đột ngột ở lịch riêng có thể đảo lộn kế hoạch chung. Nên thống nhất khi nào cần báo cho nhau.",
    "Khi đổi trường hoặc nếp học, giữ lại một thói quen quen thuộc để con có điểm tựa.",
    "Trước khi thay đổi cách chăm sóc cha mẹ, thử trong vài ngày và hỏi điều gì làm họ bất tiện nhất.",
    "Khi gia đình đổi nơi sống, có thể giữ ý nghĩa của một dịp sum họp dù phải thay giờ hay cách tổ chức.",
    "Thử ở hoặc quan sát khu nhà vào nhiều thời điểm trong ngày trước khi thay đổi chỗ ở.",
    "Nếu một thành viên rời nhóm đột ngột, ai có thể tiếp quản tài liệu và phần việc còn dang dở?",
    "Khi đi xa, nên để khoảng trống giữa hai lịch hẹn và chuẩn bị một lộ trình khác.",
    "Sau chuyến đi hoặc thời gian đổi ca, hãy dành khoảng chuyển tiếp để trở về nếp sinh hoạt quen thuộc.",
    "Khi một người chuyển đi, anh chị em có thể cần chia lại trách nhiệm vốn dựa trên khoảng cách địa lý.",
  ],
);

theme(
  "Giới hạn và sức ép",
  "Kình Dương|Đà La|Hỏa Tinh|Linh Tinh|Bạch Hổ|Thiên Hình|Thiên La|Địa Võng|Lực Sĩ|Tử Phù",
  [
    "Nếu phản ứng đầu tiên là cố thêm cho xong, thử đặt trước một ngưỡng dừng để giữ sức cho phần quan trọng hơn.",
    "Tách yêu cầu bắt buộc khỏi yêu cầu có thể thương lượng. Khi tiến độ vướng, hãy mang theo hai phương án và cái giá của từng phương án.",
    "Khi bị thúc phải đồng ý ngay, xin thời gian đọc lại nghĩa vụ dài hạn và chi phí rút lui.",
    "Hai người có thể thống nhất một dấu hiệu xin tạm dừng và một giờ cụ thể để trở lại cuộc nói chuyện.",
    "Khi đặt giới hạn cho con, giải thích điều cần bảo vệ và cho con chọn giữa hai cách thực hiện được.",
    "Khi kỳ vọng của gia đình vượt khả năng, nói rõ phần bạn làm được đều đặn thay vì hứa lúc đang chịu sức ép.",
    "Có thể giữ lòng kính trọng với người đi trước mà vẫn đặt giới hạn cho việc tham gia những tập tục gây quá tải.",
    "Khi bất đồng chuyện nhà cửa, xác định ai thực sự dùng không gian đó và giới hạn nào liên quan đến an toàn.",
    "Lúc cả nhóm chịu áp lực, hãy tách lỗi của quy trình khỏi trách nhiệm của từng người trước khi góp ý.",
    "Ở nơi lạ, chuẩn bị sẵn một cách từ chối lịch sự nếu bị kéo vào việc vượt quá giới hạn của mình.",
    "Đặt một giờ kết thúc công việc thực tế, kể cả khi danh sách việc cần làm chưa trống.",
    "Khi có va chạm cũ, chỉ bàn một việc cụ thể ở hiện tại và tránh lấy vai vế làm lý do chốt thay nhau.",
  ],
);

theme(
  "Nguồn lực và sức bền",
  "Lộc Tồn|Đại Hao|Tiểu Hao|Thiên Thọ|Thiên Trù|Bệnh Phù|Thiên Y|Thiên Sứ",
  [
    "Hãy đối chiếu điều mình nói là ưu tiên với nơi thực tế đang dành nhiều thời gian và sức lực nhất.",
    "Một việc có thể làm xong trong hôm nay nhưng khó lặp lại mỗi tuần. Thử tính cả thời gian chuẩn bị và phục hồi.",
    "Tách khoản phát sinh một lần khỏi khoản nhỏ lặp lại hằng tháng để thấy đâu là phần đang bào mòn dự phòng.",
    "Khi bàn chuyện đóng góp, tính cả công chăm sóc và thời gian thu xếp sinh hoạt chung bên cạnh tiền bạc.",
    "Một khoảng chơi đều đặn với con có thể dễ duy trì hơn kế hoạch lớn thường xuyên phải hoãn.",
    "Nếu việc chăm sóc kéo dài, nên lập lịch thay phiên để cả người chăm lẫn người được chăm đều có thời gian riêng.",
    "Khi duy trì việc chung của họ hàng, chọn mức đóng góp mà những gia đình có hoàn cảnh khác nhau đều thấy thoải mái.",
    "Tính thêm công bảo trì, vệ sinh và đi lại hằng ngày vào chi phí thật của một chỗ ở.",
    "Hãy hỏi ai đang làm những phần việc ít được nhìn thấy, từ chuẩn bị đến dọn dẹp và theo dõi sau cuộc họp.",
    "So hai phương án di chuyển cả về thời gian nghỉ còn lại lúc đến nơi, bên cạnh giá vé.",
    "Quan sát một tuần bình thường để tìm việc tiêu hao nhiều sức nhất và một việc có thể bớt đi.",
    "Anh chị em có thể góp theo khả năng riêng, người lo chi phí, người thu xếp thời gian và người trực tiếp chăm sóc.",
  ],
);

theme(
  "Quyền và cam kết",
  "Quốc Ấn|Tướng Quân|Bát Tọa|Tam Thai|Phong Cáo|Đường Phù|Quan Phù|Quan Phủ|Thái Tuế|Trực Phù",
  [
    "Khi nhận vai trò đại diện, hãy nói rõ bạn có quyền quyết định việc gì và việc gì cần hỏi lại.",
    "Trước khi đứng tên phụ trách, hãy thống nhất quyền phê duyệt, cách bàn giao và tiêu chí hoàn thành.",
    "Với khoản chung, nên xác nhận ai giữ chứng từ và ai có thể thay đổi thỏa thuận ban đầu.",
    "Một lời hứa chung dễ thực hiện hơn khi cả hai cùng hiểu thế nào là đã làm tròn phần mình.",
    "Giao cho trẻ một phần việc có quyền tự chọn cách làm, rồi cùng xem lại kết quả thay vì sửa giữa chừng.",
    "Khi giúp cha mẹ xử lý giấy tờ, cần hỏi rõ mong muốn của họ và để họ xem lại nội dung trước khi chốt.",
    "Nếu được giao đứng ra lo việc họ, hãy công khai các quyết định ảnh hưởng tới nhiều nhánh gia đình.",
    "Tách quyền sử dụng, trách nhiệm bảo dưỡng và quyền thay đổi không gian chung trong thỏa thuận nhà ở.",
    "Sau cuộc họp, gửi lại ba điều đã thống nhất gồm người phụ trách, kết quả và ngày bàn giao.",
    "Khi đại diện một nhóm ra bên ngoài, chuẩn bị danh sách những điều bạn được phép cam kết.",
    "Hãy dành thời gian nghỉ trên lịch giống như một cuộc hẹn đã nhận lời với người khác.",
    "Khi một người thay mặt cả nhà, nên lưu lại ý kiến của từng người trước khi thực hiện việc khó đảo ngược.",
  ],
);

theme(
  "Gắn bó và giao tiếp",
  "Đào Hoa|Hồng Loan|Thiên Hỷ|Hỷ Thần|Thiên Diêu|Lưu Hà|Điếu Khách|Thiên Thương",
  [
    "Hãy quan sát mình có đổi ý chỉ vì muốn tiếp tục được yêu mến hay không.",
    "Thiện cảm giúp mở đầu một cuộc hợp tác. Một việc nhỏ làm đúng hẹn giúp kiểm chứng khả năng đi đường dài.",
    "Khi chi cho giao tiếp, thử đặt trước giới hạn phù hợp với mình để bớt quyết định vì nể.",
    "Nhìn thêm cách đôi bên giữ lời trong sinh hoạt hằng ngày bên cạnh những khoảnh khắc lãng mạn.",
    "Một hoạt động con được tự chọn có thể mở ra cuộc trò chuyện mà những câu hỏi trực tiếp chưa gợi được.",
    "Một cuộc gọi đều đặn kể chuyện thường ngày có thể tạo gần gũi hơn việc chỉ liên hệ khi có chuyện.",
    "Tìm một dịp gặp mặt nhỏ mà cả người ít nói cũng có thể tham gia theo cách của họ.",
    "Nếu thường đón khách, hãy thỏa thuận trước khoảng giờ và khu vực mà người trong nhà muốn giữ riêng.",
    "Một người hợp trò chuyện chưa chắc hợp cách làm việc. Thử hợp tác ở quy mô nhỏ để hiểu nhịp của nhau.",
    "Khi mới quen một tập thể, hãy để cả người trầm lắng có dịp góp lời trước khi đánh giá mức độ hòa hợp.",
    "Quan sát cuộc gặp nào khiến bạn thấy được tiếp sức và cuộc gặp nào khiến bạn cần thêm thời gian yên tĩnh.",
    "Dành một khoảng gặp nhau ngoài những lúc phải phân công việc nhà giúp giữ tình cảm ngang hàng.",
  ],
);

theme(
  "Khoảng riêng và kỳ vọng",
  "Cô Thần|Quả Tú|Thiên Hư|Thiên Khốc|Tang Môn|Phục Binh|Đẩu Quân",
  [
    "Hãy thử gọi tên điều mình chưa muốn chia sẻ và cho người thân biết khi nào mình sẵn sàng nói.",
    "Nếu thường tự xử lý việc khó, nên đặt một mốc báo tiến độ để đồng đội có thể hỗ trợ trước khi quá hạn.",
    "Khi ngại nói về tiền, có thể bắt đầu bằng một bảng khoản chung để hai bên cùng nhìn vào dữ kiện.",
    "Hãy nói rõ khi nào bạn cần yên tĩnh và khi nào bạn mong người kia chủ động hỏi han.",
    "Cho con một cách bày tỏ riêng, như viết điều khó nói rồi cùng chọn lúc đọc.",
    "Sự im lặng giữa hai thế hệ có thể mang nhiều nghĩa. Hỏi về một kỷ niệm cụ thể trước khi suy đoán.",
    "Có người muốn cùng nhau tưởng nhớ, có người cần một khoảng lặng. Hai cách đều có thể được tôn trọng.",
    "Một góc riêng nhỏ có thể giảm va chạm đáng kể trong gia đình nhiều thế hệ.",
    "Trước khi kết luận ai thiếu thiện chí, thử hỏi riêng xem có điều gì họ khó nói trong cuộc họp.",
    "Nếu cần thời gian làm quen nơi lạ, thử bắt đầu bằng một cuộc gặp nhỏ có giờ kết thúc rõ ràng.",
    "Lên lịch một khoảng nghỉ không kèm nghĩa vụ trả lời tin nhắn hoặc chăm sóc người khác.",
    "Ít liên lạc đôi khi chỉ là khác thói quen. Hãy hỏi cách mỗi người muốn được báo tin quan trọng.",
  ],
);

theme(
  "Hòa giải",
  "Thiên Giải|Giải Thần|Địa Giải|Thiên Đức|Nguyệt Đức|Long Đức|Phúc Đức",
  [
    "Khi muốn đứng ra hòa giải, thử hỏi hai bên có thật sự cần người ở giữa hay chỉ muốn được nghe.",
    "Một buổi xem lại sau sự cố sẽ hữu ích hơn nếu kết thúc bằng việc sửa một bước cụ thể trong quy trình.",
    "Nếu khoản chung có sai lệch, đối chiếu từng lần thanh toán trước khi quy kết động cơ.",
    "Một lời xin lỗi dễ được đón nhận hơn khi đi cùng một thay đổi mà người kia có thể nhìn thấy.",
    "Sau lúc nóng giận, cùng con tìm cách sửa hậu quả vừa sức thay vì chỉ nhắc lại lỗi.",
    "Kể cho cha mẹ phần lời khuyên mình đã hiểu trước khi nói về phần mình muốn làm khác.",
    "Khi bất đồng trong họ hàng, thử tìm lại mục đích chung của nghi thức đang gây tranh cãi.",
    "Trước khi sửa cả không gian chung, thử thay đổi một điểm gây bất tiện nhiều nhất cho mọi người.",
    "Cho mỗi bên cơ hội mô tả tác động của vấn đề và đề nghị một bước sửa chữa cụ thể.",
    "Khi có hiểu nhầm ở môi trường mới, nhờ người quen với cả hai bên giải thích tập quán địa phương.",
    "Nếu nếp sinh hoạt bị đảo lộn, bắt đầu lại từ một việc đơn giản có thể duy trì đều đặn.",
    "Thử thống nhất một việc nhỏ có thể làm cùng nhau trước khi quay lại bất đồng lâu năm.",
  ],
);

theme(
  "Vòng Tràng Sinh",
  "Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng",
  [
    "Xem thói quen nào đang hình thành, thói quen nào đã đến lúc đổi.",
    "Xác định dự án đang ở bước học nghề, tự chủ hay cần bàn giao.",
    "Phân biệt giai đoạn tạo nguồn thu với giai đoạn duy trì khoản đã có.",
    "Hai người có thể cần cập nhật thỏa thuận khi bước sang một nếp sống mới.",
    "Điều con cần người lớn làm giúp sẽ thay đổi theo mức tự lập.",
    "Vai trò giữa cha mẹ và con cái thay đổi theo thời gian, nên hỏi lại nhu cầu mỗi bên.",
    "Có truyền thống nên truyền tiếp nguyên vẹn, có việc cần chọn hình thức mới.",
    "Không gian ở cần thích nghi khi số người và nếp sinh hoạt thay đổi.",
    "Xem nhóm đang cần người khởi xướng hay người tiếp nối và gìn giữ kinh nghiệm.",
    "Mỗi lần bước vào môi trường mới đều cần thời gian để quan sát trước khi nhận vai trò.",
    "Những tên như Bệnh, Tử và Tuyệt chỉ là tên giai đoạn trong vòng sao, không cho biết bệnh hay tuổi thọ.",
    "Đừng mặc định người từng gánh việc nhà trước đây vẫn có thể giữ vai trò ấy mãi.",
  ],
);
