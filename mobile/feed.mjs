// Public JSON only. The provider key lives in the publisher's environment.
const defaultOrigin =
  "https://raw.githubusercontent.com/hoangdieu606/lunar/tu-vi";

export function loadPublicFeed(origin, request = fetch) {
  return getJson(origin || defaultOrigin, "van.json", request);
}
export function loadWeather(request = fetch) {
  return getJson(
    "https://raw.githubusercontent.com/hoangdieu606/lunar/thoi-tiet",
    "weather.json",
    request,
  );
}
async function getJson(origin, file, request) {
  const host = origin.replace(/\/+$/, "");
  if (!host.startsWith("https://")) return;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 10000);
  try {
    const response = await request(host + "/" + file, {
      credentials: "omit",
      redirect: "error",
      signal: abort.signal,
    });
    if (response.status === 200) return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
