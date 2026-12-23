import deck from "./content/tarot.json" with { type: "json" };
import { cardBackSvg } from "./ritual-art.js";
export { deck };
const SECTIONS = [
  { id: "overview", label: "Tổng quan", color: "var(--accent)", icon: "✦" },
  { id: "love", label: "Tình cảm", color: "var(--rose)", icon: "♥" },
  { id: "career", label: "Công việc", color: "var(--accent)", icon: "◆" },
  { id: "wealth", label: "Tài chính", color: "var(--gold)", icon: "◎" },
];
const THREE_LABELS = ["Quá khứ", "Hiện tại", "Tương lai"];
export function draw(count, reverse, random = Math.random) {
  if (![1, 3].includes(count)) throw Error("Chọn một hoặc ba lá.");
  const remaining = Array.from(deck.keys());
  return Array.from({ length: count }, () => {
    const [index] = remaining.splice(
      Math.floor(random() * remaining.length),
      1,
    );
    return { index, reversed: reverse && random() < 0.28 };
  });
}
export function spread(cards, pickedIndex = 0, isFlipping = false) {
  const deck3 = cards.map((c) => deck[c.index]);
  const reversedFlags = cards.map((c) => c.reversed);
  const spreadMode = cards.length === 3 ? "three" : "single";
  const picked = deck3[pickedIndex];
  const isRev = Boolean(reversedFlags[pickedIndex]);
  const readings = isRev ? picked.reversed : picked.upright;

  return `
        <div class="space-y-3 pt-1">

          ${
            spreadMode === "three"
              ? `
            <div class="grid grid-cols-3 gap-2 pt-0.5">
              ${deck3
                .map((c, idx) => {
                  const r = Boolean(reversedFlags[idx]);
                  const sel = idx === pickedIndex;
                  return `
                  <button type="button" aria-pressed="${sel}" class="mini-spread-card ${sel ? "is-selected" : ""}" data-select3="${idx}">
                    <span class="text-[9px] font-bold uppercase tracking-[0.12em]" style="color: ${sel ? "var(--gold)" : "var(--text-muted)"};">${THREE_LABELS[idx]}</span>
                    <div class="mini-art ${r ? "is-rev" : ""}" style="color: var(--tarot-ink);">
                      <svg width="42" height="42" viewBox="0 0 120 120" fill="none">${c.art}</svg>
                    </div>
                    <span class="text-[10.5px] font-bold leading-tight text-center" style="color: var(--text-primary);">${c.vi}</span>
                    <span class="text-[8.5px] font-semibold" style="color: ${r ? "var(--vermilion)" : "var(--accent)"};">${r ? "Ngược" : "Xuôi"}</span>
                  </button>`;
                })
                .join("")}
            </div>`
              : ""
          }

          <div class="text-center px-2">
            ${spreadMode === "three" ? `<div class="text-[10px] font-bold uppercase tracking-[0.16em] mb-0.5" style="color: var(--gold);">${THREE_LABELS[pickedIndex]}</div>` : ""}
            <h2 class="text-[20px] font-bold leading-tight" style="color: var(--text-primary);">
              ${picked.num} · ${picked.vi}
            </h2>
            <p class="text-[11.5px] mt-0.5 mb-0" style="color: var(--text-muted);">
              ${picked.en} · ${picked.arcana === "Major Arcana" ? "Ẩn Chính" : "Ẩn Phụ"} · ${isRev ? "Chiều ngược (Cần lưu ý)" : "Chiều xuôi (Thuận lợi)"}
            </p>
          </div>

          <div class="flex justify-center py-1">
            <div id="picked-card-slot" class="card-slot ${isFlipping ? "" : "is-flipped is-picked-glow"} w-[186px]">
              <div class="card-inner">
                <div class="card-face card-back">${cardBackSvg()}</div>
                <div class="card-face card-front ${isRev ? "is-reversed" : ""}">
                  <div class="text-[10.5px] font-bold tracking-[0.2em]" style="color: var(--tarot-gold);">${picked.num}</div>
                  <div class="art-wrap" style="color: var(--tarot-ink);">
                    <svg width="104" height="104" viewBox="0 0 120 120" fill="none">${picked.art}</svg>
                  </div>
                  <div class="text-center">
                    <div class="text-[12.5px] font-bold leading-tight" style="color: var(--tarot-ink);">${picked.vi}</div>
                    <div class="text-[8.5px] uppercase tracking-[0.12em] mt-0.5" style="color: var(--tarot-gold);">${picked.en}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-1.5 reveal-up">
            ${picked.keywords.map((k) => `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold" style="background:var(--gold-soft);color:var(--gold);">${k}</span>`).join("")}
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                  style="background:${isRev ? "rgba(184,58,38,0.12)" : "rgba(14,82,64,0.12)"};color:${isRev ? "var(--vermilion)" : "var(--accent)"};">
              ${isRev ? "Chiều ngược" : "Chiều xuôi"}
            </span>
          </div>

          <section class="p-3.5 rounded-2xl text-center reveal-up"
                   style="background: var(--bg-card-soft); border: 1px solid var(--border-soft);">
            <div class="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-1.5" style="color: var(--gold);">
              Thơ lục bát · Thông điệp lá bài
            </div>
            <p class="text-[14.5px] leading-[1.9] m-0 whitespace-pre-line italic" style="color: var(--text-primary);">${picked.poem}</p>
          </section>

          <div class="space-y-2.5 reveal-up">
            ${SECTIONS.map(
              (sec) => `
              <section class="detail-block">
                <div class="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: ${sec.color};">
                  <span>${sec.icon}</span>
                  <span>${sec.label}</span>
                </div>
                <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">
                  ${readings[sec.id]}
                </p>
              </section>
            `,
            ).join("")}

            <section class="p-3.5 rounded-2xl text-[12.5px] italic leading-relaxed"
                     style="background: var(--bg-card-soft); color: var(--text-primary); border: 1px solid var(--border-soft);">
              <div class="not-italic text-[10px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">
                Lời khuyên cho bạn
              </div>
              “${picked.advice}”
            </section>

            <button id="btn-redraw" type="button"
                    class="w-full py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-[0.99]"
                    style="background:var(--day-bg);box-shadow:var(--day-shadow);">
              ${spreadMode === "three" ? "Trộn lại & trải 3 lá mới" : "Trộn lại & rút lá bài khác"}
            </button>
          </div>
        </div>`;
}
export function showTarot(app) {
  const scroll = app.closest("section");
  let phase = "fan",
    spreadMode = "single",
    allowReversed = true;
  let cards = draw(3, allowReversed),
    pickedIndex = 0,
    shouldDealAnim = false;
  let shuffleTimers = [];
  function clearShuffleTimers() {
    shuffleTimers.forEach((t) => clearTimeout(t));
    shuffleTimers = [];
  }
  function renderOptionsBar() {
    return `
        <div class="opt-bar" role="group" aria-label="Tùy chọn trải bài">
          <div class="opt-seg">
            <button type="button" class="opt-btn ${spreadMode === "single" ? "is-active" : ""}" data-mode="single">1 lá</button>
            <button type="button" class="opt-btn ${spreadMode === "three" ? "is-active" : ""}" data-mode="three">3 lá</button>
          </div>
          <span style="width:1px;height:14px;background:var(--border-soft);"></span>
          <button type="button" class="opt-toggle ${allowReversed ? "is-on" : ""}" id="btn-toggle-rev" aria-pressed="${allowReversed}">
            <span class="opt-switch"></span>
            <span>Lá ngược</span>
          </button>
        </div>`;
  }

  function pickThreeCards() {
    cards = draw(3, allowReversed);
    pickedIndex = 0;
  }
  function reveal(i) {
    pickedIndex = i;
    phase = "picked";
    render(true);
    const slot = app.querySelector("#picked-card-slot");
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        slot.classList.add("is-flipped", "is-picked-glow"),
      ),
    );
  }
  function runRealisticShuffle() {
    clearShuffleTimers();
    phase = "shuffling";

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pickThreeCards();
      phase = "fan";
      render();
      return;
    }
    render();

    const cards = Array.from(app.querySelectorAll(".deck-card"));
    const halo = app.querySelector("#shuffle-halo");
    const sparks = Array.from(app.querySelectorAll(".deck-spark"));
    const statusEl = app.querySelector("#shuffle-status");

    // Beat 1: Split into two angled halves (left & right hands)
    shuffleTimers.push(
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đang tách bộ bài...";
        cards.forEach((el, i) => {
          const isLeft = i < 4;
          const stackIdx = i % 4;
          const tx = isLeft ? -62 - stackIdx * 4 : 62 + stackIdx * 4;
          const ty = -6 + stackIdx * 2;
          const rot = isLeft ? -11 - stackIdx * 1.6 : 11 + stackIdx * 1.6;
          el.style.zIndex = String(10 + i);
          el.style.transition =
            "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
        });
      }, 60),
    );

    // Beat 2: Riffle interlace — alternating cards arc into center stack
    shuffleTimers.push(
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đang xào trộn năng lượng...";
        if (halo) halo.classList.add("active");
        const order = [0, 7, 1, 6, 2, 5, 3, 4];
        order.forEach((cardIdx, step) => {
          shuffleTimers.push(
            setTimeout(() => {
              const el = cards[cardIdx];
              if (!el) return;
              const arcLift = step % 2 === 0 ? -24 : -14;
              const jitterX = step % 2 === 0 ? -3 : 3;
              const jitterRot = step % 2 === 0 ? -2.5 : 2.5;
              el.style.zIndex = String(20 + step);
              el.style.transition =
                "transform 0.24s cubic-bezier(0.2, 0.85, 0.35, 1)";
              el.style.transform = `translate3d(${jitterX}px, ${arcLift}px, 0) rotate(${jitterRot}deg) scale(1.03)`;
              shuffleTimers.push(
                setTimeout(() => {
                  el.style.transition = "transform 0.2s ease-out";
                  el.style.transform = `translate3d(0px, ${-step * 1.4}px, 0) rotate(${(step - 3.5) * 0.6}deg) scale(1)`;
                }, 130),
              );
            }, step * 78),
          );
        });
      }, 480),
    );

    // Beat 3: Overhand cut & second brisk snap
    shuffleTimers.push(
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đang gom bài & cân nhịp...";
        cards.forEach((el, i) => {
          const offset = i < 4 ? -34 : 34;
          el.style.transition =
            "transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = `translate3d(${offset}px, ${(i % 4) * -2}px, 0) rotate(${offset < 0 ? -6 : 6}deg)`;
        });
        shuffleTimers.push(
          setTimeout(() => {
            cards.forEach((el, i) => {
              el.style.transition =
                "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)";
              el.style.transform = `translate3d(0px, ${-i * 1.2}px, 0) rotate(0deg)`;
            });
            sparks.forEach((s) => s.classList.add("burst"));
          }, 250),
        );
      }, 1260),
    );

    // Beat 4: Reveal freshly dealt 3-card fan
    shuffleTimers.push(
      setTimeout(() => {
        pickThreeCards();
        phase = "fan";
        shouldDealAnim = true;
        render();
        shouldDealAnim = false;
      }, 1820),
    );
  }

  function render(flipping = false) {
    scroll.scrollTop = 0;
    const deck3 = cards.map((c) => deck[c.index]);

    if (phase === "shuffling") {
      const sparkAngles = [
        [-68, -48],
        [64, -52],
        [-78, 12],
        [78, 8],
        [-46, 56],
        [48, 52],
        [0, -72],
        [-22, -62],
      ];
      app.innerHTML = `
          <div class="space-y-4 pt-4">
            <div class="text-center px-2">
              <h2 id="shuffle-status" class="text-[19px] font-bold" style="color: var(--text-primary);">
                Đang chuẩn bị bộ bài...
              </h2>
              <p class="text-[11.5px] mt-1 mb-0" style="color: var(--text-muted);">
                Giữ tâm tĩnh lặng và nghĩ về câu hỏi của bạn trong giây lát
              </p>
            </div>

            <div class="shuffle-stage">
              <div id="shuffle-halo" class="shuffle-halo"></div>
              ${Array.from({ length: 8 })
                .map(
                  (_, i) => `
                <div class="deck-card" style="z-index:${10 + i}; transform:translate3d(0, ${-i * 1.2}px, 0) rotate(0deg);">
                  ${cardBackSvg()}
                </button>
              `,
                )
                .join("")}
              ${sparkAngles
                .map(
                  ([sx, sy]) => `
                <span class="deck-spark" style="--sx:${sx}px; --sy:${sy}px;"></span>
              `,
                )
                .join("")}
            </div>

            <div class="text-center">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
                    style="background: var(--accent-soft); color: var(--accent);">
                <span class="w-1.5 h-1.5 rounded-full animate-pulse" style="background: var(--accent);"></span>
                Vui lòng chờ bộ bài xào xong
              </span>
            </div>
          </div>`;
      return;
    }

    if (phase === "fan") {
      const dealOffsets = ["84px", "0px", "-84px"];
      const fanEnds = [
        "rotate(-6deg) translateY(8px)",
        "rotate(0deg) translateY(-4px)",
        "rotate(6deg) translateY(8px)",
      ];
      app.innerHTML = `
          <div class="space-y-3 pt-1">
            ${renderOptionsBar()}

            <div class="text-center px-2">
              <h2 class="text-[19px] font-bold" style="color: var(--text-primary);">
                ${spreadMode === "single" ? "Hít thở sâu & chọn 1 lá bài" : "Trải bài 3 lá · Sẵn sàng lật"}
              </h2>
              <p class="text-[11.5px] mt-1 mb-0" style="color: var(--text-muted);">
                ${
                  spreadMode === "single"
                    ? "Nghĩ về điều bạn quan tâm, rồi chạm vào lá bài gọi tên bạn"
                    : "Chạm vào bộ bài để lật cả 3 lá: Quá khứ · Hiện tại · Tương lai"
                }
              </p>
            </div>

            <div class="fan-stage">
              ${deck3
                .map(
                  (c, idx) => `
                <button type="button" aria-label="Chọn lá ${idx + 1}" class="card-slot fan-slot-${idx} ${shouldDealAnim ? "fan-deal" : ""} fan-card"
                     style="${shouldDealAnim ? `--deal-x:${dealOffsets[idx]}; --fan-end:${fanEnds[idx]}; animation-delay:${idx * 90}ms;` : ""}"
                     data-pick="${idx}">
                  <div class="card-inner">
                    <div class="card-face card-back">${cardBackSvg()}</div>
                    <div class="card-face card-front">
                      <div class="text-[9.5px] font-bold tracking-[0.18em]" style="color: var(--tarot-gold);">${c.num}</div>
                      <div class="art-wrap" style="color: var(--tarot-ink);">
                        <svg width="62" height="62" viewBox="0 0 120 120" fill="none">${c.art}</svg>
                      </div>
                      <div class="text-center">
                        <div class="text-[11px] font-bold leading-tight" style="color: var(--tarot-ink);">${c.vi}</div>
                      </div>
                    </div>
                  </div>
                </button>
              `,
                )
                .join("")}
            </div>

            <div class="pt-3 flex flex-col items-center gap-2">
              <div class="flex items-center gap-2">
                ${
                  spreadMode === "three"
                    ? `
                  <button id="btn-reveal-three" type="button"
                          class="px-5 py-2.5 rounded-full text-[12.5px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-95"
                          style="background:var(--day-bg);box-shadow:var(--day-shadow);">
                    Lật cả 3 lá
                  </button>`
                    : ""
                }
                <button id="btn-reshuffle" type="button"
                        class="px-5 py-2.5 rounded-full text-[12.5px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-95"
                        style="background:var(--day-bg);box-shadow:var(--day-shadow);">
                  Trộn bài lại
                </button>
              </div>
              <span class="text-[10.5px]" style="color: var(--text-muted);">
                ${allowReversed ? "Đang bật lá ngược (~28%)" : "Chỉ rút lá xuôi"} · 78 lá kèm thơ lục bát
              </span>
            </div>
          </div>`;
    } else {
      app.innerHTML =
        renderOptionsBar() +
        spread(
          spreadMode === "three" ? cards : [cards[pickedIndex]],
          spreadMode === "three" ? pickedIndex : 0,
          flipping,
        );
    }
    for (const button of app.querySelectorAll("[data-mode]")) {
      button.setAttribute("aria-pressed", button.dataset.mode === spreadMode);
      button.onclick = () => {
        spreadMode = button.dataset.mode;
        render();
      };
    }
    app.querySelector("#btn-toggle-rev").onclick = () => {
      allowReversed = !allowReversed;
      for (const card of cards)
        card.reversed = allowReversed && Math.random() < 0.28;
      render();
    };
    for (const button of app.querySelectorAll("[data-pick]"))
      button.onclick = () => reveal(+button.dataset.pick);
    for (const button of app.querySelectorAll("[data-select3]"))
      button.onclick = () => {
        pickedIndex = +button.dataset.select3;
        render();
      };
    const open = app.querySelector("#btn-reveal-three");
    if (open) open.onclick = () => reveal(0);
    app.querySelector("#btn-reshuffle,#btn-redraw").onclick =
      runRealisticShuffle;
  }
  render();
  return clearShuffleTimers;
}
