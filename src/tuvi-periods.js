import {
  chieuDaiVan,
  decadeLuck,
  khoiTieuVan,
  tinhHanNam,
  tinhSaoLuu,
  quanHeHaiCung,
} from "@nhatnguyet/tu-vi";
import { solarToLunar } from "@nhatnguyet/am-lich";
import { branches, max, today } from "./calendar.js";
import { changeNuance, palaceText, traits, advice } from "./palace-text.js";
import {
  color,
  principal,
  synthesis,
  practice,
  bridge,
} from "./tuvi-context.js";
import { librarySource } from "./tuvi-patterns.js";

const lastYear = +max.slice(0, 4);
export function currentYear(date = today()) {
  const [y, m, d] = date.split("-").map(Number);
  return solarToLunar(d, m, y).year;
}

const topics = {
  Mệnh: "cách tự quyết và nhận trách nhiệm",
  "Phụ Mẫu": "cách trao đổi với cha mẹ và người đi trước",
  "Phúc Đức": "điểm tựa tinh thần và nếp nhà",
  "Điền Trạch": "không gian sống và việc chung trong nhà",
  "Quan Lộc": "vai trò trong công việc và học tập",
  "Nô Bộc": "việc chọn người cùng làm và phân công",
  "Thiên Di": "cách thích nghi ở môi trường mới",
  "Tật Ách": "nhịp sinh hoạt và thời gian hồi phục",
  "Tài Bạch": "thói quen sử dụng và gìn giữ nguồn lực",
  "Tử Tức": "việc nuôi dưỡng và truyền lại kinh nghiệm",
  "Phu Thê": "cách hai người đồng hành và giữ lời hứa",
  "Huynh Đệ": "sự chia sẻ giữa anh chị em hoặc người ngang vai",
};
const relations = {
  "dong-cung": "đồng cung",
  "xung-chieu": "xung chiếu",
  "tam-hop": "tam hợp",
};

function foundation(c, p) {
  const { source, title, stars } = principal(c, p);
  const prefix =
    source === p ? "Tọa thủ" : `Vô chính diệu · Tham khảo ${source.name}`;
  const direction = stars
    .map((s) =>
      s.brightness === "Hãm"
        ? `${s.name} nhắc lưu ý xu hướng ${traits[s.name][1]}`
        : `${s.name} gợi khả năng ${traits[s.name][0]}`,
    )
    .join(". ");
  return `<div class="evidence">${prefix} · ${title}</div><p>${direction}.</p>`;
}
const visit = (p) =>
  `<button class="jump" data-read="${p.index}">Đọc cung ${p.name} trên lá số gốc ›</button>`;

export function decadeReading(c, index) {
  const d = decadeLuck(c).find((x) => x.palaceIndex === index);
  const p = c.palaces[index];
  const years = [];
  for (let y = d.fromYear; y <= Math.min(lastYear, d.toYear); y++) {
    const h = tinhHanNam(c.raw, y);
    years.push(
      `<button data-year="${y}"><b>${y} · ${h.canChiNam}</b>${h.tuoiMu} tuổi · ${h.tieuVanTenCung}</button>`,
    );
  }
  const axis = principal(c, p);
  return `<small>Đại vận ${d.order} · Năm âm ${d.fromYear}–${d.toYear}</small>
    <h2>${d.fromAge}–${d.toAge} tuổi mụ</h2><p class="subtitle">${p.name} tại ${p.branch}</p>
    <div class="insight"><p>Chặng này đặt trọng tâm vào ${topics[p.name]}. ${axis.pair || axis.text}</p>
    ${foundation(c, p)}</div>
    <h3>Đọc chặng này thế nào?</h3><p>${synthesis(c, p)}</p>
    <p>${palaceText[p.name].links}</p>
    <div class="readingBlock advice"><div class="readLabel">Thử áp dụng</div><p>${practice(p)}</p></div>
    ${visit(p)}
    <details><summary>Vì sao đến cung ${p.name}?</summary>
    <p>${c.bureau.name} khởi tại Mệnh từ ${c.bureau.number} tuổi mụ. ${c.yinYang} đi ${chieuDaiVan(c.raw.amDuongMenh) > 0 ? "thuận" : "nghịch"} theo địa chi, mỗi cung 10 năm. Chặng ${d.order} bắt đầu lúc ${c.bureau.number} + ${d.order - 1} × 10 = ${d.fromAge} tuổi mụ. Năm đầu là ${c.lunar.year} + ${d.fromAge} − 1 = ${d.fromYear}.</p>
    <p>Đây là cách đọc cung gốc ứng với chặng đại vận. Những ví dụ về gia đình và nghề nghiệp cần đối chiếu với lứa tuổi thực tế.</p>
    ${ref("chieu-sau", "Cách tính đại vận")}</details>
    ${years.length ? `<h3>Chọn năm để xem tiểu vận</h3><div class="yearGrid">${years.join("")}</div>` : ""}
    ${d.toYear > lastYear ? "<p>Phần xem từng năm hỗ trợ đến hết năm âm 2099.</p>" : ""}`;
}

