import west from "./content/signs.json" with { type: "json" };
import east from "./content/animals.json" with { type: "json" };
import { advice, poem, tags } from "./reading-ui.js";

export const articles = { west, east };
const accents = {
  Lửa: "fire",
  Đất: "gold",
  Khí: "air",
  Nước: "violet",
  Kim: "el-kim",
  Mộc: "el-moc",
  Thủy: "el-thuy",
  Hỏa: "el-hoa",
  Thổ: "el-tho",
};
const relation = (label, items, color) =>
  `<div class="surface"><b class="caption" style="color:var(--${color})">${label}</b><strong>${items}</strong></div>`;
const subject = (label, text, color, extra = "") =>
  `<div class="readingBlock"><h3 class="caption" style="color:var(--${color})">${label}</h3><p>${text}</p>${extra}</div>`;

export function article(group, index) {
  const item = articles[group][index],
    western = group === "west";
  const intro = western
    ? item.date_range
    : `Giờ ${item.hours} · ${item.polarity}`;
  const title = western ? item.name_vi : `${item.name_vi} (${item.animal_vi})`;
  const sub = western
    ? `${item.name_en} · Chủ quản ${item.ruling_planet}`
    : `Ngũ hành ${item.element} · ${item.chi_en}`;
  const keywords = western
    ? [`Nguyên tố ${item.element}`, `Nhóm ${item.modality}`]
    : [`Hướng ${item.lucky_directions.join(" · ")}`];
  return `<div class="readingStack">
   <div class="surface articleIntro">
     <div class="articleIdentity">
       <div><b class="caption">${intro}</b><h2>${title}</h2><span>${sub}</span></div>
       <div class="medallion" aria-hidden="true">
         <svg viewBox="0 0 80 80" fill="none" stroke="currentColor">
          <circle cx="40" cy="40" r="38" opacity=".45"/>
          <circle cx="40" cy="40" r="32" opacity=".45" stroke-dasharray="2.5 3.5"/>
          <circle cx="40" cy="2" r="1.6" fill="currentColor"/><circle cx="40" cy="78" r="1.6" fill="currentColor"/>
          <g transform="translate(22,22) scale(1.5)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${item.glyph}</g>
         </svg>
       </div>
     </div>
     <p>${item.summary}</p>
     ${poem(item.poem, western ? "Thơ bản cung" : "Thơ con giáp")}
     ${tags([...keywords, "Số " + item.lucky_numbers.join(" · ")])}
   </div>
   <div class="relations ${group}">${
     western
       ? relation("Hợp nhất", item.best_matches.join(" · "), "jade") +
         relation(
           "Khá đối lập",
           item.challenging_matches.join(" · "),
           "vermilion",
         )
       : relation("Tam hợp", item.tam_hop.join(" · "), "jade") +
         relation("Lục hợp", item.luc_hop, "gold") +
         relation("Tứ hành xung", item.tu_hanh_xung.join(" · "), "vermilion")
   }</div>
   ${
     western
       ? ""
       : `<div class="surface readingBlock"><b class="caption">Năm sinh âm lịch</b>${item.birth_years.join(" · ")}
     <div class="muted">Nếu sinh trước Tết, bạn thuộc con giáp năm trước.</div></div>`
   }
   <div class="surface">
     ${subject("Tình yêu", item.love_style, "vermilion")}
     ${subject("Sự nghiệp & nghề phù hợp", item.career, "air", tags(item.suitable_jobs))}
     ${subject("Tài lộc & " + (western ? "cách giữ tiền" : "tích lũy"), item.wealth, "gold")}
     ${western ? "" : subject("Sức khỏe & thói quen", item.wellness, "jade")}
   </div>
   <div class="surface articleTips">
     <p><b>Điểm mạnh</b> · ${item.strengths.join(" · ")}</p>
     <p><b>Lưu ý</b> · ${item.cautions.join(" · ")}</p>
     <p><b>Màu hợp</b> · ${item.lucky_colors.join(", ")}</p>
     ${western ? `<p><b>Gợi ý quà tặng</b> · ${item.gift_ideas.join(" · ")}</p>` : ""}
     ${advice(item.advice)}
   </div>
   ${western ? '<div class="muted">Mốc ngày có thể xê dịch theo năm. Nếu sinh gần ngày chuyển cung, bạn có thể xem vị trí Mặt Trời trong Bản đồ sao cá nhân.</div>' : ""}
 </div>`;
}
export function showArticles(root, group, selected) {
  const rows = articles[group];
  root.innerHTML = `<div class="articleSelector ${group}">${rows.map((item, i) => `<button data-index="${i}">${item.name_vi}</button>`).join("")}</div>
 <div class="signBody" aria-live="polite"></div>`;
  function show(index) {
    selected[group] = index;
    root.style.setProperty(
      "--sign-color",
      `var(--${accents[rows[index].element]})`,
    );
    for (const button of root.querySelectorAll("[data-index]"))
      button.setAttribute(
        "aria-pressed",
        Number(button.dataset.index) === index,
      );
    root.querySelector(".signBody").innerHTML = article(group, index);
  }
  root.querySelector(".articleSelector").onclick = (e) => {
    const b = e.target.closest("[data-index]");
    if (b) show(Number(b.dataset.index));
  };
  show(selected[group]);
}
