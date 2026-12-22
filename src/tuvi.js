import { castZiWei } from "@nhatnguyet/tu-vi";
import { lunarToSolar } from "@nhatnguyet/am-lich";
import { lunar, min, max, today, branches } from "./calendar.js";

const symbols = {
  "Tử Vi":
    "khả năng tổ chức và nhận trách nhiệm. Hãy thử phân chia vai trò rõ ràng thay vì tự gánh mọi việc",
  "Thiên Cơ":
    "sự linh hoạt và tài lập kế hoạch. Ghi rõ tiêu chí lựa chọn có thể giúp bạn bớt phân vân",
  "Thái Dương":
    "sự cởi mở và tinh thần dẫn dắt. Hãy dành chỗ cho ý kiến của người ít nói",
  "Vũ Khúc":
    "tính thực tế và kỷ luật. Một mục tiêu đo được sẽ giúp bạn theo dõi tiến độ",
  "Thiên Đồng":
    "sự hòa nhã và nhu cầu được thoải mái. Hãy nói rõ điều mình cần ngay cả khi có ý kiến khác nhau",
  "Liêm Trinh":
    "nguyên tắc và ranh giới. Bạn có thể tự hỏi quy tắc nào thực sự phục vụ mục tiêu chung",
  "Thiên Phủ":
    "khả năng giữ gìn và phân bổ nguồn lực. Hãy cân nhắc cả nhu cầu hiện tại lẫn khoản dự phòng",
  "Thái Âm":
    "sự quan sát tinh tế và đời sống nội tâm. Dành thời gian suy nghĩ riêng rồi chia sẻ có thể giúp người khác hiểu bạn",
  "Tham Lang":
    "tính tò mò và sức hút của trải nghiệm mới. Hãy chọn một điều đáng theo đuổi đến cùng",
  "Cự Môn":
    "năng lực đặt câu hỏi và tranh luận. Thử nhắc lại ý của đối phương trước khi phản biện",
  "Thiên Tướng":
    "sự công bằng và tinh thần hỗ trợ. Hãy thống nhất kỳ vọng trước khi nhận lời giúp đỡ",
  "Thiên Lương":
    "tinh thần bảo bọc và cố vấn. Hãy hỏi người khác cần lắng nghe hay cần lời khuyên",
  "Thất Sát":
    "tính quyết đoán và độc lập. Trước một thay đổi lớn, hãy cân nhắc phương án dự phòng",
  "Phá Quân":
    "động lực thay đổi cách làm cũ. Bạn có thể thử ở quy mô nhỏ trước khi thay đổi toàn bộ",
};
const topics = {
  Mệnh: "Bạn thường dựa vào thế mạnh nào khi bắt đầu một việc mới?",
  "Phụ Mẫu": "Bạn muốn giữ lại điều gì từ cách gia đình nuôi dạy mình?",
  "Phúc Đức": "Điều gì giúp bạn thấy bình an và gắn bó với gia đình?",
  "Điền Trạch": "Không gian sống thế nào giúp bạn cảm thấy ổn định?",
  "Quan Lộc": "Bạn phát huy khả năng tốt hơn trong vai trò nào ở nơi làm việc?",
  "Nô Bộc": "Bạn mong chờ điều gì ở bạn bè và đồng đội?",
  "Thiên Di": "Bạn thích nghi thế nào khi bước vào môi trường mới?",
  "Tật Ách": "Bạn dành thời gian nghỉ ngơi và chăm sóc bản thân ra sao?",
  "Tài Bạch": "Bạn thường cân bằng giữa chi tiêu và tích lũy thế nào?",
  "Tử Tức": "Bạn muốn truyền lại điều gì cho thế hệ sau?",
  "Phu Thê": "Bạn cần điều gì để cảm thấy được lắng nghe trong tình yêu?",
  "Huynh Đệ": "Bạn và anh chị em thường chia sẻ trách nhiệm ra sao?",
};
const major = (p) => p.stars.filter((s) => s.kind === "major");
const fmt = (s) => s.split("-").reverse().join("/");
const pad = (n) => String(n).padStart(2, "0");
const same = (a, b) =>
  a.day === b.day &&
  a.month === b.month &&
  a.year === b.year &&
  a.leap === b.leap;

