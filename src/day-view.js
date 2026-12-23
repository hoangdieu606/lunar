import { add, branches, info, min, max } from "./calendar.js";
import { sheet } from "./pickers.js";
import { holidays, occurs } from "./planner.js";
import { quoteForDay } from "./quotes.js";
import { weekdayThemes } from "./weekday-themes.js";

export const weekday = (s) => weekdayThemes[new Date(s).getUTCDay()];

export function applyCalendarTheme(s, dark) {
  const { lightBg, darkBg, accent, accentDark, shadow } = weekday(s);
  const body = document.body;
  const theme = dark ? "dark" : "light";
  if (body.dataset.calendar !== theme) {
    body.dataset.calendar = theme;
    window.ReactNativeWebView?.postMessage("theme:" + theme);
  }
  body.style.setProperty("--day-bg", dark ? darkBg : lightBg);
  body.style.setProperty("--day-shadow", shadow);
  body.style.setProperty("--day-accent", dark ? accentDark : accent);
  document
    .querySelector("#calendar-theme")
    .setAttribute("aria-pressed", String(dark));
}

export function lunarLabel(l) {
  const month = l.month === 1 ? "Giêng" : l.month === 12 ? "Chạp" : l.month;
  return `${l.day} tháng ${month}${l.leap ? " nhuận" : ""}`;
}

function dayArrow(direction, s) {
  const prev = direction < 0;
  return `<button class="day-arrow" aria-label="Ngày ${prev ? "trước" : "sau"}" data-step="${direction}" ${s === (prev ? min : max) ? "disabled" : ""}>
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${prev ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}"/></svg></button>`;
}

function dailyQuote({ text, kind, author, source }) {
  return `<figure class="day-quote">
    <blockquote${source ? ` title="${source}"` : ""}>${text}</blockquote>
    <figcaption${author ? ' class="quote-author"' : ""}>${author || kind}</figcaption>
  </figure>`;
}

export function dayContent({
  s,
  l,
  good,
  god,
  term,
  officer,
  joy,
  wealth,
  conflict,
  element,
}) {
  const [y, m, d] = s.split("-");
  const theme = weekday(s);
  const quote = quoteForDay(l.jd);
  const hours = l.getLuckyHours();
  return `<div class="day-sheet surface">
    <div class="hero">
      ${theme.motif}
      <div class="row">
        <button id="month" class="glass">Tháng ${+m} · ${y}</button>
        <span class="glass"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.5 18.5A8 8 0 1 1 14 4.2a6.5 6.5 0 0 0 1.5 14.3Z"/></svg>Tiết ${term}</span>
      </div>
      <div class="row day-picker">
        ${dayArrow(-1, s)}
        <time datetime="${s}"><span class="day-number">${d}</span>${theme.name}</time>
        ${dayArrow(1, s)}
      </div>
      ${dailyQuote(quote)}
    </div>
    <div class="lunar-footer">
      <div class="row">
        <div><div class="eyebrow">Âm lịch</div><b class="serif">${lunarLabel(l)}</b></div>
        <div class="can-chi"><div class="eyebrow">Can chi</div><b>Ngày ${l.getDayName()}</b>
        <div>Tháng ${l.getMonthName()} · Năm ${l.getYearName()}</div></div>
      </div>
      <div class="row day-quality">
        <button id="detail" class="${good ? "lucky" : "unlucky"}">${good ? "✦ Hoàng đạo" : "◈ Hắc đạo"} · ${god}</button>
        <span>Trực ${officer}</span>
      </div>
    </div>
  </div>
  <button type="button" id="due" class="surface"></button>
  <div class="day-facts">
    <div class="surface">
      <svg class="fact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></svg>
      <div><div class="eyebrow">Ngũ hành</div><b>${element}</b>Xung tuổi ${branches[conflict]}</div>
    </div>
    <div class="surface">
      <svg class="fact-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z" fill="currentColor" fill-opacity=".2"/></svg>
      <div><div class="eyebrow">Xuất hành</div><b>Hỷ · ${joy}</b>Tài · ${wealth}</div>
    </div>
  </div>
  <div class="surface lucky-hours">
    <div class="row"><span class="eyebrow">Giờ hoàng đạo</span><span>${hours.length} khung giờ tốt</span></div>
    <div class="hour-list">${hours.map(({ name, time }) => `<div><b>${name}</b> ${time.join("–")}h</div>`).join("")}</div>
  </div>
  <button class="action" id="more">Chi tiết ngày &amp; tìm ngày tốt
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
  </button>`;
}

export function dayNotices(s, l, events) {
  const year = +s.slice(0, 4);
  const shortDate = (date) => date.slice(8) + "/" + date.slice(5, 7);
  const notices = (holidays(year).get(s) || []).map((title) => [
    shortDate(s),
    title,
  ]);
  for (const event of events) {
    if (occurs(event, s, l)) notices.push(["Nhắc lịch", event.title]);
    else if (event.annual || event.solarAnnual || event.monthly)
      for (const n of event.cat ? [1] : [1, 7]) {
        const target = add(s, n);
        if (target <= max && occurs(event, target))
          notices.push([n === 1 ? "Ngày mai" : "Còn 7 ngày", event.title]);
      }
  }
  if (!notices.length) {
    // holidays() trả về các mốc đã sắp xếp theo ngày.
    for (let y = year; y <= +max.slice(0, 4); y++) {
      const next = [...holidays(y)].find(([day]) => day > s);
      if (next) {
        const [day, titles] = next;
        notices.push(["Sắp tới", shortDate(day) + " · " + titles.join(" · ")]);
        break;
      }
    }
  }
  return notices;
}

export function renderDay(view, s, events) {
  const data = info(s);
  view.innerHTML = dayContent(data);
  const due = view.querySelector("#due");
  const notices = dayNotices(s, data.l, events);
  if (!notices.length) return;
  const [[label, title]] = notices;
  const badge = document.createElement("span");
  badge.textContent = label;
  const name = document.createElement("b");
  name.textContent = title;
  due.append(badge, name);
  if (notices.length > 1) {
    const count = document.createElement("strong");
    count.textContent = "+" + (notices.length - 1);
    due.append(count);
  }
  due.onclick = () => showNotices(view, notices);
}

export function showNotices(view, notices) {
  const dlg = sheet(view, "Sự kiện", '<div class="noticeList"></div>');
  for (const [label, title] of notices) {
    const row = document.createElement("div");
    const badge = document.createElement("b");
    badge.textContent = label;
    row.append(badge, title);
    dlg.lastElementChild.append(row);
  }
}
