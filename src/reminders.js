import { today, lunar, add, max, min } from "./calendar.js";
import { upcoming, ics } from "./planner.js";
import { sheet } from "./birth-fields.js";
import { fmt, lunarText } from "./month-view.js";

const BELL_SVG_ON =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0" fill="none"/></svg>';
const BELL_SVG_OFF =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/><line x1="3" y1="3" x2="21" y2="21" opacity="0.65"/></svg>';

const BUILTIN_EVENTS = [
  {
    id: "ram_next",
    title: "Rằm tháng Âm lịch",
    cat: "lunar",
    type: "lunar_monthly",
    day: 15,
    note: "Ngày tốt lễ bái, chay tịnh",
  },
  {
    id: "mung1_next",
    title: "Mùng 1 đầu tháng Âm",
    cat: "lunar",
    type: "lunar_monthly",
    day: 1,
    note: "Khởi đầu tháng mới hanh thông",
  },
  {
    id: "noel",
    title: "Lễ Giáng sinh (Noel)",
    cat: "holiday",
    type: "solar",
    day: 25,
    month: 12,
    note: "Ngày lễ quốc tế",
  },
  {
    id: "tet_dl",
    title: "Tết Dương lịch",
    cat: "holiday",
    type: "solar",
    day: 1,
    month: 1,
    note: "Nghỉ lễ năm mới",
  },
  {
    id: "ong_tao",
    title: "Cúng Ông Công Ông Táo",
    cat: "lunar",
    type: "lunar",
    day: 23,
    month: 12,
    note: "23 tháng Chạp Âm lịch",
  },
  {
    id: "tet_al",
    title: "Tết Nguyên Đán (Mùng 1)",
    cat: "holiday",
    type: "lunar",
    day: 1,
    month: 1,
    note: "Tết cổ truyền Việt Nam",
  },
  {
    id: "gio_to",
    title: "Giỗ Tổ Hùng Vương",
    cat: "holiday",
    type: "lunar",
    day: 10,
    month: 3,
    note: "Mùng 10/3 Âm lịch",
  },
  {
    id: "30_4",
    title: "Ngày Giải phóng miền Nam",
    cat: "holiday",
    type: "solar",
    day: 30,
    month: 4,
    note: "Nghỉ lễ toàn quốc",
  },
  {
    id: "vu_lan",
    title: "Lễ Vu Lan",
    cat: "lunar",
    type: "lunar",
    day: 15,
    month: 7,
    note: "Rằm tháng 7 Âm lịch",
  },
  {
    id: "trung_thu",
    title: "Tết Trung thu",
    cat: "holiday",
    type: "lunar",
    day: 15,
    month: 8,
    note: "Rằm tháng 8 Âm lịch",
  },
];

