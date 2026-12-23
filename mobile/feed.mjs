// Public JSON only. The provider key lives in the publisher's environment.
const defaultOrigin =
  "https://raw.githubusercontent.com/hoangdieu606/lunar/tu-vi";

export async function loadPublicFeed(origin, request = fetch) {
  const host = (origin || defaultOrigin).replace(/\/+$/, "");
  if (!host.startsWith("https://")) return;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 10000);
  try {
    const response = await request(host + "/van.json", {
      credentials: "omit",
      redirect: "error",
      signal: abort.signal,
    });
    if (response.status === 200) return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
