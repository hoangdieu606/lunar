import { assess, report } from "./house.js";
import {
  today,
  min,
  max,
  add,
  lunar,
  info,
  matches,
  jobs,
  branches,
} from "./calendar.js";
import { sayings } from "./quotes.js";
const $ = (s) => document.querySelector(s),
  view = $("section");
const labels = ["Lịch ngày", "Lịch tháng", "Ngày tốt", "Nhắc lịch", "Cá nhân"];
const icons = [
  "M3 6H21V21H3Z M7 3V8M17 3V8M3 11H21M10 15H12V18",
  "M3 3H9V9H3ZM15 3H21V9H15ZM3 15H9V21H3ZM15 15H21V21H15Z",
  "M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z",
  "M3 18Q6 15 6 10A6 6 0 0 1 18 10Q18 15 21 18ZM10 21Q12 23 14 21",
  "M8 8A4 4 0 1 0 16 8A4 4 0 1 0 8 8M4 21A8 7 0 0 1 20 21",
];
const fmt = (s) => s.split("-").reverse().join("/");
const field = (title, name, val, type = "date", props = "") =>
  `<label>${title}<input name="${name}" type="${type}" value="${val}" ${type === "date" ? 'min="' + min + '" max="' + max + '" required' : ""} ${props}></label>`;
const birth = (y) =>
  field(
    "Năm sinh âm lịch (tuỳ chọn)",
    "year",
    y,
    "number",
    'min="1800" max="2099"',
  );
let current = today(),
  date = current,
  page = 0,
  month = date.slice(0, 7),
  data = { marks: [], events: [], year: "" };
try {
  Object.assign(data, JSON.parse(localStorage.vietCalendar));
} catch {}
function save() {
  try {
    localStorage.vietCalendar = JSON.stringify(data);
  } catch {
    alert("Trình duyệt không lưu được thay đổi sau khi đóng trang.");
  }
}
let query = {
  from: date,
  to: add(date, 30) > max ? max : add(date, 30),
  job: Object.keys(jobs)[0],
  year: data.year,
};
const note =
  "<p>Thông tin dân gian chỉ để tham khảo. Quy tắc của ứng dụng nằm trong mục Cá nhân.</p>";
function go(n, s = date) {
  if (s < min || s > max) return;
  date = s;
  page = n;
  if (n === 1) month = date.slice(0, 7);
  $("nav").innerHTML = labels
    .map(
      (t, i) =>
        `<button data-tab="${i}" class="${n === i ? "active" : ""}"><svg viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>${t}</button>`,
    )
    .join("");
  [day, calendar, search, events, profile][page]();
  scrollTo(0, 0);
}
$("#today").onclick = () => go(0, today());
$("nav").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) go(+b.dataset.tab);
};
const arrows = (html) =>
  `<div class="row"><button class="arrow" aria-label="Trước" data-step="-1">‹</button>${html}<button class="arrow" aria-label="Sau" data-step="1">›</button></div>`;
