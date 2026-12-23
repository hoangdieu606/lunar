import { skyReport } from "./sky-reading.js";
import { showChart } from "./tuvi.js";
import { today, min } from "./calendar.js";
import { cities, signs, natalSky } from "./birth-sky.js";
import { animals, numberTraits, numerology } from "./profiles.js";
import { showArticles } from "./sign-articles.js";
import { showTarot } from "./cards.js";
import { showOracle } from "./oracle.js";
import { vnDay, monday, plus, forecast } from "./forecast.js";

const icons = {
  day: '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  signs:
    '<path d="m5 6 5 9 9-7m-9 7 8 5"/><circle cx="5" cy="6" r="2"/><circle cx="10" cy="15" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="18" cy="20" r="1"/>',
  numbers: '<path d="m10 3-3 18M17 3l-3 18M4 9h17M3 15h17"/>',
  tarot:
    '<rect x="9" y="3" width="12" height="18" rx="2"/><path d="m6 5-4 2 4 14m9-13 2.5 4-2.5 4-2.5-4z"/>',
  sky: '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="12" ry="3" transform="rotate(-35 12 12)"/><path d="M5 3v4M3 5h4"/>',
  animals:
    '<path d="M4 10 3 3l6 4h6l6-4-1 7q3 10-8 11Q1 20 4 10zm4 2h1m6 0h1m-5 4h2"/>',
  chart:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v18m8-18v18M3 8h18M3 16h18m-10-4h2"/>',
  oracle: '<path d="M4 4h16M4 8h6m4 0h6M4 12h16M4 16h6m4 0h6M4 20h16"/>',
};
const icon = (id) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[id]}</svg>`;
const groups = {
  west: {
    title: "Tử vi phương Tây",
    entries: {
      day: "Tử vi hằng ngày",
      signs: "12 cung hoàng đạo",
      numbers: "Thần số học",
      tarot: "Bài Tarot",
      sky: "Bản đồ sao cá nhân",
    },
  },
  east: {
    title: "Tử vi phương Đông",
    entries: {
      day: "Tử vi hằng ngày",
      animals: "12 con giáp",
      chart: "Lá số tử vi",
      oracle: "Bói quẻ Khổng Minh",
    },
  },
};
const fmt = (date) => date.split("-").reverse().join("/");
const skyArt = (
  group,
) => `<svg class="directoryArt" viewBox="0 0 150 95" aria-hidden="true" fill="none" stroke="currentColor">
  <circle cx="95" cy="60" r="50" opacity=".23"/><circle cx="95" cy="60" r="45" stroke-dasharray="1 4" opacity=".6"/>
  ${
    group === "west"
      ? `<circle cx="95" cy="57" r="20" fill="currentColor" fill-opacity=".13"/>
    ${Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${i * 15} 95 57)" d="M95 33v-${i % 2 ? 5 : 11}"/>`).join("")}
    <ellipse cx="95" cy="57" rx="61" ry="15" transform="rotate(-22 95 57)" opacity=".6"/>`
      : `<circle cx="94" cy="47" r="23" fill="currentColor" fill-opacity=".23"/><path d="M0 85 37 49l13 10 18-17 28 29 28-17 26 24M13 94l44-28 15 7 13-8 40 28M75 94l42-24 14 6 19-13"/><path d="M12 41h53m-30-5h19m55 8h33m-27 4h12" opacity=".65"/>`
  }
  <path d="M32 12v12m-6-6h12m94 3v8m-4-4h8"/></svg>`;

export function directory() {
  return `<div class="destinyGroups">${Object.entries(groups)
    .map(
      ([group, { title, entries }]) => `
  <div class="destinyGroup ${group}"><div class="groupTitle">${skyArt(group)}<h2>${title}</h2></div>
  ${Object.entries(entries)
    .map(
      ([id, title]) => `<button data-tool="${id}" data-group="${group}">
    ${icon(id)}<span>${title}${id === "day" ? `<small>${group === "west" ? "12 cung hoàng đạo" : "12 con giáp"} · Ngày & tuần</small>` : ""}</span>
    <span aria-hidden="true">›</span></button>`,
    )
    .join("")}</div>`,
    )
    .join("")}</div>`;
}

const lists = { west: signs, east: animals };
const selected = { east: 0, west: 0 };
let feed,
  expires = 0,
  loading;
async function updateFeed() {
  if (Date.now() < expires) return;
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage("van");
    return;
  }
  if (!["https:", "http:"].includes(location.protocol) || !navigator.onLine)
    return;
  if (!loading)
    loading = fetch("/van.json", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      signal: AbortSignal.timeout?.(5000),
    })
      .then(async (r) => {
        if (r.status === 200) feed = await r.json();
        expires = Date.now() + 300000;
      })
      .catch(() => {})
      .finally(() => (loading = undefined));
  await loading;
}

