import { add, branches, info, jobs, lunar, max, min } from "./calendar.js";
import {
  dayAdvice,
  dayPanel,
  judge,
  reasons,
  rules,
  sources,
} from "./almanac.js";
import { weekday } from "./day-view.js";
import { fmt } from "./month-view.js";
import { report, yearName } from "./house.js";
import { openWheels, sheet, tapRow } from "./pickers.js";

const compass = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
  <circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" fill="currentColor" fill-opacity="0.2"/>
</svg>`;

function step(n, disabled) {
  return `<button class="step-btn" aria-label="Ngày ${n < 0 ? "trước" : "sau"}" data-step="${n}" ${disabled ? "disabled" : ""}>
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <path d="${n < 0 ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}"/>
    </svg>
  </button>`;
}
function chip(label, value, direction = false) {
  return `<div class="mini-chip">${direction ? compass : ""}
    <div><div class="mini-k">${label}</div><div class="mini-v">${value}</div></div>
  </div>`;
}

export function dayDetail(date) {
  const r = rules(info(date));
  const { l, good, god, term, officer, joy, wealth, conflict, element } = r.i;
  const { suitable, avoid } = dayAdvice(r);
  const hours = l
    .getLuckyHours()
    .map(
      (h) =>
        `<div class="hour-cell"><b>${h.name}</b><div>${h.time.join("–")}h</div></div>`,
    )
    .join("");
  return `<div class="dayDetail">
    <div class="row sub-nav"><button data-day="${date}">‹ Lịch ngày</button><span>Chi tiết ngày</span></div>
    <div class="card">
      <div class="date-stepper">
        ${step(-1, date === min)}
        <div>
          <h2>${fmt(date)}</h2>
          <div class="lunar-sub">${weekday(date).name} · <span>${l.day}/${l.month}${l.leap ? " nhuận" : ""} ÂL</span> · <span>${l.getDayName()}</span> · <span>${term}</span></div>
        </div>
        ${step(1, date === max)}
      </div>
      <div class="summary-badges">
        <span class="badge ${good ? "favourable" : "avoid"}">${good ? "✦ Hoàng đạo" : "◈ Hắc đạo"} · ${god}</span>
        <span class="badge">Trực ${officer}</span>
      </div>
      <div class="pair">
        ${chip("Ngũ hành", element)}${chip("Tuổi xung", "Xung tuổi " + branches[conflict])}
        <div class="mini-chip favourable"><div class="mini-k">Nên làm</div>
          <div class="advice">${suitable.join(", ") || "Không có việc nổi bật"}</div></div>
        <div class="mini-chip avoid"><div class="mini-k">Nên tránh</div>
          <div class="advice">${avoid.join(", ") || "Không có việc nổi bật"}</div></div>
      </div>
    </div>
    <div class="card"><h3>Giờ hoàng đạo</h3><div class="hours-grid">${hours}</div></div>
    <div class="card"><h3>Hướng xuất hành</h3>
      <div class="pair directions">${chip("Hỷ thần", joy, true)}${chip("Tài thần", wealth, true)}</div>
    </div>
    <details class="card stars">
      <summary><div>Tra sao và ngày kỵ<div>Nhị thập bát tú · Sao tốt · Sao xấu</div></div>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </summary>
      <div class="star-list">${dayPanel(r)}${sources}</div>
    </details>
    <div class="card finder">
      <div class="row"><h2>Tìm ngày tốt</h2><span>Theo việc dự định</span></div>
      <p>Chọn công việc và khoảng ngày để lọc nhanh các ngày đẹp phù hợp.</p>
      <form>
        ${tapRow("job", "Việc dự định")}
        ${tapRow("year", "Năm sinh Âm lịch (tùy chọn)")}
        ${tapRow("partner", "Năm sinh âm lịch cô dâu (tùy chọn)")}
        <div class="pair dateRange">${tapRow("from", "Từ ngày")}${tapRow("to", "Đến ngày")}</div>
        <button class="action" id="btn-find">Tìm ngày phù hợp</button>
      </form>
      <div id="results" aria-live="polite"></div>
      <div class="pair quick-links">
        <button id="house">Xem tuổi làm nhà ›</button>
        <button id="tools">Hướng nhà &amp; sao hạn ›</button>
      </div>
    </div>
  </div>`;
}

function pickJob(view, current, set) {
  const choices = Object.keys(jobs).map(
    (job) =>
      `<button data-job="${job}" aria-pressed="${job === current}">${job}${job === current ? "<span>✓</span>" : ""}</button>`,
  );
  const dialog = sheet(
    view,
    "Việc dự định",
    `<div class="cityOptions">${choices.join("")}</div>`,
  );
  for (const button of dialog.querySelectorAll("[data-job]")) {
    button.onclick = () => {
      set(button.dataset.job);
      dialog.close();
    };
  }
}

export function showDayDetail(view, date, query, houseView, toolsView) {
  view.innerHTML = dayDetail(date);
  const field = (key) => view.querySelector(`[data-field="${key}"]`);
  const out = view.querySelector("#results");
  function paint() {
    const wedding = query.job === "Cưới hỏi";
    field("partner").hidden = !wedding;
    field("year").querySelector(".tap-label").textContent = wedding
      ? "Năm sinh âm lịch chú rể (tùy chọn)"
      : "Năm sinh Âm lịch (tùy chọn)";
    for (const key of ["year", "partner"]) {
      const year = query[key];
      field(key).querySelector(".fieldValue").textContent = year
        ? year + " · " + yearName(+year)
        : "Không chọn";
    }
    field("job").querySelector(".fieldValue").textContent = query.job;
    for (const key of ["from", "to"])
      field(key).querySelector(".fieldValue").textContent = fmt(query[key]);
    out.replaceChildren();
  }
  paint();
  for (const button of view.querySelectorAll(".tap-row")) {
    const key = button.dataset.field;
    const set = (value) => {
      query[key] = value;
      paint();
    };
    button.onclick = () => {
      if (key === "job") return pickJob(view, query.job, set);
      const year = key === "year" || key === "partner";
      openWheels(
        view,
        year ? "birthYear" : "date",
        query[key],
        set,
        button
          .querySelector(".tap-label")
          .textContent.replace(" (tùy chọn)", ""),
      );
    };
  }
  view.querySelector("#house").onclick = () =>
    houseView(query.year, Math.max(1900, lunar(query.from).year));
  view.querySelector("#tools").onclick = toolsView;
  view.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    findDays(query, out);
    out.scrollIntoView({ block: "nearest" });
  };
}

function renderDates(items) {
  return items
    .map(
      ({ s, i, a }) => `<details class="date-result">
    <summary><div>${fmt(s)} · ${i.l.day}/${i.l.month}${i.l.leap ? " nhuận" : ""} âm
      <div>${i.god} · Trực ${i.officer}</div></div>
      <b class="badge ${a.pass ? "favourable" : "avoid"}">${a.pass ? "Phù hợp" : "Bị loại"}</b>
    </summary>
    ${reasons(a)}<button class="result" data-day="${s}">Mở lịch ngày ›</button>
  </details>`,
    )
    .join("");
}

function findDays(query, out) {
  const { from, to, year, job } = query;
  const partner = job === "Cưới hỏi" ? query.partner : "";
  if (job === "Cưới hỏi" && year && partner && from <= to) {
    const bride = +partner;
    if (bride > lunar(to).year || +year > lunar(to).year) {
      out.textContent = "Năm sinh phải từ năm âm lịch đang xét trở về trước.";
      return;
    }
  }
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
    const a = judge(rules(i), job, year, partner);
    (a.pass ? selected : rejected).push({ s, i, a });
  }
  if (!selected.length) {
    for (
      let s = add(to, 1);
      s <= max && s <= add(to, 365) && alternatives.length < 3;
      s = add(s, 1)
    ) {
      const i = info(s),
        a = judge(rules(i), job, year, partner);
      if (a.pass) alternatives.push({ s, i, a });
    }
  }
  out.innerHTML = `<h3>${selected.length} ngày phù hợp</h3><p>${job} · Chạm vào ngày để xem lý do.</p>
    ${!year || (job === "Cưới hỏi" && !partner) ? "<p>Chưa xét đủ tuổi. Kết quả chỉ áp dụng cho dữ liệu đã nhập.</p>" : ""}
    ${selected.length ? "" : "<p>Thử mở rộng khoảng ngày hoặc chọn năm khác.</p>"}
    ${renderDates(selected)}
    ${alternatives.length ? "<h3>Gợi ý ngoài khoảng đã chọn</h3><p>Ngày phù hợp trong 365 ngày kế tiếp.</p>" + renderDates(alternatives) : ""}
    ${rejected.length ? `<details class="reject"><summary>${rejected.length} ngày bị loại · Xem lý do</summary></details>` : ""}
    ${[...byYear.keys()].map((y) => report(+year, y)).join("")}`;
  const reject = out.querySelector(".reject");
  if (!reject) return;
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
}
