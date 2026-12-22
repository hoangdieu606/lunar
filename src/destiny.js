import { applyTheme, themeButton, emblem } from "./tuvi-ui.js";
import { showChart } from "./tuvi.js";
import { today, min } from "./calendar.js";
import { cities, signs, natalSky, skyWheel } from "./birth-sky.js";
import { animals, numberTraits, numerology } from "./profiles.js";
import { articles } from "./sign-articles.js";
import { draw, spread } from "./cards.js";
import { oracleResult } from "./oracle.js";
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

function signView(root, group, isDaily) {
  const list = lists[group];
  let weekly = false;
  const west = group === "west";
  root.innerHTML = `${isDaily ? '<div class="segments"><button data-range="day">Hôm nay</button><button data-range="week">Tuần này</button></div>' : ""}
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
    if (isDaily) {
      const prediction = forecast(feed, group, i, date, weekly);
      host.innerHTML = `<small>${weekly ? fmt(monday(date)) + " – " + fmt(plus(monday(date), 6)) : fmt(date)}</small><h2>${title}</h2><p></p><small>${prediction.generated ? "Bản tin chung · Gemini" : "Gợi ý có sẵn trên máy"}</small>`;
      host.querySelector("p").textContent = prediction.line;
    } else {
      const years = Array.from(
        { length: 6 },
        (_, n) => 1960 + i + n * 12,
      ).filter((y) => y <= Number(date.slice(0, 4)));
      const meta = west
        ? `${item.element} · ${item.mode} · ${item.dates}`
        : `${item.quality} · Năm âm lịch`;
      const [story, life, work] = articles[group][i];
      host.innerHTML = `<small>${meta}</small><h2>${title}</h2><p>${story}</p>
        <h3>Trong công việc</h3><p>${work}</p><h3>Trong những mối quan hệ</h3><p>${life}</p>
        <div class="thought">${item.description}</div>
        <small>${west ? "Khoảng ngày chỉ mang tính gần đúng. Nếu sinh gần ranh giới, hãy xem vị trí Mặt Trời trong Bản đồ sao cá nhân." : `Một số năm ${item.name} · ${years.join(", ")}. Người sinh trước Tết tính theo năm âm trước.`}</small>`;
    }
  }
  root.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.index != null) selected[group] = Number(b.dataset.index);
    if (b.dataset.range) weekly = b.dataset.range === "week";
    render();
  };
  if (!isDaily) return render();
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

function birthDate() {
  return `<label>Ngày sinh dương lịch<input name="date" type="date" min="${min}" max="${today()}" required></label>`;
}
function skyResult(form) {
  const { planets, rising, midheaven, aspects } = natalSky({
    date: form.date,
    time: form.time,
    lat: Number(form.lat),
    lon: Number(form.lon),
    offset: Number(form.offset),
  });
  const point = (p) => `${signs[p.sign].name} · ${p.degree}`;
  return `<small>Hoàng đạo nhiệt đới · Nhà nguyên cung</small><h2>Bản đồ sao của bạn</h2>
 ${skyWheel({ planets, rising, midheaven, aspects })}
 <div class="thought"><b>Cung Mọc · ${point(rising)}</b><br>Thiên Đỉnh · ${point(midheaven)}</div>
 ${[planets[0], planets[1], rising].map((p, i) => `<p><b>${p.name} ${signs[p.sign].name}.</b> ${["Bạn có xu hướng", "Điều giúp bạn thấy an tâm là", "Người mới gặp dễ chú ý đến cách bạn"][i]} ${signs[p.sign].quality}.</p>`).join("")}
 <h3>Vị trí các thiên thể</h3>
 ${planets.map((p, i) => `<details><summary>${i + 1}. ${p.name} · ${point(p)}</summary><p>Nhà ${p.house} · ${p.subject}. ${p.role} gắn với xu hướng ${signs[p.sign].quality}.</p></details>`).join("")}
 <h3>Góc hợp chính</h3>
 ${aspects.map((x) => `<p>${x.a.name} · ${x.b.name}<br><small>${x.label} ${x.angle}° · Lệch ${x.orb.toFixed(1)}°</small></p>`).join("") || "<p>Không có góc chính trong sai số 5°.</p>"}`;
}

function setupForm(root, id) {
  let fields, action, compute;
  if (id === "numbers") {
    fields = `${birthDate()}<label>Họ tên khai sinh (tùy chọn)<input name="fullName" maxlength="90" placeholder="Ví dụ Nguyễn Hoài An"></label>
   <label>Năm cá nhân<input name="year" type="number" min="1900" max="2099" value="${today().slice(0, 4)}" required></label>
   <small>Hệ Pythagoras. Đường đời cộng tất cả chữ số ngày sinh, giữ 11, 22, 33. Năm cá nhân rút gọn về 1–9. Tên dùng A–Z lặp 1–9, bỏ dấu, Đ thành D và tính Y là nguyên âm.</small>`;
    action = "Xem các chỉ số";
    compute = (form) =>
      numerology(form.date, form.fullName, +form.year)
        .map(
          ({ label, sum, value }) =>
            `<div class="numberEntry"><b>${value}</b><div><small>${label} · Tổng ${sum}</small><h3>${numberTraits[value][0]}</h3><p>${numberTraits[value][1]}</p></div></div>`,
        )
        .join("");
  } else if (id === "sky") {
    fields = `<div class="fieldPair">${birthDate()}<label>Giờ sinh địa phương<input type="time" name="time" required></label></div>
   <label>Nơi sinh<select name="city" required><option value="">Chọn địa điểm</option>${cities.map(([name], i) => `<option value="${i}">${name}</option>`).join("")}<option value="custom">Nhập tọa độ khác</option></select></label>
   <div class="fieldPair"><label>Vĩ độ (°)<input type="number" name="lat" step="any" min="-89.9999" max="89.9999" required></label>
   <label>Kinh độ (°)<input type="number" name="lon" step="any" min="-180" max="180" required></label></div>
   <label>Giờ địa phương so với UTC<input type="number" min="-12" max="14" step="0.25" name="offset" value="7" required></label>
   <small>Dùng tọa độ trung tâm thành phố, có thể chỉnh lại. Bắc và Đông ghi số dương. Nhập mức lệch giờ tại ngày sinh, kể cả giờ mùa hè nếu có. Việt Nam hiện là +7.</small>`;
    action = "Lập bản đồ sao";
    compute = skyResult;
  } else if (id === "tarot") {
    fields = `<label>Kiểu trải bài<select name="count"><option value="1">Một lá · Thông điệp</option><option value="3">Ba lá · Hoàn cảnh, lưu ý, hành động</option></select></label>
   <label class="inlineCheck"><input type="checkbox" name="reverse"/> Có lá ngược</label>
   <small>Nghĩ về một câu hỏi rồi rút từ bộ 78 lá. Mỗi lượt trải không có lá trùng.</small>`;
    action = "Rút bài";
    compute = (form) => spread(draw(+form.count, !!form.reverse));
  } else {
    fields = `<label>Số quẻ (tùy chọn)<input type="number" name="number" min="1" max="384" placeholder="Để trống để gieo ngẫu nhiên"></label>
    <small>Giữ trong đầu điều bạn muốn hỏi. Mỗi quẻ có một hào động, đếm từ dưới lên. Lời gợi ý được biên soạn theo quẻ gốc và quẻ biến.</small>`;
    action = "Gieo quẻ";
    compute = (form) =>
      oracleResult(
        form.number ? Number(form.number) : 1 + Math.floor(Math.random() * 384),
      );
  }
  root.innerHTML = `<form class="destinyForm">${fields}<button class="action" type="submit">${action}</button><div role="alert"></div></form><div class="toolResult" aria-live="polite" hidden></div>`;
  const form = root.querySelector("form"),
    out = root.querySelector(".toolResult"),
    error = root.querySelector("[role=alert]");
  form.oninput = () => {
    out.hidden = true;
    error.textContent = "";
  };
  if (id === "sky")
    form.elements.city.onchange = () => {
      const city = cities[form.elements.city.value];
      form.elements.lat.value = city?.[1] ?? "";
      form.elements.lon.value = city?.[2] ?? "";
      form.elements.offset.value = city ? "7" : "";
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

export function showDestiny(view) {
  let dispose;
  function open(group, id) {
    dispose?.();
    dispose = undefined;
    const home = !id,
      chart = id === "chart";
    view.innerHTML = `<div class="destiny ${home ? "home" : chart ? "chartMode" : "single"}">
    <div class="destinyTop">${home ? `<div>${emblem}<h1>Tử vi</h1></div>` : '<button class="uiBtn" data-back>‹ Danh mục</button>'}${themeButton}</div>
    <div id="destinyMain"></div></div>`;
    const host = view.querySelector("#destinyMain");
    if (home) {
      host.innerHTML = directory();
      host.onclick = (e) => {
        const b = e.target.closest("[data-tool]");
        if (b) open(b.dataset.group, b.dataset.tool);
      };
    } else {
      view.querySelector("[data-back]").onclick = () => open();
      if (chart) dispose = showChart(host);
      else {
        host.innerHTML = `<div class="panel feature"><small>${groups[group].title}</small><h1>${groups[group].entries[id]}</h1><div class="featureBody"></div></div><p class="informal">Nội dung mang tính tham khảo và giải trí.</p>`;
        const root = host.querySelector(".featureBody");
        if (["day", "signs", "animals"].includes(id))
          dispose = signView(root, group, id === "day");
        else setupForm(root, id);
      }
    }
    applyTheme(view);
    window.scrollTo(0, 0);
  }
  open();
  return () => {
    dispose?.();
    delete document.body.dataset.theme;
  };
}
