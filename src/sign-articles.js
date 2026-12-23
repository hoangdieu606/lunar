import west from "./content/signs.json" with { type: "json" };
import east from "./content/animals.json" with { type: "json" };

export const articles = { west, east };
const colors = {
  Lửa: "vermilion",
  Đất: "gold",
  Khí: "sky",
  Nước: "violet",
  Kim: "el-kim",
  Mộc: "el-moc",
  Thủy: "el-thuy",
  Hỏa: "el-hoa",
  Thổ: "el-tho",
};
export function article(group, index) {
  const item = articles[group][index];
  const accent = `var(--${colors[item.element]})`;
  const soft = `color-mix(in srgb,${accent} 10%,transparent)`;
  const ring = `color-mix(in srgb,${accent} 34%,transparent)`;
  return group === "west"
    ? zodiac(item, accent, soft, ring)
    : animal(item, accent, soft, ring);
}
function zodiac(z, accent, soft, ring) {
  return `
        <div class="space-y-2.5 fade-up">

          <div class="grid grid-cols-4 gap-1.5">
            ${west
              .map((item) => {
                const active = item.id === z.id;
                return `
                <button type="button" aria-pressed="${active}" data-id="${item.id}"
                        class="py-1.5 px-1 rounded-xl text-[10.5px] font-semibold text-center leading-tight cursor-pointer transition-all"
                        style="${
                          active
                            ? `background:${soft};color:${accent};border:1.5px solid ${accent};font-weight:700;`
                            : "background:var(--bg-card);color:var(--text-body);border:1px solid var(--border-soft);"
                        }">
                  ${item.name_vi}
                </button>`;
              })
              .join("")}
          </div>

          <section class="surface-card p-4">
            <div class="flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="text-[10px] font-bold uppercase tracking-[0.14em]" style="color: ${accent};">${z.date_range}</div>
                <h2 class="text-[25px] font-bold leading-tight mt-0.5" style="color: var(--text-primary);">${z.name_vi}</h2>
                <div class="text-[12px] mt-0.5" style="color: var(--text-muted);">${z.name_en} · Chủ quản ${z.ruling_planet}</div>
              </div>

              <div class="medallion" style="background: ${soft};">
                <svg class="medallion-ring" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <circle cx="40" cy="40" r="38" stroke="${ring}" stroke-width="1"/>
                  <circle cx="40" cy="40" r="32" stroke="${ring}" stroke-width="0.9" stroke-dasharray="2.5 3.5"/>
                  <circle cx="40" cy="2" r="1.6" fill="${accent}"/>
                  <circle cx="40" cy="78" r="1.6" fill="${accent}"/>
                </svg>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="${z.name_vi}">
                  ${z.glyph}
                </svg>
              </div>
            </div>

            <p class="text-[12.5px] leading-relaxed mt-3 mb-0 pt-3 border-t" style="border-color: var(--border-soft); color: var(--text-body);">
              ${z.summary}
            </p>

            ${
              z.poem
                ? `
              <div class="mt-3 pt-3 border-t text-center" style="border-color: var(--border-soft);">
                <div class="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-1" style="color: var(--text-muted);">Thơ bản cung</div>
                <p class="italic text-[13px] leading-[1.7] m-0" style="color: var(--text-primary);">
                  <span class="whitespace-pre-line">${z.poem}</span>
                </p>
              </div>
            `
                : ""
            }

            <div class="flex flex-wrap gap-1.5 mt-3">
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:${soft};color:${accent};">Nguyên tố: ${z.element}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--bg-card-soft);color:var(--text-primary);">Nhóm: ${z.modality}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--bg-card-soft);color:var(--text-primary);">Số: ${z.lucky_numbers.join(" · ")}</span>
            </div>
          </section>

          <section class="grid grid-cols-2 gap-2">
            <div class="surface-card p-3">
              <div class="text-[9.5px] font-bold uppercase tracking-wider" style="color: var(--jade);">Hợp nhất</div>
              <div class="text-[12px] font-semibold mt-1" style="color: var(--text-primary);">${z.best_matches.join(" · ")}</div>
            </div>
            <div class="surface-card p-3">
              <div class="text-[9.5px] font-bold uppercase tracking-wider" style="color: var(--vermilion);">Khá đối lập</div>
              <div class="text-[12px] font-semibold mt-1" style="color: var(--text-primary);">${z.challenging_matches.join(" · ")}</div>
            </div>
          </section>

          <section class="surface-card p-3.5 space-y-2.5 text-[12.5px]">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--vermilion);">Tình yêu</div>
              <div>${z.love_style}</div>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--sky);">Sự nghiệp & nghề phù hợp</div>
              <div>${z.career}</div>
              <div class="flex flex-wrap gap-1.5 mt-1.5">
                ${z.suitable_jobs.map((j) => `<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--bg-card-soft);color:var(--text-primary);">${j}</span>`).join("")}
              </div>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--gold);">Tài lộc & cách giữ tiền</div>
              <div>${z.wealth}</div>
            </div>
          </section>

          <section class="surface-card p-3.5 space-y-2 text-[12px]">
            <div><strong style="color: var(--jade);">Điểm mạnh:</strong> ${z.strengths.join("; ")}.</div>
            <div><strong style="color: var(--vermilion);">Lưu ý:</strong> ${z.cautions.join("; ")}.</div>
            <div><strong style="color: var(--gold);">Màu hợp:</strong> ${z.lucky_colors.join(", ")}.</div>
            <div><strong style="color: var(--sky);">Gợi ý quà tặng:</strong> ${z.gift_ideas.join(" · ")}.</div>
            <div class="p-2.5 rounded-xl mt-1 italic" style="background: var(--bg-card-soft); color: var(--text-primary);">“${z.advice}”</div>
          </section>
        </div>`;
}
function animal(cg, accent, soft, ring) {
  return `
        <div class="space-y-2.5 fade-up">

          <div class="grid grid-cols-6 gap-1">
            ${east
              .map((item) => {
                const active = item.id === cg.id;
                return `
                <button type="button" aria-pressed="${active}" data-id="${item.id}"
                        class="py-1.5 px-1 rounded-xl text-[11px] font-semibold text-center cursor-pointer transition-all"
                        style="${
                          active
                            ? `background:${soft};color:${accent};border:1.5px solid ${accent};font-weight:700;`
                            : "background:var(--bg-card);color:var(--text-body);border:1px solid var(--border-soft);"
                        }">
                  ${item.name_vi}
                </button>`;
              })
              .join("")}
          </div>

          <section class="surface-card p-4">
            <div class="flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="text-[10px] font-bold uppercase tracking-[0.14em]" style="color: ${accent};">Giờ ${cg.hours} · ${cg.polarity}</div>
                <h2 class="text-[25px] font-bold leading-tight mt-0.5" style="color: var(--text-primary);">${cg.name_vi} (${cg.animal_vi})</h2>
                <div class="text-[12px] mt-0.5" style="color: var(--text-muted);">Ngũ hành: ${cg.element} · ${cg.chi_en}</div>
              </div>

              <div class="medallion" style="background: ${soft};">
                <svg class="medallion-ring" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <circle cx="40" cy="40" r="38" stroke="${ring}" stroke-width="1"/>
                  <circle cx="40" cy="40" r="32" stroke="${ring}" stroke-width="0.9" stroke-dasharray="2.5 3.5"/>
                  <circle cx="40" cy="2" r="1.6" fill="${accent}"/>
                  <circle cx="40" cy="78" r="1.6" fill="${accent}"/>
                </svg>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-label="${cg.animal_vi}">
                  ${cg.glyph}
                </svg>
              </div>
            </div>

            <p class="text-[12.5px] leading-relaxed mt-3 mb-0 pt-3 border-t" style="border-color: var(--border-soft); color: var(--text-body);">
              ${cg.summary}
            </p>

            ${
              cg.poem
                ? `
              <div class="mt-3 pt-3 border-t text-center" style="border-color: var(--border-soft);">
                <div class="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-1" style="color: var(--text-muted);">Thơ bản mệnh</div>
                <p class="italic text-[13px] leading-[1.7] m-0" style="color: var(--text-primary);">
                  <span class="whitespace-pre-line">${cg.poem}</span>
                </p>
              </div>
            `
                : ""
            }

            <div class="flex flex-wrap gap-1.5 mt-3">
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:${soft};color:${accent};">Hướng: ${cg.lucky_directions.join(" · ")}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--bg-card-soft);color:var(--text-primary);">Số: ${cg.lucky_numbers.join(" · ")}</span>
            </div>
          </section>

          <section class="grid grid-cols-3 gap-1.5 text-center">
            <div class="surface-card p-2.5">
              <div class="text-[9px] font-bold uppercase" style="color: var(--jade);">Tam hợp</div>
              <div class="text-[11px] font-semibold mt-0.5" style="color: var(--text-primary);">${cg.tam_hop.join(" · ")}</div>
            </div>
            <div class="surface-card p-2.5">
              <div class="text-[9px] font-bold uppercase" style="color: var(--gold);">Lục hợp</div>
              <div class="text-[11px] font-semibold mt-0.5" style="color: var(--text-primary);">${cg.luc_hop}</div>
            </div>
            <div class="surface-card p-2.5">
              <div class="text-[9px] font-bold uppercase" style="color: var(--vermilion);">Tứ hành xung</div>
              <div class="text-[10.5px] font-semibold mt-0.5" style="color: var(--text-primary);">${cg.tu_hanh_xung.join(" · ")}</div>
            </div>
          </section>

          <section class="surface-card px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11.5px]">
            <span class="font-bold uppercase text-[9.5px] shrink-0" style="color: var(--text-muted);">Năm sinh</span>
            <span class="font-semibold tabular-nums text-right" style="color: var(--text-primary);">${cg.birth_years.join(" · ")}</span>
          </section>

          <section class="surface-card p-3.5 space-y-2.5 text-[12.5px]">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--vermilion);">Tình yêu</div>
              <div>${cg.love_style}</div>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--sky);">Sự nghiệp & nghề phù hợp</div>
              <div>${cg.career}</div>
              <div class="flex flex-wrap gap-1.5 mt-1.5">
                ${cg.suitable_jobs.map((j) => `<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--bg-card-soft);color:var(--text-primary);">${j}</span>`).join("")}
              </div>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--gold);">Tài lộc & tích lũy</div>
              <div>${cg.wealth}</div>
            </div>
            <div class="pt-2 border-t" style="border-color: var(--border-soft);">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--jade);">Sức khỏe & thói quen</div>
              <div>${cg.wellness}</div>
            </div>
          </section>

          <section class="surface-card p-3.5 space-y-2 text-[12px]">
            <div><strong style="color: var(--jade);">Điểm mạnh:</strong> ${cg.strengths.join("; ")}.</div>
            <div><strong style="color: var(--vermilion);">Lưu ý:</strong> ${cg.cautions.join("; ")}.</div>
            <div><strong style="color: var(--gold);">Màu hợp:</strong> ${cg.lucky_colors.join(", ")}.</div>
            <div class="p-2.5 rounded-xl mt-1 italic" style="background: var(--bg-card-soft); color: var(--text-primary);">“${cg.advice}”</div>
          </section>
        </div>`;
}
export function showArticles(host, group, selected) {
  function paint() {
    host.innerHTML = article(group, selected[group]);
  }
  host.onclick = (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    selected[group] = articles[group].findIndex((x) => x.id === btn.dataset.id);
    paint();
    host.closest("section").scrollTop = 0;
  };
  paint();
}
