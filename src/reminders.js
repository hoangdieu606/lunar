import { today, lunar, add } from "./calendar.js";
import { upcoming, ics, holidays, tet } from "./planner.js";
import { sheet, openWheels } from "./pickers.js";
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
  if (!window.ReactNativeWebView) return Promise.resolve({ ok: true });
  const seq = ++request;
  return new Promise((resolve) => {
    function end(result) {
      clearTimeout(timer);
      window.removeEventListener("alarm", receive);
      resolve(result);
    }
    function receive(e) {
      if (e.detail.seq === seq) end(e.detail);
    }
    const timer = setTimeout(
      () => end({ ok: false, reason: "timeout" }),
      60000,
    );
    window.addEventListener("alarm", receive);
    try {
      window.ReactNativeWebView.postMessage(
        JSON.stringify({
          seq,
          ask,
          dailyTime: reminderTime(data),
          ...notificationPlan(data, today()),
        }),
      );
    } catch {
      end({ ok: false, reason: "bridge" });
    }
  });
}
export function alarmIssue({ reason, expoGo, code }) {
  const name = expoGo ? "Expo Go" : "Lịch Việt";
  const instructions = {
    blocked: `Trong cài đặt của ${name}, chọn Thông báo và bật “Cho phép thông báo”. Sau đó, quay lại và bấm chuông lần nữa.`,
    muted: `Trong phần thông báo của ${name}, hãy bật kênh “Lịch Việt” rồi bấm chuông lần nữa.`,
    channel: "Máy chưa tạo được kênh thông báo Lịch Việt.",
    permissions: "Ứng dụng chưa đọc hoặc yêu cầu được quyền thông báo.",
    read: "Máy chưa đọc được danh sách thông báo đã đặt.",
    cancel: "Máy chưa hủy được lịch nhắc cũ.",
    schedule: "Máy chưa đặt được lịch nhắc mới.",
    timeout:
      "Máy chưa phản hồi sau 60 giây. Hãy mở lại ứng dụng và kiểm tra chuông.",
    bridge: "Không gửi được lịch nhắc tới thiết bị. Hãy mở lại ứng dụng.",
  };
  return (
    (instructions[reason] || instructions.schedule) +
    (code ? " (" + code + ")" : "")
  );
}

function showAlarmIssue(view, result) {
  const settings = ["blocked", "muted"].includes(result.reason);
  const dlg = sheet(
    view,
    "Thông báo",
    `<p></p>${settings ? '<button type="button" class="action">Mở cài đặt</button>' : ""}`,
  );
  dlg.querySelector("p").textContent = alarmIssue(result);
  dlg.querySelector("[data-cancel]").textContent = "Đóng";
  if (settings) {
    const failed = () => {
      dlg.querySelector("p").textContent =
        "Hãy mở phần Thông báo trong Cài đặt của điện thoại.";
    };
    window.addEventListener("settings-failed", failed);
    dlg.addEventListener("close", () =>
      window.removeEventListener("settings-failed", failed),
    );
    dlg.querySelector(".action").onclick = () =>
      window.ReactNativeWebView.postMessage("notification-settings");
  }
}

