import {
  dayActivities,
  dayMansion,
  daySpirits,
  dayTaboos,
} from "@pockrew/vannien/almanac";
import { branches, jobs } from "./calendar.js";
import { assess } from "./house.js";
const activity = {
  "Làm nhà, động thổ": "動土",
  "Cưới hỏi": "嫁娶",
  "Khai trương": "開市",
  "Mua xe": "立券交易",
  "Nhập trạch": "移徙",
  "Xuất hành": "出行",
  "Ký hợp đồng": "立券交易",
  "Mở hàng": "開市",
};
const sat = [5, 0, 7, 3, 8, 10, 11, 1, 6, 2, 9, 4],
  tho = [4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 7];
export const chi = (y) => (+y + 8) % 12;
export function relation(a, b) {
  if (a === b) return "Đồng chi";
  if (Math.abs(a - b) === 6) return "Lục xung";
  if ((a + b) % 12 === 1) return "Lục hợp";
  if (a % 4 === b % 4) return "Tam hợp";
  if (a % 3 === b % 3) return "Cùng nhóm tứ hành xung, không xung trực tiếp";
  return "Không thuộc nhóm hợp hoặc xung đang xét";
}
export function rules(i) {
  const { s, l } = i,
    branch = (i.conflict + 6) % 12;
  const taboos = dayTaboos(s);
  const tests = [
    ["Tam Nương", taboos.includes("Tam nương"), "ngày 3, 7, 13, 18, 22, 27 âm"],
    ["Nguyệt Kỵ", taboos.includes("Nguyệt kỵ"), "ngày 5, 14, 23 âm"],
    [
      "Dương Công Kỵ Nhật",
      taboos.includes("Dương Công kỵ"),
      "ngày " +
        [
          "13",
          "11",
          "9",
          "7",
          "5",
          "3",
          "8 và 29",
          "27",
          "25",
          "23",
          "21",
          "19",
        ][l.month - 1] +
        " tháng " +
        l.month +
        " âm",
    ],
    ...[
      [sat, "Sát Chủ"],
      [tho, "Thọ Tử"],
    ].map(([table, name]) => [
      name,
      branch === table[l.month - 1],
      `tháng ${l.month} âm kỵ ngày ${branches[table[l.month - 1]]}`,
    ]),
  ];
  return {
    i,
    branch,
    tests,
    mansion: dayMansion(s),
    spirits: daySpirits(s),
    notes: dayActivities(s).notes,
  };
}
export function judge(r, job, year, partner) {
  const { i, branch, tests, notes, mansion } = r;
  const no = [],
    yes = [],
    other = [];
  (i.good ? yes : no).push(i.god + (i.good ? " hoàng đạo" : " hắc đạo"));
  const ok = jobs[job].includes(i.officer);
  (ok ? yes : no).push(
    "Trực " +
      i.officer +
      (ok ? " thuộc" : " ngoài") +
      " nhóm " +
      jobs[job].join(", "),
  );
  for (const [name, bad, why] of tests)
    if (bad) no.push(name + " (" + why + ")");
  const n = notes.find((t) => t.han === activity[job]);
  const names = (arr) => arr.map((t) => t.name).join(", ");
  (n.avoid ? no : n.suitable ? yes : other).push(
    "Hiệp Kỷ · " +
      n.name +
      " — " +
      (n.avoid ? "kiêng" : n.suitable ? "nên" : "trung tính") +
      (n.favour.length ? " · sao thuận " + names(n.favour) : "") +
      (n.oppose.length ? " · sao nghịch " + names(n.oppose) : ""),
  );
  other.push(
    "Tú " +
      mansion.fullName +
      " (" +
      (mansion.lucky ? "cát" : "hung") +
      ", tham khảo)",
  );
  const wedding = job === "Cưới hỏi";
  for (const y of wedding ? [year, partner] : [year]) {
    if (!y) continue;
    const rel = relation(chi(y), branch);
    if (+y > i.l.year) no.push("Năm sinh " + y + " sau năm đang xét");
    else
      (rel === "Lục xung" ? no : rel.endsWith("hợp") ? yes : other).push(
        y +
          " tuổi " +
          branches[chi(y)] +
          " với ngày " +
          branches[branch] +
          " · " +
          rel,
      );
  }
  if (wedding && partner && year)
    other.push("Hai tuổi · " + relation(chi(year), chi(partner)));
  if (wedding && partner && partner <= i.l.year) {
    const age = i.l.year - partner + 1,
      bad = [1, 3, 6, 8].includes(age % 9);
    (bad ? no : yes).push(
      "Cô dâu " +
        age +
        " tuổi mụ, chia 9 dư " +
        (age % 9) +
        (bad ? " · phạm" : " · không phạm") +
        " Kim Lâu",
    );
  }
  if (job === "Làm nhà, động thổ" && year) {
    const a = assess(+year, i.l.year);
    if (!a) no.push("Chưa tính được tuổi làm nhà");
    else if (a.failed.length)
      no.push("Năm " + i.l.year + " phạm " + a.failed.join(", "));
    else yes.push("Không phạm ba hạn làm nhà năm " + i.l.year);
  }
  if (!year || (wedding && !partner)) other.push("Chưa xét đủ tuổi cá nhân");
  return { no, yes, other, pass: no.length === 0 };
}
export function reasons({ no, yes, other }) {
  return [
    [no, "Điểm loại", "red"],
    [yes, "Điểm thuận", ""],
    [other, "Tham khảo", ""],
  ]
    .map(([items, title, cls]) =>
      items.length
        ? `<b class="${cls}">${title}</b><ul>${items.map((x) => "<li>" + x + "</li>").join("")}</ul>`
        : "",
    )
    .join("");
}
const root =
  "https://github.com/mnoyd/amlich/blob/4023aeb46123201defbe7a3abf0f938ca3e3918c/docs/";