function ref(file, label) {
  return `<a target="_blank" rel="noopener" class="citation" href="${librarySource(file)}">${label} · Nhật Nguyệt 0.4.0</a>`;
}
const moving = {
  "luu-loc-ton": "Gợi việc dành lại một phần nguồn lực để dùng lâu dài.",
  "luu-kinh-duong": "Gợi một giới hạn cần nói rõ trước khi bất đồng tăng lên.",
  "luu-da-la": "Gợi phần việc cần kiên nhẫn hoặc dự trù thêm thời gian.",
  "luu-thien-ma": "Gợi thay đổi cách tiếp cận khi hoàn cảnh dịch chuyển.",
  "luu-thai-tue":
    "Nêu bối cảnh của năm. Đây cũng là vị trí lưu niên, chỉ tính một lần.",
};

export function yearModel(c, year) {
  if (!Number.isInteger(year) || year < c.lunar.year || year > lastYear)
    throw RangeError("Năm xem phải từ năm sinh âm đến 2099.");
  const h = tinhHanNam(c.raw, year);
  const d = decadeLuck(c).find((d) => year >= d.fromYear && year <= d.toYear);
  return {
    h,
    d,
    annual: c.palaces[h.luuNienViTri],
    minor: c.palaces[h.tieuVanViTri],
    movingStars: tinhSaoLuu(c.raw, year),
  };
}

function layers(c, { h, d, minor, annual }) {
  const lines = [];
  if (d) {
    const p = c.palaces[d.palaceIndex];
    const link = relations[quanHeHaiCung(p.index, minor.index)];
    lines.push(
      p === minor
        ? `Tiểu vận và đại vận trùng cung ${p.name}. Chủ đề ${topics[p.name]} được nhắc lại ở cả hai khoảng thời gian.`
        : `Đại vận ở ${p.name} gợi ${topics[p.name]}. ${link ? `Tiểu vận ${link} với đại vận.` : ""} Trong phạm vi năm, hãy xem điều đó ảnh hưởng thế nào đến ${topics[minor.name]} ở ${minor.name}.`,
    );
  }
  if (annual === minor) {
    lines.push(
      `Tiểu vận và lưu niên cùng về ${minor.name}. Cả hai phép tính dẫn đến một chủ đề, không nhân đôi mức tốt xấu.`,
    );
  } else {
    const a = principal(c, minor),
      b = principal(c, annual);
    const rel = relations[quanHeHaiCung(minor.index, annual.index)];
    if (rel) lines.push(`${minor.name} và ${annual.name} ${rel}.`);
    if (a.source !== b.source)
      lines.push(
        `${a.stars[0].name} ${a.source === minor ? "tại" : "từ"} ${a.source.name} gợi khả năng ${traits[a.stars[0].name][0]}. ${b.stars[0].name} ${b.source === annual ? "tại" : "từ"} ${b.source.name} gợi cách ${traits[b.stars[0].name][0]}. ${bridge(a.stars[0], b.stars[0])}`,
      );
    else
      lines.push(
        "Hai cung cùng tham khảo một nguồn chính tinh. Cần phân biệt chủ đề riêng của từng cung.",
      );
  }
  const matched = h.luuTuHoa.filter(
    (x) => x.coTrenLaSo && x.viTri === minor.index,
  );
  if (matched.length)
    lines.push(
      `Tại tiểu vận ${minor.name} còn có ${matched.map((x) => x.sao + " mang lưu " + x.hoa).join(" và ")}. Xem phần Lưu Tứ Hóa bên dưới để đối chiếu từng sao.`,
    );
  return lines.map((x) => `<p>${x}</p>`).join("");
}

function yearChanges(c, h) {
  return h.luuTuHoa
    .filter((x) => x.coTrenLaSo)
    .map((x) => {
      const p = c.palaces[x.viTri];
      const natal = p.stars.find((s) => s.name === x.sao).transformation;
      const comparison = !natal
        ? ""
        : natal === x.hoa
          ? `${x.sao} cũng mang ${natal} năm sinh. Hai lớp cùng nhấn một ý.`
          : `Trên lá số gốc, ${x.sao} mang ${natal}. Lưu ${x.hoa} chỉ áp dụng cho năm đang xem.`;
      return `<div class="finding"><h4>Lưu ${color(x.hoa)} · ${p.name}</h4>
    <div class="evidence">${x.sao} tại ${p.branch} · Can ${h.canChiNam.split(" ")[0]}</div>
    <p>${changeNuance[x.hoa][x.sao]} ${palaceText[p.name][x.hoa]}</p>
    ${comparison ? `<p>${comparison}</p>` : ""}${visit(p)}</div>`;
    })
    .join("");
}

