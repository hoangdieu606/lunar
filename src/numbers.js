import readings from "./content/numbers.json" with { type: "json" };
import { numerology } from "./profiles.js";
import { birthFields } from "./birth-fields.js";
import { today } from "./calendar.js";
import { fmt } from "./month-view.js";

function sacredMedallionSvg(num, size = 108) {
  const sides =
    num > 9 ? (num === 11 ? 11 : num === 22 ? 8 : 9) : Math.max(3, num);
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
    pts.push(
      `${(60 + 36 * Math.cos(ang)).toFixed(1)},${(60 + 36 * Math.sin(ang)).toFixed(1)}`,
    );
  }
  return `
        <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g class="sacred-ring">
            <circle cx="60" cy="60" r="54" stroke="var(--gold)" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.7"/>
            <polygon points="${pts.join(" ")}" stroke="var(--gold)" stroke-width="1" fill="var(--gold-soft)" opacity="0.9"/>
          </g>
          <circle cx="60" cy="60" r="30" fill="var(--bg-card)" stroke="var(--gold)" stroke-width="1.6"/>
          <circle cx="60" cy="60" r="25" stroke="var(--border-strong)" stroke-width="0.8"/>
          <text x="60" y="69" text-anchor="middle" fill="var(--text-primary)" font-family="inherit" font-size="${num > 9 ? "26" : "30"}" font-weight="700">${num}</text>
        </svg>`;
}

function renderCompactRoleCard({
  id,
  title,
  subtitle,
  num,
  colorVar,
  softVar,
  text,
}) {
  return `
        <section id="${id}" class="compact-role-card">
          <div class="flex items-center gap-3 mb-2.5">
            <div class="num-pill" style="background:${softVar}; color:${colorVar}; border:1px solid var(--border-soft);">${num}</div>
            <div class="min-w-0">
              <div class="text-[15px] font-bold leading-snug" style="color: var(--text-primary);">${title}</div>
              <div class="text-[11px] font-medium mt-0.5" style="color:${colorVar};">${subtitle}</div>
            </div>
          </div>
          <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${text}</p>
        </section>`;
}

function renderLifePathFull(num) {
  const lp = readings.life[num] || readings.life[1];
  return `
        <div id="sec-lifePath" class="space-y-2.5">
          <section class="surface-card p-4 text-center">
            <div class="text-[10px] font-bold uppercase tracking-[0.16em]" style="color: var(--accent);">
              1 · Con số Đường đời · Số ${num}
            </div>
            <div class="flex justify-center my-2">${sacredMedallionSvg(num, 110)}</div>
            <h2 class="text-[22px] font-bold leading-tight" style="color: var(--text-primary);">${lp.name}</h2>
            <div class="flex flex-wrap justify-center gap-1.5 mt-2">
              ${lp.keywords.map((kw) => `<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style="background:var(--accent-soft);color:var(--accent);">${kw}</span>`).join("")}
            </div>
            <div class="mt-3.5 pt-3 border-t" style="border-color: var(--border-soft);">
              <div class="text-[9.5px] font-bold uppercase tracking-[0.16em] mb-1" style="color: var(--text-muted);">Thơ đường đời</div>
              <p class="italic text-[13.5px] leading-[1.75] m-0" style="color: var(--text-primary);">${lp.poem}</p>
            </div>
          </section>

          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--accent);">✦ Tổng quan tính cách</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.overview}</p>
          </section>
          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--rose);">♥ Tình yêu & gắn kết</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.love}</p>
          </section>
          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--indigo);">◆ Sự nghiệp & định hướng</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.career}</p>
            <div class="mt-2 pt-2 border-t text-[11.5px]" style="border-color: var(--border-soft); color: var(--text-muted);">
              <strong style="color: var(--text-primary);">Nghề phù hợp:</strong> ${lp.suitable_jobs}
            </div>
          </section>
          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">◎ Tài lộc & quản lý tiền</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.wealth}</p>
          </section>
          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--accent);">Điểm mạnh nổi bật</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.strengths}</p>
          </section>
          <section class="detail-block">
            <div class="text-[10.5px] font-bold uppercase tracking-wider mb-1" style="color: var(--vermilion);">Cần lưu ý cân bằng</div>
            <p class="text-[12.5px] leading-relaxed m-0" style="color: var(--text-primary);">${lp.cautions}</p>
          </section>
          <section class="detail-block flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--text-muted);">Con số hợp đôi</span>
            <div class="flex gap-1.5 flex-wrap justify-end">
              ${lp.best_matches.map((m) => `<span class="px-2.5 py-0.5 rounded-full text-[12px] font-bold" style="background:var(--gold-soft);color:var(--gold);">Số ${m}</span>`).join("")}
            </div>
          </section>
          <section class="p-3.5 rounded-2xl text-[12.5px] italic leading-relaxed"
                   style="background:var(--bg-card-soft);color:var(--text-primary);border:1px solid var(--border-soft);">
            <div class="not-italic text-[10px] font-bold uppercase tracking-wider mb-1" style="color: var(--gold);">Lời khuyên đường đời</div>
            “${lp.advice}”
          </section>
        </div>`;
}

