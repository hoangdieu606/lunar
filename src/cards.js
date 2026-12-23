import deck from "./content/tarot.json" with { type: "json" };
import { advice, meanings, poem, tags, reduceMotion } from "./reading-ui.js";
import { cardBackSvg } from "./ritual-art.js";
export { deck };

const sections = [
  ["overview", "Tổng quan", "violet", "✦"],
  ["love", "Tình cảm", "rose", "♥"],
  ["career", "Công việc", "jade", "◆"],
  ["wealth", "Tài chính", "gold", "◎"],
];
const positions = ["Quá khứ", "Hiện tại", "Tương lai"];

export function draw(count, reverse, random = Math.random) {
  if (![1, 3].includes(count)) throw Error("Chọn một hoặc ba lá.");
  const remaining = Array.from(deck.keys());
  return Array.from({ length: count }, () => {
    const [index] = remaining.splice(
      Math.floor(random() * remaining.length),
      1,
    );
    return { index, reversed: reverse && random() < 0.25 };
  });
}
const back = cardBackSvg();
function message({ index, reversed }, position = "") {
  const card = deck[index];
  return `<div class="drawn readingStack">
   <div class="readingTitle">${position ? `<b class="caption">${position}</b>` : ""}
    <h2>${card.vi}</h2><div class="muted">${card.en} · ${card.suit === "major" ? "Ẩn chính" : "Ẩn phụ"} · Chiều ${reversed ? "ngược" : "xuôi"}</div>
   </div>
   <div class="card-slot resultCard is-flipped">
     <div class="card-inner">
       <div class="card-face card-back">${back}</div>
       <div class="card-face card-front ${reversed ? "is-reversed" : ""}">
         <b>${card.num}</b>
         <div class="art-wrap"><svg viewBox="0 0 120 120" fill="none" aria-hidden="true">${card.art}</svg></div>
         <strong>${card.vi}</strong><span>${card.en}</span>
       </div>
     </div>
   </div>
   ${tags([...card.keywords, reversed ? "Ngược" : "Xuôi"])}
   <div class="surface">${poem(card.poem, "Thơ lá bài")}</div>
   ${meanings(reversed ? card.reversed : card.upright, sections)}
   ${advice(card.advice, "Lời khuyên từ lá bài")}
 </div>`;
}
export function spread(cards) {
  return cards
    .map((card, i) => message(card, cards.length === 3 ? positions[i] : ""))
    .join("");
}