function move(n) {
  if (page === 0) go(0, add(date, n));
  if (page === 1) {
    let next = add(month + "-01", n < 0 ? -1 : 31);
    if (next.slice(0, 7) > max.slice(0, 7) || next < min) return;
    month = next.slice(0, 7);
    calendar();
  }
}
view.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.step) move(+b.dataset.step);
  if (b.dataset.day) go(0, b.dataset.day);
};
let touch;
view.ontouchstart = (e) => (touch = e.touches[0]);
view.ontouchend = (e) => {
  const t = e.changedTouches[0],
    x = t.clientX - touch.clientX;
  if (Math.abs(x) > Math.max(55, Math.abs(t.clientY - touch.clientY)))
    move(x < 0 ? 1 : -1);
};
function day() {
  const infoForJob = info(date);
  const { l, good, god, term, officer, joy, wealth, conflict, element } =
    infoForJob;
  const [y, m, d] = date.split("-"),
    q = l.jd % sayings.length;
  const liked = data.marks.includes(q);
  const allowed = Object.keys(jobs).filter((j) => matches(infoForJob, j, ""));
  const hours = l
    .getLuckyHours()
    .map((h) => `<div><b>${h.name}</b><br>${h.time.join("–")}h</div>`)
    .join("");
  view.innerHTML = `<div class="paper"><button id="month">Tháng ${+m} năm ${y} ﹀</button>
${arrows('<div class="num red">' + +d + "</div>")}
<div class="week">${new Date(date).toLocaleDateString("vi-VN", { weekday: "long", timeZone: "UTC" })}</div>
<hr><small>☾ &nbsp; Âm lịch</small>
<h2>${l.day} tháng ${["", "Giêng", 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, "Chạp"][l.month]}${l.leap_month ? " nhuận" : ""}</h2>
<p>Ngày ${l.getDayName()} · Tháng ${l.getMonthName()}<br>Năm ${l.getYearName()} · Tiết ${term}</p>
<button class="tag ${good ? "" : "red"}" id="detail">${good ? "✧ Hoàng đạo" : "Hắc đạo"} · ${god} &nbsp; ›</button></div>
<div id="due"></div>
<blockquote>${sayings[q].replace("|", "\n")}</blockquote><small>${sayings[q].includes("|") ? "Ca dao" : "Tục ngữ"} Việt Nam</small>
<button id="like" aria-label="Yêu thích" class="red" style="font-size:24px;vertical-align:middle">${liked ? "♥" : "♡"}</button>
<button class="action" id="more">Xem chi tiết ngày &nbsp; ↓</button>
<article hidden><h3>Giờ hoàng đạo</h3><div class="hours">${hours}</div>
<h3>Trực ${officer} · ${god}</h3><p>Nạp âm ${element} · Xung tuổi ${branches[conflict]}</p>
<b>Gợi ý theo ngày</b><p>${allowed.join(" · ") || "Không có việc phù hợp bộ lọc."}</p>
<b>Việc chưa phù hợp theo bộ lọc</b><p>${Object.keys(jobs)
    .filter((j) => !allowed.includes(j))
    .join(" · ")}</p>
<b>Hướng xuất hành</b><p>Hỷ thần · ${joy}<br>Tài thần · ${wealth}</p>${note}</article>`;
  data.events
    .filter((e) => e.date === date)
    .forEach((e) => {
      let p = document.createElement("p");
      p.textContent = "◆ " + e.title;
      $("#due").append(p);
    });
  $("#month").onclick = () => go(1);
  $("#like").onclick = () => {
    data.marks = liked ? data.marks.filter((k) => k !== q) : [...data.marks, q];
    save();
    day();
  };
  $("#detail").onclick = $("#more").onclick = () => {
    let a = $("article");
    a.hidden = !a.hidden;
    $("#more").textContent = a.hidden ? "Xem chi tiết ngày ↓" : "Thu gọn ↑";
    if (!a.hidden) a.scrollIntoView({ behavior: "smooth" });
  };
}
function calendar() {
  let [y, m] = month.split("-");
  let s = month + "-01",
    cells;
  cells = "<div></div>".repeat((new Date(s).getUTCDay() + 6) % 7);
  while (s.startsWith(month)) {
    const l = lunar(s);
    cells += `<button data-day="${s}" class="${s === date ? "selected" : s === today() ? "red" : ""}">${+s.slice(-2)}<span>${l.day}${l.day === 1 || s.endsWith("-01") ? "/" + l.month + (l.leap_month ? "N" : "") : ""}</span></button>`;
    s = add(s, 1);
  }
  view.innerHTML =
    arrows("<h3>Tháng " + +m + " năm " + y + "</h3>") +
    '<div class="grid">' +
    "T2 T3 T4 T5 T6 T7 CN"
      .split(" ")
      .map((t) => "<b>" + t + "</b>")
      .join("") +
    cells +
    "</div><p>Số nhỏ là ngày âm lịch · N là tháng nhuận</p>" +
    field("Đến ngày", "pick", date);
  $("input").onchange = (e) => {
    if (e.target.validity.valid) go(0, e.target.value);
  };
}
function houseView(birthYear, year) {
  view.innerHTML = `<button id="back">‹ Tìm ngày tốt</button><h2>Xem tuổi làm nhà</h2>
<p>Dùng năm âm lịch cho cả hai ô. Nếu sinh hoặc động thổ trước Tết, hãy dùng năm âm lịch trước đó.</p>
<form>${field("Năm sinh âm lịch của gia chủ", "owner", birthYear, "number", 'required min="1800" max="2090"')}
${field("Năm làm nhà âm lịch", "build", year, "number", 'required min="1900" max="2099"')}
<button class="action">Xem tuổi làm nhà</button></form>
<div id="analysis" aria-live="polite"></div>${note}`;
  $("#back").onclick = () => go(2);
  const form = $("form"),
    out = $("#analysis");
  form.oninput = () => out.replaceChildren();
  form.onsubmit = (e) => {
    e.preventDefault();
    const birth = +form.owner.value,
      year = +form.build.value;
    out.innerHTML = report(birth, year);
    const result = assess(birth, year);
    if (result) {
      query.year = String(birth);
      const options = [];
      for (let y = year + 1; y <= 2099 && options.length < 3; y++) {
        if (!assess(birth, y).failed.length) options.push(y);
      }
      if (options.length) {
        out.innerHTML +=
          "<h3>Năm hợp tiếp theo</h3>" +
          options
            .map(
              (y) =>
                '<button class="tag" data-year="' +
                y +
                '">' +
                y +
                " ›</button>",
            )
            .join(" ");
        out.onclick = (e) => {
          if (e.target.dataset.year) {
            form.build.value = e.target.dataset.year;
            form.requestSubmit();
          }
        };
      }
    }
    out.scrollIntoView();
  };
  scrollTo(0, 0);
}
function search() {
  view.innerHTML = `<h2>Tìm ngày tốt</h2><button id="house" class="tag">Xem tuổi làm nhà ›</button><p>Kim Lâu · Hoang Ốc · Tam Tai</p><form><label>Việc dự định<select name="job">${Object.keys(
    jobs,
  )
    .map((j) => "<option>" + j + "</option>")
    .join(
      "",
    )}</select></label>${birth(query.year)}${field("Từ ngày", "from", query.from)}${field("Đến ngày", "to", query.to)}<button class="action">Tìm ngày phù hợp</button></form><div id="results"></div>${note}`;
  $("#house").onclick = () => {
    const f = $("form");
    if (!f.elements.year.reportValidity()) return;
    const start = f.elements.from;
    houseView(
      f.elements.year.value,
      Math.max(1900, lunar(start.validity.valid ? start.value : today()).year),
    );
  };
  $("select").value = query.job;
  $("form").oninput = () => $("#results").replaceChildren();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    query = Object.fromEntries(new FormData(e.target));
    const { from, to, year, job } = query;
    let out = $("#results");
    if (to < from || to > add(from, 365)) {
      out.textContent = "Chọn khoảng từ 1 đến 366 ngày.";
      return;
    }
    const byYear = new Map();
    const house = job === "Làm nhà, động thổ" && year;
    let list = [];
    for (let s = from; s <= to; s = add(s, 1)) {
      const i = info(s);
      if (house) {
        const y = i.l.year;
        if (!byYear.has(y)) byYear.set(y, assess(+year, y));
        const result = byYear.get(y);
        if (!result || result.failed.length) continue;
      }
      if (matches(i, job, year))
        list.push(
          `<button class="result" data-day="${s}">${fmt(s)} · ${i.l.day}/${i.l.month}${i.l.leap_month ? " nhuận" : ""} âm<p>${i.god} hoàng đạo · Trực ${i.officer}</p></button>`,
        );
    }
    out.innerHTML =
      "<h3>" +
      list.length +
      " ngày phù hợp</h3><p>" +
      job +
      " · Trực " +
      jobs[job].join(", ") +
      (year ? " · Không xung chi " + branches[(+year + 8) % 12] : "") +
      "</p>" +
      (house
        ? "<p>Chỉ giữ ngày thuộc năm âm lịch không phạm cả ba hạn. Xem giải thích bên dưới.</p>"
        : job === "Làm nhà, động thổ"
          ? "<p>Chưa xét ba hạn vì chưa nhập năm sinh.</p>"
          : "") +
      list.join("") +
      [...byYear.keys()].map((y) => report(+year, y)).join("");
    out.scrollIntoView();
  };
}
function events() {
  view.innerHTML =
    "<h2>Nhắc lịch</h2><p>Lời nhắc hiện trên tờ lịch khi bạn mở ứng dụng.</p><form>" +
    field("Tên sự kiện", "title", "", "text", 'required maxlength="80"') +
    field("Ngày dương lịch", "date", date) +
    '<p id="equivalent"></p><button class="action">Thêm lời nhắc</button></form><div id="items"></div>';
  const input = $("[name=date]");
  input.oninput = () => {
    if (input.validity.valid) {
      let l = lunar(input.value);
      $("#equivalent").textContent =
        "Âm lịch " +
        l.day +
        "/" +
        l.month +
        (l.leap_month ? " nhuận" : "") +
        "/" +
        l.year;
    }
  };
  input.oninput();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    let item = Object.fromEntries(new FormData(e.target));
    if (!item.title.trim()) return;
    data.events.push(item);
    data.events.sort((a, b) => a.date.localeCompare(b.date));
    save();
    events();
  };
  data.events.forEach((e, i) => {
    let row = document.createElement("div");
    row.className = "row";
    row.innerHTML =
      '<button style="overflow-wrap:anywhere"></button><button class="red">Xoá</button>';
    row.firstChild.textContent = fmt(e.date) + " · " + e.title;
    row.firstChild.dataset.day = e.date;
    row.lastChild.onclick = () => {
      data.events.splice(i, 1);
      save();
      events();
    };
    $("#items").append(row);
  });
}
function profile() {
  view.innerHTML =
    "<h2>Cá nhân</h2><form>" +
    birth(data.year) +
    '<button class="action">Lưu năm sinh</button></form><h3>Câu đã lưu</h3><div id="marks"></div><article><b>Cách tính</b><p>Âm lịch Việt Nam theo lunar-date-vn, múi giờ UTC+7. Ngày hoàng đạo theo 12 thần, trực theo tháng tiết khí. Bộ lọc của ứng dụng chọn ngày hoàng đạo có trực phù hợp công việc và loại chi xung với năm sinh nếu đã nhập. Khi chọn làm nhà và nhập năm sinh, ứng dụng loại năm phạm Kim Lâu, Hoang Ốc hoặc Tam Tai. Tuổi mụ bằng năm làm nhà trừ năm sinh cộng một. Cả hai năm đều tính theo âm lịch.</p><p>Chỉ tham khảo theo phong tục. Dữ liệu cá nhân lưu trên trình duyệt này.</p></article>';
  $("form").onsubmit = (e) => {
    e.preventDefault();
    data.year = query.year = $("input").value;
    save();
    $("form button").textContent = "Đã lưu";
  };
  $("#marks").innerHTML =
    data.marks
      .map(
        (k) =>
          '<button class="result" aria-label="Bỏ lưu">' +
          sayings[k].replace("|", " ") +
          " ♥</button>",
      )
      .join("") || "<p>Chạm vào ♡ trên tờ lịch để lưu câu yêu thích.</p>";
  document.querySelectorAll("#marks button").forEach(
    (b, i) =>
      (b.onclick = () => {
        data.marks.splice(i, 1);
        save();
        profile();
      }),
  );
}
go(0);
setInterval(() => {
  let now = today();
  if (now !== current && page === 0 && date === current) go(0, now);
  current = now;
}, 30000);
