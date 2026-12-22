import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { app } from "./server.js";
import { createReader, validChart } from "./server/reading.js";
import { chartRequest } from "./src/ai-contract.js";
import { birthChart } from "./src/tuvi.js";
import { distribution, aspects } from "./src/tuvi-ui.js";

const input = {
  day: 6,
  month: 6,
  year: 1993,
  time: "12:10",
  gender: "male",
  fullName: "Hoàng Diệu",
};
const { c } = birthChart(input);
const chart = chartRequest(c, 11);
const answer = {
  tag: "Tương trợ",
  overview: "Tổng quan",
  strength: "Điểm sáng",
  caution: "Cần chú ý",
  advice: "Gợi ý",
};
const output = (data) =>
  Response.json({
    status: "completed",
    output: [
      {
        type: "message",
        content: [{ type: "output_text", text: JSON.stringify(data) }],
      },
    ],
  });
function fixture(t, options) {
  const reader = createReader({ key: "fake", ...options });
  t.after(reader.dispose);
  return reader.read;
}

test("Dữ liệu gửi AI có đủ 12 cung, không kèm thông tin nhập hoặc ngày sinh", () => {
  assert.ok(validChart(chart));
  assert.equal(chart.target, "Mệnh");
  assert.equal(chartRequest(c, null).target, "Tổng quan");
  assert.doesNotMatch(
    JSON.stringify(chart),
    /Hoàng Diệu|1993|12:10|male|gender|fullName|lunar|solar/,
  );
  assert.deepEqual(chart.palaces[8].changes, [
    { name: "Thái Âm", change: "Hóa Khoa" },
  ]);
  for (let i = 0; i < 120; i++) {
    const { c } = birthChart({
      ...input,
      year: 1900 + i,
      month: (i % 12) + 1,
      day: (i % 28) + 1,
      time: String(i % 24).padStart(2, "0") + ":10",
      gender: i % 2 ? "female" : "male",
    });
    assert.ok(validChart(chartRequest(c, i % 12)));
    const { counts, total } = distribution(c);
    assert.equal(total, 97);
    assert.equal(
      Object.values(counts).reduce((a, b) => a + b),
      97,
    );
  }
  assert.match(aspects(11), /100,100 0,75 75,0/);
  assert.match(aspects(11), /x2="0" y2="0"/);
});

test("Không nhận trường thừa, sao lạ, cung trùng và Tứ Hóa sai", () => {
  for (const edit of [
    (r) => (r.fullName = input.fullName),
    (r) => (r.target = "Bất kỳ"),
    (r) => r.palaces.pop(),
    (r) => (r.palaces[0].name = r.palaces[1].name),
    (r) => (r.palaces[11].minor[0] = "sao lạ"),
    (r) => (r.palaces[8].changes[0].name = "Vũ Khúc"),
    (r) => (r.palaces[0].major[0].brightness = "tốt"),
    (r) => r.palaces[2].minor.push(r.palaces[2].minor[0]),
  ]) {
    const data = structuredClone(chart);
    edit(data);
    assert.equal(validChart(data), false);
  }
});

test("Gộp yêu cầu đồng thời, cache theo cung và lá số, hết hạn gọi lại", async (t) => {
  let calls = 0,
    now = 0;
  const read = fixture(t, {
    now: () => now,
    ttl: 100,
    transport: async (url, options) => {
      const body = JSON.parse(options.body);
      assert.equal(url, "https://api.openai.com/v1/responses");
      assert.equal(body.store, false);
      assert.equal(body.text.format.strict, true);
      assert.equal(body.text.format.schema.additionalProperties, false);
      assert.deepEqual(body.text.format.schema.required, Object.keys(answer));
      assert.doesNotMatch(body.input, /Hoàng Diệu|1993|12:10/);
      calls++;
      return output(answer);
    },
  });
  const results = await Promise.all([
    read(chart),
    read(structuredClone(chart)),
  ]);
  assert.deepEqual(results[0], { status: 200, reading: answer });
  assert.deepEqual(results[1], results[0]);
  await read(chart);
  assert.equal(calls, 1);
  await read(chartRequest(c, 7));
  await read(chartRequest(c, null));
  await read(chartRequest(birthChart({ ...input, year: 1992 }).c, 11));
  assert.equal(calls, 4);
  now = 101;
  await read(chart);
  assert.equal(calls, 5);
});

test("Kết quả lỗi, lời từ chối và dữ liệu sai cấu trúc không vào cache", async (t) => {
  const responses = [
    new Response("x", { status: 500 }),
    Response.json({ status: "incomplete" }),
    Response.json({
      status: "completed",
      output: [{ type: "message", content: [{ type: "refusal" }] }],
    }),
    output({ ...answer, extra: "x" }),
    output({ ...answer, strength: " " }),
    output(answer),
  ];
  const read = fixture(t, { transport: async () => responses.shift() });
  for (let i = 0; i < 5; i++) assert.equal((await read(chart)).status, 502);
  assert.equal((await read(chart)).status, 200);
});
test("Hạn mức chỉ tính cuộc gọi mới, không chặn bản đã lưu", async (t) => {
  const read = fixture(t, { limit: 1, transport: async () => output(answer) });
  assert.equal((await read(chart)).status, 200);
  assert.equal((await read(chartRequest(c, 2))).status, 429);
  assert.equal((await read(chart)).status, 200);
});

test("API không có khóa, sai nguồn hoặc JSON không hợp lệ đều dừng trước khi gọi AI", async (t) => {
  const server = app().listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const api = base + "/api/reading";
  const post = (body, headers = {}) =>
    fetch(api, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body,
    });
  assert.equal((await (await fetch(api)).json()).enabled, false);
  assert.equal((await post(JSON.stringify(chart))).status, 503);
  assert.equal(
    (await post(JSON.stringify(chart), { origin: "https://example.org" }))
      .status,
    403,
  );
  assert.equal((await post("{")).status, 400);
  assert.equal((await post("x".repeat(17000))).status, 413);
  assert.equal((await fetch(base + "/.env")).status, 404);
  assert.equal((await fetch(base + "/server.js")).status, 404);
  assert.equal((await fetch(base + "/")).status, 200);
});