export function birthChart(v) {
  const input = {
    day: +v.day,
    month: +v.month,
    year: +v.year,
    leap: v.leap === "yes",
  };
  const isLunar = v.calendar === "lunar";
  let solar = input;
  if (isLunar) {
    const result = lunarToSolar(input.day, input.month, input.year, input.leap);
    if (!result.hopLe) throw Error("Ngày âm hoặc tháng nhuận không tồn tại.");
    solar = result.duong;
  }
  const date = [solar.year, pad(solar.month), pad(solar.day)].join("-");
  if (date < min || date > max || date > today())
    throw Error("Ngày sinh phải từ 01/01/1900 đến hôm nay theo dương lịch.");
  const dt = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(+dt) || dt.toISOString().slice(0, 10) !== date)
    throw Error("Ngày sinh không tồn tại.");
  const c = castZiWei({ date, time: v.time, gender: v.gender, lang: "vi" });
  if (isLunar && !same(input, c.lunar))
    throw Error(
      "Ngày âm không tồn tại. Hãy kiểm tra tháng nhuận và ngày cuối tháng.",
    );
  return { c, date, different: !same(c.lunar, lunar(date)) };
}
export function reading(c, index) {
  const p = c.palaces[index],
    opposite = c.palaces[(index + 6) % 12];
  const own = major(p),
    stars = own.length ? own : major(opposite);
  return `<small>${p.stemBranch} ${index === c.bodyPalace ? " · Thân cư" : ""}</small>
<h3>Cung ${p.name}</h3><em>${topics[p.name]}</em>
${own.length ? "" : `<p>Vô chính diệu. Cung này không có chính tinh nên phần đọc tham khảo cung ${opposite.name} đối diện.</p>`}
${stars
  .map(
    (s) =>
      `<p><b>${s.name}</b>${[s.brightness, s.transformation]
        .filter(Boolean)
        .map((t) => " · " + t)
        .join("")}<br>Trong Tử vi, sao này gợi đến ${symbols[s.name]}.</p>`,
  )
  .join("")}
<details><summary>Các sao tại cung ${p.name}</summary>${p.stars.map((s) => `<p>${[s.name, s.brightness, s.transformation].filter(Boolean).join(" · ")}</p>`).join("")}</details>`;
}
const transformations = {
  "Hóa Lộc": "nơi dễ nhận ra cơ hội và điều mình trân trọng",
  "Hóa Quyền": "nơi bạn có thể muốn chủ động và nhận trách nhiệm",
  "Hóa Khoa": "nơi việc học hỏi, chia sẻ kiến thức được coi trọng",
  "Hóa Kỵ": "nơi nên chậm lại, làm rõ kỳ vọng và tránh suy diễn",
};
function overview(c) {
  const life = c.palaces[c.lifePalace],
    body = c.palaces[c.bodyPalace];
  const stars = major(life).map((s) => s.name);
  const changes = c.palaces.flatMap((p, k) =>
    p.stars.filter((s) => s.transformation).map((s) => ({ k, s, p })),
  );
  return `<details class="sources"><summary>Tổng quan Mệnh, Thân và Tứ Hóa</summary>
<p>${stars.length ? "Cung Mệnh có " + stars.join(" và ") + "." : "Mệnh vô chính diệu, tham khảo thêm cung Thiên Di."} ${life === body ? "Thân và Mệnh cùng cung. Theo cách đọc này, tính cách và cách hành động được xem xét cùng nhau." : "Thân cư " + body.name + ". Theo cách đọc này, đây là chủ đề dễ thể hiện qua hành động và lựa chọn hằng ngày."}</p>
${changes.map(({ k, s, p }) => `<button class="result" data-read="${k}">${s.name} · ${s.transformation} ›</button><p>Cung ${p.name} được xem là ${transformations[s.transformation]}.</p>`).join("")}</details>`;
}
function result({ c, date, different }) {
  const l = c.lunar;
  const order = [5, 6, 7, 8, 4, 9, 3, 10, 2, 1, 0, 11];
  return `<h2>Lá số Tử Vi</h2><p>${fmt(date)} dương · ${c.time} · Giờ ${c.hour.name}<br>${l.day}/${l.month}${l.leap ? " nhuận" : ""}/${l.year} âm · ${c.yearPillar} · ${c.yinYang}</p>
${different ? '<p class="red">Ngày âm theo Nhật Nguyệt khác bảng lịch ngày. Lá số dùng ngày âm hiển thị ở trên.</p>' : ""}
<div class="wheel"><div class="core">✧<br><b>${c.naYin}</b><br>${c.bureau.name}<hr>Mệnh tại ${branches[c.lifePalace]}<br>Thân cư ${c.palaces[c.bodyPalace].name}</div>
${order
  .map(
    (k) =>
      `<button data-palace="${k}"><span>${branches[k]}${k === c.bodyPalace ? " •" : ""}</span><b>${c.palaces[k].name}</b>${
        major(c.palaces[k])
          .map((s) => s.name)
          .join("<br>") || "—"
      }</button>`,
  )
  .join("")}</div>
<p>Chạm từng cung để đọc luận giải. Dấu • chỉ vị trí Thân.</p>
<button class="tag" id="expand">Phóng to lá số đầy đủ</button>
<dialog id="map"><button id="close">Đóng ×</button><div class="pan"></div></dialog>
${overview(c)}<article id="interpret" aria-live="polite"></article>
<button id="edit" class="tag">Sửa thông tin sinh</button>`;
}
let draft = {};
export function showChart(view) {
  const $ = (selector) => view.querySelector(selector);
  view.innerHTML = `<h2>Tử Vi Đẩu Số</h2><p>Lập lá số 12 cung theo giờ Việt Nam</p>
<form class="birth">
<label>Loại lịch<select name="calendar"><option value="solar">Dương lịch</option><option value="lunar">Âm lịch</option></select></label>
<div class="triple">${[
    ["Ngày", "day", 1, 31],
    ["Tháng", "month", 1, 12],
    ["Năm", "year", 1899, +today().slice(0, 4)],
  ]
    .map(
      ([title, name, min, max]) =>
        `<label>${title}<input type="number" inputmode="numeric" name="${name}" min="${min}" max="${max}" placeholder="${name === "year" ? "1990" : "01"}" required></label>`,
    )
    .join("")}</div>
<label id="leap" hidden>Loại tháng<select name="leap"><option value="no">Tháng thường</option><option value="yes">Tháng nhuận</option></select></label>
<div class="pair"><label>Giờ sinh<input type="time" name="time" required></label><label>Giới tính<select name="gender" required><option value="">Chọn</option><option value="male">Nam</option><option value="female">Nữ</option></select></label></div>
<p>Giờ Tý từ 23:00 đến 00:59. Lá số giữ ngày sinh đã nhập sau 23 giờ.</p>
<button class="action" type="submit">Xem</button><div role="alert" class="red"></div></form>
<div id="chart"></div><p>Lập lá số bằng <a href="https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0">Nhật Nguyệt 0.4.0</a> (UTC+7). Luận giải dựa trên biểu tượng chính tinh để tham khảo và tự suy ngẫm, không dự báo tương lai. Dữ liệu sinh chỉ giữ trong bộ nhớ khi mở trang.</p>`;
  const form = $("form"),
    out = $("#chart");
  for (const [k, v] of Object.entries(draft)) form.elements[k].value = v;
  function reset() {
    const am = form.elements.calendar.value === "lunar";
    $("#leap").hidden = !am;
    form.elements.day.max = am ? 30 : 31;
    out.replaceChildren();
    $("[role=alert]").textContent = "";
    draft = Object.fromEntries(new FormData(form));
  }
  form.oninput = reset;
  reset();
  form.onsubmit = (e) => {
    e.preventDefault();
    reset();
    try {
      const model = birthChart(draft);
      out.innerHTML = result(model);
      function select(k) {
        out
          .querySelectorAll("[data-palace]")
          .forEach((b) =>
            b.setAttribute("aria-pressed", String(+b.dataset.palace === k)),
          );
        $("#interpret").innerHTML = reading(model.c, k);
      }
      select(model.c.lifePalace);
      out.querySelectorAll("[data-read]").forEach(
        (b) =>
          (b.onclick = () => {
            select(+b.dataset.read);
            $("#interpret").scrollIntoView();
          }),
      );
      $(".wheel").onclick = (e) => {
        const b = e.target.closest("[data-palace]");
        if (b) {
          select(+b.dataset.palace);
          $("#interpret").scrollIntoView({ block: "nearest" });
        }
      };
      $("#expand").onclick = () => {
        if (!$(".pan").children.length) $(".pan").innerHTML = model.c.toSvg();
        $("#map").showModal();
      };
      $("#close").onclick = () => $("#map").close();
      $("#edit").onclick = () => form.scrollIntoView();
      out.scrollIntoView();
    } catch (err) {
      out.replaceChildren();
      $("[role=alert]").textContent = err.message;
    }
  };
}
