import {
  chartControls,
  chartStats,
  quickMenu,
  gridOrder,
  themeButton,
  applyTheme,
  chartHeader,
  emblem,
  compass,
  filters,
} from "./tuvi-ui.js";
import { elementOf, khoaNote } from "./star-elements.js";
import { classicNote } from "./tuvi-classics.js";
import { starContext } from "./tuvi-context.js";
import { decadeReading, yearReading, yearModel } from "./tuvi-periods.js";
import { glossary } from "./stars.js";
import { castZiWei, decadeLuck } from "@nhatnguyet/tu-vi";
import {
  major,
  reading,
  overview,
  changeText,
  sources,
} from "./tuvi-reading.js";
export { reading, overview };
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
const transformations = {
  "Hóa Lộc": "nơi dễ nhận ra cơ hội và điều mình trân trọng",
  "Hóa Quyền": "nơi bạn có thể muốn chủ động và nhận trách nhiệm",
  "Hóa Khoa":
    "nơi việc học, khả năng diễn đạt và uy tín có thể giúp tháo gỡ vướng mắc",
  "Hóa Kỵ": "nơi nên chậm lại, làm rõ kỳ vọng và tránh suy diễn",
};
const kinds = {
  major: "Chính tinh",
  minor: "Phụ tinh",
  growth: "Vòng Tràng Sinh",
  "year-ring": "Vòng Thái Tuế",
  scholar: "Vòng Bác Sỹ",
};
export function starInfo(c, k, j, change) {
  const p = c.palaces[k],
    s = p.stars[j];
  const name = change ? s.transformation : s.name;
  const description = change
    ? transformations[name]
    : symbols[name] || glossary[name];
  const peers = major(p)
    .filter((t) => t !== s)
    .map((t) => t.name);
  return `<small>${change ? "Tứ Hóa" : kinds[s.kind]}${groupNames[category(s, change)] ? " · " + groupNames[category(s, change)] : ""} · ${p.stemBranch}</small><h2>${name} <span class="elementName" data-element="${elementOf(name)}">Hành ${elementOf(name)}</span></h2>
 <b>Cung ${p.name}${p.isBody ? " · Thân đóng tại đây" : ""}</b>
 <p>${change ? "Cung này được xem là " : "Theo lối đọc biểu tượng, " + name + " gợi đến "}${description}.</p>
 ${s.brightness ? `<p>Độ sáng của ${s.name} · <b>${s.brightness}</b></p>` : ""}
 ${s.transformation ? `<p>${changeText(p, s)}</p>` : ""}
 ${name === "Hóa Khoa" ? khoaNote : ""}
 ${!change ? starContext(c, p, s) : ""}
 ${peers.length && change ? `<p>Chính tinh đồng cung · ${peers.join(", ")}</p>` : ""}
 ${classicNote(name)}
 <em>${topics[p.name]}</em>
 <button class="action" data-read="${k}">Luận giải cung ${p.name}</button>`;
}
// Conventional secondary-star associations. Unclassified stars stay neutral.
const helpful = new Set(
  "Thiên Tài|Thiên Thọ|Thiên Giải|Thai Phụ|Đường Phù|Thiếu Dương|Tấu Thư|Thiên Việt|Thiên Mã|Thiên Trù|Ân Quang|Hồng Loan|Thiếu Âm|Hỷ Thần|Văn Xương|Long Trì|Quốc Ấn|Nguyệt Đức|Thiên Y|Thiên Khôi|Hữu Bật|Bát Tọa|Thiên Phúc|Long Đức|Lộc Tồn|Tả Phù|Tam Thai|Phong Cáo|Bác Sỹ|Thiên Đức|Thiên Hỷ|Phúc Đức|Lực Sĩ|Văn Khúc|Phượng Các|Giải Thần|Địa Giải|Thanh Long|Thiên Quý|Thiên Quan|Lưu Niên Văn Tinh".split(
    "|",
  ),
);
const adverse = new Set(
  "Thiên Hình|Thiên Không|Cô Thần|Tang Môn|Phi Liêm|Linh Tinh|Thiên La|Quan Phù|Bệnh Phù|Địa Không|Địa Kiếp|Thiên Thương|Kiếp Sát|Phá Toái|Tử Phù|Đại Hao|Thiên Khốc|Thiên Hư|Tuế Phá|Phục Binh|Đà La|Thiên Sứ|Quan Phủ|Hỏa Tinh|Lưu Hà|Bạch Hổ|Kình Dương|Địa Võng|Quả Tú|Điếu Khách|Trực Phù|Tiểu Hao".split(
    "|",
  ),
);
export function category(s, change = false) {
  if (change) return s.transformation === "Hóa Kỵ" ? "bad" : "good";
  if (s.kind === "major" || s.kind === "growth") return s.kind;
  if (s.group === "auspicious") return "good";
  if (s.group === "malefic") return "bad";
  return helpful.has(s.name) ? "good" : adverse.has(s.name) ? "bad" : "other";
}
const groupNames = { good: "Cát tinh", bad: "Hung tinh", other: "Trung tính" };
function groups(p) {
  const cols = { good: [], bad: [], other: [] };
  for (const s of p.stars) {
    const group = cols[category(s)];
    if (group) group.push(starButton(p, s));
    if (s.transformation) cols[category(s, true)].push(starButton(p, s, true));
  }
  return `<div class="starLeft" role="group" aria-label="Cát tinh và sao trung tính">${cols.good.join("")}${cols.other.join("")}</div>
  <div class="starRight" role="group" aria-label="Hung tinh">${cols.bad.join("")}</div>`;
}
function starButton(p, s, change = false) {
  const j = p.stars.indexOf(s);
  const name = change ? s.transformation : s.name;
  const element = elementOf(name);
  const label = [
    name,
    "hành " + element,
    groupNames[category(s, change)],
    change ? null : s.brightness,
  ]
    .filter(Boolean)
    .join(" · ");
  return `<button class="astroStar" data-element="${element}" title="${label}" aria-label="${label}" data-star="${j}" data-k="${p.index}" data-change="${change}">${name}${!change && s.brightness ? ` <span class="level">${s.brightness[0]}</span>` : ""}</button>`;
}
export function board(c, date) {
  const l = c.lunar;
  const ages = new Map(decadeLuck(c).map((d) => [d.palaceIndex, d.fromAge]));
  const cells = gridOrder
    .map((k) => {
      const p = c.palaces[k];
      const growth = p.stars.find((s) => s.kind === "growth");
      return `<div class="palace" data-cell="${k}">
 <button data-palace="${k}" class="palaceName"><span>${p.stemBranch[0]}.${p.branch}</span><b>${p.name}</b><span>${ages.get(k)}</span></button>
 <div class="principals">${
   major(p)
     .map((s) => starButton(p, s))
     .join("") || "<span>Vô chính diệu</span>"
 }</div>
 <div class="satellites">${groups(p)}</div>
 <div class="foot">${growth ? starButton(p, growth) : ""}${p.isBody ? "<b>THÂN</b>" : ""}${p.tuan ? "<span>Tuần</span>" : ""}${p.triet ? "<span>Triệt</span>" : ""}</div></div>`;
    })
    .join("");
  const entries = [
    ["Dương lịch", fmt(date)],
    [
      "Âm lịch",
      l.day + "/" + l.month + (l.leap ? " nhuận" : "") + "/" + l.year,
    ],
    ["Giờ sinh", c.time + " · " + c.hour.name],
    ["Năm sinh", c.yearPillar],
    ["Âm dương", c.yinYang],
    ["Bản mệnh", c.naYin, c.naYin.split(" ").at(-1)],
    ["Cục", c.bureau.name, c.bureau.name.split(" ")[0]],
    ["Mệnh tại", branches[c.lifePalace]],
    ["Thân cư", c.palaces[c.bodyPalace].name],
  ];
  return `<div class="paperChart"><div class="sky" data-overview>
    ${compass}<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="aspects" aria-hidden="true"></svg>
    <div class="centerCard">
    <button class="summaryButton" type="button" aria-label="Đọc tổng quan lá số">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8Z"/></svg>
      <span class="skyTitle">LÁ SỐ TỬ VI</span>
      <span class="nameLine"><span class="identity"></span><span class="seal">TỬ<br>VI</span></span>
    </button>
    <dl>${entries.map(([a, b, el]) => `<dt>${a}</dt><dd${el ? ` data-element="${el}"` : ""}>${b}</dd>`).join("")}</dl>
    ${filters()}</div></div>${cells}</div>`;
}

