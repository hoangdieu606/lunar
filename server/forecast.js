import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  cleanBlock,
  cleanFeed,
  dailyBlock,
  monday,
  plus,
  topics,
  vnDay,
} from "../src/forecast.js";
import { SIGNS } from "../src/daily-west.js";
import { ANIMALS } from "../src/daily-east.js";

const categories = {
  west: SIGNS.map((x) => x.name),
  east: ANIMALS.map((x) => x.name),
};
const defaultDir = fileURLToPath(new URL("../data/forecast/", import.meta.url));
const readingFields = ["overview", ...topics];
const readingSchema = {
  type: "OBJECT",
  properties: Object.fromEntries(
    readingFields.map((k) => [k, { type: "STRING" }]),
  ),
  required: readingFields,
};

class GeminiError extends Error {}

// Never forward provider text, headers, request bodies or credentials to public logs.
async function providerError(response) {
  const { error } = (await response.json().catch(() => ({}))) ?? {};
  const detail = [
    error?.status,
    error?.message,
    error?.details?.[0]?.reason,
  ].join(" ");
  const message = [
    [
      /API_KEY_INVALID|API key not valid|API_KEY_EXPIRED|key was reported as leaked/i,
      "Khóa API không hợp lệ hoặc đã bị thu hồi.",
    ],
    [
      /API_KEY_SERVICE_BLOCKED|PERMISSION_DENIED|SERVICE_DISABLED|API_KEY_.*BLOCKED/i,
      "Kiểm tra giới hạn khóa và quyền Gemini API của dự án.",
    ],
    [/location|region|country/i, "Kiểm tra khu vực hỗ trợ Gemini API."],
    [
      /billing|FAILED_PRECONDITION/i,
      "Kiểm tra điều kiện sử dụng và gói dịch vụ của dự án.",
    ],
    [
      /schema|constraint|too many states/i,
      "Google không chấp nhận cấu trúc JSON yêu cầu.",
    ],
    [
      /NOT_FOUND|not supported for generateContent/i,
      "Kiểm tra tên mô hình và hỗ trợ generateContent.",
    ],
    [/RESOURCE_EXHAUSTED|quota/i, "Đã hết hạn mức."],
    [/INVALID_ARGUMENT/i, "Tham số yêu cầu không hợp lệ."],
  ].find(([pattern]) => pattern.test(detail))?.[1];
  return new GeminiError(
    `HTTP ${response.status}${message ? " · " + message : ""}`,
  );
}

