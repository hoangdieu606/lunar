import { currentYear } from "./tuvi-periods.js";
import { decadeLuck } from "@nhatnguyet/tu-vi";
import { elementOf, elements } from "./star-elements.js";

// Adapted from the supplied Thiên Bàn template. Geometry follows the 12 branches, not a fixed birth chart.
export const gridOrder = [5, 6, 7, 8, 4, 9, 3, 10, 2, 1, 0, 11];
export const emblem = `<span class="celestial"><svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true"> <circle cx="16" cy="16" r="12.5" stroke="var(--gold)" stroke-width="1.2" opacity="0.55" stroke-dasharray="2 2"></circle> <circle cx="16" cy="16" r="7.5" stroke="var(--gold)" stroke-width="1.2"></circle> <path d="M16 3L18.2 13.8L29 16L18.2 18.2L16 29L13.8 18.2L3 16L13.8 13.8L16 3Z" stroke="var(--gold)" stroke-width="1.2" fill="var(--gold)" fill-opacity="0.18"></path> <circle cx="16" cy="16" r="2.2" fill="var(--seal-bg)"></circle> </svg></span>`;
export const compass = `<svg class="astrolabe" viewBox="0 0 400 400" fill="none" aria-hidden="true"> <g class="astrolabe-spin"> <circle cx="200" cy="200" r="186" stroke="var(--ring-color)" stroke-width="1" stroke-dasharray="3 7"></circle> <circle cx="200" cy="200" r="162" stroke="var(--ring-color)" stroke-width="1.2"></circle> <polygon points="200,38 315,85 362,200 315,315 200,362 85,315 38,200 85,85" stroke="var(--ring-color)" stroke-width="0.9"></polygon> <circle cx="200" cy="200" r="126" stroke="var(--ring-color)" stroke-width="0.9" stroke-dasharray="6 4"></circle> <circle cx="200" cy="200" r="88" stroke="var(--ring-color)" stroke-width="0.8"></circle> <line x1="200" y1="14" x2="200" y2="386" stroke="var(--ring-color)" stroke-width="0.7"></line> <line x1="14" y1="200" x2="386" y2="200" stroke="var(--ring-color)" stroke-width="0.7"></line> <line x1="68" y1="68" x2="332" y2="332" stroke="var(--ring-color)" stroke-width="0.6" opacity="0.6"></line> <line x1="332" y1="68" x2="68" y2="332" stroke="var(--ring-color)" stroke-width="0.6" opacity="0.6"></line> </g> </svg>`;
const icons = {
  lines: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <polygon points="12 3 21 19 3 19"></polygon> </svg>`,
  density: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path> <circle cx="12" cy="12" r="3"></circle> </svg>`,
  layout: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <rect x="3" y="3" width="7" height="7"></rect> <rect x="14" y="3" width="7" height="7"></rect> <rect x="14" y="14" width="7" height="7"></rect> <rect x="3" y="14" width="7" height="7"></rect> </svg>`,
  print: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <polyline points="6 9 6 2 18 2 18 9"></polyline> <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path> <rect x="6" y="14" width="12" height="8"></rect> </svg>`,
};
export const themeButton =
  '<button type="button" class="uiBtn" data-theme-toggle></button>';
let theme;
export function applyTheme(view, toggle = false) {
  if (!theme) {
    try {
      theme = localStorage.getItem("tuvi_theme_v3");
    } catch {}
    if (theme !== "light") theme = "dark";
  }
  if (toggle) {
    theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("tuvi_theme_v3", theme);
    } catch {}
  }
  document.body.dataset.theme = theme;
  for (const btn of view.querySelectorAll("[data-theme-toggle]")) {
    btn.innerHTML =
      theme === "dark" ? "☀ <span>Cổ Thư</span>" : "☾ <span>Huyền Mực</span>";
    btn.title =
      theme === "dark"
        ? "Chuyển sang giao diện sáng"
        : "Chuyển sang giao diện tối";
    btn.onclick = () => applyTheme(view, true);
  }
}

export function chartHeader(c) {
  const life = c.palaces[c.lifePalace],
    body = c.palaces[c.bodyPalace];
  return `<div class="chartHeader">
    <div class="chartBrand">${emblem}<div>
      <div class="chartTitle"><h1>Thiên Bàn<span class="owner"></span></h1><span class="stamp">${c.yearPillar} · ${c.lunar.year}</span></div>
      <p>${c.yinYang} · ${c.naYin} · ${c.bureau.name} · Mệnh tại ${life.branch} · Thân cư ${body.name}</p>
    </div></div>
    <div class="chartTools">
      <button id="expand" class="uiBtn"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6V1H6M10 1H15V6M15 10V15H10M6 15H1V10"/></svg>Phóng to</button>
      <button id="edit" class="uiBtn" title="Sửa thông tin sinh">Sửa thông tin</button>
      <button class="uiBtn" id="chartOptions" aria-controls="chartExtras" aria-expanded="false">Tuỳ chọn</button>
    </div>
    <div id="chartExtras" class="chartTools" hidden>
      <button id="btn-lines" class="uiBtn" aria-pressed="true" title="Đường tam hợp và xung chiếu">${icons.lines}Tam hợp</button>
      <button id="btn-density" class="uiBtn" aria-pressed="false" title="Ẩn hoặc hiện phụ tinh">${icons.density}<span>Thu gọn</span></button>
      <button id="btn-layout" class="uiBtn" aria-pressed="false">${icons.layout}<span>Dạng thẻ</span></button>
      <button id="btn-print" class="uiBtn">${icons.print}In lá số</button>
    </div>
  </div>`;
}

