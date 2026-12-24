import { publicBranch } from "./public-branch.js";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { checkModel, createForecast, forecastPlan } from "../server/forecast.js";
import { cleanFeed, vnDay } from "../src/forecast.js";

const groups = { west: "12 cung hoàng đạo", east: "12 con giáp" };
const retryDelays = [10, 30];

function missingPeriods(feed, date) {
  return Object.entries(groups).flatMap(([group, label]) => {
    const { fields, ranges } = forecastPlan(feed[group], date);
    if (!fields.length) return [];
    const periods = fields.map((field) =>
      field === "week" ? "tuần từ " + ranges.week : "ngày " + ranges[field],
    );
    return [label + " · " + periods.join(", ")];
  });
}

// Retry only the failed POST within its original three-minute time budget.
// A quota or configuration error should not spend more API requests.
function withRetries(request, wait, log) {
  return async (url, options) => {
    for (let i = 0; ; i++) {
      const reply = await request(url, options);
      if (i >= retryDelays.length || ![500, 502, 503, 504].includes(reply.status))
        return reply;
      const after = reply.headers?.get("retry-after");
      const seconds = /^\d+$/.test(after)
        ? Number(after)
        : Math.ceil((Date.parse(after) - Date.now()) / 1000);
      const delay = Math.max(retryDelays[i], seconds || 0);
      if (delay > 60) return reply;
      await reply.body?.cancel();
      log(
        `Gemini HTTP ${reply.status} · thử lại ${i + 1}/${retryDelays.length} sau ${delay} giây.`,
      );
      await wait(delay * 1000, undefined, { signal: options.signal });
    }
  };
}

// A separate branch contains only public data. Never check out or execute files
// from it. Publish a claim before spending quota, even on ephemeral runners.
export async function publish({
  key,
  checkOnly = false,
  retryMissing = false,
  model = "gemini-3.5-flash-lite",
  cwd = process.cwd(),
  now = Date.now(),
  request = fetch,
  wait = sleep,
  log = console.log,
} = {}) {
  if (!key?.trim()) {
    log(
      "::warning::Chưa có GEMINI_API_KEY. Hãy thêm Repository secret rồi chọn Run workflow.",
    );
    return "disabled";
  }
  if (checkOnly) {
    await checkModel(key.trim(), model, request);
    log(
      "Google đã xác nhận quyền đọc mô hình và hỗ trợ generateContent. Không tạo bản tin.",
    );
    return "checked";
  }
  const date = vnDay(now);
  const branch = publicBranch(cwd, "tu-vi");
  const last = branch.read("last-run.txt");
  let previous = {};
  if (last) {
    previous = cleanFeed(JSON.parse(branch.read("van.json")));
    if (last > date || (last === date && !retryMissing)) {
      log(`Đã chạy cho ngày ${date}. Không gọi thêm Gemini.`);
      return "skipped";
    }
  }
  const needed = missingPeriods(previous, date);
  if (!needed.length) {
    log(`${date} · Đã đủ 24/24 bản tin. Không gọi thêm Gemini.`);
    return "skipped";
  }
  for (const period of needed) log("Cần tạo " + period);

  // A non-fast-forward push fails before calling Gemini if another job won.
  function commit(feed, message) {
    const files = {
      "last-run.txt": date + "\n",
      "van.json": JSON.stringify(feed) + "\n",
    };
    branch.commit(files, message);
  }

  const dir = await mkdtemp(join(tmpdir(), "lich-viet-"));
  try {
    await writeFile(join(dir, "current.json"), JSON.stringify(previous));
    const service = createForecast({
      key: key.trim(),
      model,
      dir,
      request: withRetries(request, wait, log),
      log,
    });
    commit(previous, "Giữ lượt tạo bản tin " + date);
    await service.run(now);
    const data = service.read();
    if (JSON.stringify(data) !== JSON.stringify(previous))
      commit(data, "Bản tin tử vi " + date);
    const missing = missingPeriods(data, date);
    if (missing.length)
      throw Error(
        `Thiếu bản tin ${missing.join(" và ")}. Dùng Run workflow trên main để bổ sung các kỳ còn thiếu.`,
      );
    log(`${date} · 24/24 bản tin cập nhật.`);
    return "published";
  } finally {
    await rm(dir, { recursive: true, force: true, maxRetries: 3 });
  }
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await publish({
    key: process.env.GEMINI_API_KEY,
    checkOnly: process.env.CHECK_ONLY === "true",
    retryMissing: process.env.RETRY_MISSING === "true",
    model: process.env.GEMINI_MODEL?.trim() || undefined,
  });
}