export function refreshAlarms(data) {
  if (data.daily || Object.values(data.bells || {}).some(Boolean))
    sync(data, false);
}
export function reminderTime(data) {
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(data.dailyTime)
    ? data.dailyTime
    : "07:00";
}
export function webReminder(data, date) {
  if (window.ReactNativeWebView || document.hidden) return;
  if (!data.daily && !Object.values(data.bells || {}).some(Boolean)) return;
  const time = new Date(Date.now() + 7 * 3600000).toISOString().slice(11, 16);
  const messages = [];
  try {
    if (
      data.daily &&
      time >= reminderTime(data) &&
      localStorage.dailySeen !== date
    ) {
      messages.push("Xem tử vi hôm nay");
      localStorage.dailySeen = date;
    }
    if (time >= "07:00" && localStorage.alarmDate !== date) {
      for (const event of notificationPlan(data, date).events)
        if (event.date === date) messages.push("Ngày mai · " + event.title);
      localStorage.alarmDate = date;
    }
  } catch {
    return;
  }
  if (!messages.length) return;
  const banner = document.createElement("button");
  banner.className = "noticeBanner";
  banner.textContent = messages.join(" · ") + " ×";
  banner.onclick = () => banner.remove();
  document.body.append(banner);
  setTimeout(() => banner.remove(), 10000);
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

const pad = (n) => String(n).padStart(2, "0");
const parts = (s) => s.split("-").map(Number);
function lunarDate(s) {
  const d = lunar(s);
  return `${d.day}/${d.month}${d.leap ? " nhuận" : ""} ÂL`;
}
const count = (n) =>
  n === 0
    ? "Hôm nay"
    : n === 1
      ? "Ngày mai"
      : n < 0
        ? "Đã qua"
        : "Còn " + n + " ngày";
export function reminderRows(data, now) {
  return all(data)
    .map((e) => {
      const dates = upcoming(e, now);
      return {
        e,
        dates,
        n: (Date.parse(dates[0]) - Date.parse(now)) / 86400000,
      };
    })
    .filter((x) => x.dates.length)
    .sort((a, b) => (a.n < 0 ? 1e6 - a.n : a.n) - (b.n < 0 ? 1e6 - b.n : b.n));
}
function addReminder(view, date, save) {
  const dlg = sheet(
    view,
    "Thêm nhắc nhở mới",
    `<form class="remForm">
   <label><span class="field-label">Tên sự kiện</span><input class="field-input" name="title" required maxlength="80" placeholder="Ví dụ: Sinh nhật Mẹ, Ngày giỗ Ông..."></label>
   <div><select name="repeat" aria-label="Kiểu lặp">
     <option value="annual">Loại lịch lặp hằng năm</option><option value="once">Một lần · Dương lịch</option>
   </select>
   <div class="seg-2"><button type="button" data-mode="solar">Dương lịch</button><button type="button" data-mode="lunar">Âm lịch</button></div></div>
   <div class="dayMonth"></div>
   <label class="leapOption" hidden><input type="checkbox" name="preferLeap"> Ưu tiên tháng nhuận nếu có</label>
   <div role="alert"></div><button class="btn-primary">Lưu nhắc nhở</button></form>`,
  );
  dlg.classList.add("addSheet");
  const close = dlg.querySelector("[data-cancel]");
  close.textContent = "✕";
  close.setAttribute("aria-label", "Đóng");
  const form = dlg.querySelector("form"),
    fields = form.elements,
    when = form.querySelector(".dayMonth");
  const l = lunar(date),
    values = {
      once: date,
      solar: date,
      lunar: `${l.year}-${pad(l.month)}-${pad(l.day)}`,
    };
  let mode = "solar";
  fields.preferLeap.checked = !!l.leap;
  function paint() {
    form.querySelector("[role=alert]").textContent = "";
    const once = mode === "once";
    form.querySelector(".seg-2").hidden = once;
    for (const b of form.querySelectorAll("[data-mode]"))
      b.setAttribute("aria-pressed", b.dataset.mode === mode);
    form.querySelector(".leapOption").hidden = mode !== "lunar";
    const [y, m, d] = parts(values[mode]);
    when.innerHTML = (
      once
        ? [
            ["Ngày", d],
            ["Tháng", m],
            ["Năm", y],
          ]
        : [
            ["Ngày", d],
            ["Tháng", m],
          ]
    )
      .map(
        ([label, v]) =>
          `<button type="button" class="tap-row"><span><span class="tap-label">${label}</span><strong>${pad(v)}</strong></span><span class="tap-chev">▾</span></button>`,
      )
      .join("");
    for (const b of when.querySelectorAll("button"))
      b.onclick = () =>
        openWheels(dlg, mode, values[mode], (v) => {
          values[mode] = v;
          paint();
        });
  }
  fields.repeat.onchange = () => {
    mode = fields.repeat.value === "once" ? "once" : "solar";
    paint();
  };
  for (const b of form.querySelectorAll("[data-mode]"))
    b.onclick = () => {
      mode = b.dataset.mode;
      paint();
    };
  paint();
  form.onsubmit = (ev) => {
    ev.preventDefault();
    const title = fields.title.value.trim();
    const [, month, day] = parts(values[mode]);
    const e =
      mode === "once"
        ? { date: values.once }
        : mode === "solar"
          ? { solarAnnual: true, month, day }
          : { annual: true, month, day, preferLeap: fields.preferLeap.checked };
    if (!title || !upcoming(e, today()).length) {
      form.querySelector("[role=alert]").textContent = title
        ? "Không còn kỳ nào đến năm 2099."
        : "Nhập tên sự kiện.";
      return;
    }
    dlg.close();
    save({ ...e, title, id: Date.now() });
  };
}

function highlight(host, rows) {
  const nearest = rows.find((row) => row.n >= 0);
  host.hidden = !nearest;
  if (!nearest) return;
  const {
    e,
    dates: [s],
    n,
  } = nearest;
  const after = n === 0 && rows.find((row) => row.n > 0);
  host.classList.toggle("is-today", n === 0);
  host.innerHTML = `<div class="next-count">${n === 0 ? "Hôm<br>nay" : n === 1 ? "Ngày<br>mai" : `<b>${n}</b><span>ngày nữa</span>`}</div>
 <div class="rem-copy"><div class="next-label">${n === 0 ? "Diễn ra hôm nay" : "Sắp tới gần nhất"}</div>
 <div class="next-name"></div><div class="next-date">${fmt(s)} · ${lunarDate(s)}</div>
 ${after ? `<div class="next-after">Tiếp theo: <strong></strong> (${count(after.n)})</div>` : ""}</div>`;
  host.querySelector(".next-name").textContent = e.title;
  if (after) host.querySelector("strong").textContent = after.e.title;
}
function details(view, e, dates) {
  const dlg = sheet(
    view,
    "Ngày nhắc",
    `<div class="remDetails"><strong></strong>${dates
      .slice(0, 3)
      .map(
        (d) => `<button data-day="${d}">${fmt(d)} · ${lunarDate(d)}</button>`,
      )
      .join("")}</div>`,
  );
  dlg.querySelector("strong").textContent = e.title;
  if (!window.ReactNativeWebView) {
    const btn = document.createElement("button");
    btn.textContent = "Tải lịch (.ics)";
    btn.onclick = () => download(e, dates);
    dlg.querySelector(".remDetails").append(btn);
  }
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
export function showReminders(view, data, save, date) {
  let filter = "all",
    busy = false,
    timer;
  data.bells ??= {};
  const q = (s) => view.querySelector(s);
  view.innerHTML = `<div class="reminders">
  <div class="morning-card card">
   <div><b>Nhắc xem tử vi sáng</b><div>Thông báo nhẹ mỗi ngày lúc <button id="alarmTime" aria-label="Chọn giờ nhắc"></button></div></div>
   <button id="morning" role="switch" aria-label="Bật tắt nhắc tử vi sáng"></button>
  </div>
  <div class="next-card"></div>
  <div class="seg-bar">${[
    ["all", "Tất cả"],
    ["personal", "Cá nhân"],
    ["holiday", "Lễ Tết"],
    ["lunar", "Âm lịch"],
  ]
    .map(([cat, t]) => `<button data-cat="${cat}">${t}</button>`)
    .join("")}</div>
  <button class="btn-add" id="holidays" hidden>Ngày lễ và lịch nghỉ Tết ›</button>
  <div id="items"></div>
  <button id="addReminder" class="btn-add">+ Thêm ngày kỷ niệm / giỗ chạp</button>
  <div role="status" hidden></div>
 </div>`;
  const status = q("[role=status]");
  function toast(text) {
    clearTimeout(timer);
    status.textContent = text;
    status.hidden = false;
    timer = setTimeout(() => (status.hidden = true), 2700);
  }
  async function commit(changes, message) {
    if (busy) return;
    busy = true;
    const button = q("#addReminder");
    button.disabled = true;
    try {
      const next = { ...data, ...changes };
      const result = await sync(
        next,
        changes.daily === true ||
          Object.keys(changes.bells || {}).some(
            (id) => changes.bells[id] && !data.bells[id],
          ),
      );
      if (result.ok) {
        Object.assign(data, changes);
        if (save()) toast(message);
      } else {
        if (changes.events) {
          data.events = changes.events;
          for (const id of Object.keys(data.bells))
            if (!changes.bells[id]) delete data.bells[id];
          save();
        }
        if (view.contains(status)) showAlarmIssue(view, result);
      }
      if (view.contains(status)) render();
    } finally {
      busy = false;
      button.disabled = false;
    }
  }
  function render() {
    const rows = reminderRows(data, today());
    q("#morning").setAttribute("aria-checked", !!data.daily);
    q("#alarmTime").textContent = reminderTime(data);
    highlight(q(".next-card"), rows);
    for (const b of view.querySelectorAll("[data-cat]"))
      b.setAttribute("aria-pressed", b.dataset.cat === filter);
    q("#holidays").hidden = filter !== "holiday";
    const list = q("#items");
    list.replaceChildren();
    for (const { e, dates, n } of rows) {
      if (filter !== "all" && e.cat !== filter) continue;
      const s = dates[0],
        own = e.cat === "personal",
        enabled = !!data.bells[e.id];
      const row = document.createElement("div");
      row.className = "rem-item " + e.cat;
      const note =
        e.note ||
        (e.annual
          ? "Lặp Âm lịch" + (e.preferLeap ? " · Ưu tiên nhuận" : "")
          : e.solarAnnual
            ? "Lặp Dương lịch"
            : "Một lần");
      row.innerHTML = `<button class="date-badge" data-day="${s}"><b>${s.slice(8)}</b><span>TH${s.slice(5, 7)}</span></button>
    <div class="rem-copy">
     <${own ? "button" : "div"} class="rem-title"></${own ? "button" : "div"}>
     <div class="rem-sub">${lunarDate(s)} · ${note}</div>
     <div><span class="cd-pill ${n >= 0 && n <= 3 ? "soon" : ""}">${count(n)}</span>${own ? '<button class="del-link">Xóa</button>' : ""}</div>
    </div>
    <button aria-pressed="${enabled}" class="bell" aria-label="Bật tắt nhắc chuông" ${n < 0 ? "disabled" : ""}>${enabled ? BELL_SVG_ON : BELL_SVG_OFF}</button>`;
      const title = row.querySelector(".rem-title");
      title.textContent = e.title;
      row.querySelector(".bell").onclick = () =>
        commit(
          { bells: { ...data.bells, [e.id]: !enabled } },
          enabled ? "Đã tắt chuông nhắc" : "Đã bật chuông nhắc trước 1 ngày",
        );
      if (own) {
        title.onclick = () => details(view, e, dates);
        row.querySelector(".del-link").onclick = () => {
          const bells = { ...data.bells };
          delete bells[e.id];
          commit(
            { bells, events: data.events.filter((item) => item.id !== e.id) },
            "Đã xóa nhắc nhở cá nhân",
          );
        };
      }
      list.append(row);
    }
  }
  q("#holidays").onclick = () => {
    const y = today().slice(0, 4);
    const dlg = sheet(
      view,
      "Ngày lễ và lịch nghỉ Tết",
      `<label>Chọn năm<input name="holidayYear" type="number" min="1900" max="2099" value="${y}" required></label><div id="dates">${holidayPanel(y)}</div>`,
    );
    const input = dlg.querySelector("input");
    input.oninput = () =>
      (dlg.querySelector("#dates").innerHTML = input.validity.valid
        ? holidayPanel(+input.value)
        : "");
  };
  q("#morning").onclick = () =>
    commit(
      { daily: !data.daily },
      data.daily
        ? "Đã tắt nhắc tử vi sáng"
        : "Đã bật nhắc tử vi lúc " + reminderTime(data),
    );
  q("#alarmTime").onclick = () =>
    openWheels(view, "alarm", reminderTime(data), (dailyTime) =>
      commit({ dailyTime }, "Đã chọn " + dailyTime),
    );
  q("#addReminder").onclick = () =>
    addReminder(view, date, (event) => {
      if (filter !== "all") filter = "personal";
      const notify = upcoming(event, today()).some((d) => d > today());
      commit(
        {
          events: [...data.events, event],
          bells: { ...data.bells, [event.id]: notify },
        },
        "Đã thêm " + event.title + (notify ? " và bật chuông nhắc" : ""),
      );
    });
  for (const b of view.querySelectorAll("[data-cat]"))
    b.onclick = () => {
      filter = b.dataset.cat;
      render();
    };
  render();
}
