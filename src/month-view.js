import { add, info, iso, lunar, max, min, today } from "./calendar.js";
import { holidays, occurs, solar } from "./planner.js";
import { lunarLabel, weekday } from "./day-view.js";

export const fmt = (s) => s.split("-").reverse().join("/");
export const lunarText = (l) =>
  l.day + "/" + l.month + (l.leap ? " nhuận" : "") + "/" + l.year;

export function changeMonth(s, step) {
  const [year, month, day] = s.split("-").map(Number);
  const last = new Date(Date.UTC(year, month + step, 0));
  last.setUTCDate(Math.min(day, last.getUTCDate()));
  return iso(last);
}

export function monthContent(date, events) {
  const [y, m] = date.split("-");
  const month = date.slice(0, 7);
  const now = today();
  const selected = lunar(date);
  const items = holidays(y);
  const start = month + "-01";
  let cells = "<div></div>".repeat((new Date(start).getUTCDay() + 6) % 7);
  for (let s = start; s.startsWith(month); s = add(s, 1)) {
    const { l, good } = info(s);
    const mark =
      items.has(s) ||
      [1, 15].includes(l.day) ||
      events.some((e) => occurs(e, s, l));
    const label =
      l.day +
      (l.day === 1 || s === start ? "/" + l.month + (l.leap ? "N" : "") : "");
    cells += `<button ${s === date ? "data-day" : "data-select"}="${s}" aria-label="${fmt(s)}, âm lịch ${lunarText(l)}" aria-pressed="${s === date}" ${s === now ? 'aria-current="date"' : ""}>
      ${+s.slice(-2)}<span>${label}</span><span class="dots">${good ? '<span class="dot"></span>' : ""}${mark ? '<span class="dot special"></span>' : ""}</span></button>`;
  }
  return `<div class="surface month-card">
    <div class="row month-title">
      <button class="arrow" data-step="-1" aria-label="Tháng trước" ${month === min.slice(0, 7) ? "disabled" : ""}>‹</button>
      <h2>Tháng ${+m}, ${y}</h2>
      <button class="arrow" data-step="1" aria-label="Tháng sau" ${month === max.slice(0, 7) ? "disabled" : ""}>›</button>
    </div>
    <div class="legend"><span><span class="dot"></span> Hoàng đạo</span>
    <span><span class="dot special"></span> Lễ, mùng 1, rằm, nhắc lịch</span></div>
    <div class="month-grid">
      ${"T2 T3 T4 T5 T6 T7 CN"
        .split(" ")
        .map((t) => `<b>${t}</b>`)
        .join("")}
      ${cells}
    </div>
  </div>
  <div class="row surface selected-date">
    <div>${weekday(date).name} · ${fmt(date)}
      <b class="serif">Âm lịch · ${lunarLabel(selected)}</b>
      <div id="month-notices"></div>
    </div>
    <button class="primary" data-day="${date}">Xem ngày</button>
  </div>
  <div id="convert" class="surface"></div>`;
}

export function renderMonth(view, date, events) {
  view.innerHTML = monthContent(date, events);
  const l = lunar(date);
  const notices = [...(holidays(date.slice(0, 4)).get(date) || [])];
  for (const e of events) if (occurs(e, date, l)) notices.push(e.title);
  view.querySelector("#month-notices").textContent = notices.join(" · ");
}

export function convertDate({ year, month, day, leap }, fromLunar) {
  if (fromLunar) return solar({ year, month, day, leap });
  const result = new Date(Date.UTC(year, month - 1, day));
  if (result.getUTCDate() !== day || result.getUTCMonth() !== month - 1)
    throw new RangeError();
  return iso(result);
}

export function renderConverter(root, date, fromLunar = false) {
  const l = lunar(date);
  const [y, m, d] = date.split("-").map(Number);
  root.innerHTML = `<div class="row">
    <b>Đổi ngày</b>
    <div class="switch">
      <button aria-pressed="${!fromLunar}">Dương → Âm</button>
      <button aria-pressed="${fromLunar}">Âm → Dương</button>
    </div>
  </div>
  <form>
    <div class="date-fields">
      <label>Ngày<input type="number" inputmode="numeric" name="day" min="1" max="${fromLunar ? 30 : 31}" value="${fromLunar ? l.day : d}" required></label>
      <label>Tháng<input type="number" inputmode="numeric" name="month" min="1" max="12" value="${fromLunar ? l.month : m}" required></label>
      <label>Năm<input type="number" inputmode="numeric" name="year" min="${fromLunar ? 1899 : 1900}" max="2099" value="${fromLunar ? l.year : y}" required></label>
    </div>
    ${fromLunar ? `<label class="leap-option"><input type="checkbox" name="leap" ${l.leap ? "checked" : ""}>Tháng nhuận</label>` : ""}
    <div id="conversion" aria-live="polite"></div>
  </form>`;
  const form = root.querySelector("form");
  const output = root.querySelector("#conversion");
  let lastValid = date;
  root.querySelector('[aria-pressed="false"]').onclick = () =>
    renderConverter(root, lastValid, !fromLunar);
  form.onsubmit = (event) => event.preventDefault();
  form.oninput = () => {
    if (!form.checkValidity()) {
      output.textContent = "Nhập đủ ngày, tháng và năm trong phạm vi lịch.";
      return;
    }
    const fields = form.elements;
    let s;
    try {
      s = convertDate(
        {
          day: +fields.day.value,
          month: +fields.month.value,
          year: +fields.year.value,
          leap: !!fields.leap?.checked,
        },
        fromLunar,
      );
    } catch {
      output.textContent = fromLunar
        ? "Ngày âm không tồn tại. Kiểm tra ngày và tháng nhuận."
        : "Ngày dương lịch không tồn tại.";
      return;
    }
    if (s < min || s > max) {
      output.textContent = "Ngoài khoảng 1900–2099.";
      return;
    }
    lastValid = s;
    const result = lunar(s);
    output.innerHTML = `<div><b class="eyebrow">${fromLunar ? "Dương lịch" : "Âm lịch"}</b>
      <b class="serif">${fromLunar ? fmt(s) : lunarText(result)}</b>
      ${weekday(s).name} · Ngày ${result.getDayName()} · Năm ${result.getYearName()}</div>
      <button type="button" data-day="${s}">Mở</button>`;
  };
  form.oninput();
}
