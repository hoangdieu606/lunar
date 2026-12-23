import { add, branches, info, min, max } from "./calendar.js";
import { dayAdvice, rules } from "./almanac.js";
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

function caption({ kind, author }) {
  return author ? kind + " - " + author : kind;
}

function dailyQuote(quote) {
  return `<figure class="day-quote">
    <blockquote>${quote.text}</blockquote>
    <figcaption${quote.author ? ' class="quote-author"' : ""}>${caption(quote)}</figcaption>
    <button type="button" aria-label="Xem ý nghĩa câu nói" aria-haspopup="dialog"${quote.source ? ` title="${quote.source}"` : ""}></button>
  </figure>`;
}

function explainQuote(view, quote) {
  const dialog = sheet(
    view,
    "Ý nghĩa",
    '<div class="quoteNote"><blockquote></blockquote><b></b><p></p></div>',
  );
  dialog.querySelector("[data-cancel]").textContent = "Đóng";
  dialog.querySelector("blockquote").textContent = quote.text;
  dialog.querySelector("b").textContent = caption(quote);
  dialog.querySelector("p").textContent = quote.meaning;
}

const shortDate = (s) => s.slice(8) + "/" + s.slice(5, 7);
function occasions(s, l) {
  const titles = holidays(+s.slice(0, 4)).get(s) || [];
  const month = l.month + (l.leap ? " nhuận" : "");
  if (l.day === 15 && !titles.includes("Rằm tháng Giêng"))
    return [...titles, `Ngày Rằm 15/${month} âm lịch`];
  if (l.day === 1 && !titles.includes("Tết Nguyên đán"))
    return [...titles, `Mùng 1 tháng ${month} âm lịch`];
  return titles;
}

function dayHighlight(data, noticeCount) {
  const titles = occasions(data.s, data.l);
  if (titles.length) {
    const extra = (noticeCount ?? titles.length) - 1;
    return `<button type="button" id="day-holiday" aria-haspopup="dialog">
      <span>${shortDate(data.s)}</span><b>${titles[0]}</b>${extra > 0 ? `<strong>+${extra}</strong>` : ""}
    </button>`;
  }
  const { suitable } = dayAdvice(rules(data));
  return `<button type="button" id="day-advice"><span>Nên làm</span><b>${suitable.join(", ") || "Không có việc nổi bật"}</b></button>
    <button id="day-notices" type="button" hidden aria-label="Xem sự kiện và nhắc lịch">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M14 20a2.3 2.3 0 0 1-4 0"/></svg><strong></strong>
    </button>`;
}

export function dayContent(data, noticeCount) {
  const { s, l, good, god, term, officer, joy, wealth, conflict, element } =
    data;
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
  <div id="due" class="surface">${dayHighlight(data, noticeCount)}</div>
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
  const notices = occasions(s, l).map((title) => [shortDate(s), title]);
  const hasHoliday = notices.length > 0;
  for (const event of events) {
    if (occurs(event, s, l)) {
      // Ngày lễ đã có trong lịch, kể cả khi người dùng bật chuông cho ngày đó.
      if (!hasHoliday || !["holiday", "lunar"].includes(event.cat))
        notices.push(["Nhắc lịch", event.title]);
    } else if (event.annual || event.solarAnnual || event.monthly)
      for (const n of event.cat ? [1] : [1, 7]) {
        const target = add(s, n);
        if (target <= max && occurs(event, target))
          notices.push([n === 1 ? "Ngày mai" : "Còn 7 ngày", event.title]);
      }
  }
  return notices;
}

export function renderDay(view, s, events) {
  const data = info(s);
  const notices = dayNotices(s, data.l, events);
  view.innerHTML = dayContent(data, notices.length);
  view.querySelector(".day-quote button").onclick = () =>
    explainQuote(view, quoteForDay(data.l.jd));
  const holiday = view.querySelector("#day-holiday");
  if (holiday) {
    holiday.onclick = () => showNotices(view, notices);
  } else if (notices.length) {
    const button = view.querySelector("#day-notices");
    button.hidden = false;
    button.querySelector("strong").textContent = notices.length;
    button.onclick = () => showNotices(view, notices);
  }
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