export const sources = `<details class="sources"><summary>Nguồn và cách đánh giá</summary>
<p><a href="https://www.npmjs.com/package/@pockrew/vannien/v/0.2.0">Vạn Niên 0.2.0</a> · Bảng thiên văn UTC+7 cho cả giai đoạn, có thể khác lịch lịch sử trước 1968. Hoàng đạo và trực theo tháng tiết khí. Nhị thập bát tú theo chu kỳ 28 ngày.</p>
<p><a href="https://github.com/hoangdieu606/lunar/blob/main/AUDIT.md">Các ngày có chênh lệch giữa nguồn lịch</a>.</p><p>Sao và việc theo cách thư viện diễn giải <a href="https://ctext.org/wiki.pl?if=gb&res=455082">Hiệp Kỷ Biện Phương Thư</a>, quyển 10–11. Mua xe và ký hợp đồng xét như giao dịch, mở hàng như khai trương, nhập trạch như chuyển nhà, làm nhà xét động thổ.</p>
<p><a href="${root}almanac/taboo-v1-table-freeze.md">Bảng ngày kỵ VN v1</a> · Sát Chủ và Thọ Tử theo chi ngày, tháng nhuận dùng cùng số tháng. Có dị bản. Dương Công theo Vạn Niên 0.2.0, tháng 7 dùng ngày 8 và 29. Thọ Tử được nâng từ cảnh báo lên điểm loại theo lựa chọn của ứng dụng.</p>
<p>Quy ước riêng của Lịch Việt yêu cầu hoàng đạo, đúng nhóm trực của việc, không phạm 5 nhóm ngày kỵ, không bị Hiệp Kỷ xếp kiêng và không xung trực tiếp với tuổi đã nhập. Một điểm loại là đủ. Tú và quan hệ giữa hai người chỉ để tham khảo.</p>
<p><a href="${root}reference/kim_lau.md">Kim Lâu</a> xét tuổi mụ của cô dâu khi cưới. Làm nhà xét thêm <a href="${root}reference/hoang_oc.md">sáu cung Hoang Ốc</a> (đếm từ mốc chục, không rút gọn tổng chữ số) và <a href="${root}reference/tam_tai.md">Tam Tai</a>. Các quy tắc dân gian không dự báo kết quả thực tế.</p></details>`;
// Two transcribed name lists from the linked daily entries. Keep disagreements visible.
const ngocExamples = {
  "2026-02-17": [
    "Thiên Đức Hợp, Thiên Hỷ, Thiên Quan, Nguyệt Không, Tam Hợp, Hoàng Ân, Tư Mệnh",
    "Thụ Tử, Nguyệt Yếm Đại Hoạ, Cô Thần, Âm Thác, Quỷ Khốc",
  ],
  "2026-02-18": [
    "Thánh Tâm, Ngũ Phú, U Vi Tinh, Lục Hợp, Mẫu Thương",
    "Kiếp Sát, Địa Phá, Hà Khôi Cẩu Giảo, Câu Trận, Thổ Cẩm",
  ],
};
function ngocLink(s) {
  const [y, m, d] = s.split("-").map(Number);
  return `https://www.xemlicham.com/am-lich/nam/${y}/thang/${m}/ngay/${d}#:~:text=Ng%E1%BB%8Dc%20H%E1%BA%A1p%20Th%C3%B4ng%20Th%C6%B0`;
}
export function dayPanel(r) {
  const { i, tests, spirits, mansion } = r;
  const names = (arr) => arr.map((t) => t.name).join(", ") || "Không có";
  const example = ngocExamples[i.s];
  return `<h3>Nhị thập bát tú</h3><p>${mansion.fullName} · ${mansion.lucky ? "Cát" : "Hung"}</p>
<h3>Ngày kỵ · ${i.l.day}/${i.l.month} âm</h3>
${tests.map(([name, bad, why]) => `<p><b class="${bad ? "red" : ""}">${bad ? "Phạm" : "Không phạm"} ${name}</b><br>${why}</p>`).join("")}
<details><summary>Sao tốt và xấu · Hiệp Kỷ</summary><p>Cát thần · ${names(spirits.lucky)}</p><p>Hung sát · ${names(spirits.unlucky)}</p></details>
<details><summary>Ngọc Hạp · Bảng rút gọn</summary>${variant(r)}<b>Đối chiếu với XemLichAm</b>
${example ? `<p>Sao tốt · ${example[0]}</p><p>Sao xấu · ${example[1]}</p>` : "<p>Tra danh sách sao tốt và sao xấu của ngày này tại nguồn bên dưới (cần mạng).</p>"}
<a href="${ngocLink(i.s)}" target="_blank" rel="noopener noreferrer">Xem Ngọc Hạp trên XemLichAm ↗</a>
<p>Hệ này có thể khác Hiệp Kỷ. App dùng Hiệp Kỷ để lọc việc, không cộng điểm từ bảng đối chiếu. 2 ngày 17–18/2/2026 có bản đối chiếu ngoại tuyến.</p></details>
<h3>Vì sao nên hoặc tránh?</h3><p>Đánh giá chung, chưa nhập tuổi. Vào Ngày tốt để xét tuổi và tìm ngày thay thế.</p>
${Object.keys(jobs)
  .map((j) => {
    const a = judge(r, j);
    return `<details><summary class="${a.pass ? "" : "red"}">${j} · ${a.pass ? "Phù hợp" : "Nên tránh"}</summary>${reasons(a)}</details>`;
  })
  .join("")}${sources}`;
}

