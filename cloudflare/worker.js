import { info, today } from "../src/calendar.js";
import { dayContent, lunarLabel, weekday } from "../src/day-view.js";

const url = "https://iqviet.net/lich-am";
export function render(template, date) {
  const data = info(date);
  const { l, term } = data;
  const theme = weekday(date);
  const solar = date.split("-").reverse().join("/");
  const title = `Lịch âm hôm nay ${solar} – ${lunarLabel(l)} năm ${l.getYearName()} | Lịch Việt`;
  const description = `${theme.name}, ${solar} là ngày ${l.getDayName()}, tháng ${l.getMonthName()}, tiết ${term}. Tra giờ hoàng đạo, xem lịch tháng và đổi ngày âm dương Việt Nam.`;
  const head = `<title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="icon" type="image/svg+xml" sizes="any" href="/lich-am/favicon.svg">
    <link rel="apple-touch-icon" href="/lich-am/apple-touch-icon.png">
    <link rel="canonical" href="${url}">
    <meta property="og:locale" content="vi_VN">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">`;
  return template
    .replace("<!--head-->", () => head)
    .replace(
      "<!--theme-->",
      () =>
        `--day-bg:${theme.lightBg};--day-accent:${theme.accent};--day-shadow:${theme.shadow}`,
    )
    .replace("<!--calendar-->", () => dayContent(data, 0));
}

export default {
  fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/lich-am/") return Response.redirect(url, 301);
    if (pathname !== "/lich-am")
      return new Response("Không tìm thấy trang", { status: 404 });
    if (!["GET", "HEAD"].includes(request.method))
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    const date = today();
    const midnight = Date.parse(date + "T00:00:00+07:00") + 86400000;
    const ttl = Math.max(
      0,
      Math.min(3600, Math.floor((midnight - Date.now()) / 1000)),
    );
    return new Response(
      request.method === "HEAD" ? null : render(LUNAR_TEMPLATE, date),
      {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Language": "vi",
          "Cache-Control":
            "public, max-age=0, s-maxage=" + ttl + ", must-revalidate",
          "Referrer-Policy": "no-referrer",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  },
};
