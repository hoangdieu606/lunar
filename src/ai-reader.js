import {
  chartRequest,
  fields,
  validReading,
  readingIdentity,
} from "./ai-contract.js";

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

const prefix = "viet-tuvi:reading:";
async function localKey(data) {
  try {
    const hash = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(readingIdentity(data)),
    );
    return (
      prefix +
      Array.from(new Uint8Array(hash), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("")
    );
  } catch {
    return null;
  }
}
function fromDevice(id) {
  if (!id) return null;
  try {
    const reading = JSON.parse(localStorage.getItem(id));
    if (validReading(reading)) return reading;
  } catch {}
  return null;
}
function saveOnDevice(id, reading) {
  if (!id) return false;
  try {
    localStorage.setItem(id, JSON.stringify(reading));
    return true;
  } catch {
    return false;
  }
}

export function createAIReader(c) {
  const requests = new Map();
  async function request(data) {
    const response = await fetch("/api/reading", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(50000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const result = await response.json();
    if (!validReading(result.reading)) throw new Error("Invalid reading");
    return result;
  }
  return (slot, k) => {
    slot.innerHTML = `<details class="aiBox"><summary>✦ Luận giải thêm bằng AI</summary>
      <div class="aiContent" hidden>
        <p>Máy chủ tìm bản đã lưu của mục này trước. Nếu chưa có, OpenAI sẽ nhận vị trí cung, sao, hành Mệnh và Cục để luận giải. Họ tên, ngày giờ sinh và giới tính được giữ trên thiết bị.</p>
        <p>Máy chủ lưu kết quả để dùng lại cho cùng lá số. Cấu trúc lá số vẫn có thể mang tính cá nhân.</p>
        <label class="saveChoice"><input type="checkbox" checked> Lưu thêm trên thiết bị này</label>
        <button type="button" class="uiBtn">Xem luận giải AI</button>
      </div><p role="status"></p></details>`;
    const content = slot.querySelector(".aiContent"),
      btn = slot.querySelector("button"),
      status = slot.querySelector('[role="status"]'),
      box = slot.querySelector("details");
    const data = chartRequest(c, k);
    let id,
      checking = false,
      done = false;
    function display(result, save = false) {
      const { reading, cached, notSaved } = result;
      const local = !!fromDevice(id) || (save && saveOnDevice(id, reading));
      const origin =
        cached === "device"
          ? "Đã mở bản lưu trên thiết bị."
          : cached
            ? "Đã mở bản lưu từ máy chủ."
            : notSaved
              ? "Chưa lưu được trên máy chủ."
              : "Đã lưu bản luận giải trên máy chủ.";
      status.textContent =
        origin +
        (save && !local
          ? " Trình duyệt không lưu được bản trên thiết bị."
          : "") +
        " AI có thể diễn giải sai.";
      content.hidden = false;
      renderReading(content, reading);
      done = true;
      if (local) {
        const remove = document.createElement("button");
        remove.className = "uiBtn";
        remove.textContent = "Xóa bản trên thiết bị";
        remove.onclick = () => {
          try {
            localStorage.removeItem(id);
            requests.delete(k);
            remove.remove();
            status.textContent =
              "Đã xóa bản trên thiết bị. Bản lưu trên máy chủ không thay đổi.";
          } catch {
            status.textContent = "Trình duyệt chưa cho phép xóa bản lưu.";
          }
        };
        content.append(remove);
      }
    }
    async function load(save) {
      btn.disabled = true;
      status.textContent = "Đang đọc lá số…";
      if (!requests.has(k)) requests.set(k, request(data));
      const pending = requests.get(k);
      try {
        display(await pending, save);
      } catch (err) {
        if (requests.get(k) === pending) requests.delete(k);
        const message = ["404", "405", "501", "503"].includes(err.message)
          ? "Không có bản đã lưu và máy chủ chưa bật AI."
          : err.message === "429"
            ? "Đã đạt giới hạn yêu cầu AI. Hãy thử lại sau."
            : "Chưa nhận được luận giải AI. Hãy thử lại sau.";
        status.textContent =
          message + " Bạn vẫn có thể đọc phần luận giải trên máy bên dưới.";
        btn.disabled = false;
      }
    }
    btn.onclick = () => load(content.querySelector("input").checked);
    box.ontoggle = async () => {
      if (!box.open || done || checking) return;
      checking = true;
      status.textContent = "Đang tìm bản đã lưu…";
      try {
        id = await localKey(data);
        const reading = fromDevice(id);
        if (reading) return display({ reading, cached: "device" });
        if (requests.has(k)) return await load(false);
        const response = await fetch("/api/reading", {
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error();
        const { enabled, hasSaved } = await response.json();
        if (!enabled && !hasSaved) throw new Error();
        if (!enabled) {
          btn.textContent = "Tìm bản đã lưu";
          content.querySelector("p").textContent =
            "Máy chủ chưa bật AI. Bạn có thể gửi cấu trúc lá số để tìm lại lời giải đã lưu.";
        }
        content.hidden = false;
        status.textContent = "";
      } catch {
        content.hidden = true;
        status.textContent =
          "Máy chủ chưa bật AI hoặc không có kết nối. Bạn vẫn có thể đọc phần luận giải trên máy bên dưới.";
      } finally {
        checking = false;
      }
    };
  };
}