function showDaily(root, group) {
  const list = lists[group];
  let weekly = false;
  const west = group === "west";
  root.innerHTML = `<div class="segments"><button data-range="day">Hôm nay</button><button data-range="week">Tuần này</button></div>
 <div class="chooseSigns ${group}">${list.map((entry, i) => `<button data-index="${i}">${entry.name}${!west ? `<small>${entry.animal}</small>` : ""}</button>`).join("")}</div>
 <div class="signBody" aria-live="polite"></div>`;
  function render() {
    if (!root.isConnected) return;
    const i = selected[group],
      item = list[i],
      date = vnDay();
    for (const b of root.querySelectorAll("[data-index]"))
      b.setAttribute("aria-pressed", +b.dataset.index === i);
    for (const b of root.querySelectorAll("[data-range]"))
      b.setAttribute("aria-pressed", (b.dataset.range === "week") === weekly);
    const host = root.querySelector(".signBody");
    const title = west ? item.name : `Tuổi ${item.name} · ${item.animal}`;

    const prediction = forecast(feed, group, i, date, weekly);
    host.innerHTML = `<small>${weekly ? fmt(monday(date)) + " – " + fmt(plus(monday(date), 6)) : fmt(date)}</small><h2>${title}</h2><p></p><small>${prediction.generated ? "Bản tin chung · Gemini" : "Gợi ý có sẵn trên máy"}</small>`;
    host.querySelector("p").textContent = prediction.line;
  }
  root.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.index != null) selected[group] = Number(b.dataset.index);
    if (b.dataset.range) weekly = b.dataset.range === "week";
    render();
  };

  const receive = (e) => {
    feed = e.detail;
    expires = Date.now() + 300000;
    render();
  };
  window.addEventListener("van", receive);
  const refresh = () => {
    render();
    updateFeed().then(render);
  };
  refresh();
  const visible = () => {
    if (!document.hidden) refresh();
  };
  const timer = setInterval(visible, 300000);
  document.addEventListener("visibilitychange", visible);
  return () => {
    clearInterval(timer);
    window.removeEventListener("van", receive);
    document.removeEventListener("visibilitychange", visible);
  };
}

function showNumbers(root) {
  const fields = `<label>Ngày sinh dương lịch<input name="date" type="date" min="${min}" max="${today()}" required></label><label>Họ tên khai sinh (tùy chọn)<input name="fullName" maxlength="90" placeholder="Ví dụ Nguyễn Hoài An"></label>
   <label>Năm cá nhân<input name="year" type="number" min="1900" max="2099" value="${today().slice(0, 4)}" required></label>
   <small>Hệ Pythagoras. Đường đời cộng tất cả chữ số ngày sinh, giữ 11, 22, 33. Năm cá nhân rút gọn về 1–9. Tên dùng A–Z lặp 1–9, bỏ dấu, Đ thành D và tính Y là nguyên âm.</small>`;
  const action = "Xem các chỉ số";
  const compute = (form) =>
    numerology(form.date, form.fullName, +form.year)
      .map(
        ({ label, sum, value }) =>
          `<div class="numberEntry"><b>${value}</b><div><small>${label} · Tổng ${sum}</small><h3>${numberTraits[value][0]}</h3><p>${numberTraits[value][1]}</p></div></div>`,
      )
      .join("");
  root.innerHTML = `<form class="destinyForm">${fields}<button class="action" type="submit">${action}</button><div role="alert"></div></form><div class="toolResult" aria-live="polite" hidden></div>`;
  const form = root.querySelector("form"),
    out = root.querySelector(".toolResult"),
    error = root.querySelector("[role=alert]");
  form.oninput = () => {
    out.hidden = true;
    error.textContent = "";
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    error.textContent = "";
    try {
      out.innerHTML = compute(Object.fromEntries(new FormData(form)));
      out.hidden = false;
      out.scrollIntoView({ block: "nearest" });
    } catch (err) {
      out.hidden = true;
      error.textContent = err.message;
    }
  };
}

