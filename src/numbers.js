import readings from "./content/numbers.json" with { type: "json" };
import { numerology } from "./profiles.js";
import { birthFields } from "./birth-fields.js";
import { today } from "./calendar.js";
import { fmt } from "./month-view.js";
import { advice, poem, tags } from "./reading-ui.js";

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
          <text x="60" y="69" text-anchor="middle" fill="var(--text-primary)" font-family="Noto Serif, Georgia, serif" font-size="${num > 9 ? "26" : "30"}" font-weight="700">${num}</text>
        </svg>`;
}

const roles = [
  ["life", "Đường đời"],
  ["destiny", "Sứ mệnh"],
  ["soul", "Linh hồn"],
  ["personality", "Nhân cách"],
  ["birthday", "Ngày sinh"],
  ["attitude", "Thái độ"],
];
const numberKeys = Object.keys(readings.life);
const line = (title, body) =>
  `<div class="readingBlock"><b class="caption">${title}</b><p>${body}</p></div>`;
export function numberArticle(key, num) {
  const text = readings[key][num];
  const title = roles.find(([id]) => id === key)[1];
  let content;
  if (key === "life")
    content = `<h2>${text.name}</h2>${tags(text.keywords)}${poem(text.poem)}
  ${line("Tổng quan", text.overview)}${line("Tình cảm", text.love)}${line("Sự nghiệp", text.career)}
  ${line("Nghề phù hợp", text.suitable_jobs)}${line("Tài chính", text.wealth)}
  ${line("Điểm mạnh", text.strengths)}${line("Lưu ý", text.cautions)}${line("Số hợp", text.best_matches.join(" · "))}${advice(text.advice)}`;
  else if (key === "destiny")
    content = `<h2>${text.title}</h2>${poem(text.poem)}
  ${line("Sứ mệnh", text.mission)}${line("Tài năng", text.talent)}${line("Bài học", text.lesson)}`;
  else content = `<p>${text}</p>`;
  return `<div class="surface numberStory" id="num-${key}"><div class="caption">${title} · Số ${num}</div>${content}</div>`;
}
export function showNumbers(root, data) {
  const scroll = root.closest("section");
  root.innerHTML = `<div class="readingStack numInput"><form class="surface bioForm">
 <div class="fields"></div><label>Năm cá nhân<input type="number" name="year" min="1900" max="2099" required value="${today().slice(0, 4)}"></label>
 <div role="alert"></div><button class="action">Xem thần số học</button></form>
 <div class="surface"><h3>Tra cứu từng số</h3><div class="browseNums">${numberKeys.map((n) => `<button data-browse="${n}">${n}</button>`).join("")}</div></div></div>
 <div class="readingStack numResult" hidden></div>`;
  const form = root.querySelector("form"),
    read = birthFields(form.querySelector(".fields"), {
      ...data,
      mode: "numbers",
    });
  const panel = root.querySelector(".numInput"),
    out = root.querySelector(".numResult");
  function write(top, stories) {
    panel.hidden = true;
    out.hidden = false;
    out.innerHTML = `<button class="textAction" data-again>‹ Nhập ngày sinh</button>${top}${stories}`;
    scroll.scrollTop = 0;
    out.querySelector("[data-again]").onclick = () => {
      panel.hidden = false;
      out.hidden = true;
      scroll.scrollTop = 0;
    };
  }
  function browse(n) {
    write(
      `<div class="surface browseNums">${numberKeys.map((k) => `<button data-browse="${k}" aria-pressed="${k === n}">${k}</button>`).join("")}</div>`,
      roles.map(([key]) => numberArticle(key, n)).join(""),
    );
  }
  root.onclick = (e) => {
    const btn = e.target.closest("button");
    if (btn?.dataset.browse) browse(btn.dataset.browse);
    if (btn?.dataset.jump)
      out
        .querySelector("#num-" + btn.dataset.jump)
        .scrollIntoView({ block: "start" });
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    try {
      const { dob, name } = read(),
        year = +form.elements.year.value;
      const values = numerology(dob, name, year);
      const get = (label) => values.find((r) => r.label === label)?.value;
      const list = roles.filter(([, label]) => get(label));
      const py = get("Năm cá nhân " + year);
      write(
        `<div class="surface numberHead">${sacredMedallionSvg(get("Đường đời"), 88)}<div><h2></h2><div class="muted">${fmt(dob)}</div></div></div>
    <div class="numberGrid">${list.map(([id, label]) => `<button data-jump="${id}" class="surface"><b>${get(label)}</b>${label}</button>`).join("")}</div>
    <div class="surface"><b class="caption">Năm cá nhân ${year} · Số ${py}</b>${readings.personal[py]}</div>`,
        list.map(([key, label]) => numberArticle(key, get(label))).join(""),
      );
      out.querySelector("h2").textContent = name || "Thần số học";
    } catch (err) {
      form.querySelector("[role=alert]").textContent = err.message;
    }
  };
}