export function filters() {
  return `<div class="filterLabel">Lọc theo ngũ hành</div><div class="elementKey" role="group" aria-label="Lọc sao theo ngũ hành">${elements.map((el) => `<button data-filter="${el}" data-element="${el}" aria-pressed="false">${el}</button>`).join("")}</div>`;
}

export function distribution(c) {
  const counts = Object.fromEntries(elements.map((el) => [el, 0]));
  let total = 0;
  for (const p of c.palaces) {
    for (const s of p.stars) {
      if (s.kind === "growth") continue;
      for (const name of [s.name, s.transformation].filter(Boolean)) {
        counts[elementOf(name)]++;
        total++;
      }
    }
  }
  return { counts, total };
}

export function chartStats(c) {
  const { counts, total } = distribution(c);
  const timeline = decadeLuck(c)
    .map(
      (d) =>
        `<button data-decade="${d.palaceIndex}" data-read="${d.palaceIndex}" aria-pressed="false" title="${d.fromAge}–${d.toAge} tuổi mụ · ${d.fromYear}–${d.toYear}"><b>${d.fromAge}</b><span>${c.palaces[d.palaceIndex].name}</span></button>`,
    )
    .join("");
  return `<div class="chartStats">
    <div class="panel"><div class="statHeader"><h3>Đại vận · Tuổi mụ</h3><button class="yearLaunch" data-year="${currentYear()}">Vận năm ${currentYear()} ›</button></div><div class="timeline">${timeline}</div>
      <p class="chartKey">Cát tinh và sao trung tính ở bên trái, hung tinh ở bên phải. Chọn mốc tuổi để đọc từng đại vận.</p>
      <p class="chartKey">M · Miếu　V · Vượng　Đ · Đắc　B · Bình　H · Hãm</p>
    </div>
    <div class="panel balance"><div class="statHeader"><h3>Phân bố ngũ hành</h3><span>${total} sao</span></div>
    ${elements
      .map((el) => {
        const percent = (100 * counts[el]) / total;
        return `<button data-filter="${el}" data-element="${el}" aria-pressed="false" title="${counts[el]} / ${total} sao"><b>${el}</b><span><span style="width:${percent}%"></span></span><span>${Math.round(percent)}%</span></button>`;
      })
      .join("")}
    <p>Gồm Tứ Hóa, trừ vòng Tràng Sinh.</p></div>
  </div>`;
}

export function quickMenu(c) {
  return `<div class="panel quick"><div class="statHeader"><h3>Chọn nhanh 12 cung</h3><button data-filter="" hidden>Bỏ lọc</button><button data-overview>Tổng quan ›</button></div>
    <div class="quickGrid">${gridOrder.map((k) => `<button data-read="${k}" aria-pressed="false">${c.palaces[k].name}</button>`).join("")}</div>
  </div>`;
}

// Coordinates on the inner rim of the 4×4 board, in branch order from Tý to Hợi.
const anchors = [
  [75, 100],
  [25, 100],
  [0, 100],
  [0, 75],
  [0, 25],
  [0, 0],
  [25, 0],
  [75, 0],
  [100, 0],
  [100, 25],
  [100, 75],
  [100, 100],
];
export function aspects(k) {
  const points = [0, 4, 8, 6].map((n) => anchors[(k + n) % 12]);
  const [[x, y], , , [x2, y2]] = points;
  return `<polygon points="${points.slice(0, 3).join(" ")}"/><line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>
  ${points.map(([cx, cy], i) => `<circle cx="${cx}" cy="${cy}" r="${i === 0 ? 1.1 : 0.85}"/>`).join("")}`;
}

export function chartControls(out, initial) {
  const $ = (q) => out.querySelector(q);
  let active = initial,
    filter = "";
  function select(k, decade = k) {
    if (k !== null) active = k;
    for (const cell of out.querySelectorAll("[data-cell]")) {
      const offset = (+cell.dataset.cell - active + 12) % 12;
      cell.classList.toggle("focus", offset === 0);
      cell.classList.toggle("related", [4, 6, 8].includes(offset));
    }
    for (const svg of out.querySelectorAll(".aspects"))
      svg.innerHTML = aspects(active);
    for (const button of out.querySelectorAll(
      ".quick [data-read],.timeline [data-read]",
    ))
      button.setAttribute(
        "aria-pressed",
        +button.dataset.read ===
          (button.hasAttribute("data-decade") ? decade : active),
      );
    const line = $(".timeline"),
      item = $('.timeline [aria-pressed="true"]');
    if (item && line.scrollWidth > line.clientWidth)
      line.scrollLeft =
        item.offsetLeft - (line.clientWidth - item.offsetWidth) / 2;
  }
  function setFilter(value) {
    filter = filter === value ? "" : value;
    for (const btn of out.querySelectorAll("[data-filter]")) {
      if (!btn.dataset.filter) btn.hidden = !filter;
      else btn.setAttribute("aria-pressed", btn.dataset.filter === filter);
    }
    for (const star of out.querySelectorAll(".paperChart .astroStar")) {
      star.classList.toggle(
        "dimmed",
        !!filter && star.dataset.element !== filter,
      );
      star.classList.toggle("match", star.dataset.element === filter);
    }
  }
  function toggle(id, key, labels) {
    const btn = $(id);
    btn.onclick = () => {
      const enabled = out.classList.toggle(key);
      btn.setAttribute("aria-pressed", labels ? enabled : !enabled);
      if (labels) btn.querySelector("span").textContent = labels[+enabled];
    };
  }
  toggle("#btn-lines", "noLines");
  toggle("#btn-density", "compact", ["Thu gọn", "Đầy đủ"]);
  toggle("#btn-layout", "listed", ["Dạng thẻ", "Bàn 4×4"]);
  $("#btn-print").onclick = () => window.print();
  return { select, setFilter };
}