export function yearReading(c, year, model = yearModel(c, year)) {
  const { h, d, minor, annual, movingStars } = model;
  const start = c.lunar.year;
  const from = branches[khoiTieuVan((start - 4) % 12)];
  const options = Array.from(
    { length: lastYear - start + 1 },
    (_, i) =>
      `<option${i + start === year ? " selected" : ""}>${i + start}</option>`,
  ).join("");
  return `<small>Luận theo năm âm lịch</small>
    <div class="yearPicker">
      <button aria-label="Năm trước" data-step-year="-1" ${year === start ? "disabled" : ""}>‹</button>
      <select aria-label="Chọn năm âm lịch" id="readingYear">${options}</select>
      <button aria-label="Năm sau" data-step-year="1" ${year === lastYear ? "disabled" : ""}>›</button>
    </div>
    <h2>${h.canChiNam} · ${h.tuoiMu} tuổi mụ</h2>
    <div class="insight"><p><b>Tiểu vận ở ${minor.name}</b> gợi ${topics[minor.name]}. ${annual === minor ? "" : `<b>Lưu niên ở ${annual.name}</b> đặt thêm câu hỏi về ${topics[annual.name]}.`}</p>
    ${
      d
        ? `<button class="jump" data-decade="${d.palaceIndex}">Đại vận ${d.fromAge}–${d.toAge} · ${d.palace} ›</button>`
        : `<p>Tuổi mụ ${h.tuoiMu < c.bureau.number ? "chưa đến đại vận đầu" : "đã ngoài 12 đại vận"}.</p>`
    }</div>
    <h3>Đọc các lớp vận cùng nhau</h3>${layers(c, model)}
    <div class="readingBlock advice"><div class="readLabel">Một việc có thể thử</div><p>${advice[minor.name]}</p></div>
    <details><summary>Căn cứ theo cung và tuổi mụ</summary>
    <p>${year} − ${start} + 1 = ${h.tuoiMu} tuổi mụ. Chi năm sinh ${c.yearPillar.split(" ")[1]} khởi tiểu vận ở ${from} lúc 1 tuổi. ${c.gender === "male" ? "Nam đi thuận" : "Nữ đi nghịch"} ${h.tuoiMu - 1} bước đến ${minor.branch}. Chi năm xem là ${annual.branch} nên lưu niên ở ${annual.name}.</p>
    ${[...new Set([minor, annual])].map((p) => `<h4>${p.name} tại ${p.branch}</h4>${foundation(c, p)}${visit(p)}`).join("")}
    ${ref("luu-nien", "Tiểu vận và lưu niên")}</details>
    <details><summary>Lưu Tứ Hóa · ${h.canChiNam}</summary>
    <p>Can năm xem xác định bốn sao mang hóa. Mỗi sao giữ vị trí cung trên lá số gốc. Tứ Hóa năm sinh vẫn được trình bày riêng ở Tổng quan.</p>
    ${yearChanges(c, h)}${ref("luu-nien", "Bảng lưu hóa")}</details>
    <details><summary>Năm sao lưu và vị trí</summary>
    ${movingStars
      .map((s) => {
        const match = relations[s.voiTieuVan];
        return `<div class="finding"><h4>${s.ten} · ${s.tenCung}</h4>
      <div class="evidence">An theo ${s.theoCan ? "can" : "chi"} năm xem tại ${s.chi}${match ? " · " + match + " với tiểu vận" : ""}</div>
      <p>${moving[s.ma]} Có thể đối chiếu với ${topics[s.tenCung]}.</p></div>`;
      })
      .join("")}${ref("luu-sao", "Cách an sao lưu")}</details>
    <details><summary>12 tháng âm · Lưu Đẩu Quân</summary>
      <p>Khởi tháng Giêng tại ${h.nguyetHan.luuDauQuanChi}, đi thuận mỗi tháng một cung. Bảng gồm 12 số tháng, không tách riêng tháng nhuận. Chọn tháng để đọc cung gốc.</p>
      ${h.nguyetHan.thang.map((t) => `<button class="readLink" data-read="${t.viTri}"><span>Tháng ${t.thang} · ${t.tenCung} tại ${t.chi}</span><span>${palaceText[t.tenCung].title}</span></button>`).join("")}
      ${ref("luu-nien", "Cách tính nguyệt hạn")}</details>`;
}