export function showTarot(root) {
  let three = false,
    reverse = true;
  const timers = [];
  const scroll = root.closest("section");
  function options() {
    return `<div class="tarotOptions"><div class="pills"><button data-three="false" aria-pressed="${!three}">1 lá</button><button data-three="true" aria-pressed="${three}">3 lá</button></div>
     <button class="reverseToggle" data-reverse aria-pressed="${reverse}">Lá ngược <i></i></button></div>`;
  }
  function bind() {
    for (const b of root.querySelectorAll("[data-three]"))
      b.onclick = () => {
        const next = b.dataset.three === "true";
        if (three !== next) {
          three = next;
          deal();
        }
      };
    root.querySelector("[data-reverse]").onclick = () => {
      reverse = !reverse;
      deal();
    };
  }
  function result(chosen, selected = 0, animate = true) {
    const choices = three
      ? `<div class="threeCards">${chosen.map(({ index, reversed }, i) => `<button data-card="${i}" aria-pressed="${i === selected}">${positions[i]}<svg viewBox="0 0 120 120" fill="none" class="${reversed ? "reverseArt" : ""}">${deck[index].art}</svg>${deck[index].vi}<small>${reversed ? "Ngược" : "Xuôi"}</small></button>`).join("")}</div>`
      : "";
    root.innerHTML = `${options()}<div class="readingStack reveal-up">${choices}${message(chosen[selected], three ? positions[selected] : "")}<button id="btn-redraw" class="shuffleButton">Xào bài và rút lại</button></div>`;
    bind();
    scroll.scrollTop = 0;
    if (animate && !reduceMotion()) {
      const slot = root.querySelector(".resultCard");
      slot.classList.remove("is-flipped");
      slot.getBoundingClientRect();
      slot.classList.add("is-flipped", "is-picked-glow");
    }
    for (const b of root.querySelectorAll("[data-card]"))
      b.onclick = () => result(chosen, +b.dataset.card, false);
    root.querySelector("#btn-redraw").onclick = shuffle;
  }
  function deal(animate = false) {
    scroll.scrollTop = 0;
    const cards = draw(3, reverse);
    const fanEnds = [
      "rotate(-6deg) translateY(8px)",
      "translateY(-4px)",
      "rotate(6deg) translateY(8px)",
    ];
    root.innerHTML = `${options()}<div class="readingTitle"><h2>${three ? "Trải ba lá bài" : "Chọn một lá bài"}</h2>
     <p>Hãy nghĩ về điều bạn muốn hỏi. ${three ? "Quá khứ · Hiện tại · Tương lai." : "Chạm vào lá bài bạn cảm thấy thu hút nhất."}</p></div>
     <div class="fan-stage">${cards
       .map(
         (
           _,
           i,
         ) => `<button class="card-slot fan-slot-${i} ${animate ? "fan-deal" : ""}" style="--deal-x:${(1 - i) * 90}px;--fan-end:${fanEnds[i]};animation-delay:${i * 70}ms" data-pick="${i}" aria-label="${three ? "Mở cả ba lá" : "Chọn lá thứ " + (i + 1)}">
       <div class="card-inner"><div class="card-face card-back">${back}</div></div></button>`,
       )
       .join("")}</div>
     <div class="tarotActions">
     ${three ? '<button class="action" data-pick="0">Mở ba lá bài</button>' : ""}
     <button class="shuffleButton" id="btn-reshuffle">Xào lại bài</button>
     </div>`;
    bind();
    root.querySelector("#btn-reshuffle").onclick = shuffle;
    for (const button of root.querySelectorAll("[data-pick]"))
      button.onclick = () => {
        const chosen = three ? cards : [cards[Number(button.dataset.pick)]];
        result(chosen);
      };
  }
  function shuffle() {
    if (reduceMotion()) return deal();
    scroll.scrollTop = 0;
    root.innerHTML = `<div class="readingTitle"><h2 role="status">Đang xào bài…</h2><p>Hít một hơi sâu và tập trung vào câu hỏi của bạn.</p></div>
    <div class="shuffle-stage"><div class="shuffle-halo"></div>${Array.from({ length: 8 }, (_, i) => `<div class="deck-card" style="z-index:${10 + i};transform:translateY(${-i * 1.2}px)">${back}</div>`).join("")}
    ${Array.from({ length: 12 }, (_, i) => `<span class="deck-spark" style="--sx:${Math.cos((i * Math.PI) / 6) * 112}px;--sy:${Math.sin((i * Math.PI) / 6) * 112}px"></span>`).join("")}</div>`;

    const cards = Array.from(root.querySelectorAll(".deck-card"));
    const halo = root.querySelector(".shuffle-halo");
    const sparks = Array.from(root.querySelectorAll(".deck-spark"));
    const statusEl = root.querySelector("[role=status]");

    // Beat 1: Split into two angled halves (left & right hands)
    timers.push(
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
    timers.push(
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đang xào bài…";
        if (halo) halo.classList.add("active");
        const order = [0, 7, 1, 6, 2, 5, 3, 4];
        order.forEach((cardIdx, step) => {
          timers.push(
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
              timers.push(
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
    timers.push(
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đang gom bài…";
        cards.forEach((el, i) => {
          const offset = i < 4 ? -34 : 34;
          el.style.transition =
            "transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = `translate3d(${offset}px, ${(i % 4) * -2}px, 0) rotate(${offset < 0 ? -6 : 6}deg)`;
        });
        timers.push(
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

    timers.push(
      setTimeout(() => {
        timers.length = 0;
        deal(true);
      }, 1820),
    );
  }
  deal();
  return () => timers.forEach((t) => clearTimeout(t));
}
