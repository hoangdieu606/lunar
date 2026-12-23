import entries from "./content/oracle.json" with { type: "json" };
import { tube } from "./ritual-art.js";
import { meanings, advice, poem, reduceMotion } from "./reading-ui.js";

const sections = [
  ["career", "Công danh", "jade", "◆"],
  ["wealth", "Tài lộc", "gold", "◎"],
  ["love", "Tình duyên", "rose", "♥"],
  ["travel", "Xuất hành", "vermilion", "✦"],
];
// The supplied numbering has six consecutive moving lines per hexagram.
// Bit zero is the bottom line. Changing only that line gives the next figure.
const bits = (lines) => lines.reduce((value, bit, i) => value | (bit << i), 0);
const figures = new Map(
  entries
    .filter((_, i) => i % 6 === 0)
    .map((h) => [bits(h.lines), h.hexagram_name]),
);
export function oracle(number) {
  if (!Number.isInteger(number) || number < 1 || number > entries.length)
    throw Error("Số quẻ từ 1 đến 384.");
  const item = entries[number - 1],
    line = ((number - 1) % 6) + 1;
  const primary = bits(item.lines),
    changed = primary ^ (1 << (line - 1));
  return {
    item,
    line,
    primary: { name: figures.get(primary), bits: primary },
    next: { name: figures.get(changed), bits: changed },
  };
}
export function oracleResult(number) {
  const { item: h, next, line } = oracle(number);
  return `<div class="readingStack reveal-up">
  <div class="surface readingTitle hexagram">
    <div class="caption">${h.no} <span class="sealBadge ${h.rankType}">${h.rank}</span></div>
    <h2>${h.name}</h2>
    <div class="muted">Tượng quẻ · ${h.trigram}</div>
    <div class="hexLines" role="img" aria-label="${h.hexagram_name}, hào ${line} động">${h.lines
      .slice()
      .reverse()
      .map(
        (bit, i) =>
          `<i class="${bit ? "solid" : "split"} ${6 - i === line ? "moving" : ""}"></i>`,
      )
      .join("")}</div>
    ${poem(h.poem)}
    <div class="muted">Hào ${line} động · Quẻ biến ${next.name}</div>
  </div>
  ${meanings(h.meaning, sections)}
  ${advice(h.advice, "Lời khuyên từ quẻ")}
  <button class="castButton" id="btn-recast">Gieo quẻ khác</button></div>`;
}

export function showOracle(root) {
  const scroll = root.closest("section");
  let reveal, finish;
  function lookup(n) {
    const form = document.createElement("form");
    form.className = "oracleLookup";
    form.innerHTML = `<input name="number" type="number" inputmode="numeric" aria-label="Số quẻ" required min="1" max="384" placeholder="Nhập số quẻ 1–384" value="${n || ""}"><button>Tra quẻ</button>`;
    form.onsubmit = (e) => {
      e.preventDefault();
      result(form.elements.number.valueAsNumber);
    };
    root.prepend(form);
  }
  function result(n) {
    root.innerHTML =
      `<div class="row oracleSteps"><button data-prev ${n === 1 ? "disabled" : ""}>‹ Quẻ trước</button><button data-next ${n === 384 ? "disabled" : ""}>Quẻ sau ›</button></div>` +
      oracleResult(n);
    lookup(n);
    root.querySelector("[data-prev]").onclick = () => result(n - 1);
    root.querySelector("[data-next]").onclick = () => result(n + 1);
    scroll.scrollTop = 0;
    root.querySelector("#btn-recast").onclick = prompt;
  }
  function prompt() {
    root.innerHTML = `<div class="readingTitle"><h2>Thành tâm nghĩ về điều muốn hỏi</h2>
    <p>Chạm vào ống xăm hoặc bấm nút bên dưới để gieo quẻ.</p></div>
    <div class="tubeStage">
     <svg class="tubeHalo" viewBox="0 0 200 200" fill="none" stroke="var(--gold)" aria-hidden="true">
       <circle cx="100" cy="100" r="88" stroke-dasharray="4 6"/><circle cx="100" cy="100" r="64"/></svg>
     <span class="aura-dot" style="left:28%;top:38%"></span>
     <span class="aura-dot" style="right:28%;top:34%;animation-delay:.35s"></span>
     <span class="aura-dot" style="left:44%;top:22%;animation-delay:.65s"></span>
     <span class="aura-dot" style="right:40%;top:48%;animation-delay:.2s"></span>
     <button id="tube-trigger" class="tube-wrap" aria-label="Lắc ống xăm">${tube}</button>
     <div class="tube-shadow"></div>
     <div class="caption" role="status"></div>
    </div>
    <button class="castButton" id="btn-cast">Gieo quẻ Khổng Minh</button>
    `;
    lookup();
    scroll.scrollTop = 0;
    const stage = root.querySelector(".tubeStage"),
      trigger = root.querySelector("#tube-trigger"),
      cast = root.querySelector("#btn-cast");
    trigger.onclick = cast.onclick = () => {
      const h = entries[Math.floor(Math.random() * entries.length)];
      if (reduceMotion()) return result(h.id);
      cast.disabled = trigger.disabled = true;
      root.querySelector("form").hidden = true;
      root.querySelector("h2").textContent = "Đang lắc ống xăm…";
      root.querySelector("p").textContent =
        "Hãy giữ tâm tĩnh lặng trong giây lát.";
      cast.textContent = "Đang gieo quẻ…";
      stage.classList.add("is-shaking");
      reveal = setTimeout(() => {
        stage.classList.replace("is-shaking", "is-drawn");
        stage.querySelector("[role=status]").textContent =
          h.no + " · " + h.rank;
        root.querySelector("h2").textContent = "Thẻ xăm đã hiện ra";
        cast.textContent = "Đang mở quẻ…";
      }, 1300);
      finish = setTimeout(() => result(h.id), 2150);
    };
  }
  prompt();
  return () => {
    clearTimeout(reveal);
    clearTimeout(finish);
  };
}
