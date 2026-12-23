import { tapRow, openWheels } from "./pickers.js";
import { add, info, iso, lunar, max, min, today } from "./calendar.js";
import { holidays, occurs, solar } from "./planner.js";
import { lunarLabel, weekday, showNotices } from "./day-view.js";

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
  const offset = (new Date(start).getUTCDay() + 6) % 7;
  const weeks = Math.ceil(
    (offset + new Date(Date.UTC(+y, +m, 0)).getUTCDate()) / 7,
  );
  let cells = "<div></div>".repeat(offset);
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
  return `<div class="surface month-card" style="--weeks:${weeks}">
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
      <button type="button" id="month-notices" hidden></button>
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
  const btn = view.querySelector("#month-notices");
  btn.hidden = !notices.length;
  btn.textContent = notices.join(" · ");
  btn.onclick = () =>
    showNotices(
      view,
      notices.map((name) => [fmt(date), name]),
    );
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
  const kind = fromLunar ? "lunarDate" : "date";
  const label = fromLunar ? "Âm lịch" : "Dương lịch";
  let selected = fromLunar
      ? [
          l.year,
          String(l.month).padStart(2, "0"),
          String(l.day).padStart(2, "0"),
        ].join("-")
      : date,
    leap = l.leap;
  root.innerHTML = `<div class="row"><b>Đổi ngày</b><span>1900 – 2099</span></div>
    <div class="switch" role="group" aria-label="Chiều đổi ngày">
      <button aria-pressed="${!fromLunar}">Dương → Âm</button>
      <button aria-pressed="${fromLunar}">Âm → Dương</button>
    </div>
  ${tapRow(kind, "Chọn ngày " + label)}
  <div id="conversion" aria-live="polite"></div>`;
  const button = root.querySelector("[data-field]");
  const output = root.querySelector("#conversion");
  let lastValid = date;
  root.querySelector('[aria-pressed="false"]').onclick = () =>
    renderConverter(root, lastValid, !fromLunar);
  button.onclick = () =>
    openWheels(
      root,
      kind,
      selected,
      show,
      "Chọn ngày " + label.toLowerCase(),
      leap,
    );
  function show(value, isLeap) {
    const [year, month, day] = value.split("-").map(Number);
    const s = convertDate({ year, month, day, leap: isLeap }, fromLunar);
    if (s < min || s > max) throw Error("Ngoài khoảng 1900–2099.");
    selected = value;
    leap = isLeap;
    button.querySelector(".fieldValue").textContent =
      fmt(value) + (fromLunar && leap ? " nhuận" : "");
    lastValid = s;
    const result = lunar(s);
    const lunarDate = [result.day, result.month, result.year]
      .map((n) => String(n).padStart(2, "0"))
      .join("/");
    output.innerHTML = `<b class="eyebrow">${fromLunar ? "Dương lịch" : "Âm lịch"}</b>
      <b class="serif">${fromLunar ? fmt(s) : lunarDate + (result.leap ? " nhuận" : "")}</b>
      <div>${weekday(s).name} · <span>Ngày ${result.getDayName()}</span> · <span>Năm ${result.getYearName()}</span></div>
      <button type="button" data-day="${s}">Mở ngày</button>`;
  }
  show(selected, leap);
}
