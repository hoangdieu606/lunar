import { genderPicker } from "./birth-fields.js";
import { showDestiny } from "./destiny.js";
import { holidays, tet } from "./planner.js";

import { personal } from "./personal.js";
import { dayPanel, rules, judge, reasons, sources } from "./almanac.js";
import { assess, report } from "./house.js";
import {
  today,
  min,
  max,
  add,
  lunar,
  info,
  jobs,
  branches,
} from "./calendar.js";
import { applyCalendarTheme, renderDay } from "./day-view.js";
import {
  fmt,
  lunarText,
  changeMonth,
  renderMonth,
  renderConverter,
} from "./month-view.js";
import { showProfile } from "./profile-ui.js";
import {
  showReminders,
  defaults,
  webReminder,
  refreshAlarms,
} from "./reminders.js";
const $ = (s) => document.querySelector(s),
  view = $("section");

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
  data = { events: [], year: "" };
try {
  Object.assign(data, JSON.parse(localStorage.vietCalendar));
} catch {}
function save() {
  try {
    localStorage.vietCalendar = JSON.stringify(data);
    return true;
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
let disposeDestiny;
function go(n, s = date) {
  if (s < min || s > max) return;
  disposeDestiny?.();
  disposeDestiny = undefined;
  date = s;
  page = n;
  view.dataset.page = n;
  applyCalendarTheme(date, !!data.dark);
  for (const button of document.querySelectorAll("nav button")) {
    const active = (n === 5 ? 0 : n) === +button.dataset.tab;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  [
    day,
    calendar,
    () => {
      disposeDestiny = showDestiny(view, data);
    },
    events,
    profile,
    search,
  ][page]();
  view.scrollTop = 0;
  scrollTo(0, 0);
}
$("#calendar-theme").onclick = () => {
  data.dark = !data.dark;
  applyCalendarTheme(date, data.dark);
  save();
};
$("#today").onclick = () => go(0, today());
$("nav").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) go(+b.dataset.tab);
};
const arrows = (html) =>
  `<div class="row"><button class="arrow" aria-label="Trước" data-step="-1">‹</button>${html}<button class="arrow" aria-label="Sau" data-step="1">›</button></div>`;
function move(n) {
  if (page === 0) go(0, add(date, n));
  if (page === 5 && $("#results")) {
    const next = add(date, n);
    if (next < min || next > max) return;
    query.from = query.to = next;
    go(5, next);
  }
  if (page === 1) go(1, changeMonth(date, n));
}
view.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.step) move(+b.dataset.step);
  if (b.dataset.day) go(0, b.dataset.day);
  if (b.dataset.select) go(1, b.dataset.select);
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
  renderDay(view, date, [
    ...data.events,
    ...defaults.filter((e) => data.bells?.[e.id]),
  ]);
  $("#month").onclick = () => go(1);
  $("#detail").onclick = $("#more").onclick = () => {
    query.from = query.to = date;
    go(5);
  };
}
function holidayPanel(y) {
  const { d, start, end } = tet(y);
  const entries = [...holidays(y)]
    .map(([s, ns]) => [s, ns.filter((n) => !n.startsWith("Nghỉ Tết"))])
    .filter(([, ns]) => ns.length);
  return `<h3>Tết Nguyên đán ${y}</h3><button class="tag" data-day="${d}">Mùng 1 · ${fmt(d)} ›</button>
 ${start ? `<p><b>Nghỉ từ ${fmt(start)} đến hết ${fmt(end)}</b><br>Áp dụng cho công chức, viên chức nghỉ thứ Bảy và Chủ nhật. Doanh nghiệp có thể áp dụng lịch khác.</p><small>Theo Báo Chính phủ</small>` : "<p>Chưa có dữ liệu lịch nghỉ chính thức của năm này trong ứng dụng.</p>"}
 <h3>Ngày lễ và kỷ niệm</h3><p>Danh sách bao gồm cả những ngày không được nghỉ làm.</p>
 ${entries.map(([s, ns]) => `<button class="result" data-day="${s}">${fmt(s).slice(0, 5)} · ${ns.join(" · ")}<br><span>${lunarText(lunar(s))} âm</span></button>`).join("")}`;
}
function calendar() {
  const y = date.slice(0, 4);
  renderMonth(view, date, data.events);
  renderConverter($("#convert"), date);
  view.insertAdjacentHTML(
    "beforeend",
    `<details id="holidays" class="surface"><summary>Ngày lễ và lịch nghỉ Tết ${y}</summary>
    ${field("Chọn năm", "holidayYear", y, "number", 'min="1900" max="2099" required')}<div id="dates">${holidayPanel(y)}</div></details>`,
  );
  const yearInput = $("[name=holidayYear]");
  yearInput.oninput = () =>
    ($("#dates").innerHTML = yearInput.validity.valid
      ? holidayPanel(+yearInput.value)
      : "");
}
function houseView(birthYear, year) {
  view.innerHTML = `<button id="back">‹ Tìm ngày tốt</button><h2>Xem tuổi làm nhà</h2>
<p>Dùng năm âm lịch cho cả hai ô. Nếu sinh hoặc động thổ trước Tết, hãy dùng năm âm lịch trước đó.</p>
<form>${field("Năm sinh âm lịch của gia chủ", "owner", birthYear, "number", 'required min="1800" max="2090"')}
${field("Năm làm nhà âm lịch", "build", year, "number", 'required min="1900" max="2099"')}
<button class="action">Xem tuổi làm nhà</button></form>
<div id="analysis" aria-live="polite"></div>`;
  $("#back").onclick = () => go(5);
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
  view.scrollTop = 0;
  scrollTo(0, 0);
}
function toolsView() {
  view.innerHTML = `<button id="back">‹ Ngày tốt</button><h2>Hướng nhà và sao hạn</h2>
<form>${field("Năm sinh âm lịch", "owner", +query.year >= 1900 ? query.year : "", "number", 'required min="1900" max="2099"')}
${genderPicker(false)}
${field("Năm xem âm lịch", "target", Math.max(1900, lunar(date).year), "number", 'required min="1900" max="2099"')}
<button class="action">Tra cứu</button></form><div id="answer"></div>${sources}`;
  $("#back").onclick = () => go(5);
  let gender = data.profile?.gender || "male";
  const pick = (key) => {
    gender = key;
    for (const b of view.querySelectorAll("[data-gender]"))
      b.setAttribute("aria-pressed", b.dataset.gender === gender);
    $("#answer").replaceChildren();
  };
  for (const b of view.querySelectorAll("[data-gender]"))
    b.onclick = () => pick(b.dataset.gender);
  pick(gender);
  $("form").oninput = () => $("#answer").replaceChildren();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    $("#answer").innerHTML = personal(+v.owner, +v.target, gender);
    $("#answer").scrollIntoView();
  };
  view.scrollTop = 0;
  scrollTo(0, 0);
}
function renderDates(items) {
  return items
    .map(
      ({
        s,
        i,
        a,
      }) => `<details><summary>${fmt(s)} · ${i.l.day}/${i.l.month}${i.l.leap_month ? " nhuận" : ""} âm<br><span>${i.god} · Trực ${i.officer}</span></summary>
${reasons(a)}<button class="result" data-day="${s}">Mở lịch ngày ›</button></details>`,
    )
    .join("");
}
function search() {
  const selectedInfo = info(date);
  const { l, good, god, term, officer, joy, wealth, conflict, element } =
    selectedInfo;
  const hours = l
    .getLuckyHours()
    .map((h) => `<div><b>${h.name}</b><br>${h.time.join("–")}h</div>`)
    .join("");

  view.innerHTML = `<button data-day="${date}" class="red">‹ Lịch ngày</button>
${arrows("<h2>" + fmt(date) + "</h2>")}
<p>${lunarText(l)} âm · ${l.getDayName()} · ${term}</p>
<article><b>${god} · ${good ? "Hoàng đạo" : "Hắc đạo"} · Trực ${officer}</b>
<p>${element} · Xung tuổi ${branches[conflict]}</p>
<h3>Giờ hoàng đạo</h3><div class="hours">${hours}</div>
<b>Hướng xuất hành</b><p>Hỷ thần · ${joy}<br>Tài thần · ${wealth}</p>
<details><summary>Tra sao và ngày kỵ</summary>${dayPanel(rules(selectedInfo))}</details></article>
<h2>Tìm ngày tốt</h2><p>Chọn việc để xem ngày này hoặc mở rộng khoảng ngày.</p><button id="house" class="tag">Xem tuổi làm nhà ›</button><button class="tag" id="tools">Hướng nhà và sao hạn ›</button><form><label>Việc dự định<select name="job">${Object.keys(
    jobs,
  )
    .map((j) => "<option>" + j + "</option>")
    .join(
      "",
    )}</select></label><div id="first">${birth(query.year)}</div><div id="second">${field("Năm sinh âm lịch cô dâu (tuỳ chọn)", "partner", query.partner || "", "number", 'min="1800" max="2099"')}</div>${field("Từ ngày", "from", query.from)}${field("Đến ngày", "to", query.to)}<button class="action">Tìm ngày phù hợp</button></form><div id="results"></div>${sources}`;
  $("#house").onclick = () => {
    const f = $("form");
    if (!f.elements.year.reportValidity()) return;
    const start = f.elements.from;
    houseView(
      f.elements.year.value,
      Math.max(1900, lunar(start.validity.valid ? start.value : today()).year),
    );
  };
  $("#tools").onclick = toolsView;
  $("select").value = query.job;
  $("select").onchange = () => {
    const wedding = $("select").value === "Cưới hỏi";
    $("#first label").firstChild.nodeValue = wedding
      ? "Năm sinh âm lịch chú rể (tuỳ chọn)"
      : "Năm sinh âm lịch (tuỳ chọn)";
    $("#second").hidden = $("#second input").disabled = !wedding;
  };
  $("select").onchange();
  $("form").oninput = () => $("#results").replaceChildren();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    query = Object.fromEntries(new FormData(e.target));
    const { from, to, year, job } = query;
    if (job === "Cưới hỏi" && year && query.partner && from <= to) {
      const bride = +query.partner;
      if (bride > lunar(to).year || +year > lunar(to).year) {
        $("#results").textContent =
          "Năm sinh phải từ năm âm lịch đang xét trở về trước.";
        return;
      }
    }
    let out = $("#results");
    if (to < from || to > add(from, 365)) {
      out.textContent = "Chọn khoảng từ 1 đến 366 ngày.";
      return;
    }
    const byYear = new Set();
    const house = job === "Làm nhà, động thổ" && year;
    const selected = [],
      rejected = [],
      alternatives = [];
    for (let s = from; s <= to; s = add(s, 1)) {
      const i = info(s);
      if (house) byYear.add(i.l.year);
      const a = judge(rules(i), job, year, query.partner);
      (a.pass ? selected : rejected).push({ s, i, a });
    }
    if (!selected.length) {
      for (
        let s = add(to, 1);
        s <= max && s <= add(to, 365) && alternatives.length < 3;
        s = add(s, 1)
      ) {
        const i = info(s),
          a = judge(rules(i), job, year, query.partner);
        if (a.pass) alternatives.push({ s, i, a });
      }
    }
    out.innerHTML = `<h3>${selected.length} ngày phù hợp</h3><p>${job} · Chạm vào ngày để xem lý do.</p>
    ${!year || (job === "Cưới hỏi" && !query.partner) ? "<p>Chưa xét đủ tuổi. Kết quả chỉ áp dụng cho dữ liệu đã nhập.</p>" : ""}
    ${selected.length ? "" : "<p>Thử mở rộng khoảng ngày hoặc chọn năm khác.</p>"}
    <div class="picks">${renderDates(selected)}</div>
    ${alternatives.length ? "<h3>Gợi ý ngoài khoảng đã chọn</h3><p>Ngày phù hợp trong 365 ngày kế tiếp.</p>" + renderDates(alternatives) : ""}
    <details class="reject"><summary>${rejected.length} ngày bị loại · Xem lý do</summary></details>
    ${[...byYear.keys()].map((y) => report(+year, y)).join("")}`;
    const reject = $(".reject");
    reject.ontoggle = () => {
      if (reject.open && reject.children.length === 1)
        reject.insertAdjacentHTML("beforeend", renderDates(rejected));
    };
    if (from === to && rejected.length) {
      reject.open = true;
      reject.insertAdjacentHTML("beforeend", renderDates(rejected));
      reject.querySelector("details").open = true;
      out.prepend(reject);
    }
    out.scrollIntoView();
  };
}
function events() {
  showReminders(view, data, save, date);
}
function profile() {
  showProfile(view, data, () => {
    query.year = data.year;
    return save();
  });
}
refreshAlarms(data);
webReminder(data, today());
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) webReminder(data, today());
});

go(0);
setInterval(() => {
  let now = today();
  if (now !== current) {
    if (page === 0 && date === current) go(0, now);
    if (page === 3 && !view.querySelector("dialog[open]")) events();
    refreshAlarms(data);
  }
  webReminder(data, now);
  current = now;
}, 30000);