export async function checkModel(key, model, request = fetch) {
  const reply = await request(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}`,
    {
      method: "GET",
      redirect: "error",
      signal: AbortSignal.timeout(20000),
      headers: { "x-goog-api-key": key },
    },
  );
  if (!reply.ok) throw await providerError(reply);
  const metadata = await reply.json();
  if (!metadata.supportedGenerationMethods?.includes("generateContent"))
    throw Error("Mô hình không hỗ trợ generateContent.");
}

// The publisher and generator must agree on what is missing, including
// yesterday's "next" reading which can already cover today.
export function forecastPlan(previous, date) {
  const ranges = { day: date, next: plus(date, 1), week: monday(date) };
  const result = {};
  const yesterday = dailyBlock(previous, plus(date, -1));
  if (yesterday) result.prev = yesterday;
  // Carry forecasts forward so tomorrow's reading won't change at midnight.
  for (const [range, start] of Object.entries(ranges)) {
    const saved =
      range === "week" ? previous?.week : dailyBlock(previous, start);
    if (saved?.date === start && saved.sections) result[range] = saved;
  }
  const fields = Object.keys(ranges).filter((range) => !result[range]);
  return { ranges, result, fields };
}

async function generate({ key, model, request }, group, date, previous) {
  const names = categories[group];
  const { ranges, result, fields } = forecastPlan(previous, date);
  if (!fields.length) return result;
  // Gemini expands bounded arrays and enums into a much larger grammar.
  // Validate the 12 distinct names in code after decoding instead.
  const schema = {
    type: "ARRAY",
    items: {
      type: "OBJECT",
      properties: {
        name: { type: "STRING" },
        ...Object.fromEntries(fields.map((k) => [k, readingSchema])),
      },
      required: ["name", ...fields],
    },
  };
  const periods = fields.map((k) =>
    k === "week"
      ? `week cho tuần từ ${ranges.week} đến ${plus(ranges.week, 6)}`
      : `${k} cho ngày ${ranges[k]}`,
  );
  const prompt = `Viết bản tin tử vi giải trí bằng tiếng Việt cho ${group === "west" ? "12 cung hoàng đạo" : "12 con giáp"}. Mỗi tên sau xuất hiện đúng một lần ở trường name, giữ nguyên dấu và chính tả. ${names.join(", ")}.
Các kỳ theo giờ Việt Nam gồm ${periods.join(", ")}. Viết theo đúng kỳ, không gọi ngày mai hay hôm qua vì bản tin sẽ được đọc lại.
Mỗi kỳ có overview (tổng quan hai câu), love (tình cảm), career (công việc), wealth (quản lý chi tiêu), health (sinh hoạt và nghỉ ngơi), advice (lời nhắn). Mỗi mục viết một câu cụ thể dài 45–120 ký tự, riêng overview 90–200 ký tự.
Cho từng tên một tình huống đời thường khác nhau và một hành động khả thi. Giữ giọng tự nhiên, không lặp câu hoặc chỉ thay tên. Không viết thêm tiêu đề, trích dẫn, số điểm, số may mắn, liên kết, HTML, lời tiên đoán chắc chắn, tư vấn y tế, đầu tư hay cờ bạc.`;
  const reply = await request(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(180000),
      headers: { "x-goog-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: schema,
        },
      }),
    },
  );
  if (!reply.ok) throw await providerError(reply);
  const candidate = (await reply.json()).candidates?.[0];
  if (candidate?.finishReason !== "STOP") throw Error("Phản hồi chưa hoàn tất");
  const rows = JSON.parse(
    candidate.content.parts
      .filter((p) => !p.thought)
      .map((p) => p.text)
      .join(""),
  );
  if (!Array.isArray(rows) || rows.length !== 12) throw Error("Thiếu mục");
  const byName = new Map(
    rows.map((row) => [row?.name?.normalize("NFC").trim(), row]),
  );
  for (const field of fields) {
    const entries = names.map((n) => byName.get(n)?.[field]);
    const block = cleanBlock({
      date: ranges[field],
      values: entries.map((r) => r?.overview),
      sections: entries,
    });
    if (!block) throw Error("Nội dung không hợp lệ");
    result[field] = block;
  }
  return result;
}

// One writer per persistent directory. Claim the day before contacting Gemini.
// Never start a second job for the same day after a restart.
export function createForecast({
  key,
  model,
  dir = defaultDir,
  request = fetch,
  log = console.warn,
} = {}) {
  const path = join(dir, "current.json");
  let data = {},
    pending;
  const enabled = Boolean(key && model);
  async function load() {
    try {
      data = cleanFeed(JSON.parse(await readFile(path, "utf8")));
    } catch (err) {
      if (err.code !== "ENOENT")
        log("Tệp bản tin không đọc được. Dùng gợi ý có sẵn.");
    }
  }
  async function run(now = Date.now()) {
    if (!enabled) return;
    if (pending) return pending;
    const job = publish(vnDay(now));
    pending = job;
    try {
      await job;
    } finally {
      if (pending === job) pending = undefined;
    }
  }
  async function publish(date) {
    await mkdir(dir, { recursive: true });
    try {
      await writeFile(join(dir, date + ".lock"), "", { flag: "wx" });
    } catch (err) {
      if (err.code === "EEXIST") return load();
      throw err;
    }
    await load();
    for (const group of Object.keys(categories)) {
      let generated;
      try {
        generated = await generate(
          { key, model, request },
          group,
          date,
          data[group],
        );
      } catch (err) {
        log(
          "Bỏ qua bản tin " +
            group +
            " · " +
            (err instanceof GeminiError
              ? err.message
              : "lỗi kết nối hoặc dữ liệu"),
        );
        continue;
      }
      const next = { ...data, [group]: generated };
      const tmp = path + "." + date + ".tmp";
      await writeFile(tmp, JSON.stringify(next));
      await rename(tmp, path);
      data = next;
    }
  }
  async function start() {
    await load();
    if (!enabled) return;
    let day;
    const refresh = () => {
      const date = vnDay();
      if (date !== day && Date.now() >= Date.parse(date + "T05:00:00+07:00")) {
        day = date;
        run().catch(() => log("Không thể cập nhật tệp vận ngày."));
      }
    };
    refresh();
    const timer = setInterval(refresh, 60000);
    timer.unref();
    return () => clearInterval(timer);
  }
  return { start, run, read: () => data };
}
