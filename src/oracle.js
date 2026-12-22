// King Wen order. Bit 0 is the bottom line. The 384 entries encode
// 6 * primaryIndex + movingLineIndex. See README for variant handling.
// prettier-ignore
const figures=[63,0,17,34,23,58,2,16,55,59,7,56,61,47,4,8,25,38,3,48,41,37,32,1,57,39,33,30,18,45,28,14,60,15,40,5,53,43,20,10,35,49,31,62,24,6,26,22,29,46,9,36,52,11,13,44,54,27,50,19,51,12,21,42];
// prettier-ignore
const sequence=[
  4,10,16,19,304,12,172,292,32,30,68,252,1,224,180,73,3,5,54,56,77,144,148,75,
  263,197,308,327,336,383,258,347,324,321,310,196,82,338,157,115,14,102,201,21,330,379,147,167,
  302,69,370,331,204,301,305,200,202,26,326,323,188,186,237,366,374,13,15,272,17,286,190,368,
  339,259,195,345,162,70,184,145,341,211,94,49,364,114,76,95,352,348,189,228,53,43,47,72,
  340,25,8,240,61,71,74,271,42,163,156,158,373,381,31,332,300,307,9,151,219,127,113,242,
  212,309,131,217,261,193,254,62,60,111,146,37,41,288,265,34,164,175,83,177,122,179,124,79,
  81,226,101,295,166,281,182,171,269,277,297,267,299,256,58,120,360,290,99,66,173,51,246,378,
  24,250,97,315,93,136,22,206,303,132,139,335,382,333,362,221,169,239,355,235,359,317,198,230,
  380,28,372,107,160,337,153,91,45,313,319,155,103,311,109,11,328,208,116,350,357,376,284,18,
  64,20,270,214,88,86,143,134,210,274,39,244,222,343,279,105,84,282,232,141,129,7,296,149,
  361,67,194,234,199,377,187,38,36,318,125,23,142,6,174,349,247,334,108,104,110,100,276,325,
  92,137,280,27,63,90,225,192,159,112,161,294,205,117,358,176,207,85,260,46,298,87,287,342,
  96,306,119,209,268,351,363,353,249,278,106,154,65,191,238,0,236,223,320,40,140,203,126,241,
  98,291,289,251,178,165,293,48,118,365,245,133,135,150,2,243,138,170,168,229,312,314,316,50,
  52,33,354,356,231,233,275,152,213,44,262,215,285,283,329,121,346,183,369,344,181,227,29,253,
  255,375,59,266,78,322,57,128,35,216,257,220,130,273,89,371,55,248,218,123,80,185,264,367,
];
const texts = `Càn|Chủ động|Khởi sự khi đã rõ mục đích và có thể theo tới cùng.
Khôn|Tiếp nhận|Quan sát điều người khác đang cần trước khi nhận phần việc.
Truân|Khởi đầu khó|Gỡ nút thắt đầu tiên và tìm thêm một người đồng hành.
Mông|Học hỏi|Xin chỉ dẫn về điều chưa hiểu rồi tự thử một lần.
Nhu|Chờ thời|Dùng thời gian chờ để chuẩn bị thứ mình còn thiếu.
Tụng|Tranh luận|Làm rõ điều hai bên đã đồng ý trước khi bàn phần còn vướng.
Sư|Kỷ luật|Chia vai và thống nhất ai có quyền quyết định cuối cùng.
Tỷ|Gắn kết|Chọn người có thể tin cậy qua những việc họ đã làm.
Tiểu Súc|Tích lũy nhỏ|Giữ một thói quen nhỏ mỗi ngày để tạo nền tảng.
Lý|Thận trọng|Đọc kỹ quy định và quan sát cách mọi người ứng xử.
Thái|Thông suốt|Tranh thủ lúc thuận lợi để nối lại một cuộc trao đổi.
Bĩ|Bế tắc|Tạm dừng hướng đang tắc và chăm lo phần trong tầm tay.
Đồng Nhân|Đồng lòng|Tìm mục tiêu chung giữa những người có cách làm khác nhau.
Đại Hữu|Sung túc|Chia nguồn lực cho cả việc trước mắt và việc về sau.
Khiêm|Khiêm nhường|Hỏi một người ít lên tiếng xem mình còn bỏ sót điều gì.
Dự|Hứng khởi|Biến sự hào hứng ban đầu thành lịch thực hiện cụ thể.
Tùy|Thuận theo|Linh hoạt với hoàn cảnh trong khi giữ nguyên điều cốt lõi.
Cổ|Sửa việc cũ|Tìm nguyên nhân của lỗi lặp lại trước khi làm thêm việc mới.
Lâm|Đến gần|Chủ động gặp người liên quan và lắng nghe trực tiếp.
Quán|Quan sát|Đứng lùi lại để xem toàn cảnh rồi mới chọn cách tham gia.
Phệ Hạp|Phá trở ngại|Chỉ ra điều đang cản đường và xử lý dứt điểm từng việc.
Bí|Trau chuốt|Trình bày ý tưởng theo cách người nghe dễ nắm bắt.
Bác|Bớt dần|Giữ lại phần thiết yếu khi sức lực đang bị phân tán.
Phục|Trở về|Quay lại bước từng giúp bạn giữ được thăng bằng.
Vô Vọng|Chân thành|Kiểm tra động cơ của mình và nói điều mình thực sự biết.
Đại Súc|Tích lũy lớn|Bồi đắp kỹ năng trước khi nhận một nhiệm vụ vượt tầm.
Di|Nuôi dưỡng|Chú ý điều mình tiếp nhận và lời nói mình trao đi.
Đại Quá|Quá tải|Giảm bớt sức nặng ở chỗ đang phải gánh quá nhiều.
Khảm|Vượt khó|Đi từng đoạn ngắn và kiểm tra chỗ dựa ở mỗi bước.
Ly|Sáng tỏ|Đưa vấn đề ra ánh sáng bằng một ví dụ ai cũng hiểu.
Hàm|Cảm ứng|Để ý phản hồi của người kia trước khi tiến gần hơn.
Hằng|Bền lâu|Chọn cách làm có thể duy trì cả khi bớt hào hứng.
Độn|Lùi bước|Rời khỏi cuộc tranh cãi để giữ sức cho việc đáng làm.
Đại Tráng|Sức mạnh|Dùng quyền chủ động để bảo vệ giới hạn chung.
Tấn|Tiến lên|Trình bày kết quả đã có rồi xin cơ hội cho bước kế tiếp.
Minh Di|Giữ sáng|Giữ kín dự định còn non và chờ môi trường phù hợp.
Gia Nhân|Nếp nhà|Thống nhất trách nhiệm hằng ngày với người cùng chia sẻ.
Khuê|Khác biệt|Tìm một việc nhỏ vẫn có thể cùng làm dù còn bất đồng.
Kiển|Trắc trở|Nếu đường thẳng quá khó, nhờ người từng trải chỉ lối khác.
Giải|Tháo gỡ|Giải quyết điều tồn đọng để cả hai phía được nhẹ lòng.
Tổn|Giảm bớt|Bỏ một việc ít giá trị để dành chỗ cho ưu tiên chính.
Ích|Bồi đắp|Chia sẻ điều mình có thể giúp người bên cạnh tiến bộ.
Quải|Quyết định|Nói rõ lựa chọn của mình và trách nhiệm đi kèm.
Cấu|Gặp gỡ|Đón nhận cuộc gặp bất ngờ và dành thời gian tìm hiểu.
Tụy|Quy tụ|Tập hợp những người cùng mục tiêu quanh một việc cụ thể.
Thăng|Đi lên|Tìm một bậc thang vừa sức thay vì cố nhảy đến đích.
Khốn|Giới hạn|Nhìn nhận phần sức còn lại và tìm sự hỗ trợ thiết thực.
Tỉnh|Nguồn chung|Chăm lại nguồn lực nhiều người vẫn dùng nhưng dễ quên giữ gìn.
Cách|Đổi mới|Giải thích lý do cần đổi trước khi thay cách làm cũ.
Đỉnh|Chuyển hóa|Kết hợp kinh nghiệm cũ với một công cụ hoặc cộng sự mới.
Chấn|Thức tỉnh|Bình tâm sau bất ngờ rồi kiểm tra việc cần làm đầu tiên.
Cấn|Dừng lại|Đặt một điểm dừng rõ ràng để tránh đi quá xa.
Tiệm|Từng bước|Ưu tiên những cam kết nhỏ có thể làm đúng hẹn.
Quy Muội|Vị trí|Làm rõ kỳ vọng và vai trò trước khi gắn bó lâu dài.
Phong|Thịnh vượng|Dùng lúc đang có đà để hoàn tất việc quan trọng.
Lữ|Hành trình|Ở nơi mới, tìm hiểu tập quán và giữ hành trang gọn nhẹ.
Tốn|Thấm dần|Kiên nhẫn lặp lại điều đúng bằng cách nhẹ nhàng.
Đoài|Niềm vui|Một cuộc trò chuyện cởi mở có thể khơi lại sự hợp tác.
Hoán|Phân tán|Kết nối lại những người đã rời xa vì hiểu lầm.
Tiết|Chừng mực|Đặt giới hạn vừa đủ để ai cũng có thể giữ lâu dài.
Trung Phu|Tin cậy|Để lời nói và việc làm nhỏ hằng ngày củng cố lẫn nhau.
Tiểu Quá|Việc nhỏ|Xử lý những chi tiết gần nhất trước khi tính chuyện lớn.
Ký Tế|Đã xong|Rà soát việc bàn giao và cách giữ kết quả vừa đạt.
Vị Tế|Chưa xong|Kiểm tra bước cuối còn thiếu và tránh kết luận quá sớm.`
  .split("\n")
  .map((line) => line.split("|"));
