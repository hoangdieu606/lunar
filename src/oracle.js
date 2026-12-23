import entries from "./content/oracle.json" with { type: "json" };
import { tube } from "./ritual-art.js";
const SECTIONS = [
  { id: "career", label: "Công danh", color: "var(--accent)", icon: "◆" },
  { id: "wealth", label: "Tài lộc", color: "var(--gold)", icon: "◎" },
  { id: "love", label: "Tình duyên", color: "var(--rose)", icon: "♥" },
  { id: "travel", label: "Xuất hành", color: "var(--vermilion)", icon: "✦" },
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
function renderHexagramLines(lines) {
  /* Render top to bottom (reverse array) */
  return [...lines]
    .reverse()
    .map((bit) =>
      bit === 1
        ? `<div class="h-[8px] w-full rounded-full" style="background: var(--hex-line);"></div>`
        : `<div class="grid grid-cols-2 gap-3.5"><div class="h-[8px] rounded-full" style="background: var(--hex-line);"></div><div class="h-[8px] rounded-full" style="background: var(--hex-line);"></div></div>`,
    )
    .join("");
}
function renderLookupBar() {
  return `
        <div class="pt-1">
          <div class="lookup-box">
            <input id="lookup-num" class="lookup-input" type="number" inputmode="numeric"
                   min="1" max="${entries.length}" placeholder="Nhập số quẻ (1–${entries.length}) để tra nhanh..." />
            <button id="btn-lookup" type="button" class="lookup-btn">Tra quẻ</button>
          </div>
          <p id="lookup-err" class="hidden text-[10.5px] text-center mt-1 mb-0" style="color: var(--vermilion);"></p>
        </div>`;
}

export function oracleResult(number) {
  const { item: h, line, next } = oracle(number);
  const rankColor =
    h.rankType === "good"
      ? "background:var(--accent-soft);color:var(--accent);"
      : h.rankType === "caution"
        ? "background:var(--vermilion-soft);color:var(--vermilion);"
        : "background:var(--gold-soft);color:var(--gold);";

  return `
        <div class="space-y-3 reveal-up pt-1">

          <section class="surface-card p-4 text-center">
            <div class="flex items-center justify-center gap-2 mb-2">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">${h.no}</span>
              <span class="seal-badge" style="${rankColor}">${h.rank}</span>
            </div>

            <h2 class="text-[23px] font-bold leading-tight" style="color: var(--text-primary);">${h.name}</h2>
            <div class="text-[11px] mt-0.5" style="color: var(--text-muted);">Tượng quẻ: ${h.trigram}</div>

            <div aria-label="${h.hexagram_name}, hào ${line} động, quẻ biến ${next.name}" role="img" class="mx-auto mt-4 mb-3 w-[132px] p-3.5 rounded-2xl flex flex-col gap-2"
                 style="background: var(--bg-card-soft); border: 1px solid var(--border-strong);">
              ${renderHexagramLines(h.lines)}
            </div>

            <p class="whitespace-pre-line italic text-[13.5px] leading-[1.7] mt-3 mb-0" style="color: var(--text-primary);">
              ${h.poem}
            </p>
          </section>

          <div class="space-y-2.5">
            ${SECTIONS.map(
              (sec) => `
              <section class="detail-block">
                <div class="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: ${sec.color};">
                  <span>${sec.icon}</span>
                  <span>${sec.label}</span>
                </div>
                <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">
                  ${h.meaning[sec.id]}
                </p>
              </section>
            `,
            ).join("")}

            <section class="p-3.5 rounded-2xl text-[12.5px] italic leading-relaxed"
                     style="background: var(--bg-card-soft); color: var(--text-primary); border: 1px solid var(--border-soft);">
              <div class="not-italic text-[10px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">
                Lời khuyên từ quẻ
              </div>
              “${h.advice}”
            </section>

            <div class="flex items-center justify-between gap-2 pt-0.5">
              <button id="btn-prev-hex" type="button" class="nav-chip" ${h.id <= 1 ? "disabled" : ""}>‹ Quẻ ${Math.max(1, h.id - 1)}</button>
              <button id="btn-next-hex" type="button" class="nav-chip" ${h.id >= entries.length ? "disabled" : ""}>Quẻ ${Math.min(entries.length, h.id + 1)} ›</button>
            </div>
            ${renderLookupBar()}
            <button id="btn-recast" type="button"
                    class="w-full py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-[0.99]"
                    style="background:var(--day-bg);box-shadow:var(--day-shadow);">
              Gieo quẻ khác
            </button>
          </div>
        </div>`;
}
export function showOracle(app) {
  const scroll = app.closest("section");
  let timer, finish;
  function result(n) {
    if (!Number.isInteger(n) || n < 1 || n > entries.length) {
      const error = app.querySelector("#lookup-err");
      error.classList.remove("hidden");
      error.textContent = "Vui lòng nhập số từ 1 đến 384";
      return;
    }
    scroll.scrollTop = 0;
    app.innerHTML = oracleResult(n);
    app.querySelector("#btn-prev-hex").onclick = () => result(n - 1);
    app.querySelector("#btn-next-hex").onclick = () => result(n + 1);
    app.querySelector("#btn-recast").onclick = () => prompt("idle");
    bindLookup();
  }
  function bindLookup() {
    const field = app.querySelector("#lookup-num");
    field.setAttribute("aria-label", "Số quẻ");
    field.oninput = () =>
      app.querySelector("#lookup-err").classList.add("hidden");
    field.onkeydown = (e) => {
      if (e.key === "Enter") result(field.valueAsNumber);
    };
    app.querySelector("#btn-lookup").onclick = () =>
      result(field.valueAsNumber);
  }
  function cast() {
    const n = 1 + Math.floor(Math.random() * entries.length);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return result(n);
    prompt("shaking");
    timer = setTimeout(() => prompt("drawn", entries[n - 1]), 1300);
    finish = setTimeout(() => result(n), 2150);
  }
  function prompt(phase, currentHex) {
    scroll.scrollTop = 0;
    function renderTubeSvg() {
      const drawnBadge =
        phase === "drawn" && currentHex
          ? `
        <div class="reveal-up mt-1 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider"
             style="background: var(--gold-soft); color: var(--gold); border: 1px solid var(--border-strong);">
          Rút được ${currentHex.no} · ${currentHex.rank}
        </div>`
          : "";

      return `
        <div class="relative flex flex-col items-center justify-center pt-5 pb-2">

          <svg class="absolute w-56 h-56 pointer-events-none opacity-35" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="88" stroke="var(--gold)" stroke-width="0.9" stroke-dasharray="4 6"/>
            <circle cx="100" cy="100" r="64" stroke="var(--gold)" stroke-width="0.9"/>
          </svg>

          <span class="aura-dot" style="left: 28%; top: 38%; animation-delay: 0s;"></span>
          <span class="aura-dot" style="right: 28%; top: 34%; animation-delay: 0.35s;"></span>
          <span class="aura-dot" style="left: 44%; top: 22%; animation-delay: 0.65s;"></span>
          <span class="aura-dot" style="right: 40%; top: 48%; animation-delay: 0.2s;"></span>

<button type="button" class="tube-wrap relative z-10" id="tube-trigger" aria-label="Gieo quẻ">${tube}</button>
  <div class="tube-shadow"></div>${drawnBadge}</div>`;
    }
    const headingText =
      phase === "shaking"
        ? "Đang lắc ống xăm..."
        : phase === "drawn"
          ? "Thẻ xăm đã hiện ra!"
          : "Thành tâm nghĩ về điều muốn hỏi";
    const subText =
      phase === "shaking"
        ? "Giữ tâm tĩnh lặng trong giây lát để đón quẻ lành"
        : phase === "drawn"
          ? "Đang mở lời thơ & luận giải chi tiết cho bạn"
          : "Chạm vào ống xăm hoặc bấm nút bên dưới để gieo quẻ";
    const stateCls =
      phase === "shaking" ? "is-shaking" : phase === "drawn" ? "is-drawn" : "";

    app.innerHTML = `
          <div class="space-y-3 pt-2 ${stateCls}">
            <div class="text-center px-3 pt-1">
              <h2 class="text-[20px] font-bold" style="color: var(--text-primary);">
                ${headingText}
              </h2>
              <p class="text-[12px] mt-1 mb-0" style="color: var(--text-muted);">
                ${subText}
              </p>
            </div>

            ${renderTubeSvg()}

            <div class="px-2 pt-2">
              <button id="btn-cast" type="button" ${phase !== "idle" ? "disabled" : ""}
                      class="w-full py-3 rounded-2xl text-[13.5px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-[0.99]"
                      style="background:var(--day-bg);box-shadow:var(--day-shadow); opacity: ${phase !== "idle" ? "0.78" : "1"};">
                ${phase === "shaking" ? "Đang lắc ống xăm..." : phase === "drawn" ? "Đang mở quẻ..." : "Gieo quẻ Khổng Minh"}
              </button>
              ${phase === "idle" ? `<div class="mt-3">${renderLookupBar()}</div>` : ""}
              <p class="text-center text-[10.5px] mt-2.5 mb-0" style="color: var(--text-muted);">
                Bộ đầy đủ 384 quẻ Khổng Minh · Mở trọn Công danh, Tài lộc, Tình duyên & Xuất hành
              </p>
            </div>
          </div>`;

    if (phase === "idle") {
      app.querySelector("#tube-trigger").onclick = cast;
      app.querySelector("#btn-cast").onclick = cast;
      bindLookup();
    }
  }
  prompt("idle");
  return () => {
    clearTimeout(timer);
    clearTimeout(finish);
  };
}
