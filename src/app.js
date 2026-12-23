import { showDayDetail } from "./day-detail.js";
import { genderPicker } from "./birth-fields.js";
import { showDestiny } from "./destiny.js";

import { personal } from "./personal.js";
import { sources } from "./almanac.js";
import { assess, report } from "./house.js";
import { today, min, max, add, lunar, jobs } from "./calendar.js";
import { applyCalendarTheme, renderDay } from "./day-view.js";
import { showWeather, refreshWeather } from "./weather-ui.js";
import { changeMonth, renderMonth, renderConverter } from "./month-view.js";
import { showProfile } from "./profile-ui.js";
import {
  showReminders,
  defaults,
  webReminder,
  refreshAlarms,
} from "./reminders.js";
const $ = (s) => document.querySelector(s),
  view = $("section");

const field = (title, name, val, type = "number", props = "") =>
  `<label>${title}<input name="${name}" type="${type}" value="${val}" ${props}></label>`;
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
const query = {
  from: date,
  to: add(date, 30) > max ? max : add(date, 30),
  job: Object.keys(jobs)[0],
  year: /^(18|19|20)\d{2}$/.test(data.year) ? String(data.year) : "",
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
    () => showDayDetail(view, date, query, houseView, toolsView),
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
  if (view.querySelector("dialog[open]") || !touch) return;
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
  showWeather(view, date, data, save);
  $("#month").onclick = () => go(1);
  for (const button of view.querySelectorAll("#day-advice, #detail, #more"))
    button.onclick = () => {
      query.from = query.to = date;
      go(5);
    };
}
function calendar() {
  renderMonth(view, date, data.events);
  renderConverter($("#convert"), date);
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
function events() {
  showReminders(view, data, save, date);
}
function profile() {
  showProfile(view, data, () => {
    if (!save()) return false;
    query.year = data.year;
    return true;
  });
}
refreshAlarms(data, save);
webReminder(data, today());
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    webReminder(data, today());
    if (page === 0) refreshWeather();
  }
});

window.addEventListener("native-back", () => {
  const dialog = Array.from(view.querySelectorAll("dialog[open]")).at(-1);
  const back = document.querySelector("[data-back]:not([hidden]),#back");
  if (dialog) dialog.close();
  else if (back) back.click();
  else if (page !== 0) go(0);
  else window.ReactNativeWebView?.postMessage("exit");
});

go(0);
setInterval(() => {
  let now = today();
  if (now !== current) {
    if (page === 0 && date === current) go(0, now);
    if (page === 3 && !view.querySelector("dialog[open]")) events();
    refreshAlarms(data, save);
  }
  webReminder(data, now);
  if (!document.hidden && page === 0) refreshWeather();
  current = now;
}, 30000);
