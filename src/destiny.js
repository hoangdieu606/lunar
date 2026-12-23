import { skyReport } from "./sky-reading.js";
import { weekday } from "./day-view.js";
import { birthFields, sheet } from "./birth-fields.js";
import { advice } from "./reading-ui.js";
import { showNumbers } from "./numbers.js";
import * as western from "./daily-west.js";
import * as eastern from "./daily-east.js";
import { cities, natalSky } from "./birth-sky.js";
import { profileSigns } from "./profiles.js";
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

export function clearDaily() {
  feed = undefined;
  expires = 0;
  for (const key of Object.keys(localStorage))
    if (key.startsWith("lv_daily_")) localStorage.removeItem(key);
}
const iconSvg = (item) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${item.svg}</svg>`;
const periods = [
  ["prev", "Hôm qua"],
  ["day", "Hôm nay"],
  ["next", "Ngày mai"],
  ["week", "Tuần này"],
];
export function dailyReading(group, index, date, weekly) {
  const lib = group === "west" ? western : eastern;
  const item = (lib.SIGNS || lib.ANIMALS)[index];
  const detail = weekly
    ? lib.weeklyReading(item, monday(date))
    : lib.dayReading(item, date);
  return { item, detail };
}
function showDaily(root, group, selected, mine) {
  const west = group === "west",
    list = west ? western.SIGNS : eastern.ANIMALS;
  let period = "day";
  const title = west ? "Chọn cung" : "Chọn con giáp";
  root.innerHTML = `<div class="dailyTop"><button data-pick-sign>${title} ⌄</button><button data-mine>${west ? "Về cung của tôi" : "Về tuổi của tôi"}</button></div>
 <div class="pills periods">${periods.map(([id, t]) => `<button data-range="${id}">${t}</button>`).join("")}</div>
 <div class="readingStack dailyBody" aria-live="polite"></div>`;
  const home = root.querySelector("[data-mine]");
  home.hidden = !mine;
  home.onclick = () => {
    selected[group] = mine[group];
    render();
  };
  root.querySelector("[data-pick-sign]").onclick = () => {
    const dialog = sheet(
      root,
      title,
      `<div class="signGrid">${list.map((item, i) => `<button aria-pressed="${i === selected[group]}" data-index="${i}">${iconSvg(item)}${item.name}<small>${west ? item.range : item.animal}</small></button>`).join("")}</div>`,
    );
    for (const b of dialog.querySelectorAll("[data-index]"))
      b.onclick = () => {
        selected[group] = +b.dataset.index;
        dialog.close();
        render();
      };
  };
  const ranges = root.querySelectorAll("[data-range]");
  for (const b of ranges)
    b.onclick = () => {
      period = b.dataset.range;
      render();
    };
  function render() {
    if (!root.isConnected) return;
    for (const b of ranges)
      b.setAttribute("aria-pressed", b.dataset.range === period);
    const i = selected[group],
      date = plus(vnDay(), period === "prev" ? -1 : period === "next" ? 1 : 0),
      weekly = period === "week";
    const { item, detail: d } = dailyReading(group, i, date, weekly);
    const prediction = forecast(feed, group, i, date, weekly);
    const host = root.querySelector(".dailyBody");
    const meta = west
      ? [
          ["Số may mắn", d.luckyNumber],
          ["Màu hợp", d.luckyColor],
          [weekly ? "Ngày đẹp" : "Giờ đẹp", d.luckyHour],
          ["Cung hợp", d.bestMatch],
        ]
      : [
          [
            weekly ? "Ngày đẹp" : "Giờ hoàng đạo",
            d.luckyHour.replace("Ngày đẹp: ", ""),
          ],
          ["Hướng tốt", d.goodDirection],
          ["Màu hợp · Số", d.luckyColor + " · " + d.luckyNumber],
          ["Hợp / Kỵ", d.pairGood + " / " + d.pairAvoid],
        ];
    host.innerHTML = `<div class="surface fortune"><div class="caption">${weekly ? fmt(monday(date)) + " – " + fmt(plus(monday(date), 6)) : weekday(date).name + " · " + fmt(date)}</div>
    <div class="fortuneId">${iconSvg(item)}<div><h2>${west ? item.name : "Tuổi " + item.name + " · " + item.animal}</h2><div class="muted">${west ? item.range + " · " + item.element : "Ngũ hành · " + item.element}</div></div>
    <div class="score" style="--percent:${d.score}%"><strong>${d.score}<small>điểm</small></strong></div></div>
    <b>${d.mood || d.rank}</b><p></p></div>
    <div class="luckGrid">${meta.map(([k, v]) => `<div class="surface"><b class="caption">${k}</b>${v}</div>`).join("")}</div>
    <div class="surface">${[
      ["career", "Công việc"],
      ["wealth", "Tài chính"],
      ["love", "Tình cảm"],
      ["health", "Sức khỏe"],
    ]
      .map(
        ([key, label]) =>
          `<div class="readingBlock"><h3 class="caption">${label}</h3><p>${d[key]}</p></div>`,
      )
      .join("")}</div>
    ${advice(d.advice, "Lời khuyên")}`;
    host.querySelector(".fortune p").textContent = prediction.generated
      ? prediction.line
      : d.overview;
  }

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

function showSky(root, data) {
  root.innerHTML = `<div class="skyInput"><form class="surface bioForm" id="chart-form"><div class="fields"></div>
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

   </form></div><div class="toolResult" hidden></div>`;
  const form = root.querySelector("form"),
    fields = form.elements,
    coords = root.querySelector(".coords"),
    error = root.querySelector("[role=alert]");
  const entry = root.querySelector(".skyInput"),
    out = root.querySelector(".toolResult"),
    scroll = root.closest("section");
  let lastCity;
  const read = birthFields(root.querySelector(".fields"), {
    ...data,
    mode: "sky",
    changed: ({ city: name }) => {
      error.textContent = "";
      if (name === lastCity) return;
      lastCity = name;
      const city = cities.find((c) => c[0] === name);
      coords.hidden = !name;
      coords.open = name === "Nơi khác";
      for (const input of coords.querySelectorAll("input"))
        input.disabled = !name;
      fields.lat.value = city?.[1] ?? "";
      fields.lon.value = city?.[2] ?? "";
      fields.offset.value = city ? "7" : "";
      coords.querySelector("summary").textContent = city
        ? "Toạ độ và múi giờ · UTC+7"
        : "Toạ độ và múi giờ";
    },
  });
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
  form.onsubmit = (e) => {
    e.preventDefault();
    try {
      const { dob: date, time, name, city: location } = read();
      const f = Object.fromEntries(new FormData(form));
      const sky = natalSky({
        date,
        time,
        offset: +f.offset,
        lon: +f.lon,
        lat: +f.lat,
      });
      out.innerHTML = skyReport(sky);
      out.querySelector(".skyName").textContent = name || "Bản đồ sao của bạn";
      const place = cities.find((c) => c[0] === location);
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

export function showDestiny(view, data = {}) {
  const mine = data.profile?.dob ? profileSigns(data.profile.dob) : null;
  const selected = mine ? { ...mine } : { east: 0, west: 0 };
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
    } else {
      const host = document.createElement("div");

      root.append(host);
      if (id === "day") {
        dispose = showDaily(host, group, selected, mine);
      } else if (id === "animals" || id === "signs")
        showArticles(host, group, selected);
      else
        dispose = {
          numbers: showNumbers,
          sky: showSky,
          tarot: showTarot,
          oracle: showOracle,
        }[id](host, data);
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
