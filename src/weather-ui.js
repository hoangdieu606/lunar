import { conditions, places, validWeather, weatherFor } from "./weather.js";
import { vnDay } from "./forecast.js";
import { sheet } from "./pickers.js";

const cacheKey = "lv_weather";
let feed,
  pending,
  nextRead = 0,
  paint;
const shortDate = (s) => s.slice(8) + "/" + s.slice(5, 7);
const temperature = ([, low, high]) => `${low}–${high}°C`;

function load() {
  if (!window.ReactNativeWebView)
    return fetch(
      typeof LUNAR_PUBLIC_FEEDS !== "undefined" && LUNAR_PUBLIC_FEEDS
        ? "https://raw.githubusercontent.com/hoangdieu606/lunar/thoi-tiet/weather.json"
        : "/weather.json",
      {
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout?.(12000),
      },
    ).then((r) => (r.status === 200 ? r.json() : null));
  return new Promise((resolve) => {
    const timer = setTimeout(done, 12000);
    function done(event) {
      clearTimeout(timer);
      window.removeEventListener("weather", done);
      resolve(event?.detail);
    }
    window.addEventListener("weather", done);
    window.ReactNativeWebView.postMessage("weather");
  });
}

export async function refreshWeather(retryOnce = false) {
  if (!paint || pending || Date.now() < nextRead) return;
  pending = true;
  paint();
  try {
    let result = await load().catch(() => null);
    if (retryOnce && !validWeather(result) && !validWeather(feed)) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      result = await load();
    }
    if (!validWeather(result)) return;
    nextRead = Date.now() + 3600000;
    if (!validWeather(feed) || result.updated >= feed.updated) {
      feed = result;
      localStorage.setItem(cacheKey, JSON.stringify(result));
    }
  } catch {
    // Vẫn dùng được bản tin hợp lệ gần nhất khi mất kết nối.
  } finally {
    pending = false;
    if (nextRead <= Date.now()) nextRead = Date.now() + 300000;
    paint?.();
  }
}

function icon(code) {
  const sun =
    '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>';
  const cloud =
    '<path d="M6.5 15a4.5 4.5 0 0 1-.6-9 6.2 6.2 0 0 1 11.8 1.8 3.6 3.6 0 1 1 .7 7.2H6.5Z"/>';
  const drops =
    code >= 95
      ? '<path d="m13 13-3 5h4l-3 4"/>'
      : code >= 51
        ? '<path d="m8 18-1 2m6-2-1 3m6-3-1 2"/>'
        : code >= 45
          ? '<path d="M6 18h12M8 21h8"/>'
          : "";
  return `<svg class="fact-icon" aria-hidden="true" viewBox="0 0 24 24">${code <= 1 ? sun : cloud + drops}</svg>`;
}

export function weatherCard() {
  return `<button type="button" class="surface" id="weather" aria-haspopup="dialog">
    ${icon()}<span><span class="eyebrow">Thời tiết</span><b>Chọn tỉnh/thành</b>Dự báo 7 ngày</span>
  </button>`;
}

function choosePlace(host, selected, choose) {
  const dialog = sheet(
    host,
    "Chọn tỉnh/thành",
    '<div class="cityOptions weather-places"></div>',
  );
  const list = dialog.querySelector(".cityOptions");
  for (const [name, point] of places) {
    const button = document.createElement("button");
    button.setAttribute("aria-pressed", name === selected);
    button.textContent = name;
    if (point !== name) {
      const hint = document.createElement("span");
      hint.textContent = point;
      button.append(hint);
    }
    if (name === selected) button.append(" ✓");
    button.onclick = () => {
      dialog.close();
      choose(name);
    };
    list.append(button);
  }
}

