import { branches } from "./calendar.js";
const kim = {
  1: "Kim Lâu Thân, kiêng cho bản thân gia chủ",
  3: "Kim Lâu Thê, kiêng cho người vợ",
  6: "Kim Lâu Tử, kiêng cho con cái",
  8: "Kim Lâu Súc, kiêng cho vật nuôi",
};
const houses = [
  ["Nhất Cát", "an cư, khởi đầu thuận lợi"],
  ["Nhì Nghi", "nhà cửa hưng thịnh"],
  ["Tam Địa Sát", "kiêng vì sức khỏe"],
  ["Tứ Tấn Tài", "thuận về tài lộc"],
  ["Ngũ Thọ Tử", "kiêng vì hòa khí gia đình"],
  ["Lục Hoang Ốc", "kiêng vì nhà cửa dễ thiếu sinh khí"],
];
const chi = (y) => (y + 8) % 12;
export const yearName = (y) =>
  "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split(" ")[(y + 6) % 10] +
  " " +
  branches[chi(y)];
export function assess(birth, year) {
  const age = year - birth + 1;
  if (
    !Number.isInteger(birth) ||
    !Number.isInteger(year) ||
    birth < 1800 ||
    year < 1900 ||
    year > 2099 ||
    age < 10
  )
    return null;
  const r = age % 9;
  const base = (Math.floor(age / 10) - 1) % 6,
    palace = (base + (age % 10)) % 6;
  // Tý, Sửu, Dần, Mão đại diện cho bốn nhóm tam hợp.
  const group = chi(birth) % 4;
  const first = [2, 11, 8, 5][group];
  const risks = [0, 1, 2].map((n) => branches[(first + n) % 12]);
  const position = risks.indexOf(branches[chi(year)]);
  const checks = [
    [
      "Kim Lâu",
      !!kim[r],
      `${age} chia 9 dư ${r}. ${kim[r] || "Số dư không thuộc các số kiêng 1, 3, 6, 8"}.`,
    ],
    [
      "Hoang Ốc",
      [2, 4, 5].includes(palace),
      `Mốc ${age - (age % 10)} tuổi ở cung ${houses[base][0]}. Đếm thêm ${age % 10} bước theo vòng 6 cung được ${houses[palace][0]} (${houses[palace][1]}).`,
    ],
    [
      "Tam Tai",
      position >= 0,
      `Tuổi ${branches[chi(birth)]} thuộc nhóm ${[0, 4, 8].map((n) => branches[group + n]).join(" – ")}, gặp Tam Tai vào các năm ${risks.join(", ")}. Năm ${branches[chi(year)]} ${position < 0 ? "nằm ngoài ba năm này" : "là năm thứ " + (position + 1) + " trong hạn"}.`,
    ],
  ];
  return { age, checks, failed: checks.filter((c) => c[1]).map((c) => c[0]) };
}
export function report(birth, year) {
  const result = assess(birth, year);
  if (!result)
    return (
      "<p>Năm " +
      year +
      " chưa tính được. Hãy kiểm tra năm sinh và năm làm nhà. Vòng Hoang Ốc áp dụng từ 10 tuổi mụ.</p>"
    );
  const { age, checks, failed } = result;
  return `<article class="house"><small>${year} · ${yearName(year)}</small>
<h3 class="${failed.length ? "red" : ""}">${failed.length ? "Chưa hợp làm nhà" : "Hợp làm nhà"}</h3>
<p>${failed.length ? "Phạm " + failed.join(", ") : "Không phạm cả ba hạn"} theo cách tính dân gian.</p>
<b>Gia chủ ${yearName(birth)} · ${age} tuổi mụ</b>
<p>${year} − ${birth} + 1 = ${age} tuổi mụ</p>
${checks.map(([name, bad, why]) => `<hr><div class="row"><b>${name}</b><span class="tag ${bad ? "red" : ""}">${bad ? "Phạm" : "Không phạm"}</span></div><p>${why}</p>`).join("")}</article>${failed.length ? borrowingReport(year) : ""}`;
}

const youngest = 21,
  oldest = 90;
export function borrowingOptions(year) {
  const options = [];
  for (let age = oldest; age >= youngest; age--) {
    const birth = year - age + 1;
    const result = assess(birth, year);
    if (result && !result.failed.length) options.push({ birth, ...result });
  }
  return options;
}

function borrowingReport(year) {
  const options = borrowingOptions(year);
  return `<article class="borrow">
    <small>Năm ${year} · ${yearName(year)}</small>
    <h3>Gợi ý mượn tuổi làm nhà</h3>
    <p>Có ${options.length} tuổi không phạm Kim Lâu, Hoang Ốc hay Tam Tai trong năm này. Danh sách xét từ ${youngest} đến ${oldest} tuổi mụ, xếp theo năm sinh âm lịch.</p>
    <b>Chọn năm sinh để xem lý do</b>
    ${options
      .map(
        ({ birth, age, checks }) => `
      <details>
        <summary>${birth} · ${yearName(birth)} <span>${age} tuổi mụ</span></summary>
        <p>${year} − ${birth} + 1 = ${age} tuổi mụ</p>
        ${checks.map(([name, , why]) => `<b>${name} · Không phạm</b><p>${why}</p>`).join("")}
      </details>`,
      )
      .join("")}
    <p>Gợi ý theo phong tục, chỉ xét ba hạn theo năm sinh. Hãy trao đổi trước với người bạn muốn mượn tuổi và tôn trọng quyết định của họ.</p>
  </article>`;
}
