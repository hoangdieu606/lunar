import { chartRequest, fields, validReading } from "./ai-contract.js";

function renderReading(node, reading) {
  const result = document.createElement("div");
  result.className = "aiResult";
  for (const [key, label] of Object.entries(fields)) {
    const block = document.createElement("div");
    block.className =
      "readingBlock " +
      ({ strength: "positive", caution: "caution", advice: "advice" }[key] ||
        "");
    const heading = document.createElement("div"),
      text = document.createElement("p");
    heading.className = "readLabel";
    heading.textContent = key === "tag" ? "Luận giải AI" : label;
    text.textContent = reading[key];
    block.append(heading, text);
    result.append(block);
  }
  node.replaceChildren(result);
}

export function createAIReader(c) {
  // In-memory only. Pending results always belong to the original palace and chart.
  const requests = new Map();
  async function request(k) {
    const response = await fetch("/api/reading", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(chartRequest(c, k)),
      signal: AbortSignal.timeout(50000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const { reading } = await response.json();
    if (!validReading(reading)) throw new Error("Invalid reading");
    return reading;
  }
  return (slot, k) => {
    slot.innerHTML = `<details class="aiBox"><summary>✦ Luận giải thêm bằng AI</summary>
      <div class="aiContent"><p>Khi bạn chọn xem, máy chủ sẽ gửi vị trí cung, sao, hành Mệnh và Cục đến OpenAI. Dữ liệu lá số vẫn có thể mang tính cá nhân. Họ tên, ngày giờ sinh và giới tính được giữ trên thiết bị.</p>
      <p>Kết quả lưu tạm trên máy chủ tối đa 24 giờ. AI có thể diễn giải sai.</p>
      <button type="button" class="uiBtn">Xem luận giải AI</button></div>
      <p role="status"></p></details>`;
    const content = slot.querySelector(".aiContent"),
      btn = slot.querySelector("button"),
      status = slot.querySelector('[role="status"]');
    async function load() {
      btn.disabled = true;
      status.textContent = "Đang đọc lá số…";
      if (!requests.has(k)) requests.set(k, request(k));
      const pending = requests.get(k);
      try {
        const result = await pending;
        status.textContent =
          "AI có thể diễn giải sai. Bạn có thể đối chiếu với phần luận giải trên máy bên dưới.";
        renderReading(content, result);
      } catch (err) {
        if (requests.get(k) === pending) requests.delete(k);
        const message = ["404", "405", "501", "503"].includes(err.message)
          ? "Máy chủ chưa bật luận giải AI."
          : err.message === "429"
            ? "Đã đạt giới hạn yêu cầu AI. Hãy thử lại sau."
            : "Chưa nhận được luận giải AI. Hãy thử lại sau.";
        status.textContent =
          message + " Bạn vẫn có thể đọc phần luận giải trên máy bên dưới.";
        btn.disabled = false;
      }
    }
    btn.onclick = load;
    if (requests.has(k)) load();
    else {
      btn.disabled = true;
      const box = slot.querySelector("details");
      box.ontoggle = async () => {
        if (!box.open || !btn.disabled || requests.has(k)) return;
        status.textContent = "Đang kiểm tra kết nối…";
        try {
          const response = await fetch("/api/reading", {
            signal: AbortSignal.timeout(5000),
          });
          if (!response.ok || !(await response.json()).enabled)
            throw new Error();
          btn.disabled = false;
          content.hidden = false;
          status.textContent = "";
        } catch {
          content.hidden = true;
          status.textContent =
            "Máy chủ chưa bật AI hoặc không có kết nối. Bạn vẫn có thể đọc phần luận giải trên máy bên dưới.";
        }
      };
    }
  };
}