function result({ c, date, different }) {
  return `${chartHeader(c)}
  ${different ? '<p class="red">Ngày âm theo Nhật Nguyệt khác bảng lịch ngày. Lá số dùng ngày âm hiển thị ở giữa.</p>' : ""}
  <div class="chartWorkspace">
    <div class="boardArea">
      <div class="viewport"><div class="frame">${board(c, date)}</div></div>
      ${chartStats(c)}
      <p class="instructions">Chạm ô giữa để đọc tổng quan, chọn cung để xem luận giải hoặc chạm tên sao để tra cứu.</p>
    </div>
    <aside>${quickMenu(c)}
      <div id="readerHost">
        <div class="readingCard panel">
          <div class="readerBar"><button id="previous">‹ Quay lại</button><button data-overview>Tổng quan</button><button id="dismiss" autofocus>Đóng ×</button></div>
          <div id="interpret"></div>
          ${sources()}<p class="readingNote">Tử Vi là quan niệm truyền thống. Chỉ dùng để tham khảo, không dùng để quyết định về sức khỏe, tài chính hay pháp lý.</p>
        </div>
      </div>
    </aside>
  </div>
  <dialog id="map" aria-label="Phóng to lá số"><div class="row"><button id="close">Đóng ×</button><button id="minus" aria-label="Thu nhỏ">−</button><button id="fit">Vừa màn hình</button><button id="plus" aria-label="Phóng to">+</button></div><div class="pan"></div></dialog>
  <dialog id="explain"></dialog>`;
}

