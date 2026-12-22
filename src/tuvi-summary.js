import { principal } from "./tuvi-context.js";
import { palaceText } from "./palace-text.js";

const firstLine = (text) => text.match(/^[^.!?]+[.!?]/u)?.[0] || text;
const labels = {
  Mệnh: "Tính cách",
  "Quan Lộc": "Công việc",
  "Tài Bạch": "Tiền bạc",
  "Phu Thê": "Tình cảm",
};

export function shortReading(c, index = null) {
  if (index === null) {
    const life = c.palaces[c.lifePalace];
    const rows = Object.entries(labels).map(([name, label]) => {
      const p = c.palaces.find((item) => item.name === name);
      const { text } = principal(c, p);
      return `<button class="summaryRow" data-read="${p.index}"><b>${label}</b><span>${firstLine(text)}</span></button>`;
    });
    return `<small>Mệnh tại ${life.branch} · Thân cư ${c.palaces[c.bodyPalace].name}</small>
      <h2>Luận giải ngắn</h2>${rows.join("")}
      <button class="jump" data-full>Xem thêm về lá số ›</button>`;
  }
  const p = c.palaces[index];
  const { stars, source, title } = principal(c, p);
  const house = palaceText[p.name];
  const transformed = p.stars.find((s) => s.transformation);
  return `<small>${p.stemBranch} · ${house.title}</small><h2>Cung ${p.name}</h2>
    ${p === source ? "" : `<p>Vô chính diệu · Tham khảo cung ${source.name} đối diện.</p>`}
    <p>${title}</p><p>${stars.map((s) => firstLine(house[s.name])).join(" ")}</p>
    ${transformed ? `<p><b>${transformed.transformation}.</b> ${firstLine(house[transformed.transformation])}</p>` : ""}
    <button class="jump" data-full>Xem thêm về cung ${p.name} ›</button>`;
}