function forecastList(place, selectedDay) {
  if (!validWeather(feed))
    return pending
      ? "<p>Đang tải dự báo…</p>"
      : '<p>Chưa có bản tin mới.</p><button type="button" class="action" data-retry>Thử lại</button>';
  const stamp = new Date(feed.updated + 7 * 3600000).toISOString();
  const rows = feed.dates.flatMap((date, i) => {
    if (date < vnDay()) return [];
    const values = feed.forecasts[place][i];
    const [code, , , rain] = values;
    return `<div class="weather-row" ${date === selectedDay ? 'aria-current="date"' : ""}>
      <strong>${shortDate(date)}</strong>${icon(code)}<span>${conditions[code]}</span>
      <b>${temperature(values)}</b><span>${rain === null ? "–" : rain + "%"}</span>
    </div>`;
  });
  return `<div class="weather-row weather-labels"><span>Ngày</span><span></span><span>Thời tiết</span><span>Nhiệt độ</span><span>Mưa</span></div>
    ${rows.join("")}
    <p>Cập nhật ${stamp.slice(11, 16)} · ${shortDate(stamp.slice(0, 10))} (giờ Việt Nam)</p>
    <p>Open-Meteo · CC BY 4.0 · Nhiệt độ đã làm tròn</p>`;
}

export function weatherDisplay(feed, name, date, pending, now = Date.now()) {
  const selected = weatherFor(feed, name, date, now);
  const displayDate = selected ? date : vnDay(now);
  const values = selected ?? weatherFor(feed, name, displayDate, now);
  return {
    values,
    displayDate,
    label: values ? temperature(values) : pending ? "Đang tải…" : "Chưa có tin",
    sub: selected ? conditions[selected[0]] : values ? "Hôm nay" : "Thời tiết",
  };
}

export function showWeather(view, date, data, save) {
  const card = view.querySelector("#weather");
  let place = places.find(([name]) => name === data.weatherPlace);
  if (!feed) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey));
      if (validWeather(cached)) {
        feed = cached;
        nextRead = cached.updated + 3600000;
      }
    } catch {
      /* Bộ nhớ thiết bị có thể bị tắt. */
    }
  }
  let dialog;
  function render() {
    if (!card.isConnected || !place) return;
    const [name] = place;
    const { values, displayDate, label, sub } = weatherDisplay(
      feed,
      name,
      date,
      pending,
    );
    card.innerHTML = `${icon(values?.[0])}<span><span class="eyebrow">${name} ▾</span><b>${label}</b>${sub}</span>`;
    card.setAttribute(
      "aria-label",
      `Thời tiết ${name}, ${label}, ${sub}. Xem dự báo và đổi địa điểm`,
    );
    if (dialog?.open)
      dialog.querySelector(".weather-list").innerHTML = forecastList(
        name,
        displayDate,
      );
  }
  function select() {
    choosePlace(view, place?.[0], (name) => {
      data.weatherPlace = name;
      save();
      place = places.find(([n]) => n === name);
      paint = render;
      // A user's choice must not be delayed by a failed background refresh.
      if (!validWeather(feed)) nextRead = 0;
      refreshWeather(true);
      render();
    });
  }
  card.onclick = () => {
    if (!place) return select();
    const [name, point] = place;
    dialog = sheet(
      view,
      "Dự báo thời tiết",
      `<button type="button" class="tap-row" data-location><span><b>${name}</b><span class="tap-label">${name === point ? "Tỉnh / Thành phố" : "Điểm dự báo · " + point}</span></span><span>Đổi ▾</span></button><div class="weather-list"></div>`,
    );
    dialog.classList.add("weather-sheet");
    dialog.querySelector("[data-cancel]").textContent = "Đóng";
    dialog.querySelector("[data-location]").onclick = () => {
      dialog.close();
      select();
    };
    dialog.querySelector(".weather-list").onclick = (e) => {
      if (e.target.closest("[data-retry]")) {
        nextRead = 0;
        refreshWeather();
      }
    };
    render();
    refreshWeather();
  };
  paint = place ? render : undefined;
  render();
  refreshWeather();
}
