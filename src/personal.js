import { lifeGua } from "@nhatnguyet/fengshui";
import { assess } from "./house.js";
import { chi, relation } from "./almanac.js";
import { branches } from "./calendar.js";
const directions = {
  north: "Bắc",
  south: "Nam",
  east: "Đông",
  west: "Tây",
  northeast: "Đông Bắc",
  northwest: "Tây Bắc",
  southeast: "Đông Nam",
  southwest: "Tây Nam",
};
export function personal(birth, year, gender) {
  const age = year - birth + 1;
  if (age < 1) return "<p>Năm xem phải từ năm sinh trở đi.</p>";
  const star = (
    gender === "male"
      ? "La Hầu|Thổ Tú|Thủy Diệu|Thái Bạch|Thái Dương|Vân Hớn|Kế Đô|Thái Âm|Mộc Đức"
      : "Kế Đô|Vân Hớn|Mộc Đức|Thái Âm|Thổ Tú|La Hầu|Thái Dương|Thái Bạch|Thủy Diệu"
  ).split("|")[(age - 1) % 9];
  const kind = ["Thái Âm", "Thái Dương", "Mộc Đức"].includes(star)
    ? "Cát"
    : ["Kế Đô", "Thái Bạch", "La Hầu"].includes(star)
      ? "Hung"
      : "Trung";
  const check = assess(birth, year);
  // July is within the supplied lunar birth year, away from either year boundary.
  const g = lifeGua(birth + "-07-01", gender);
  return `<article><small>Năm âm lịch ${year} · ${age} tuổi mụ</small><h3>${star} · ${kind}</h3><p>${age} chia 9 dư ${age % 9}, tra ô ${age % 9 || 9} bảng ${gender === "male" ? "nam" : "nữ"} <a href="https://github.com/mnoyd/amlich/blob/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/reference/cuu_dieu.md">Cửu Diệu</a>.</p>
<p>Tuổi ${branches[chi(birth)]} và năm ${branches[chi(year)]} · ${relation(chi(birth), chi(year))}</p>
${check ? "<b>Hạn theo năm</b><p>" + check.checks.map(([name, bad]) => name + " · " + (bad ? "Phạm" : "Không phạm")).join("<br>") + "</p><p>Kim Lâu và Hoang Ốc xét theo việc làm nhà.</p>" : ""}
<hr><h3>Bát Trạch · Cung ${g.trigram.nameVi}</h3><p>Quái số ${g.number} · ${g.group === "east" ? "Đông" : "Tây"} tứ mệnh. Tra theo năm sinh âm và giới tính bằng <a href="https://www.npmjs.com/package/@nhatnguyet/fengshui/v/0.4.0">Nhật Nguyệt</a>.</p>
${[true, false]
  .map(
    (ok) =>
      "<b>" +
      (ok ? "Hướng thuận" : "Hướng bất lợi") +
      "</b>" +
      g.directions
        .filter((d) => d.favorable === ok)
        .map(
          (d) =>
            '<p class="row">' +
            directions[d.direction] +
            "<span>" +
            d.nameVi +
            "</span></p>",
        )
        .join(""),
  )
  .join("")}</article>`;
}
