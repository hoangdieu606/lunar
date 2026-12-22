import { nhanDienCachCuc } from "@nhatnguyet/tu-vi";

// The conditions and classical lines come from the pinned MIT package.
// These modern interpretations are our own, keyed by the package's Vietnamese names.
export const patternNotes = {
  "Sát Phá Lang":
    "Ba sao cách nhau bốn cung. Đọc liên tiếp nhu cầu thử cái mới của Tham Lang, quyết định của Thất Sát và việc sửa cách làm cũ của Phá Quân. Trước một lần đổi hướng, hãy xác định điều kiện để tiếp tục hoặc dừng.",
  "Cơ Nguyệt Đồng Lương":
    "Tên nhóm gợi cách làm việc thiên về quan sát và điều chỉnh. Khi đứng giữa nhiều nhu cầu, thử hỏi từng người một câu cụ thể rồi mới lập kế hoạch chung.",
  "Tử Phủ Vũ Tướng":
    "Chủ đề chung là tổ chức và giữ cân bằng. Khi nhận trách nhiệm điều phối, hãy xác định cả quyền quyết định của mình. Đây là tên nhóm theo quy ước Nhật Nguyệt, có thể bao gồm cả Liêm Trinh, Thái Dương hoặc Cự Môn.",
  "Tử Phủ đồng cung":
    "Ý muốn dẫn dắt của Tử Vi đi cùng tính giữ gìn của Thiên Phủ. Có thể tách phần phải duy trì ổn định khỏi phần cho phép cộng sự tự thử.",
  "Nhật Nguyệt tịnh minh":
    "Thái Dương gợi cách thể hiện ra ngoài, Thái Âm gợi khả năng quan sát điều kín đáo. Hãy kiểm tra xem sau một quyết định công khai còn ý kiến riêng nào cần lắng nghe.",
  "Mệnh vô chính diệu":
    "Nên đối chiếu cách mình ứng xử ở nhiều môi trường. Phẩm chất mượn từ Thiên Di có thể hiện rõ khi gặp người mới, còn phụ tinh ở Mệnh giúp đọc những phản ứng quen thuộc.",
  "Xương Khúc giáp Mệnh":
    "Hai cung kề Mệnh gợi hai cách tiếp nhận điều mới, qua cấu trúc và qua cảm nhận. Thử vẽ một sơ đồ rồi kể lại bằng một tình huống cụ thể.",
  "Xương Khúc đồng hội":
    "Văn Xương nhấn vào trật tự ý tưởng, Văn Khúc nhấn vào cách diễn đạt. Để thử độ rõ của một ý khó, hãy nhờ người nghe kể lại theo cách của họ.",
  "Tả Hữu đồng hội":
    "Khả năng phối hợp đáng được chú ý. Một người có thể giúp mở đầu việc khó, người khác lại giỏi theo sát đến cuối. Giao việc theo từng chặng giúp lời hứa hỗ trợ trở nên cụ thể.",
  "Không Kiếp đồng hội":
    "Hai sao cùng gợi tình huống kế hoạch bị gián đoạn. Có thể thử trước ở quy mô nhỏ và giữ lại tài liệu, thời gian hoặc một cách làm dự phòng.",
  "Nhật Nguyệt giáp Tài":
    "Vũ Khúc ở giữa hai nguồn sáng gợi việc cân nhắc cả số liệu nhìn thấy và nhu cầu ít người nói ra. Khi chia nguồn lực, nên nghe cả người trực tiếp sử dụng.",
  "Tài Lộc giáp Mã":
    "Một sự dịch chuyển có thể kéo theo cả cơ hội lẫn chi phí. Nên so giá trị thu về với thời gian đi lại và công sức thích nghi.",
  "Nhật Nguyệt chiếu bích":
    "Hai nguồn sáng cùng vào Điền Trạch gợi nhu cầu có chỗ sum họp và chỗ nghỉ riêng. Có thể thử phân chia bằng khung giờ khi diện tích hạn chế.",
  "Kim xán quang huy":
    "Hình tượng mặt trời giữa trưa gợi vai trò đứng ra đại diện. Hãy chia cả thông tin và công lao với người làm việc phía sau.",
  "Nhật Nguyệt giáp Mệnh":
    "Hai bên Mệnh gợi hai nguồn phản hồi khác nhau. Trước việc quan trọng, thử hỏi cả người thường ủng hộ lẫn người hay đặt câu hỏi khó.",
  "Nhật xuất Phù Tang":
    "Hình ảnh mặt trời mọc gợi việc mở đường bằng cách làm sáng tỏ mục tiêu. Một bản thử dễ hiểu có thể giúp người khác nhập cuộc sớm.",
  "Nguyệt lạc Hợi cung":
    "Thái Âm ở Hợi gợi khả năng nhìn kỹ khi có khoảng lặng. Nếu thường cân nhắc rất lâu, hãy hẹn một thời điểm cụ thể để nói ra kết luận.",
  "Nguyệt sinh thương hải":
    "Thái Âm ở Điền Trạch gợi sự chăm chút cho không gian riêng. Hãy quan sát nơi nào trong nhà thực sự giúp mình nghỉ ngơi sau một ngày bận.",
  "Phụ Bật củng chủ":
    "Điểm tựa của người điều phối nằm ở các mối hỗ trợ quanh mình. Hãy cho cộng sự biết cả mục tiêu lẫn phạm vi họ có thể tự quyết.",
  "Quân thần khánh hội":
    "Người khởi xướng và người trợ giúp cùng xuất hiện ở Mệnh. Để tránh mọi việc lại dồn về một người, nên phân công cả quyền chốt việc.",
  "Toạ quý hướng quý":
    "Khôi Việt ở hai đầu trục Mệnh và Thiên Di gợi sự trao đổi kinh nghiệm. Một câu hỏi đúng lúc ở bên ngoài có thể bù cho điều tự học còn thiếu.",
  "Thất Sát triều Đẩu":
    "Tính quyết đoán có chỗ dùng khi mục tiêu rõ và thời gian ngắn. Nên để một người có quyền nhắc dừng nếu điều kiện thay đổi.",
  "Nhật Nguyệt đồng lâm":
    "Cả hai nguồn sáng đến từ phía đối diện. Phản hồi của người ngoài có thể giúp bạn thấy rõ khoảng cách giữa ý định và cách mình được hiểu.",
  "Hình Tù giáp Ấn":
    "Liêm Trinh và Thiên Hình đều nhấn mạnh giới hạn. Khi áp dụng quy định, nên thống nhất cách giải quyết những ngoại lệ trước khi xảy ra bất đồng.",
  "Khoa Quyền Lộc củng":
    "Có thể đọc ba hóa theo một trình tự thực tế. Dùng kiến thức để tạo tin cậy, xác định ai chịu trách nhiệm rồi mới bàn cách chia thành quả.",
  "Tham Hỏa tương phùng":
    "Hứng thú với điều mới gặp sức bật nhanh. Hãy tận dụng lúc có hứng để làm bản thử và để quyết định dài hạn sang lúc bình tâm.",
  "Vũ Khúc thủ viên":
    "Vũ Khúc nhấn mạnh kết quả cụ thể. Chọn một thước đo để theo dõi tiến bộ nhưng dành chỗ cho những giá trị khó đếm như niềm tin.",
  "Phủ Tướng triều viên":
    "Thiên Phủ gợi cách giữ nguồn lực, Thiên Tướng gợi cách phân chia cho hợp tình. Nên thống nhất tiêu chí phân bổ trước khi nhận trách nhiệm chung.",
  "Quyền Lộc sinh phùng":
    "Quyền quyết định và lợi ích đi cùng nhau. Hãy làm rõ ai được hưởng thành quả và ai có trách nhiệm khi kế hoạch thay đổi.",
  "Dương Nhận nhập miếu":
    "Sự sắc bén của Kình Dương có thể hữu ích khi cần bảo vệ một ranh giới. Thử nói rõ điều mình muốn dừng và đề nghị một cách làm khác.",
  "Cự Cơ cư Mão":
    "Khả năng phát hiện chỗ chưa hợp lý gặp khả năng nghĩ cách thay thế. Mỗi khi phản biện, hãy đưa kèm một phương án thử được.",
  "Sinh bất phùng thời":
    "Nguyên tắc của Liêm Trinh gặp sự trì hoãn hoặc ngắt quãng. Nếu chưa thể thực hiện điều dự định, hãy xem lại thời điểm và điều kiện cần thiết.",
  "Lộc phùng lưỡng sát":
    "Cơ hội đi kèm nhiều điều kiện dễ thay đổi. Hãy kiểm tra phần đã được xác nhận trước khi cam kết dựa vào lợi ích dự kiến.",
  "Mã lạc không vong":
    "Thiên Mã gợi dịch chuyển, Tuần hoặc Triệt gợi nhịp bị ngắt. Đổi chỗ hay đổi việc chỉ đáng công khi giải quyết được vướng mắc ban đầu. Thử tìm hiểu môi trường mới trước khi quyết.",
  "Nhất sinh cô bần":
    "Tên cổ dễ gây lo. Ở đây chỉ xét khuynh hướng bỏ cách cũ quá sớm của Phá Quân hãm. Hãy giữ một phần có thể quay lại trong lúc thử cách mới. Không thể từ đó kết luận về tài sản hay tình cảm.",
  "Quân tử tại dã":
    "Một phản ứng mạnh có thể khó phát huy đúng chỗ. Trước khi đối đầu, hãy phân biệt điều cần bảo vệ ngay với điều có thể trao đổi sau.",
  "Lưỡng trùng Hoa Cái":
    "Hai dấu hiệu tích lũy đi cùng bộ Không Kiếp. Khi dự tính nguồn lực cho việc dài hạn, thử xét cả trường hợp một phần hỗ trợ đến muộn.",
};

