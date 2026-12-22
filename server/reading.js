import { createHash } from "node:crypto";
import { openStore } from "./reading-store.js";
import { fields, validReading, readingIdentity } from "../src/ai-contract.js";
import { palaceText, traits, changeNuance } from "../src/palace-text.js";
import { glossary } from "../src/stars.js";
import { elements } from "../src/star-elements.js";
import { branches } from "../src/calendar.js";

const hasKeys = (obj, list) =>
  !!obj &&
  typeof obj === "object" &&
  !Array.isArray(obj) &&
  Object.keys(obj).length === list.length &&
  list.every((k) => Object.hasOwn(obj, k));
const validArray = (arr, n) => Array.isArray(arr) && arr.length <= n;
const growthNames = new Set(
  "Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng".split(
    "|",
  ),
);
const levels = ["Miếu", "Vượng", "Đắc", "Bình", "Hãm"];

// Reject arbitrary prompts, unknown stars, extra fields and mismatched transformations.
export function validChart(data) {
  if (
    !hasKeys(data, ["target", "menh", "cuc", "palaces"]) ||
    !elements.includes(data.menh) ||
    !elements.includes(data.cuc) ||
    !Array.isArray(data.palaces) ||
    data.palaces.length !== 12
  )
    return false;
  const houses = new Set(),
    stars = new Set(),
    changes = new Set();
  let bodies = 0;
  for (const [i, p] of data.palaces.entries()) {
    if (
      !hasKeys(p, [
        "name",
        "branch",
        "isBody",
        "tuan",
        "triet",
        "major",
        "minor",
        "growth",
        "changes",
      ]) ||
      typeof p.name !== "string" ||
      !Object.hasOwn(palaceText, p.name) ||
      p.branch !== branches[i] ||
      ![p.isBody, p.tuan, p.triet].every((v) => typeof v === "boolean") ||
      !growthNames.has(p.growth) ||
      !validArray(p.major, 2) ||
      !validArray(p.minor, 30) ||
      !validArray(p.changes, 4)
    )
      return false;
    houses.add(p.name);
    if (p.isBody) bodies++;
    const local = [];
    for (const s of p.major) {
      if (
        !hasKeys(s, ["name", "brightness"]) ||
        typeof s.name !== "string" ||
        !Object.hasOwn(traits, s.name) ||
        !levels.includes(s.brightness)
      )
        return false;
      local.push(s.name);
    }
    for (const name of p.minor) {
      if (
        typeof name !== "string" ||
        !Object.hasOwn(glossary, name) ||
        growthNames.has(name)
      )
        return false;
      local.push(name);
    }
    for (const s of p.changes) {
      if (
        !hasKeys(s, ["name", "change"]) ||
        !local.includes(s.name) ||
        typeof s.change !== "string" ||
        !Object.hasOwn(changeNuance, s.change) ||
        !Object.hasOwn(changeNuance[s.change], s.name) ||
        changes.has(s.change)
      )
        return false;
      changes.add(s.change);
    }
    for (const name of [...local, p.growth]) {
      if (stars.has(name)) return false;
      stars.add(name);
    }
  }
  return (
    houses.size === 12 &&
    bodies === 1 &&
    stars.size === 105 &&
    changes.size === 4 &&
    (data.target === "Tổng quan" || houses.has(data.target))
  );
}

const schema = {
  type: "object",
  additionalProperties: false,
  required: Object.keys(fields),
  properties: Object.fromEntries(
    Object.entries(fields).map(([key, label]) => [
      key,
      { type: "string", description: label },
    ]),
  ),
};

const instructions = `Viết lời luận giải Tử Vi tiếng Việt cô đọng, dễ hiểu cho người đang xem lá số. Chỉ dùng dữ liệu JSON đã an sao. Không tự an lại, không bịa sao, vị trí, năm hay hoàn cảnh cá nhân.
target là cung cần đọc hoặc Tổng quan. Với Tổng quan, liên kết Mệnh, cung có isBody, hành Mệnh và Cục, Quan Lộc, Tài Bạch, Phu Thê và Tứ Hóa. Với một cung, nêu căn cứ từ chính tinh (major, brightness), phụ tinh (minor), Tuần, Triệt và Tứ Hóa (changes) thực sự có liên quan. growth là vòng Tràng Sinh. Hai cung tam hợp cách 4 và 8 vị trí, đối cung cách 6 trong mảng 12 cung. Nếu major rỗng, ghi rõ vô chính diệu và chỉ tham khảo chính tinh đối cung, không gán sao mượn vào bản cung. Hóa Khoa quy Mộc.
Viết theo quan niệm truyền thống để tự suy ngẫm. Dùng ngôn ngữ có điều kiện, tránh định kiến, không tiên đoán chắc chắn, không dự báo bệnh tật, tai họa, tuổi thọ, sinh con, thu nhập, không chỉ dẫn điều trị hay đầu tư. Nêu ví dụ đời thường sát tình huống.
Viết chữ thuần, không Markdown, HTML hay liên kết. tag tối đa 8 từ. overview nêu căn cứ trong 3–4 câu. strength và caution mỗi mục 2–3 câu riêng, có lý do. advice gồm 1–2 hành động cụ thể. Không lặp ý.`;

async function complete(chart, { key, model, transport }) {
  const response = await transport("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(40000),
    body: JSON.stringify({
      model,
      store: false,
      instructions,
      input: JSON.stringify(chart),
      max_output_tokens: 1600,
      text: {
        format: {
          type: "json_schema",
          name: "tu_vi_reading",
          strict: true,
          schema,
        },
      },
    }),
  });
  if (!response.ok) throw Error("Provider error");
  const result = await response.json();
  if (result.status !== "completed") throw Error("Incomplete");
  const content = result.output
    .filter((o) => o.type === "message")
    .flatMap((o) => o.content);
  if (content.length !== 1 || content[0].type !== "output_text")
    throw Error("No answer");
  const reading = JSON.parse(content[0].text);
  if (!validReading(reading)) throw Error("Invalid schema");
  return reading;
}

export function createReader({
  key,
  model = "gpt-4.1-mini",
  transport = fetch,
  now = Date.now,
  limit = 30,
  database,
} = {}) {
  const store = openStore(database);
  const pending = new Map(),
    calls = [];
  async function read(chart) {
    if (!validChart(chart)) return { status: 400 };
    const hash = createHash("sha256")
      .update(readingIdentity(chart))
      .digest("hex");
    if (pending.has(hash)) return pending.get(hash);
    try {
      const saved = store.get(hash);
      if (saved) return { status: 200, reading: saved, cached: true };
    } catch {
      // Avoid paying for another generation when the existing copy cannot be checked.
      return { status: 500 };
    }
    if (!key) return { status: 503 };
    while (calls.length && now() - calls[0] >= 3600000) calls.shift();
    if (calls.length >= limit || pending.size >= 3) return { status: 429 };
    calls.push(now());
    const task = complete(chart, { key, model, transport })
      .then(
        (answer) => {
          try {
            const reading = store.save(hash, answer);
            if (!reading) return { status: 500 };
            return { status: 200, reading, cached: false };
          } catch {
            // Keep the generated answer available for local saving if the disk fills.
            return {
              status: 200,
              reading: answer,
              cached: false,
              notSaved: true,
            };
          }
        },
        () => ({ status: 502 }),
      )
      .finally(() => pending.delete(hash));
    pending.set(hash, task);
    return task;
  }
  return { read, hasSaved: store.hasSaved, dispose: store.close };
}