// Offset of the day's branch relative to the first branch of each month.
export function ngocHap(month, branch) {
  const delta = (branch - month + 13) % 12;
  const positive = {
    2: "Thiên Đức",
    4: "Tư Mệnh",
    5: "Nguyệt Đức",
    8: "Thiên Mã · xuất hành",
    10: "Lộc Khố · tài lộc",
  };
  const negative = {
    1: "Cô Thần · cưới hỏi",
    3: "Tiểu Hao · chi tiêu",
    6: "Thiên Cương · việc lớn",
    7: "Địa Tặc · động thổ",
    9: "Quả Tú · hỷ sự",
  };
  const good = positive[delta] ? [positive[delta]] : [];
  if (branch === (2 * month - 1) % 12) good.push("Thiên Hỷ");
  return { good, bad: negative[delta] ? [negative[delta]] : [] };
}
function variant(r) {
  const { i, branch } = r,
    { good, bad } = ngocHap(i.l.month, branch);
  return `<p>Tháng ${i.l.month}${i.l.leap ? " nhuận" : ""} âm · ngày ${branches[branch]}</p>
<p><b>Sao tốt</b> · ${good.join(", ") || "Không có sao khớp bảng"}</p>
<p><b>Sao xấu</b> · ${bad.join(", ") || "Không có sao khớp bảng"}</p>
<p>Tra theo tháng âm và chi ngày trong <a href="https://github.com/bangluutru/lichvietnam/blob/8e639533194f6a8c7796e7977d13e6376701487e/src/lib/almanac.ts#L565-L587">bảng rút gọn Lịch Việt Nam</a>. Chỉ xét 11 sao có điều kiện cụ thể. Không tự gán sao khi bảng trống. Đây là một dị bản, không dùng để loại ngày.</p>`;
}
