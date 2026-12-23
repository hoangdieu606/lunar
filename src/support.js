import { sheet } from "./pickers.js";
import { supportLinks } from "../mobile/support.mjs";

const icons = {
  people:
    '<circle cx="9" cy="7.5" r="3.5"/><path d="M2 20v-1a7 6 0 0 1 14 0v1M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 4 6"/>',
  book: '<path d="M20 21H6.5a2.5 2.5 0 0 1 0-5H20V3H6.5A2.5 2.5 0 0 0 4 5.5v13M19 16v5"/>',
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
  feedback:
    '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
};
function icon(name) {
  return `<span class="profileIcon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg></span>`;
}

export function profileActions() {
  return `<button type="button" class="surface profileRow" id="openRelatives" aria-haspopup="dialog">
    ${icon("people")}<span>Danh sách tra hộ</span><span class="profilePill" id="relativeCount"></span>
  </button>
  <div class="surface supportCard">
    <h3>Ứng dụng &amp; hỗ trợ</h3>
    <button class="profileRow" id="openGuide" aria-haspopup="dialog">${icon("book")}<span>Hướng dẫn sử dụng</span></button>
    <button class="profileRow" data-support="apps">${icon("apps")}<span>App cùng tác giả</span></button>
    <button class="profileRow" data-support="feedback">${icon("feedback")}<span>Góp ý &amp; Báo lỗi</span></button>
  </div>`;
}

export function profileSheet(view, title, body) {
  const dlg = sheet(view, title, body);
  dlg.classList.add("profileSheet");
  const close = dlg.querySelector("[data-cancel]");
  close.textContent = "Đóng";
  return dlg;
}

const topics = [
  [
    "Xem lịch ngày và tháng",
    "Vuốt sang trái để xem ngày tiếp theo, sang phải để lùi một ngày. Chạm vào câu nói trên tờ lịch để đọc ý nghĩa.",
    "Ở tab <b>Tháng</b>, số lớn là ngày dương, số nhỏ bên dưới là ngày âm. Chọn một ô rồi bấm <b>Xem ngày</b>. Bấm <b>Hôm nay</b> để trở về ngày hiện tại.",
  ],
  [
    "Đổi ngày âm và dương",
    "Mở <b>Tháng → Đổi ngày</b>. Chọn <b>Dương → Âm</b> hoặc <b>Âm → Dương</b>, rồi chạm vào ô ngày.",
    "Cuộn từng cột ngày, tháng, năm. Nếu đổi từ ngày âm thuộc tháng nhuận, đánh dấu <b>Tháng nhuận</b>. Bấm <b>Xong</b> để xem kết quả và <b>Mở ngày</b> để xem tờ lịch.",
  ],
  [
    "Tìm ngày tốt và xem tuổi làm nhà",
    "Trong tab <b>Ngày</b>, mở <b>Chi tiết ngày &amp; tìm ngày tốt</b>. Chọn việc dự định, ngày bắt đầu và kết thúc rồi bấm <b>Tìm ngày phù hợp</b>. Mở từng kết quả để đọc lý do.",
    "Muốn xem tuổi làm nhà, chọn <b>Xem tuổi làm nhà</b> ở cuối trang. Nhập năm sinh và năm dự định động thổ theo âm lịch. Nếu ngày sinh trước Tết, hãy kiểm tra năm âm bằng mục <b>Đổi ngày</b>.",
  ],
  [
    "Nhắc ngày giỗ, sinh nhật và lễ Tết",
    "Trong <b>Tất cả</b> và <b>Âm lịch</b>, trăng khuyết màu tím đánh dấu mùng 1, trăng tròn màu vàng đánh dấu ngày rằm. Bật chuông một lần để nhắc hằng tháng cho loại ngày đó, kể cả tháng nhuận.",
    "Mở <b>Nhắc → Thêm ngày kỷ niệm / giỗ chạp</b>. Đặt tên, giữ chế độ lặp hằng năm và chọn <b>Âm lịch</b> cho ngày giỗ hoặc <b>Dương lịch</b> cho sinh nhật dương.",
    "Chọn ngày và tháng rồi bấm <b>Lưu nhắc nhở</b>. Chỉ chọn ưu tiên tháng nhuận nếu muốn nhắc vào tháng nhuận thay cho tháng thường trong năm có hai tháng trùng tên.",
    "Bật chuông cạnh sự kiện và cho phép thông báo trên điện thoại để được nhắc lúc 7 giờ sáng hôm trước. Vào <b>Nhắc → Lễ Tết</b> để xem ngày lễ và lịch nghỉ Tết.",
  ],
  [
    "Xem thời tiết và đổi địa điểm",
    "Trong tab <b>Ngày</b>, chạm <b>Thời tiết</b> và chọn tỉnh, thành. Chạm vào nhiệt độ để xem dự báo từng ngày và điểm dự báo cụ thể. Bấm <b>Đổi</b> để chọn nơi khác.",
    "Nhiệt độ hiển thị từ thấp nhất đến cao nhất trong ngày. Cột Mưa là xác suất mưa cao nhất trong ngày. Bạn vẫn có thể xem Ngũ hành và tuổi xung trong <b>Chi tiết ngày</b>.",
  ],
  [
    "Lưu hồ sơ và tra hộ người thân",
    "Ở <b>Cá nhân</b>, nhập tên và ngày sinh dương lịch rồi chọn <b>Lưu hồ sơ cá nhân</b>. Chạm bút chì để sửa. Hồ sơ và lời nhắc được lưu trên thiết bị này.",
    "Mở <b>Danh sách tra hộ → Thêm hồ sơ</b>, nhập tên và ngày sinh rồi lưu. Khi vào <b>Thần số học</b> hoặc <b>Bản đồ sao cá nhân</b>, chạm <b>Hồ sơ của tôi</b> để chọn người cần xem. Bản đồ sao cần thêm giờ và nơi sinh.",
  ],
  [
    "Xem tử vi, trải bài và gieo quẻ",
    "Mở <b>Tử vi hằng ngày</b> ở nhóm phương Tây để chọn cung hoàng đạo hoặc nhóm phương Đông để chọn con giáp. Chạm <b>Hôm nay</b>, <b>Ngày mai</b> hoặc <b>Tuần này</b> để đổi kỳ xem.",
    "Trong <b>Bài Tarot</b>, chọn một lá hoặc ba lá rồi chạm để lật bài. Trong <b>Bói quẻ Khổng Minh</b>, gieo quẻ mới hoặc nhập số từ 1 đến 384 để xem lại một quẻ.",
  ],
];

function openGuide(view) {
  const content = topics
    .map(
      ([title, ...steps], i) =>
        `<details name="guide" ${i === 0 ? "open" : ""}><summary>${title}</summary>${steps.map((step) => `<p>${step}</p>`).join("")}</details>`,
    )
    .join("");
  const dlg = profileSheet(
    view,
    "Hướng dẫn sử dụng",
    `<div class="guideTopics">${content}</div>`,
  );
  for (const topic of dlg.querySelectorAll("details")) {
    topic.ontoggle = () => {
      if (topic.open) topic.scrollIntoView({ block: "nearest" });
    };
  }
}

export function bindSupport(view) {
  view.querySelector("#openGuide").onclick = () => openGuide(view);
  for (const button of view.querySelectorAll("[data-support]")) {
    button.onclick = () => {
      const key = button.dataset.support;
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage("support:" + key);
      } else if (key === "apps") {
        window.open(supportLinks.apps, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = supportLinks.feedback;
      }
    };
  }
}
