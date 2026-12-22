import { classicSource } from "./tuvi-patterns.js";

// Short passages from 諸星問答論, vol. I. Preserve the mixed traditional /
// simplified headings in the linked transcription so each fragment resolves.
export const passages = {
  "Tử Vi": [
    "問紫微所主若何？",
    "乃中天之尊星為帝座",
    "Hình tượng đế tọa gợi người giữ vai trò trung tâm. Lịch Việt liên hệ với cách tập hợp và phân việc.",
  ],
  "Thiên Cơ": [
    "問天機所主如何？",
    "有靈機應變之志",
    "Sách nhắc đến sự linh hoạt ứng biến. Có thể xem cách bạn đổi kế hoạch khi có thông tin mới.",
  ],
  "Thái Dương": [
    "問太陽所主若何？",
    "乃官祿之樞機",
    "Sách gắn Thái Dương với vai trò then chốt trong Quan Lộc. Ứng dụng liên hệ hình tượng ánh sáng với việc đứng ra dẫn dắt.",
  ],
  "Vũ Khúc": [
    "問武曲星所主為何？",
    "性剛果決",
    "Sách mô tả tính cứng cỏi và quả quyết. Lời luận xét cách chuyển một quyết định thành việc làm cụ thể.",
  ],
  "Thiên Đồng": [
    "問天同星所主若何？",
    "有機樞無亢激",
    "Nét linh hoạt, ít cực đoan gợi cách ứng xử dung hòa.",
  ],
  "Liêm Trinh": [
    "問廉貞所主若何？",
    "在數司權令",
    "Hình tượng quyền lệnh là điểm xuất phát để bàn về kỷ luật và giới hạn.",
  ],
  "Thiên Phủ": [
    "問天府所主若何？",
    "為財帛之主宰",
    "Sách liên hệ sao này với việc trông coi tài vật. Từ đó có thể xét cách giữ và phân bổ nguồn lực.",
  ],
  "Thái Âm": [
    "問太陰星所主若何？",
    "天儀表有上弦下弦之用",
    "Sách dùng hình ảnh các tuần trăng. Cách liên hệ với sự quan sát những chuyển biến tinh tế là gợi ý của ứng dụng.",
  ],
  "Tham Lang": [
    "問貪狼所主若何？",
    "化氣為桃花",
    "Hình ảnh đào hoa gợi sức thu hút. Lịch Việt mở rộng sang khả năng kết nối và hứng thú với trải nghiệm mới.",
  ],
  "Cự Môn": [
    "問巨門所主若何？",
    "口舌之非",
    "Lời cổ nhắc đến điều tiếng do lời nói. Có thể đối chiếu với cả cách phản biện lẫn cách xử lý hiểu lầm.",
  ],
  "Thiên Tướng": [
    "問天相星所主若何？",
    "見人難，有惻隱之心",
    "Sách nói thấy người gặp khó thì động lòng trắc ẩn. Từ đó xét cả sự hỗ trợ và nguy cơ nhận quá nhiều phần việc của người khác.",
  ],
  "Thiên Lương": [
    "問天梁星所主若何？",
    "化氣為蔭",
    "Chữ ấm có nghĩa che chở. Lời luận liên hệ với cách bảo ban và dìu dắt.",
  ],
  "Thất Sát": [
    "問七殺星所主若何？",
    "乃斗中之上將",
    "Hình tượng vị tướng gợi khả năng tự quyết khi tình thế đòi hỏi hành động.",
  ],
  "Phá Quân": [
    "問破軍所主若何？",
    "故化氣曰耗",
    "Chữ hao nhắc đến phần phải bỏ đi. Lời luận xét cái giá của việc thay cũ bằng mới.",
  ],
  "Hóa Lộc": [
    "问化禄星所主若何？",
    "禄为福德之神",
    "Lộc gắn với điều có ích hoặc đem lại niềm vui. Hãy xem lĩnh vực của cung mang hóa để hiểu lợi ích đó.",
  ],
  "Hóa Quyền": [
    "问化权星所主若何？",
    "权星掌判生杀之神",
    "Hình tượng quyền phán quyết được diễn giải ở đây qua quyền chủ động và trách nhiệm.",
  ],
  "Hóa Khoa": [
    "问化科星所主若何？",
    "主掌文墨之星",
    "Sách nói đến văn chương và chữ nghĩa. Lịch Việt liên hệ với học tập, khả năng diễn đạt và sự tín nhiệm.",
  ],
  "Hóa Kỵ": [
    "问化忌星所主若何？",
    "忌为多管之神",
    "Lời cổ nhắc việc can dự nhiều. Lịch Việt dùng hình ảnh này để bàn về điều vướng bận và cách làm rõ kỳ vọng.",
  ],
};
const related = {
  "Văn Xương": "問文昌星所主若何？",
  "Văn Khúc": "问文曲星所主若何？",
  "Tả Phù": "问左辅所主若何？",
  "Hữu Bật": "问右弼所主若何？",
  "Thiên Khôi": "问天魁天钺星所主若何？",
  "Thiên Việt": "问天魁天钺星所主若何？",
  "Thiên Mã": "问天马星所主若何？",
  "Lộc Tồn": "问禄存星所主若何？",
  "Kình Dương": "问擎羊星所主若何？",
  "Đà La": "问陀罗星所主若何？",
  "Hỏa Tinh": "问火星所主若何？",
  "Linh Tinh": "问铃星所主若何？",
  "Thiên Hình": "问天刑星所主若何？",
  "Thiên Diêu": "问天姚星所主若何？",
  "Thiên Khốc": "问天哭天虚二星所主若何？",
  "Thiên Hư": "问天哭天虚二星所主若何？",
  "Thiên Thương": "问天伤天使所主若何？",
  "Thiên Sứ": "问天伤天使所主若何？",
};
export function classicNote(name) {
  const [section, excerpt, meaning] = passages[name] || [related[name]];
  if (!section)
    return `<p class="citation">Vị trí ${name} theo Nhật Nguyệt 0.4.0. Ý nghĩa và ví dụ tại cung này do Lịch Việt biên soạn.</p>`;
  return `<details><summary>Nguồn về ${name} · Toàn Thư</summary>
    ${excerpt ? `<div class="evidence" lang="zh">${excerpt}</div><p>${meaning}</p>` : "<p>Phần diễn giải hiện đại do Lịch Việt biên soạn. Bạn có thể đối chiếu cách mô tả trong sách cổ.</p>"}
    <a class="citation" target="_blank" rel="noopener" href="${classicSource}#${section}">Tử Vi Đẩu Số Toàn Thư · Quyển I · Chư tinh vấn đáp luận · ${name}</a>
  </details>`;
}