export const librarySource = (file) =>
  "https://unpkg.com/@nhatnguyet/tu-vi@0.4.0/src/" + file + ".ts";
export const classicSource = "https://zh.wikisource.org/wiki/紫微斗數全書/卷一";

const section = {
  "dinh-phu": "定富局",
  "dinh-quy": "定贵局",
  "dinh-ban-tien": "定贫贱局",
};

export function patternSection(c, index = null) {
  const items = nhanDienCachCuc(c.raw).filter(
    (x) => index === null || x.viTri === index,
  );
  if (!items.length) return "";
  return `<details class="patterns"><summary>Cách cục${index === null ? " trên lá số" : " tại cung này"} · ${items.length}</summary>
    <p>Tên cổ chỉ mô tả thế sao. Các tên nhóm ở Mệnh lấy theo thứ tự ưu tiên của Nhật Nguyệt, không đòi hỏi đủ mọi sao trong tên. Một sao có thể góp mặt trong nhiều cách.</p>
    ${items
      .map((x) => {
        const p = c.palaces[x.viTri];
        const location = p ? " · " + p.name + " tại " + p.branch : "";
        const file = x.chuVan ? "cach-cuc-toan-thu" : "cach-cuc";
        return `<div class="finding"><h4>${x.ten}${location}</h4>
        <div class="evidence">${x.dieuKien.replaceAll("; ", ". ")}.${x.coDiBan ? " Có dị bản giữa các phái." : ""}</div>
        <p>${patternNotes[x.ten] || x.moTa}</p>
        ${x.chuVan ? `<div class="citation"><a target="_blank" rel="noopener" href="${classicSource}#${section[x.nhom]}">Toàn Thư, quyển I</a> · Chú văn theo Nhật Nguyệt<br><span lang="zh">${x.chuVan}</span></div>` : ""}
        <a class="citation" target="_blank" rel="noopener" href="${librarySource(file)}">Đối chiếu điều kiện · Nhật Nguyệt 0.4.0</a>
      </div>`;
      })
      .join("")}</details>`;
}