export const defaults = BUILTIN_EVENTS.map((e) => ({
  ...e,
  monthly: e.type === "lunar_monthly",
  annual: e.type === "lunar",
  solarAnnual: e.type === "solar",
}));
const all = (data) => [
  ...defaults,
  ...data.events.map((e) => ({ ...e, cat: "personal" })),
];
export function notificationPlan(data, from) {
  const events = all(data)
    .filter((e) => data.bells?.[e.id])
    .flatMap((e) =>
      upcoming(e, from)
        .filter((d) => d > from)
        .map((d) => ({ date: add(d, -1), title: e.title })),
    );
  return {
    daily: !!data.daily,
    events: events.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 60),
  };
}
let request = 0;
function sync(data, ask) {
  if (!window.ReactNativeWebView) return Promise.resolve(true);
  const seq = ++request;
  return new Promise((resolve) => {
    function end(ok) {
      clearTimeout(timer);
      window.removeEventListener("alarm", receive);
      resolve(ok);
    }
    function receive(e) {
      if (e.detail.seq === seq) end(e.detail.ok);
    }
    const timer = setTimeout(() => end(false), 60000);
    window.addEventListener("alarm", receive);
    window.ReactNativeWebView.postMessage(
      JSON.stringify({ seq, ask, ...notificationPlan(data, today()) }),
    );
  });
}
export function refreshAlarms(data) {
  if (data.daily || Object.values(data.bells || {}).some(Boolean))
    sync(data, false);
}
export function webReminder(data, date) {
  if (
    window.ReactNativeWebView ||
    document.hidden ||
    new Date(Date.now() + 7 * 3600000).getUTCHours() < 7
  )
    return;
  if (!data.daily && !Object.values(data.bells || {}).some(Boolean)) return;
  const plan = notificationPlan(data, date);
  const titles = plan.events
    .filter((ev) => ev.date === date)
    .map((ev) => "Ngày mai · " + ev.title);
  if (plan.daily) titles.unshift("Xem tử vi hôm nay");
  if (!titles.length) return;
  try {
    if (localStorage.alarmDate === date) return;
    localStorage.alarmDate = date;
  } catch {
    return;
  }
  const banner = document.createElement("button");
  banner.className = "noticeBanner";
  banner.textContent = titles.join(" · ") + " ×";
  banner.onclick = () => banner.remove();
  document.body.append(banner);
  setTimeout(() => banner.remove(), 10000);
}
function addReminder(view, date, save) {
  const dialog = sheet(
    view,
    "Thêm nhắc nhở",
    `<form class="bioForm">
 <label>Tên sự kiện<input name="title" required maxlength="80" placeholder="Sinh nhật, ngày giỗ…"></label>
 <div class="pills"><button type="button" data-mode="solar">Dương lịch</button><button type="button" data-mode="lunar">Âm lịch</button><button type="button" data-mode="once">Một lần</button></div>
 <div class="when"></div><div class="nextDate"></div><div role="alert"></div><button class="action">Lưu nhắc nhở</button></form>`,
  );
  const form = dialog.querySelector("form"),
    fields = form.elements,
    when = form.querySelector(".when"),
    hint = form.querySelector(".nextDate");
  let mode;
  function read() {
    if (mode === "once") return { date: fields.date.value };
    const day = +fields.day.value,
      month = +fields.month.value;
    if (
      mode === "solar" &&
      day > new Date(Date.UTC(2000, month, 0)).getUTCDate()
    )
      return null;
    return mode === "lunar"
      ? { day, month, annual: true, preferLeap: fields.preferLeap.checked }
      : { day, month, solarAnnual: true };
  }
  function preview() {
    const e = read();
    if (!e || when.querySelector(":invalid")) {
      hint.textContent = "";
      return;
    }
    const s = upcoming(e, today())[0];
    hint.textContent = s
      ? `${mode === "once" ? "" : "Hằng năm · Kỳ tới "}${fmt(s)} · ${lunarText(lunar(s))} âm`
      : "";
  }
  function setMode(key) {
    mode = key;
    for (const b of dialog.querySelectorAll("[data-mode]"))
      b.setAttribute("aria-pressed", b.dataset.mode === key);
    const l = lunar(date),
      isLunar = key === "lunar";
    when.innerHTML =
      key === "once"
        ? `<label>Ngày dương lịch<input name="date" type="date" required min="${min}" max="${max}" value="${date}"></label>`
        : `<div class="dayMonth"><label>Ngày<input type="number" min="1" max="${isLunar ? 30 : 31}" name="day" value="${isLunar ? l.day : +date.slice(8)}" inputmode="numeric" required></label>
    <label>Tháng<input type="number" min="1" max="12" name="month" value="${isLunar ? l.month : +date.slice(5, 7)}" inputmode="numeric" required></label></div>
    ${isLunar ? `<label class="leapOption"><input type="checkbox" name="preferLeap" ${l.leap ? "checked" : ""}> Ưu tiên tháng nhuận nếu có</label>` : ""}`;
    preview();
  }
  for (const b of dialog.querySelectorAll("[data-mode]"))
    b.onclick = () => setMode(b.dataset.mode);
  setMode("solar");
  form.oninput = () => {
    form.querySelector("[role=alert]").textContent = "";
    preview();
  };
  form.onsubmit = (ev) => {
    ev.preventDefault();
    const event = read(),
      title = fields.title.value.trim();
    if (!event || !title || !upcoming(event, today()).length) {
      form.querySelector("[role=alert]").textContent = title
        ? "Kiểm tra lại ngày, tháng của sự kiện."
        : "Nhập tên sự kiện.";
      return;
    }
    dialog.close();
    save({ ...event, title, id: Date.now() });
  };
}
function download(e, dates) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([ics(e.title, dates, e.id)], {
      type: "text/calendar;charset=utf-8",
    }),
  );
  a.download = "lich-nhac.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export function showReminders(view, data, save, date) {
  const filters = [
    ["all", "Tất cả"],
    ["personal", "Cá nhân"],
    ["holiday", "Lễ Tết"],
    ["lunar", "Âm lịch"],
  ];
  let filter = "all",
    busy = false;
  data.bells ??= {};
  const q = (s) => view.querySelector(s);
  view.innerHTML = `<div class="pageStack reminders">
 <div class="nextEvent userBanner"><div class="counter"></div><div><small>Sắp tới</small><h2></h2><span></span></div></div>
 <div class="surface row"><div><b>Nhắc xem tử vi sáng</b><small>07:00 hằng ngày${window.ReactNativeWebView ? "" : " · Khi mở web"}</small></div><button role="switch" aria-label="Nhắc xem tử vi sáng" id="morning"></button></div>
 <div class="pills">${filters.map(([id, text]) => `<button data-cat="${id}">${text}</button>`).join("")}</div>
 <button id="addReminder" class="addNew">＋ Thêm ngày kỷ niệm / giỗ chạp</button>
 <div role="status"></div><div id="items" class="pageStack"></div></div>`;
  const status = q("[role=status]");
  async function commit(next) {
    if (busy) return;
    busy = true;
    const button = q("#addReminder");
    button.disabled = true;
    try {
      if (await sync(next, true)) {
        Object.assign(data, {
          bells: next.bells,
          daily: next.daily,
          events: next.events,
        });
        save();
        status.textContent = "";
      } else
        status.textContent =
          "Chưa đặt được lịch nhắc. Kiểm tra quyền thông báo của ứng dụng.";
      if (view.contains(status)) render();
    } finally {
      busy = false;
      button.disabled = false;
    }
  }
  const count = (n) =>
    n === 0
      ? "Hôm nay"
      : n === 1
        ? "Ngày mai"
        : n < 0
          ? "Đã qua"
          : "Còn " + n + " ngày";
  function render() {
    const now = today();
    q("#morning").setAttribute("aria-checked", !!data.daily);
    for (const b of view.querySelectorAll("[data-cat]"))
      b.setAttribute("aria-pressed", filter === b.dataset.cat);
    const rows = all(data)
      .filter((e) => filter === "all" || filter === e.cat)
      .map((e) => {
        const dates = upcoming(e, now),
          n = (Date.parse(dates[0]) - Date.parse(now)) / 86400000;
        return { e, dates, n };
      })
      .filter((x) => x.dates.length)
      .sort(
        (a, b) => (a.n < 0 ? 1e6 - a.n : a.n) - (b.n < 0 ? 1e6 - b.n : b.n),
      );
    const first = rows[0];
    q(".nextEvent").hidden = !first || first.n < 0;
    if (first && first.n >= 0) {
      q(".counter").innerHTML = first.n
        ? `<b>${first.n}</b>ngày`
        : "Hôm<br>nay";
      q(".nextEvent h2").textContent = first.e.title;
      q(".nextEvent span").textContent =
        fmt(first.dates[0]) + " · " + lunarText(lunar(first.dates[0])) + " âm";
    }
    const list = q("#items");
    list.replaceChildren();
    if (!rows.length) list.textContent = "Chưa có ngày nhắc.";
    for (const { e, dates, n } of rows) {
      const s = dates[0],
        enabled = !!data.bells[e.id],
        own = e.cat === "personal";
      const row = document.createElement("div");
      row.className = "surface reminderRow " + e.cat;
      row.innerHTML = `<div class="reminderLine"><button class="reminderDate" data-day="${s}">${s.slice(8)}<small>Thg ${+s.slice(5, 7)}</small></button>
    <div><b class="eventName"></b><small>${lunarText(lunar(s))} âm · ${count(n)}</small>
    <small>${own ? (e.annual ? "Hằng năm · Âm lịch" + (e.preferLeap ? " · Ưu tiên nhuận" : "") : e.solarAnnual ? "Hằng năm · Dương lịch" : "Một lần") : e.note}</small></div>
    <button class="bell" aria-pressed="${enabled}" aria-label="Nhắc trước một ngày" ${n < 0 ? "disabled" : ""}>${enabled ? BELL_SVG_ON : BELL_SVG_OFF}</button></div>`;
      row.querySelector(".eventName").textContent = e.title;
      row.querySelector(".bell").onclick = () =>
        commit({ ...data, bells: { ...data.bells, [e.id]: !enabled } });
      if (own) {
        const actions = document.createElement("div");
        actions.className = "reminderActions";
        if (dates.length > 1)
          actions.innerHTML = `<details><summary>Các kỳ tới</summary>${dates
            .slice(0, 3)
            .map((d) => `<button data-day="${d}">${fmt(d)}</button>`)
            .join("")}</details>`;
        if (!window.ReactNativeWebView) {
          const btn = document.createElement("button");
          btn.textContent = "Tải lịch (.ics)";
          btn.onclick = () => download(e, dates);
          actions.append(btn);
        }
        const del = document.createElement("button");
        del.className = "red";
        del.textContent = "Xóa";
        del.onclick = () => {
          const bells = { ...data.bells };
          delete bells[e.id];
          commit({
            ...data,
            bells,
            events: data.events.filter((item) => item.id !== e.id),
          });
        };
        actions.append(del);
        row.append(actions);
      }
      list.append(row);
    }
  }
  q("#morning").onclick = () => commit({ ...data, daily: !data.daily });
  q("#addReminder").onclick = () =>
    addReminder(view, date, (event) => {
      data.events.push(event);
      filter = "personal";
      save();
      render();
    });
  for (const b of view.querySelectorAll("[data-cat]"))
    b.onclick = () => {
      filter = b.dataset.cat;
      render();
    };
  render();
}