function renderDestinyFull(num) {
  const ds = readings.destiny[num] || readings.destiny[1];
  return `
        <div id="sec-destiny" class="space-y-2.5">
          <div class="section-divider-label">
            <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--gold);">2 · Con số Sứ mệnh</span>
          </div>

          <section class="surface-card p-4">
            <div class="flex items-center gap-3">
              <div class="num-pill" style="width:44px;height:44px;font-size:21px;background:var(--gold-soft);color:var(--gold);border:1px solid var(--border-strong);">${num}</div>
              <div class="min-w-0">
                <div class="text-[10px] font-bold uppercase tracking-wider" style="color: var(--gold);">Tính từ họ tên đầy đủ</div>
                <h3 class="text-[17.5px] font-bold leading-tight mt-0.5" style="color: var(--text-primary);">${ds.title}</h3>
              </div>
            </div>

            <div class="mt-3 pt-3 border-t text-center" style="border-color: var(--border-soft);">
              <p class="italic text-[13px] leading-[1.7] m-0" style="color: var(--text-primary);">${ds.poem}</p>
            </div>

            <div class="mt-3 pt-3 border-t space-y-2.5 text-[12.5px] leading-relaxed" style="border-color: var(--border-soft);">
              <div>
                <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--gold);">Mục tiêu cốt lõi</div>
                <p class="m-0" style="color: var(--text-primary);">${ds.mission}</p>
              </div>
              <div>
                <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color: var(--accent);">Tài năng thực thi</div>
                <p class="m-0" style="color: var(--text-primary);">${ds.talent}</p>
              </div>
              <div class="p-2.5 rounded-xl text-[12px]" style="background:var(--bg-card-soft);color:var(--text-primary);">
                <strong style="color: var(--vermilion);">Bài học rèn luyện:</strong> ${ds.lesson}
              </div>
            </div>
          </section>
        </div>`;
}

const ALL_KEYS = Object.keys(readings.life).map(Number);
const roles = {
  soul: ["Con số Linh hồn", "Khao khát bên trong", "rose"],
  personality: ["Con số Nhân cách", "Ấn tượng bên ngoài", "indigo"],
  birthday: ["Con số Ngày sinh", "Năng khiếu bẩm sinh", "vermilion"],
  attitude: ["Con số Thái độ", "Cách phản ứng tự nhiên", "gold"],
};
export function numberArticle(key, num) {
  if (key === "life") return renderLifePathFull(num);
  if (key === "destiny") return renderDestinyFull(num);
  const [title, subtitle, color] = roles[key];
  return renderCompactRoleCard({
    id: "sec-" + key,
    title,
    subtitle,
    num,
    colorVar: `var(--${color})`,
    softVar: `var(--${color}-soft)`,
    text: readings[key][num],
  });
}
function supporting(numbers) {
  return Object.keys(roles)
    .map((k) => (numbers[k] ? numberArticle(k, numbers[k]) : ""))
    .join("");
}