let draft = {};
export function showChart(view) {
  const $ = (selector) => view.querySelector(selector);
  view.innerHTML = `<div class="birthPage">
    <div class="formHeader"><span>${emblem}Lịch Việt</span>${themeButton}</div>
    <div class="birthPanel panel">
      <div class="birthIntro">${compass}<div class="birthMark">✧</div>
      <h1>Lá số Tử Vi</h1><p>Nhập thông tin sinh theo giờ Việt Nam</p></div>
<form class="birth"><label>Họ tên (tuỳ chọn)<input placeholder="Nhập họ tên" name="fullName" maxlength="48" autocomplete="off"></label>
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
<button class="action" type="submit">Xem lá số</button><div role="alert" class="red"></div></form>
</div><details class="birthSource"><summary>Dữ liệu sinh và cách lập lá số</summary><p>Lập lá số bằng <a href="https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0">Nhật Nguyệt 0.4.0</a> (UTC+7). Cách chia cát và hung tinh dùng nhóm của thư viện và bảng bổ sung của ứng dụng, có thể khác theo trường phái. Luận giải dựa trên biểu tượng chính tinh để tham khảo và tự suy ngẫm, không dự báo tương lai. Thông tin sinh chỉ giữ trong bộ nhớ khi mở trang. Toàn bộ lá số và lời luận được tạo trên thiết bị. Ứng dụng không gửi thông tin sinh hoặc lá số đi.</p></details></div>
<div id="chart" hidden></div>`;
  applyTheme(view);
  const form = $("form"),
    out = $("#chart");
  for (const [k, v] of Object.entries(draft)) form.elements[k].value = v;
  let observer;
  function reset() {
    observer?.disconnect();
    $(".birthPage").hidden = false;
    out.hidden = true;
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
      const { c } = model;
      const name = draft.fullName.trim();
      $(".identity").textContent = name || "Tổng quan";
      $(".owner").textContent = name ? " · " + name : "";
      $(".birthPage").hidden = true;
      out.hidden = false;
      applyTheme(view);
      const dialog = $("#explain"),
        card = $(".readingCard"),
        host = $("#readerHost");
      const controls = chartControls(out, c.lifePalace);
      const content = $("#interpret");
      const previous = $("#previous");
      const trail = [];
      let current;
      function show(page) {
        current = page;
        const { k = null, star, year, decade, scroll = 0, opened = [] } = page;
        const isOverview = k === null && year == null && decade == null;
        const p = c.palaces[k];
        const period = year != null ? yearModel(c, year) : null;
        controls.select(
          period?.minor.index ?? decade ?? k ?? c.lifePalace,
          period ? (period.d?.palaceIndex ?? null) : undefined,
        );
        previous.hidden = !trail.length;
        $(".readerBar [data-overview]").hidden = isOverview;
        if (year != null) content.innerHTML = yearReading(c, year, period);
        else if (decade != null) content.innerHTML = decadeReading(c, decade);
        else if (isOverview) {
          content.innerHTML = overview(c);
          $(".readerName").textContent = name || "Lá số của bạn";
        } else if (star) {
          content.innerHTML = starInfo(
            c,
            k,
            +star.star,
            star.change === "true",
          );
        } else {
          content.innerHTML =
            reading(c, k) +
            `<details class="starList"><summary>Tra sao trong cung</summary><div class="chips">${p.stars.map((s) => starButton(p, s) + (s.transformation ? starButton(p, s, true) : "")).join("")}</div></details>`;
        }
        card
          .querySelectorAll("details")
          .forEach((el, i) => (el.open = opened.includes(i)));
        dialog.setAttribute(
          "aria-label",
          isOverview
            ? "Tổng quan lá số"
            : content.querySelector("h2").textContent,
        );
        if (dialog.open) {
          $("#dismiss").focus({ preventScroll: true });
          dialog.scrollTop = scroll;
        } else if (page.top != null) window.scrollTo(0, page.top);
        else if (host.getBoundingClientRect().top < 0)
          host.scrollIntoView({ block: "start" });
      }
      function navigate(page) {
        if (
          !dialog.open &&
          (window.matchMedia("(max-width: 1000px)").matches || $("#map").open)
        ) {
          trail.length = 0;
          dialog.append(card);
          dialog.showModal();
        } else if (current) {
          trail.push({
            ...current,
            top: window.scrollY,
            scroll: dialog.scrollTop,
            opened: Array.from(card.querySelectorAll("details"), (el, i) =>
              el.open ? i : -1,
            ).filter((i) => i >= 0),
          });
        }
        show(page);
      }
      dialog.onclose = () => {
        if (dialog.open) return;
        trail.length = 0;
        previous.hidden = true;
        host.append(card);
      };
      previous.onclick = () => show(trail.pop());
      $("#dismiss").onclick = () => dialog.close();
      function chooseYear(year) {
        show({ year });
        $("#readingYear").focus({ preventScroll: true });
      }
      out.onchange = (e) => {
        if (e.target.id === "readingYear") chooseYear(+e.target.value);
      };
      out.onclick = (e) => {
        const filter = e.target.closest("[data-filter]");
        const star = e.target.closest("[data-star]");
        const cell = e.target.closest("[data-cell]");
        const read = e.target.closest("[data-read]");
        const year = e.target.closest("[data-year]");
        const step = e.target.closest("[data-step-year]");
        const decade = e.target.closest("[data-decade]");
        if (step) chooseYear(current.year + Number(step.dataset.stepYear));
        else if (year) navigate({ year: +year.dataset.year });
        else if (decade) navigate({ decade: +decade.dataset.decade });
        else if (filter) controls.setFilter(filter.dataset.filter);
        else if (star)
          navigate({ k: +star.dataset.k, star: { ...star.dataset } });
        else if (cell) navigate({ k: +cell.dataset.cell });
        else if (read) navigate({ k: +read.dataset.read });
        else if (e.target.closest("[data-overview]")) navigate({});
      };
      show({ k: c.lifePalace });
      const container = $(".viewport"),
        pan = $(".pan");
      let factor = 1;
      function fit(host, multiplier) {
        const frame = host.querySelector(".frame");
        if (
          !frame ||
          !host.clientWidth ||
          (host === container && out.classList.contains("listed"))
        )
          return;
        if (host === container)
          host.style.setProperty(
            "--ratio",
            frame.offsetWidth + "/" + frame.offsetHeight,
          );
        const ratio =
          Math.min(
            (host.clientWidth - 1) / frame.offsetWidth,
            (host.clientHeight - 1) / frame.offsetHeight,
          ) * multiplier;
        frame.style.transform = "scale(" + ratio + ")";
        if (host === pan) {
          frame.parentElement.style.width =
            Math.ceil(frame.offsetWidth * ratio) + "px";
          frame.parentElement.style.height =
            Math.ceil(frame.offsetHeight * ratio) + "px";
          frame.style.left = "0";
        } else
          frame.style.left =
            Math.max(0, (host.clientWidth - frame.offsetWidth * ratio) / 2) +
            "px";
      }
      const navHeight = document.querySelector("main > nav");
      function layout() {
        const reserved =
          container.getBoundingClientRect().top +
          window.scrollY +
          navHeight.offsetHeight +
          10;
        container.style.setProperty("--reserved", Math.ceil(reserved) + "px");
        fit(container, 1);
        fit(pan, factor);
      }
      observer = new ResizeObserver(layout);
      observer.observe(container);
      observer.observe(navHeight);
      observer.observe($(".chartHeader"));
      observer.observe(container.firstElementChild);
      observer.observe(pan);
      layout();

      function zoom(value) {
        factor = Math.min(8, Math.max(1, value));
        layout();
        if (factor === 1) pan.scrollTo(0, 0);
      }
      $("#expand").onclick = () => {
        if (!pan.children.length) {
          const sheet = document.createElement("div");
          sheet.append(container.firstElementChild.cloneNode(true));
          pan.append(sheet);
        }
        $("#map").showModal();
        zoom(1);
      };
      $("#fit").onclick = () => zoom(1);
      $("#minus").onclick = () => zoom(factor / 1.4);
      $("#plus").onclick = () => zoom(factor * 1.4);
      $("#close").onclick = () => $("#map").close();
      $("#edit").onclick = () => {
        reset();
        window.scrollTo(0, 0);
        form.elements.fullName.focus({ preventScroll: true });
      };
      window.scrollTo(0, 0);
    } catch (err) {
      reset();
      $("[role=alert]").textContent = err.message;
    }
  };
  return () => {
    observer?.disconnect();
    delete document.body.dataset.theme;
  };
}