const lines = [
  "Mới bắt đầu, nên thăm dò trước khi cam kết.",
  "Chuẩn bị từ bên trong và hỏi ý người gần việc nhất.",
  "Ở bước chuyển, nên kiểm tra lại những giả định cũ.",
  "Đã đến lúc chia sẻ kế hoạch với người có thể cùng làm.",
  "Cân nhắc tác động của quyết định lên những người xung quanh.",
  "Việc đã ở cuối chặng, nên biết khi nào dừng hoặc chuyển hướng.",
];
export function oracle(number) {
  if (!Number.isInteger(number) || number < 1 || number > 384)
    throw Error("Số quẻ từ 1 đến 384.");
  const code = sequence[number - 1],
    line = code % 6,
    index = Math.floor(code / 6);
  const changed = figures[index] ^ (1 << line);
  const figure = (bits) => ({ bits, text: texts[figures.indexOf(bits)] });
  return {
    number,
    primary: figure(figures[index]),
    next: figure(changed),
    line: line + 1,
    hint: lines[line],
  };
}

function bars({ bits, text }, line) {
  return `<div><div class="hexLines" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i class="${bits & (1 << (5 - i)) ? "solid" : "split"} ${6 - i === line ? "moving" : ""}"></i>`).join("")}</div><b>${text[0]}</b></div>`;
}
export function oracleResult(number) {
  const { primary, next, line, hint } = oracle(number);
  return `<small>Quẻ số ${number} · Hào ${line} động</small>
    <div class="hexPair">${bars(primary, line)}<span>→</span>${bars(next)}</div>
    <h3>${primary.text[0]} · ${primary.text[1]}</h3><p>${primary.text[2]} ${hint}</p>
    <h3>Chuyển sang ${next.text[0]} · ${next.text[1]}</h3><p>${next.text[2]}</p>`;
}