function showSky(root) {
  const field = (key, label, min, max) =>
    `<input id="inp-${key}" name="${key}" aria-label="${label}" placeholder="${label}" type="number" inputmode="numeric" min="${min}" max="${max}" required>`;
  root.innerHTML = `<div class="skyInput readingStack">
  <div class="surface readingTitle"><b class="caption">12 cung · 12 nhà · 10 thiên thể</b>
   <h2>Lập bản đồ sao cá nhân</h2>
   <p>Nhập ngày, giờ sinh dương lịch và nơi sinh để xem vị trí các thiên thể lúc bạn chào đời.</p>
  </div>
  <form class="surface destinyForm" id="chart-form">
    <label>Họ và tên (tuỳ chọn)<input id="inp-name" name="fullName" maxlength="70" placeholder="Nhập họ tên" autocomplete="off"></label>
    <fieldset><legend>Ngày sinh dương lịch</legend>
     <div class="skyFields">${field("day", "Ngày", 1, 31)}${field("month", "Tháng", 1, 12)}${field("year", "Năm", 1900, +today().slice(0, 4))}</div>
    </fieldset>
    <div class="birthPlace">
     <fieldset><legend>Giờ sinh</legend><div class="skyFields">${field("hour", "Giờ", 0, 23)}${field("min", "Phút", 0, 59)}</div></fieldset>
     <label>Nơi sinh<select name="city" id="inp-city" required>
      <option value="">Chọn nơi sinh</option>${cities.map(([name], i) => `<option value="${i}">${name}</option>`).join("")}
      <option value="custom">Nơi khác</option>
     </select></label>
    </div>
    <details class="coords" hidden><summary>Toạ độ và múi giờ</summary>
      <div class="skyFields">
       <label>Vĩ độ<input name="lat" type="number" min="-89.9999" max="89.9999" step="any" required></label>
       <label>Kinh độ<input name="lon" type="number" min="-180" max="180" step="any" required></label>
      </div>
      <label>Giờ địa phương so với UTC<input name="offset" type="number" min="-12" max="14" step=".25" required></label>
      <div class="muted">Bắc và Đông ghi số dương. Dùng độ lệch UTC lúc sinh, tính cả giờ mùa hè nếu có. Việt Nam hiện là +7.</div>
    </details>
    <div role="alert"></div>
    <button class="action">Lập bản đồ sao</button>
    <div class="muted">Thông tin sinh chỉ được xử lý trên thiết bị.</div>
   </form></div><div class="toolResult" hidden></div>`;
  const form = root.querySelector("form"),
    fields = form.elements,
    coords = root.querySelector(".coords"),
    error = root.querySelector("[role=alert]");
  const entry = root.querySelector(".skyInput"),
    out = root.querySelector(".toolResult"),
    scroll = root.closest("section");
  fields.city.onchange = () => {
    const city = cities[fields.city.value];
    coords.hidden = !fields.city.value;
    coords.open = fields.city.value === "custom";
    fields.lat.value = city?.[1] ?? "";
    fields.lon.value = city?.[2] ?? "";
    fields.offset.value = city ? "7" : "";
    coords.querySelector("summary").textContent = city
      ? "Toạ độ và múi giờ · UTC+7"
      : "Toạ độ và múi giờ";
  };
  coords.addEventListener(
    "invalid",
    () => {
      if (!coords.hidden) coords.open = true;
    },
    true,
  );
  coords.oninput = () =>
    (coords.querySelector("summary").textContent = "Toạ độ và múi giờ");
  form.oninput = () => (error.textContent = "");
  const pad = (n) => String(Number(n)).padStart(2, "0");
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const date = `${Number(f.year)}-${pad(f.month)}-${pad(f.day)}`,
      time = `${pad(f.hour)}:${pad(f.min)}`;
    try {
      const sky = natalSky({
        date,
        time,
        offset: +f.offset,
        lon: +f.lon,
        lat: +f.lat,
      });
      out.innerHTML = skyReport(sky);
      out.querySelector(".skyName").textContent =
        f.fullName.trim() || "Bản đồ sao của bạn";
      const place = cities[f.city];
      const city =
        place && +f.lat === place[1] && +f.lon === place[2]
          ? place[0]
          : `${f.lat}°, ${f.lon}°`;
      out.querySelector(".skyBirth").textContent =
        `${fmt(date)} · ${time} · ${city} · UTC${+f.offset >= 0 ? "+" : ""}${Number(f.offset)}`;
      out.querySelector("#btn-edit").onclick = () => {
        entry.hidden = false;
        out.hidden = true;
        scroll.scrollTop = 0;
      };
      out.hidden = false;
      entry.hidden = true;
      scroll.scrollTop = 0;
    } catch (err) {
      error.textContent = err.message;
    }
  };
}

export function showDestiny(view) {
  const brand = document.querySelector(".brand");
  const back = brand.querySelector("[data-back]"),
    title = brand.querySelector("h1"),
    logo = brand.querySelector("span");
  const todayButton = document.querySelector("#today");
  const originalTitle = title.textContent;
  let dispose;
  function header(text) {
    title.textContent = text || originalTitle;
    back.hidden = !text;
    logo.hidden = todayButton.hidden = !!text;
  }
  function open(group, id) {
    dispose?.();
    dispose = undefined;
    header(id && groups[group].entries[id]);
    view.innerHTML = `<div class="destiny tool-${id || "home"}"></div>`;
    const root = view.firstElementChild;
    if (!id) {
      root.innerHTML = directory();
      root.onclick = (e) => {
        const button = e.target.closest("[data-tool]");
        if (button) open(button.dataset.group, button.dataset.tool);
      };
    } else if (id === "chart") {
      dispose = showChart(root);
    } else {
      const host = document.createElement("div");
      if (id === "numbers" || id === "day") host.className = "surface feature";
      root.append(host);
      if (id === "day") {
        host.innerHTML = `<b class="caption">${groups[group].title}</b><div class="featureBody"></div>`;
        dispose = showDaily(host.lastElementChild, group);
      } else if (id === "animals" || id === "signs")
        showArticles(host, group, selected);
      else
        dispose = {
          numbers: showNumbers,
          sky: showSky,
          tarot: showTarot,
          oracle: showOracle,
        }[id](host);
      root.insertAdjacentHTML(
        "beforeend",
        '<p class="informal">Nội dung mang tính tham khảo và giải trí.</p>',
      );
    }
    view.scrollTop = 0;
  }
  back.onclick = () => open();
  open();
  return () => {
    dispose?.();
    header();
    back.onclick = null;
  };
}
