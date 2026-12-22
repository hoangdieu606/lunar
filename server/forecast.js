import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { monday, validLine, vnDay } from "../src/forecast.js";
import { signs } from "../src/birth-sky.js";
import { animals } from "../src/profiles.js";

const categories = {
  west: signs.map((x) => x.name),
  east: animals.map((x) => x.name),
};
const defaultDir = fileURLToPath(new URL("../data/forecast/", import.meta.url));
const validValues = (rows) =>
  Array.isArray(rows) &&
  rows.length === 12 &&
  rows.every(validLine) &&
  new Set(rows.map((x) => x.trim())).size === 12;

async function generate({ key, model, request }, group, date, needWeek) {
  const names = categories[group];
  const fields = ["name", "day", ...(needWeek ? ["week"] : [])];
  const schema = {
    type: "ARRAY",
    minItems: 12,
    maxItems: 12,
    items: {
      type: "OBJECT",
      properties: Object.fromEntries(
        fields.map((k) => [k, { type: "STRING" }]),
      ),
      required: fields,
    },
  };
  const prompt = `Viết tử vi giải trí tiếng Việt cho ${group === "west" ? "12 cung hoàng đạo" : "12 con giáp"} theo đúng 12 tên sau, mỗi tên một lần: ${names.join(", ")}.
    name là tên chính xác, day cho ngày ${date} theo giờ Việt Nam.${needWeek ? ` week là đoạn riêng cho tuần bắt đầu thứ Hai ${monday(date)}.` : ""}
    Mỗi đoạn gồm 2–3 câu ngắn, khác nhau, có gợi ý ứng xử thiết thực cho công việc và quan hệ. Không viết tiêu đề, URL, quảng cáo, HTML, dự đoán chắc chắn, lời khuyên y tế, đầu tư hoặc cờ bạc.`;
  const reply = await request(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(60000),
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
  if (!reply.ok) throw Error("HTTP " + reply.status);
  const candidate = (await reply.json()).candidates?.[0];
  if (candidate?.finishReason !== "STOP") throw Error("Phản hồi chưa hoàn tất");
  const rows = JSON.parse(
    candidate.content.parts
      .filter((p) => !p.thought)
      .map((p) => p.text)
      .join(""),
  );
  if (!Array.isArray(rows) || rows.length !== 12) throw Error("Thiếu mục");
  const result = {};
  for (const field of fields.slice(1)) {
    const values = names.map((n) =>
      rows.find((r) => r?.name === n)?.[field]?.trim(),
    );
    if (!validValues(values)) throw Error("Nội dung không hợp lệ");
    result[field] = { date: field === "week" ? monday(date) : date, values };
  }
  return result;
}

// One writer per persistent directory. Claim the day before contacting Gemini.
// No retries, including after a restart or an incomplete provider response.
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
      const raw = JSON.parse(await readFile(path, "utf8"));
      const clean = {};
      for (const group of Object.keys(categories)) {
        for (const range of ["day", "week"]) {
          const block = raw?.[group]?.[range];
          if (
            block &&
            /^\d{4}-\d{2}-\d{2}$/.test(block.date) &&
            validValues(block.values)
          ) {
            clean[group] ??= {};
            clean[group][range] = { date: block.date, values: block.values };
          }
        }
      }
      data = clean;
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
      const week = data[group]?.week;
      const needWeek =
        week?.date !== monday(date) || !validValues(week?.values);
      let generated;
      try {
        generated = await generate(
          { key, model, request },
          group,
          date,
          needWeek,
        );
      } catch (err) {
        log(
          "Bỏ qua bản tin " +
            group +
            " · " +
            (err.message?.match(/^HTTP \d{3}$/)?.[0] ||
              "lỗi kết nối hoặc dữ liệu"),
        );
        continue;
      }
      const next = { ...data, [group]: { ...data[group], ...generated } };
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
