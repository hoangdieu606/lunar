import { pathToFileURL } from "node:url";
import { places, validWeather } from "../src/weather.js";
import { publicBranch } from "./public-branch.js";

export async function getWeather(now = Date.now(), request = fetch) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: places.map((p) => p[2]).join(","),
    longitude: places.map((p) => p[3]).join(","),
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "Asia/Ho_Chi_Minh",
    forecast_days: "7",
  });
  const response = await request(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error("Open-Meteo HTTP " + response.status);
  const raw = await response.json();
  if (!Array.isArray(raw) || raw.length !== places.length)
    throw Error("Thiếu địa điểm trong dự báo.");
  const dates = raw[0]?.daily?.time;
  const forecasts = {};
  for (const entry of raw) {
    // Open-Meteo có thể bỏ location_id của điểm đầu tiên (0).
    const point = places[entry?.location_id ?? 0];
    if (
      !point ||
      forecasts[point[0]] ||
      entry.utc_offset_seconds !== 25200 ||
      !(Math.abs(entry.latitude - point[2]) < 0.5) ||
      !(Math.abs(entry.longitude - point[3]) < 0.5) ||
      JSON.stringify(entry.daily?.time) !== JSON.stringify(dates)
    )
      throw Error("Sai vị trí hoặc ngày dự báo.");
    const {
      weather_code,
      temperature_2m_min,
      temperature_2m_max,
      precipitation_probability_max,
    } = entry.daily;
    forecasts[point[0]] = dates.map((_, i) => {
      const low = temperature_2m_min[i],
        high = temperature_2m_max[i];
      if (!Number.isFinite(low) || !Number.isFinite(high) || low > high)
        throw Error("Thiếu hoặc sai nhiệt độ.");
      return [
        weather_code[i],
        Math.round(low),
        Math.round(high),
        precipitation_probability_max[i] ?? null,
      ];
    });
  }
  const feed = { updated: now, dates, forecasts };
  if (!validWeather(feed, now)) throw Error("Bản tin thời tiết chưa hợp lệ.");
  return feed;
}

// Chia theo hai kỳ mỗi ngày tại Việt Nam, kể cả khi chạy lại thủ công.
function period(now) {
  const local = new Date(now + 7 * 3600000);
  return (
    local.toISOString().slice(0, 10) +
    (local.getUTCHours() < 16 ? " AM" : " PM")
  );
}
export async function publishWeather({
  cwd = process.cwd(),
  now = Date.now(),
  request,
} = {}) {
  const branch = publicBranch(cwd, "thoi-tiet");
  const previous = branch.read("weather.json");
  if (previous && period(JSON.parse(previous).updated) >= period(now))
    return "skipped";
  const feed = await getWeather(now, request);
  branch.commit(
    {
      "weather.json": JSON.stringify(feed) + "\n",
      "SOURCE.txt":
        "Weather data by Open-Meteo (https://open-meteo.com/) under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Daily forecasts grouped by location. Temperatures rounded to whole degrees Celsius.\n",
    },
    "Dự báo thời tiết " + period(now),
  );
  return "published";
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  console.log(await publishWeather());