export function showNumbers(app, data) {
  const scroll = app.closest("section");
  let draft,
    selected = 0;
  function input() {
    scroll.scrollTop = 0;
    app.innerHTML = `
          <div class="birthInput numInput">
            <section class="surface-card p-4 text-center">
              <div class="flex justify-center">${sacredMedallionSvg(7, 110)}</div>
              <h2 class="text-[20px] font-bold mt-2" style="color: var(--text-primary);">
                Giải mã bản đồ số học
              </h2>
              <p class="text-[12px] mt-1 mb-0 leading-relaxed" style="color: var(--text-muted);">
                Nhập họ tên và ngày sinh dương lịch để xem chi tiết từng con số riêng biệt: Đường đời, Sứ mệnh, Linh hồn, Nhân cách, Ngày sinh & Thái độ.
              </p>
            </section>

            <form id="num-form" class="bioForm surface-card p-4">
 <div class="fields"></div><div role="alert"></div>              <button type="submit"
                      class="w-full py-3 rounded-2xl text-[13.5px] font-bold text-white border-0 cursor-pointer transition-transform active:scale-[0.99]"
                      style="background: var(--day-bg); box-shadow: var(--day-shadow);">
                Xem kết quả Thần số học
              </button>
            </form>

            <section class="surface-card p-3.5">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-2.5 text-center" style="color: var(--text-muted);">
                Tra cứu nhanh các con số (1–9 & 11/22/33)
              </div>
              <div class="grid grid-cols-6 gap-1.5">
                ${ALL_KEYS.map(
                  (k) => `
                  <button type="button" data-browse="${k}"
                          class="py-2 rounded-xl text-[14px] font-bold cursor-pointer transition-all"
                          style="background: var(--bg-card-soft); color: var(--text-primary); border: 1px solid var(--border-soft);">
                    ${k}
                  </button>
                `,
                ).join("")}
              </div>
            </section>
          </div>`;
    const form = app.querySelector("form");
    const read = birthFields(form.querySelector(".fields"), {
      mode: "numbers",
      profile: data.profile,
      draft,
      selected,
      relatives: data.relatives,
      changed: (v, index) => {
        draft = v;
        selected = index;
        form.querySelector("[role=alert]").textContent = "";
      },
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      try {
        const { name, dob } = read();
        if (!name) throw Error("Nhập họ và tên.");
        const year = +today().slice(0, 4);
        const numbers = numerology(dob, name, year);
        const value = (label) => numbers.find((x) => x.label === label)?.value;
        result({
          fullName: name,
          dobText: fmt(dob),
          year,
          lifePath: value("Đường đời"),
          birthday: value("Ngày sinh"),
          attitude: value("Thái độ"),
          personalYear: value("Năm cá nhân " + year),
          destiny: value("Sứ mệnh"),
          soul: value("Linh hồn"),
          personality: value("Nhân cách"),
        });
      } catch (error) {
        form.querySelector("[role=alert]").textContent = error.message;
      }
    };
  }
  function browse(k) {
    scroll.scrollTop = 0;
    app.innerHTML = `
          <div class="space-y-3 reveal-up">
            <section class="surface-card p-3">
              <div class="grid grid-cols-6 gap-1.5">
                ${ALL_KEYS.map(
                  (n) => `
                  <button type="button" data-browse="${n}"
                          class="py-1.5 rounded-xl text-[13.5px] font-bold cursor-pointer transition-all"
                          style="${
                            k === n
                              ? "background:var(--gold-soft);color:var(--gold);border:1.5px solid var(--gold);"
                              : "background:var(--bg-card-soft);color:var(--text-primary);border:1px solid var(--border-soft);"
                          }">
                    ${n}
                  </button>
                `,
                ).join("")}
              </div>
            </section>

            ${renderLifePathFull(k)}
            ${renderDestinyFull(k)}

            <div class="section-divider-label">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">Ý nghĩa khi mang số ${k} ở chỉ số khác</span>
            </div>
            <div class="space-y-2.5">
${supporting(Object.fromEntries(Object.keys(roles).map((key) => [key, k])))}
 </div></div>`;
  }
  function result(p) {
    scroll.scrollTop = 0;
    const coreCards = [
      {
        target: "sec-lifePath",
        label: "Đường đời",
        num: p.lifePath,
        color: "var(--accent)",
      },
      {
        target: "sec-destiny",
        label: "Sứ mệnh",
        num: p.destiny,
        color: "var(--gold)",
      },
      {
        target: "sec-soul",
        label: "Linh hồn",
        num: p.soul,
        color: "var(--rose)",
      },
      {
        target: "sec-personality",
        label: "Nhân cách",
        num: p.personality,
        color: "var(--indigo)",
      },
      {
        target: "sec-birthday",
        label: "Ngày sinh",
        num: p.birthday,
        color: "var(--vermilion)",
      },
      {
        target: "sec-attitude",
        label: "Thái độ",
        num: p.attitude,
        color: "var(--gold)",
      },
    ];

    app.innerHTML = `
        <div class="space-y-3 reveal-up">

          <section class="surface-card px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="num-name text-[14.5px] font-bold truncate" style="color: var(--text-primary);"></div>
              <div class="text-[11px]" style="color: var(--text-muted);">${p.dobText} · Chạm từng ô để cuộn nhanh</div>
            </div>
            <button id="btn-edit" type="button"
                    class="px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer"
                    style="background: var(--bg-card-soft); color: var(--text-primary); border: 1px solid var(--border-soft);">
              Sửa
            </button>
          </section>

          <div class="grid grid-cols-3 gap-2">
            ${coreCards
              .filter((c) => c.num)
              .map(
                (c) => `
              <button type="button" data-jump="${c.target}" class="core-tile">
                <div class="text-[10px] font-semibold uppercase tracking-wide" style="color: var(--text-muted);">${c.label}</div>
                <div class="text-[23px] font-bold leading-tight mt-0.5" style="color: ${c.color};">${c.num}</div>
              </button>
            `,
              )
              .join("")}
          </div>

          <section class="px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed"
                   style="background: var(--gold-soft); border: 1px solid var(--border-strong); color: var(--text-primary);">
            <strong style="color: var(--gold);">Năm cá nhân ${p.year} · Số ${p.personalYear}:</strong>
            ${readings.personal[p.personalYear] || ""}
          </section>

          ${renderLifePathFull(p.lifePath)}

          ${p.destiny ? renderDestinyFull(p.destiny) : ""}

          <div class="section-divider-label">
            <span class="text-[10.5px] font-bold uppercase tracking-[0.14em]" style="color: var(--text-muted);">Các chỉ số bổ trợ</span>
          </div>

          <div class="space-y-2.5">
${supporting(p)}
 </div></div>`;
    app.querySelector(".num-name").textContent = p.fullName;
  }
  app.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.browse) browse(+btn.dataset.browse);
    if (btn.id === "btn-edit") input();
    if (btn.dataset.jump)
      app
        .querySelector("#" + btn.dataset.jump)
        .scrollIntoView({ behavior: "smooth", block: "start" });
  };
  input();
  return {
    back: () => {
      if (app.querySelector("#num-form")) return false;
      input();
      return true;
    },
  };
}
